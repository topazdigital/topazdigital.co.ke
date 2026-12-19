import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import * as truehost from "../lib/truehost.js";
import { rdapLookup } from "../lib/rdap.js";
import { createServiceOrder } from "../lib/serviceOrders.js";

const router = Router();
const SLD_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Check availability with the Truehost API when it is set up, otherwise with the
// official registry RDAP service. Both are real-time registry data.
async function checkAvailability(sld: string, tld: string) {
  if (truehost.truehostConfigured()) {
    try {
      return await truehost.lookupDomain(sld, tld);
    } catch (e: any) {
      console.error("Truehost lookup failed, trying RDAP:", e?.message || e);
    }
  }
  return rdapLookup(sld + tld);
}

router.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM domain_tlds ORDER BY popular DESC, tld ASC");
  res.json(rows);
});

// Live availability check with the registrar.
router.get("/check", async (req, res) => {
  const name = String(req.query.name || "").trim().toLowerCase();
  const tld = String(req.query.tld || "").trim().toLowerCase();
  if (!SLD_RE.test(name)) {
    return res.status(400).json({ error: "Enter a valid domain name. Use letters, numbers and hyphens only." });
  }
  const rows = await query("SELECT * FROM domain_tlds WHERE tld = ?", [tld]);
  if (!rows.length) return res.status(400).json({ error: "That domain ending is not sold here." });
  const r = await checkAvailability(name, tld);
  if (r.unknown) {
    return res.status(502).json({ error: "We could not confirm that domain right now. Please try again in a moment." });
  }
  res.json({
    domain: name + tld,
    available: r.available,
    price: Number(rows[0].price),
    renewal: Number(rows[0].renewal),
  });
});

// Create a domain order. The price comes from the database, not from the browser.
router.post("/orders", async (req, res) => {
  const b = req.body || {};
  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();
  const phone = String(b.phone || "").trim();
  const sld = String(b.sld || "").trim().toLowerCase();
  const tld = String(b.tld || "").trim().toLowerCase();
  if (name.length < 2) return res.status(400).json({ error: "Please enter your full name." });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  if (phone.replace(/\D/g, "").length < 9) return res.status(400).json({ error: "Please enter a valid phone number." });
  if (!SLD_RE.test(sld)) return res.status(400).json({ error: "Enter a valid domain name." });
  const rows = await query("SELECT * FROM domain_tlds WHERE tld = ?", [tld]);
  if (!rows.length) return res.status(400).json({ error: "That domain ending is not sold here." });
  const full = sld + tld;
  const check = await checkAvailability(sld, tld);
  if (check.unknown) return res.status(502).json({ error: "We could not confirm that domain right now. Please try again." });
  if (!check.available) return res.status(409).json({ error: `${full} is already taken. Please try another name or ending.` });
  const price = Number(rows[0].price);
  if (!(price > 0)) return res.status(500).json({ error: "This domain has no price yet. Please contact us." });
  try {
    const city = String(b.city || "Nairobi").trim().slice(0, 80) || "Nairobi";
    const order = await createServiceOrder({
      kind: "domain",
      customerName: name.slice(0, 190),
      customerEmail: email.slice(0, 190),
      customerPhone: phone.slice(0, 50),
      amount: price,
      item: {
        domain: full,
        sld,
        tld,
        years: 1,
        price,
        renewal: Number(rows[0].renewal || 0),
        company: String(b.company || "").trim().slice(0, 120),
        city,
        address: String(b.address || "").trim().slice(0, 160),
        notes: String(b.notes || "").trim().slice(0, 500),
      },
    });
    res.json({ ok: true, ref: order.ref, amount: price, domain: full });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || "Could not save your order. Please try again." });
  }
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  const r = await run("INSERT INTO domain_tlds (tld,price,renewal,popular) VALUES (?,?,?,?)", [b.tld, b.price || 0, b.renewal || 0, b.popular ? 1 : 0]);
  res.json({ id: r.insertId });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM domain_tlds WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

export default router;
