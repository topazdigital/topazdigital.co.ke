// Truehost Domains Reseller API client.
// Docs: https://truehost.com/support/knowledge-base/truehost-domains-reseller-api
// Set these in server/.env:
//   TRUEHOST_SITE=truehost.co.ke (default)
//   TRUEHOST_API_USER=your login email at Truehost
//   TRUEHOST_API_KEY=your Domains Reseller API key
import crypto from "crypto";

export function truehostConfigured() {
  return !!(process.env.TRUEHOST_API_USER && process.env.TRUEHOST_API_KEY);
}

function baseUrl() {
  const site = process.env.TRUEHOST_SITE || "truehost.co.ke";
  return (process.env.TRUEHOST_BASE_URL || `https://${site}/cloud/modules/addons/DomainsReseller/api/index.php`).replace(/\/+$/, "");
}

// The token changes every UTC hour: base64(hex(HMAC-SHA256(message = API key, key = "username:yy-mm-dd HH"))).
export function truehostToken(username: string, apiKey: string, date = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  const hour = `${p(date.getUTCFullYear() % 100)}-${p(date.getUTCMonth() + 1)}-${p(date.getUTCDate())} ${p(date.getUTCHours())}`;
  const hex = crypto.createHmac("sha256", `${username}:${hour}`).update(apiKey).digest("hex");
  return Buffer.from(hex, "utf8").toString("base64");
}

// PHP bracket notation: { "a": { "b": 1 } } -> a[b]=1
function flatten(data: any, prefix = "", out = new URLSearchParams()) {
  for (const [key, value] of Object.entries(data)) {
    const name = prefix ? `${prefix}[${key}]` : key;
    if (value !== null && typeof value === "object") flatten(value, name, out);
    else out.append(name, value === null || value === undefined ? "" : String(value));
  }
  return out;
}

async function call(method: "GET" | "POST", path: string, body?: Record<string, any>, raw = false): Promise<any> {
  if (!truehostConfigured()) throw new Error("Truehost reseller API keys are not set");
  const user = String(process.env.TRUEHOST_API_USER);
  const key = String(process.env.TRUEHOST_API_KEY);
  const res = await fetch(`${baseUrl()}/${path.replace(/^\/+/, "")}`, {
    method,
    redirect: "manual",
    headers: { username: user, token: truehostToken(user, key) },
    body: body ? flatten(body) : undefined,
    signal: AbortSignal.timeout(65000),
  });
  const text = await res.text();
  if (raw) {
    if (res.status >= 400) throw new Error(`Registrar error (HTTP ${res.status})`);
    return text.trim();
  }
  let data: any = null;
  try {
    data = JSON.parse(text);
  } catch {
    // Not JSON. Handle below.
  }
  if (data && typeof data === "object") {
    if (data.error) throw new Error(String(data.error));
    if (String(data.result ?? "").toLowerCase() === "error" || data.success === false) {
      throw new Error(String(data.message || "The registrar reported a failure"));
    }
  }
  if (res.status >= 400) throw new Error(`Registrar error (HTTP ${res.status})`);
  if (data === null) throw new Error("The registrar returned an unexpected response");
  return data;
}

// Minimal PHP unserialize (N, b, i, d, s, a). The lookup endpoint answers in this format.
export function phpUnserialize(text: string): any {
  const buf = Buffer.from(text, "utf8");
  let pos = 0;
  const fail = (): never => {
    throw new Error("Unexpected domain lookup response");
  };
  const readUntil = (stop: number) => {
    const i = buf.indexOf(stop, pos);
    if (i < 0) fail();
    const s = buf.subarray(pos, i).toString("utf8");
    pos = i + 1;
    return s;
  };
  const parse = (): any => {
    const type = String.fromCharCode(buf[pos++]);
    if (type === "N") {
      if (String.fromCharCode(buf[pos++]) !== ";") fail();
      return null;
    }
    if (String.fromCharCode(buf[pos++]) !== ":") fail();
    if (type === "b") return readUntil(59) === "1";
    if (type === "i") return parseInt(readUntil(59), 10);
    if (type === "d") return parseFloat(readUntil(59));
    if (type === "s") {
      const len = parseInt(readUntil(58), 10);
      if (!(len >= 0)) fail();
      if (String.fromCharCode(buf[pos++]) !== '"') fail();
      const value = buf.subarray(pos, pos + len).toString("utf8");
      pos += len;
      if (String.fromCharCode(buf[pos++]) !== '"') fail();
      if (String.fromCharCode(buf[pos++]) !== ";") fail();
      return value;
    }
    if (type === "a") {
      const count = parseInt(readUntil(58), 10);
      if (!(count >= 0)) fail();
      if (String.fromCharCode(buf[pos++]) !== "{") fail();
      const entries: [any, any][] = [];
      for (let i = 0; i < count; i++) {
        const k = parse();
        const v = parse();
        entries.push([k, v]);
      }
      if (String.fromCharCode(buf[pos++]) !== "}") fail();
      if (entries.every(([k], i) => k === i)) return entries.map(([, v]) => v);
      const obj: Record<string, any> = {};
      for (const [k, v] of entries) obj[String(k)] = v;
      return obj;
    }
    if (type === "O") {
      // Object: O:8:"stdClass":4:{...}
      const nameLen = parseInt(readUntil(58), 10);
      if (!(nameLen >= 0)) fail();
      if (String.fromCharCode(buf[pos++]) !== '"') fail();
      pos += nameLen;
      if (String.fromCharCode(buf[pos++]) !== '"' || String.fromCharCode(buf[pos++]) !== ":") fail();
      const count = parseInt(readUntil(58), 10);
      if (!(count >= 0)) fail();
      if (String.fromCharCode(buf[pos++]) !== "{") fail();
      const obj: Record<string, any> = {};
      for (let i = 0; i < count; i++) {
        const k = parse();
        const v = parse();
        obj[String(k)] = v;
      }
      if (String.fromCharCode(buf[pos++]) !== "}") fail();
      return obj;
    }
    return fail();
  };
  return parse();
}

