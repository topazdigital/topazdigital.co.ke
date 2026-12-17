import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM categories ORDER BY sort_order ASC, name ASC");
  res.json(rows);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  const r = await run("INSERT INTO categories (slug,name,parent,sort_order) VALUES (?,?,?,?)", [b.slug, b.name, b.parent || null, b.sort_order || 0]);
  res.json({ id: r.insertId });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM categories WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

export default router;
