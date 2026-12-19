import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { createServiceOrder } from "../lib/serviceOrders.js";

const router = Router();
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

router.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM hosting_plans ORDER BY sort_order ASC, id ASC");
  res.json(rows);
});

// Create a hosting order. The price comes from the database, not from the browser.
router.post("/orders", async (req, res) => {
  const b = req.body || {};
  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();
  const phone = String(b.phone || "").trim();
  const slug = String(b.slug || "").trim().toLowerCase();
  const planId = Number(b.plan_id) || 0;
  if (name.length < 2) return res.status(400).json({ error: "Please enter your full name." });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  if (phone.replace(/\D/g, "").length < 9) return res.status(400).json({ error: "Please enter a valid phone number." });
  const rows = planId
    ? await query("SELECT * FROM hosting_plans WHERE id = ?", [planId])
    : await query("SELECT * FROM hosting_plans WHERE slug = ?", [slug]);
  if (!rows.length) return res.status(400).json({ error: "That hosting plan was not found." });
  const plan = rows[0];
  let domain = String(b.domain || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
  if (domain && !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) {
    return res.status(400).json({ error: "Enter a valid domain name, for example yourbrand.co.ke, or leave it blank." });
  }
  const monthly = Number(plan.price);
  const yearly = Number(plan.yearly_price || 0) || monthly * 12;
  if (!(monthly > 0)) return res.status(500).json({ error: "This plan has no price yet. Please contact us." });
  const months = Number(b.months);
  if (months !== 1 && months !== 12) return res.status(400).json({ error: "Choose 1 month or 12 months." });
  const unit = months === 12 ? yearly : monthly;
  if (!(unit > 0)) return res.status(500).json({ error: "This plan has no price for that period. Please contact us." });
  const amount = unit;
  try {
    const order = await createServiceOrder({
      kind: "hosting",
      customerName: name.slice(0, 190),
      customerEmail: email.slice(0, 190),
      customerPhone: phone.slice(0, 50),
      amount,
      item: {
        plan_id: plan.id,
        slug: plan.slug,
        name: plan.name,
        category: plan.category || "shared",
        price: monthly,
        yearly_price: yearly,
        unit_price: unit,
        period: plan.period || "month",
        months,
        domain,
        notes: String(b.notes || "").trim().slice(0, 500),
      },
    });
    res.json({ ok: true, ref: order.ref, amount, months, plan: plan.name });
  } catch (e: any) {
    res.status(500).json({ error: e?.message || "Could not save your order. Please try again." });
  }
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  const r = await run(
    "INSERT INTO hosting_plans (slug,name,price,period,storage,bandwidth,features,popular,sort_order) VALUES (?,?,?,?,?,?,?,?,?)",
    [b.slug, b.name, b.price || 0, b.period || "month", b.storage || "", b.bandwidth || "", JSON.stringify(b.features || []), b.popular ? 1 : 0, b.sort_order || 0]
  );
  res.json({ id: r.insertId });
});

router.put("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  await run(
    "UPDATE hosting_plans SET slug=?,name=?,price=?,period=?,storage=?,bandwidth=?,features=?,popular=?,sort_order=? WHERE id=?",
    [b.slug, b.name, b.price || 0, b.period || "month", b.storage || "", b.bandwidth || "", JSON.stringify(b.features || []), b.popular ? 1 : 0, b.sort_order || 0, req.params.id]
  );
  res.json({ ok: true });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM hosting_plans WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

export default router;
