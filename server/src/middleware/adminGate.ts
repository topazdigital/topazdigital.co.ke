import { createHmac, timingSafeEqual } from "crypto";
import { Request, Response, NextFunction } from "express";

/**
 * Private admin gate.
 *
 * The admin area is hidden behind /admin-access. A correct ADMIN_KEY (typed
 * in the small form or passed as ?key=...) sets an HttpOnly cookie for 180
 * days. Without that cookie, every /admin page and every admin API returns
 * a plain 404.
 */

const COOKIE_NAME = "topaz_admin_gate";
const COOKIE_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
const MIN_KEY_LENGTH = 16;

function adminKey(): string {
  return String(process.env.ADMIN_KEY || "").trim();
}

function gateEnabled(): boolean {
  return adminKey().length >= MIN_KEY_LENGTH;
}

function gateToken(): string {
  return createHmac("sha256", adminKey()).update("topaz-admin-gate-v1").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export function hasValidGate(req: Request): boolean {
  if (!gateEnabled()) return false;
  const token = parseCookies(req.headers.cookie)[COOKIE_NAME];
  return !!token && safeEqual(token, gateToken());
}

function notFound(res: Response) {
  res.status(404).type("text/plain").send("Not Found");
}

/** Blocks requests that do not have a valid admin access cookie. */
export function adminGate(req: Request, res: Response, next: NextFunction) {
  if (hasValidGate(req)) return next();
  notFound(res);
}

function setGateCookie(req: Request, res: Response) {
  res.cookie(COOKIE_NAME, gateToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: req.secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

function entryForm(res: Response, error = "") {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.type("html").send(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Admin access</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;display:grid;place-items:center;padding:20px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#0b1633;color:#0f172a}
  .card{width:100%;max-width:380px;background:#fff;border-radius:18px;padding:28px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
  h1{margin:0 0 6px;font-size:20px}
  p{margin:0 0 18px;font-size:13px;color:#64748b;line-height:1.5}
  label{display:block;margin-bottom:6px;font-size:12px;font-weight:700}
  input{width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:15px}
  button{margin-top:14px;width:100%;padding:12px 16px;border:0;border-radius:10px;background:#ea580c;color:#fff;font-size:15px;font-weight:700;cursor:pointer}
  .err{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#fff1f2;color:#be123c;font-size:13px;font-weight:600}
</style>
</head>
<body>
  <form class="card" method="post" action="/admin-access">
    <h1>Admin access</h1>
    <p>Enter the admin access key to continue. This browser will stay approved for 180 days.</p>
    <label for="admin-key">Access key</label>
    <input id="admin-key" name="key" type="password" required autocomplete="off" autofocus />
    ${error ? `<p class="err">${error}</p>` : ""}
    <button type="submit">Continue</button>
  </form>
</body>
</html>`);
}

/**
 * GET /admin-access
 * - With a correct ?key=...: set the cookie and open the login page.
 * - Otherwise: show the small key form.
 */
export function adminGatePage(req: Request, res: Response) {
  if (!gateEnabled()) return notFound(res);
  const key = typeof req.query.key === "string" ? req.query.key : "";
  if (key) {
    if (!safeEqual(key, adminKey())) {
      res.status(401);
      return entryForm(res, "That key is not correct. Check the value of ADMIN_KEY in server/.env.");
    }
    setGateCookie(req, res);
    return res.redirect(302, "/admin/login");
  }
  entryForm(res);
}

/** POST /admin-access with form field key. */
export function adminGateSubmit(req: Request, res: Response) {
  if (!gateEnabled()) return notFound(res);
  const key = typeof req.body?.key === "string" ? req.body.key.trim() : "";
  if (!key || !safeEqual(key, adminKey())) {
    res.status(401);
    return entryForm(res, "That key is not correct. Check the value of ADMIN_KEY in server/.env.");
  }
  setGateCookie(req, res);
  return res.redirect(302, "/admin/login");
}

/** Clears the access cookie. The key is needed again on this browser. */
export function adminGateLogout(req: Request, res: Response) {
  res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: "strict", secure: req.secure, path: "/" });
  res.json({ ok: true });
}