export type LookupResult = { available: boolean; taken: boolean; unknown: boolean };

export async function lookupDomain(sld: string, tld: string): Promise<LookupResult> {
  const raw = await call(
    "POST",
    "domains/lookup",
    { searchTerm: sld, punyCodeSearchTerm: sld, tldsToInclude: [tld], isIdnDomain: 0, premiumEnabled: 0, isWhmcs: 1 },
    true
  );
  const parsed = phpUnserialize(raw);
  const list: any[] = Array.isArray(parsed) ? parsed : parsed && typeof parsed === "object" ? Object.values(parsed) : [];
  const full = `${sld}${tld}`.toLowerCase();
  const item = list.find((r) => String(r?.domainName || "").toLowerCase() === full) || list[0];
  if (!item || typeof item !== "object") return { available: false, taken: false, unknown: true };
  const status = String(item.status ?? item.legacyStatus ?? "").toLowerCase();
  if (status === "error" || status === "unknown") return { available: false, taken: false, unknown: true };
  if (item.isAvailable === true) return { available: true, taken: false, unknown: false };
  if (item.isRegistered === true) return { available: false, taken: true, unknown: false };
  return { available: false, taken: false, unknown: true };
}

export async function getCredits(): Promise<number> {
  const d = await call("GET", "billing/credits");
  const v = d && typeof d === "object" ? d.credits ?? d.credit ?? d.balance : d;
  return Number(v);
}

export type DomainSync = { active: boolean; expired: boolean; expirydate: string | null } | null;

// Returns null when the domain is not in the reseller account.
export async function syncDomain(domain: string): Promise<DomainSync> {
  try {
    const d = await call("POST", `domains/${encodeURIComponent(domain)}/sync`, { domain });
    const exp = String(d?.expirydate || "");
    return { active: !!d?.active, expired: !!d?.expired, expirydate: exp && !exp.startsWith("0000") ? exp : null };
  } catch (e: any) {
    if (/not been found/i.test(String(e?.message || ""))) return null;
    throw e;
  }
}

export async function getNameservers(domain: string): Promise<string[]> {
  const d = await call("GET", `domains/${encodeURIComponent(domain)}/nameservers`);
  return [d?.ns1, d?.ns2, d?.ns3, d?.ns4, d?.ns5].map((x) => String(x || "").trim()).filter(Boolean);
}

export async function setNameservers(domain: string, nameservers: string[]) {
  const ns = [...nameservers, "", "", "", "", ""].slice(0, 5);
  await call("POST", `domains/${encodeURIComponent(domain)}/nameservers`, { domain, ns1: ns[0], ns2: ns[1], ns3: ns[2], ns4: ns[3], ns5: ns[4] });
}

function splitPhone(phone: string) {
  const digits = String(phone || "").replace(/\D/g, "");
  const last9 = digits.startsWith("254") ? digits.slice(3) : digits.startsWith("0") ? digits.slice(1) : digits;
  const national = last9.slice(-9).padStart(9, "0");
  return { national, cc: "254", full: `+254.${national}` };
}

export type RegistrantContact = {
  firstname: string;
  lastname: string;
  companyname?: string;
  email: string;
  address1: string;
  city: string;
  state?: string;
  postcode?: string;
  country?: string;
  phone: string;
};

export async function registerDomain(input: {
  domain: string;
  years: number;
  nameservers: string[];
  contact: RegistrantContact;
}): Promise<{ expiresAt: string | null; nameservers: string[] }> {
  const existing = await syncDomain(input.domain);
  if (!existing) {
    const ph = splitPhone(input.contact.phone);
    const ns = [...input.nameservers, "", "", "", "", ""].slice(0, 5);
    await call("POST", "order/domains/register", {
      domain: input.domain,
      regperiod: input.years,
      domainfields: "YTowOnt9",
      addons: { dnsmanagement: 0, emailforwarding: 0, idprotection: 0 },
      nameservers: ns,
      contacts: {
        registrant: {
          firstname: input.contact.firstname,
          lastname: input.contact.lastname,
          companyname: input.contact.companyname || "",
          email: input.contact.email,
          address1: input.contact.address1,
          address2: "",
          city: input.contact.city,
          state: input.contact.state || input.contact.city,
          postcode: input.contact.postcode || "00100",
          country: input.contact.country || "KE",
          phonenumber: ph.national,
          phonecc: ph.cc,
          fullphonenumber: ph.full,
          tax_id: "",
        },
      },
    });
  }

  // Confirm the registration with sync. Registries can take a moment.
  let synced: DomainSync = existing;
  for (let i = 0; i < 6 && !synced; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    try {
      synced = await syncDomain(input.domain);
    } catch {
      // Keep trying.
    }
  }
  if (!synced) {
    throw new Error("The registration was sent but is not confirmed yet. Check your Truehost reseller panel, then click Retry automatic setup.");
  }

  // Make sure nameservers are set. If none are set, send ours again.
  let ns = await getNameservers(input.domain).catch(() => [] as string[]);
  if (ns.length < 2) {
    await setNameservers(input.domain, input.nameservers).catch(() => undefined);
    ns = input.nameservers;
  }
  return { expiresAt: synced.expirydate, nameservers: ns };
}
