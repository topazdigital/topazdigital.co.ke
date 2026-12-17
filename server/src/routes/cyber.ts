import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const category = req.query.category as string | undefined;
  const featured = req.query.featured as string | undefined;
  const q = req.query.q as string | undefined;
  let sql = "SELECT * FROM cyber_services";
  const params: any[] = [];
  const where: string[] = [];
  if (category) { where.push("category = ?"); params.push(category); }
  if (featured === "1") { where.push("featured = 1"); }
  if (q) { where.push("(title LIKE ? OR short_desc LIKE ?)"); params.push(`%${q}%`, `%${q}%`); }
  if (where.length) sql += " WHERE " + where.join(" AND ");
  sql += " ORDER BY sort_order ASC, id ASC";
  const rows = await query(sql, params);
  res.json(rows);
});

router.get("/:slug", async (req, res) => {
  const rows = await query("SELECT * FROM cyber_services WHERE slug = ?", [req.params.slug]);
  if (!rows.length) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  const r = await run(
    "INSERT INTO cyber_services (slug,title,category,short_desc,description,requirements,price,turnaround,featured,sort_order) VALUES (?,?,?,?,?,?,?,?,?,?)",
    [b.slug, b.title, b.category, b.short_desc || "", b.description || "", b.requirements || "", b.price || 0, b.turnaround || "", b.featured ? 1 : 0, b.sort_order || 0]
  );
  res.json({ id: r.insertId });
});

router.put("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  await run(
    "UPDATE cyber_services SET slug=?,title=?,category=?,short_desc=?,description=?,requirements=?,price=?,turnaround=?,featured=?,sort_order=? WHERE id=?",
    [b.slug, b.title, b.category, b.short_desc || "", b.description || "", b.requirements || "", b.price || 0, b.turnaround || "", b.featured ? 1 : 0, b.sort_order || 0, req.params.id]
  );
  res.json({ ok: true });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM cyber_services WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

export default router;
