import { Router } from "express";
import { query, run } from "../db.js";

const router = Router();
const KES_RATE = Number(process.env.KES_RATE || 130);

// Public: place an order for one or more shop products.
router.post("/", async (req, res) => {
  const b = req.body || {};
  const name = String(b.customer_name || "").trim();
  const email = String(b.customer_email || "").trim();
  const phone = String(b.customer_phone || "").trim();
  const method = String(b.payment_method || "mpesa").trim();
  const notes = String(b.notes || "").slice(0, 1000);
  const items = Array.isArray(b.items) ? b.items : [];
  if (!name || !email || !items.length) {
    return res.status(400).json({ error: "Name, email and at least one item are required" });
  }

  const prepared: any[] = [];
  for (const it of items) {
    const qty = Math.min(Math.max(Number(it.qty) || 1, 1), 20);
    const rows = await query(
      "SELECT id, title, price FROM products WHERE id = ? OR slug = ? LIMIT 1",
      [it.product_id ?? it.id ?? 0, String(it.slug || "")]
    );
    if (!rows.length) continue;
    const p = rows[0];
    prepared.push({ product_id: p.id, title: p.title, price: Number(p.price), qty });
  }
  if (!prepared.length) return res.status(400).json({ error: "No valid products in the order" });

  const usd = prepared.reduce((sum, i) => sum + i.price * i.qty, 0);
  const kes = Math.round(usd * KES_RATE);
  const r = await run(
    "INSERT INTO orders (customer_name, customer_email, customer_phone, amount, status, items_json, payment_method, notes) VALUES (?,?,?,?,?,?,?,?)",
    [name, email, phone || null, kes, "pending", JSON.stringify({ items: prepared, currency: "KES", rate: KES_RATE, usd }), method, notes || null]
  );
  const ref = `TZD-${String(r.insertId).padStart(6, "0")}`;
  await run("UPDATE orders SET ref = ? WHERE id = ?", [ref, r.insertId]);
  res.json({ ok: true, ref, total: kes, totalUsd: usd, items: prepared });
});

// Public: track an order by its reference.
router.get("/track/:ref", async (req, res) => {
  const rows = await query(
    "SELECT ref, status, amount, items_json, payment_method, payment_ref, created_at FROM orders WHERE ref = ?",
    [String(req.params.ref || "").trim().toUpperCase()]
  );
  if (!rows.length) return res.status(404).json({ error: "Order not found" });
  const o = rows[0];
  let items: any[] = [];
  try {
    items = JSON.parse(o.items_json || "{}").items || [];
  } catch {
    items = [];
  }
  res.json({
    ref: o.ref,
    status: o.status,
    total: Number(o.amount),
    payment_method: o.payment_method,
    receipt: o.status === "paid" ? o.payment_ref || null : null,
    created_at: o.created_at,
    items,
  });
});

export default router;
