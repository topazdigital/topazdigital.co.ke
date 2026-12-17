import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM domain_tlds ORDER BY popular DESC, tld ASC");
  res.json(rows);
});

// domain availability check (mock)
router.get("/check", async (req, res) => {
  const name = String(req.query.name || "").trim().toLowerCase();
  const tld = String(req.query.tld || ".co.ke").trim();
  if (!name) return res.status(400).json({ error: "name required" });
  // mock availability: random-ish but deterministic
  const taken = ["google", "safaricom", "kcb", "equity", "topazdigital"].includes(name);
  res.json({ domain: name + tld, available: !taken, price: taken ? null : 1500 });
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
