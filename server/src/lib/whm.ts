// WHM API 1 client for creating cPanel hosting accounts on a reseller server.
// Set these in server/.env:
//   WHM_HOST=server hostname from your hosting provider (no https://)
//   WHM_PORT=2087 (default)
//   WHM_USER=your WHM username (reseller or root)
//   WHM_TOKEN=API token from WHM > Development > Manage API Tokens
//   WHM_PLAN_MAP={"starter":"starter","business":"business","premium":"premium"}
//   HOSTING_NS1, HOSTING_NS2 (and HOSTING_NS3 if you have one)
import crypto from "crypto";

export function whmConfigured() {
  return !!(process.env.WHM_HOST && process.env.WHM_USER && process.env.WHM_TOKEN);
}

function baseUrl() {
  if (process.env.WHM_BASE_URL) return process.env.WHM_BASE_URL.replace(/\/+$/, "");
  return `https://${process.env.WHM_HOST}:${process.env.WHM_PORT || 2087}`;
}

function packageFor(slug: string): string | null {
  try {
    const map = JSON.parse(process.env.WHM_PLAN_MAP || "{}");
    if (map && typeof map === "object" && map[slug]) return String(map[slug]);
  } catch {
    // Ignore bad JSON and use the WHM default package.
  }
  const direct = process.env[`WHM_PACKAGE_${String(slug || "").toUpperCase()}`];
  return direct ? String(direct) : null;
}

function cpanelUsername(domain: string) {
  const sld = String(domain || "").split(".")[0].toLowerCase().replace(/[^a-z0-9]/g, "");
  let base = sld.slice(0, 10);
  if (!/^[a-z]/.test(base)) base = "tz" + base;
  base = base.slice(0, 12);
  const suffix = String(crypto.randomInt(100, 1000));
  return `${base}${suffix}`.slice(0, 16);
}

function cpanelPassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%";
  let out = "";
  const bytes = crypto.randomBytes(18);
  for (let i = 0; i < 16; i++) out += chars[bytes[i] % chars.length];
  return out + "!a7";
}

export async function createAccount(input: { domain: string; planSlug: string; email: string; name: string }) {
  if (!whmConfigured()) throw new Error("WHM is not configured");
  const username = cpanelUsername(input.domain);
  const password = cpanelPassword();
  const pkg = packageFor(input.planSlug);
  const qs = new URLSearchParams({
    "api.version": "1",
    username,
    domain: input.domain,
    password,
    contactemail: input.email,
  });
  if (pkg) qs.set("plan", pkg);

  const res = await fetch(`${baseUrl()}/json-api/createacct?${qs.toString()}`, {
    headers: { Authorization: `whm ${process.env.WHM_USER}:${process.env.WHM_TOKEN}` },
    signal: AbortSignal.timeout(90000),
  });
  const data: any = await res.json().catch(() => null);
  let ok = false;
  let reason = "";
  if (data?.metadata) {
    ok = Number(data.metadata.result) === 1;
    reason = String(data.metadata.reason || "");
  } else if (data?.cpanelresult?.data?.[0]) {
    const d = data.cpanelresult.data[0];
    ok = Number(d.result) === 1;
    reason = String(d.reason || "");
  }
  if (!ok) throw new Error(reason || `WHM did not create the hosting account (HTTP ${res.status})`);
  return {
    username,
    password,
    server: String(process.env.WHM_HOST || ""),
    ip: String(data?.data?.ip || ""),
  };
}
