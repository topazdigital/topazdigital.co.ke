import { createHmac, timingSafeEqual } from "crypto";
import { Request, Response, NextFunction } from "express";

/**
 * Private admin gate.
 *
 * The admin area is hidden behind a secret URL: /admin-access?key=ADMIN_KEY
 * A correct key sets an HttpOnly cookie for 30 days. Without that cookie,
 * every /admin page and every admin API returns a plain 404.
 */

const COOKIE_NAME = "topaz_admin_gate";
const COOKIE_MAX_AGE = 30 * 24 * 60 * 60 * 1000;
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

/** /admin-access?key=... sets the access cookie and opens the login page. */
export function adminGateEntry(req: Request, res: Response) {
  const key = typeof req.query.key === "string" ? req.query.key : "";
  if (!gateEnabled() || !key || !safeEqual(key, adminKey())) return notFound(res);
  res.cookie(COOKIE_NAME, gateToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: req.secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
  res.redirect(302, "/admin/login");
}

/** Clears the access cookie. The key link is needed again to reopen the panel. */
export function adminGateLogout(req: Request, res: Response) {
  res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: "strict", secure: req.secure, path: "/" });
  res.json({ ok: true });
}
