// Domain and hosting orders: save, confirm payment and provision.
import { query, run } from "../db.js";
import * as truehost from "./truehost.js";
import * as whm from "./whm.js";

export type ServiceKind = "domain" | "hosting";
export type ServiceStatus = "pending" | "paid" | "provisioning" | "active" | "provisioning_failed" | "payment_failed" | "cancelled";

export function parseItem(o: any): Record<string, any> {
  try {
    const v = JSON.parse(o?.item_json || "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

export async function createServiceOrder(input: {
  kind: ServiceKind;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  item: Record<string, any>;
  amount: number;
}): Promise<{ id: number; ref: string }> {
  const r = await run(
    "INSERT INTO service_orders (kind, customer_name, customer_email, customer_phone, item_json, amount, status, payment_method) VALUES (?,?,?,?,?,?, 'pending', 'mpesa')",
    [input.kind, input.customerName, input.customerEmail, input.customerPhone, JSON.stringify(input.item), input.amount]
  );
  const id = Number(r.insertId);
  if (!id) throw new Error("Could not save the order. Please try again.");
  const ref = `TZD-${input.kind === "domain" ? "D" : "H"}-${String(id).padStart(6, "0")}`;
  await run("UPDATE service_orders SET ref = ? WHERE id = ?", [ref, id]);
  return { id, ref };
}

// Called after PayHero confirms a payment. Triggers setup in the background.
export async function markServiceOrderPaid(ref: string, receipt: string) {
  const rows = await query("SELECT * FROM service_orders WHERE ref = ?", [ref]);
  if (!rows.length) return false;
  const o = rows[0];
  if (!["pending", "payment_failed"].includes(o.status)) return true;
  const r = await run(
    "UPDATE service_orders SET status = 'paid', payment_ref = ?, paid_at = NOW() WHERE id = ? AND status IN ('pending','payment_failed')",
    [receipt || null, o.id]
  );
  if (Number(r.affectedRows) > 0) {
    void provisionServiceOrder(String(o.id)).catch((e) => console.error("Provision error:", e?.message || e));
  }
  return true;
}

function hostingNameServers(): string[] {
  const env = [process.env.HOSTING_NS1, process.env.HOSTING_NS2, process.env.HOSTING_NS3]
    .map((s) => String(s || "").trim())
    .filter(Boolean);
  // Defaults from the Truehost docs. Change them in server/.env to your hosting nameservers.
  return env.length >= 2 ? env : ["ns1.cloudoon.com", "ns2.cloudoon.net", "ns3.cloudoon.org"];
}

async function waitForManual(id: number, message: string) {
  await run("UPDATE service_orders SET status = 'paid', provision_message = ? WHERE id = ?", [message.slice(0, 900), id]);
}

async function provisionDomain(o: any, item: Record<string, any>) {
  if (!truehost.truehostConfigured()) {
    await waitForManual(o.id, "Paid — waiting for manual registration. Register the domain at Truehost, then add the expiry date under Edit details and set the status to Active.");
    return;
  }
  const domain = String(item.domain || "").toLowerCase();
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) throw new Error("The order has an invalid domain name.");
  const parts = String(o.customer_name || "").trim().split(/\s+/);
  const firstname = parts[0] || "Customer";
  const lastname = parts.slice(1).join(" ") || firstname;
  const city = String(item.city || "Nairobi").trim() || "Nairobi";
  const nameservers = hostingNameServers();
  const result = await truehost.registerDomain({
    domain,
    years: Math.max(1, Number(item.years) || 1),
    nameservers,
    contact: {
      firstname,
      lastname,
      companyname: String(item.company || ""),
      email: String(o.customer_email || ""),
      address1: String(item.address || city).slice(0, 120) || city,
      city,
      state: city,
      postcode: String(item.postcode || "00100"),
      country: "KE",
      phone: String(o.customer_phone || ""),
    },
  });
  const message = `Registered with Truehost. Expires ${result.expiresAt || "in 1 year"}. Nameservers: ${result.nameservers.join(", ")}.`;
  await run(
    "UPDATE service_orders SET status = 'active', provision_ref = 'truehost', provision_message = ?, expires_at = ?, completed_at = NOW() WHERE id = ?",
    [message.slice(0, 900), result.expiresAt, o.id]
  );
}

function normalizeDomain(raw: string) {
  return String(raw || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
}

function addMonths(date: Date, months: number) {
  const d = new Date(date.getTime());
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

async function provisionHosting(o: any, item: Record<string, any>) {
  const months = Math.max(1, Number(item.months) || 1);
  const term = months === 12 ? "12 months" : "1 month";
  if (!whm.whmConfigured()) {
    await waitForManual(o.id, `Waiting for manual setup. The order covers ${term}. Add WHM_HOST, WHM_USER and WHM_TOKEN to server/.env, then click Retry automatic setup.`);
    return;
  }
  const category = String(item.category || (String(item.slug || "") === "vps" ? "vps" : "shared"));
  if (category !== "shared") {
    await waitForManual(o.id, `${item.name || "VPS and cloud"} orders are set up by hand at Truehost. The order covers ${term}. Create the server, add the login details below, then mark this order Active.`);
    return;
  }
  const domain = normalizeDomain(item.domain || "");
  if (!domain) {
    await waitForManual(o.id, `The customer did not give a domain name. The order covers ${term}. Ask them on WhatsApp, create the account in WHM, then add the login details below and mark this order Active.`);
    return;
  }
  const acct = await whm.createAccount({
    domain,
    planSlug: String(item.slug || ""),
    email: String(o.customer_email || ""),
    name: String(o.customer_name || ""),
  });
  const secret = JSON.stringify({ username: acct.username, password: acct.password, server: acct.server, domain });
  const expires = addMonths(new Date(), months);
  const message = `cPanel account created on ${acct.server} for ${domain}. Paid for ${term} (until ${expires}).`;
  await run(
    "UPDATE service_orders SET status = 'active', provision_ref = ?, provision_message = ?, provision_secret = ?, expires_at = ?, completed_at = NOW() WHERE id = ?",
    [acct.username, message, secret, expires, o.id]
  );
}

// Runs setup for a paid order. Safe to call again: only one run can claim the order.
export async function provisionServiceOrder(idOrRef: string): Promise<void> {
  const id = Number(idOrRef) || 0;
  const rows = id
    ? await query("SELECT * FROM service_orders WHERE id = ?", [id])
    : await query("SELECT * FROM service_orders WHERE ref = ?", [String(idOrRef || "").toUpperCase()]);
  if (!rows.length) return;
  const o = rows[0];
  if (!["paid", "provisioning_failed"].includes(o.status)) return;
  const claim = await run("UPDATE service_orders SET status = 'provisioning' WHERE id = ? AND status IN ('paid','provisioning_failed')", [o.id]);
  if (!Number(claim.affectedRows)) return;
  const item = parseItem(o);
  try {
    if (o.kind === "domain") await provisionDomain(o, item);
    else await provisionHosting(o, item);
  } catch (e: any) {
    console.error("Service order provision failed:", o.ref, e?.message || e);
    await run("UPDATE service_orders SET status = 'provisioning_failed', provision_message = ? WHERE id = ?", [
      String(e?.message || e || "Setup failed").slice(0, 900),
      o.id,
    ]);
  }
}
