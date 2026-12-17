import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM hosting_plans ORDER BY sort_order ASC, id ASC");
  res.json(rows);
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
