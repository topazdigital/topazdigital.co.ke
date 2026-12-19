// Registry RDAP availability check. Uses official registry RDAP services
// (no registrar account needed). 200 = registered, 404 = free.
import https from "node:https";

function getText(url: string, redirects = 3): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        family: 4,
        timeout: 12000,
        headers: { Accept: "application/rdap+json, application/json", "User-Agent": "TopazDigital/1.0 (+https://topazdigital.co.ke)" },
      },
      (res) => {
        const status = res.statusCode || 0;
        if (status >= 300 && status < 400 && res.headers.location && redirects > 0) {
          res.resume();
          const next = new URL(res.headers.location, url).toString();
          getText(next, redirects - 1).then(resolve, reject);
          return;
        }
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk: string) => {
          if (body.length < 20000) body += chunk;
        });
        res.on("end", () => resolve({ status, body }));
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

const RDAP_BASES: Record<string, string> = {
  ".com": "https://rdap.verisign.com/com/v1/",
  ".net": "https://rdap.verisign.com/net/v1/",
  ".org": "https://rdap.publicinterestregistry.org/rdap/",
  ".info": "https://rdap.identitydigital.services/rdap/",
  ".biz": "https://rdap.nic.biz/",
  ".africa": "https://rdap.nic.africa/rdap/",
  ".co.ke": "https://rdap.kenic.or.ke/",
  ".ke": "https://rdap.kenic.or.ke/",
  ".or.ke": "https://rdap.kenic.or.ke/",
  ".sc.ke": "https://rdap.kenic.or.ke/",
};

function baseFor(domain: string): string | null {
  const tlds = Object.keys(RDAP_BASES).sort((a, b) => b.length - a.length);
  for (const t of tlds) {
    if (domain.endsWith(t)) return RDAP_BASES[t];
  }
  return null;
}

export type AvailabilityResult = { available: boolean; taken: boolean; unknown: boolean };

export async function rdapLookup(domain: string): Promise<AvailabilityResult> {
  const d = String(domain || "").trim().toLowerCase();
  const base = baseFor(d);
  if (!base) return { available: false, taken: false, unknown: true };
  try {
    const res = await getText(`${base}domain/${encodeURIComponent(d)}`);
    if (res.status === 404) return { available: true, taken: false, unknown: false };
    if (res.status === 200) {
      if (/no results for query/i.test(res.body)) return { available: true, taken: false, unknown: false };
      if (/"objectClassName"\s*:\s*"domain"/i.test(res.body)) return { available: false, taken: true, unknown: false };
      return { available: false, taken: false, unknown: true };
    }
    return { available: false, taken: false, unknown: true };
  } catch {
    return { available: false, taken: false, unknown: true };
  }
}
