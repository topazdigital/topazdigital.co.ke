import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const category = req.query.category as string | undefined;
  const subcategory = req.query.subcategory as string | undefined;
  const featured = req.query.featured as string | undefined;
  const q = req.query.q as string | undefined;
  const page = Number(req.query.page || 1);
  const limit = Math.min(Number(req.query.limit || 24), 100);
  const offset = (page - 1) * limit;
  let sql = "SELECT * FROM products";
  const params: any[] = [];
  const where: string[] = [];
  if (category) { where.push("category = ?"); params.push(category); }
  if (subcategory) { where.push("subcategory = ?"); params.push(subcategory); }
  if (featured === "1") { where.push("featured = 1"); }
  if (q) { where.push("(title LIKE ? OR description LIKE ?)"); params.push(`%${q}%`, `%${q}%`); }
  if (where.length) sql += " WHERE " + where.join(" AND ");
  sql += " ORDER BY id DESC LIMIT ? OFFSET ?";
  params.push(limit, offset);
  const rows = await query(sql, params);
  const countRows = await query<any>(
    "SELECT COUNT(*) c FROM products" + (where.length ? " WHERE " + where.join(" AND ") : ""),
    params.slice(0, params.length - 2)
  );
  res.json({ items: rows, total: Number(countRows[0].c), page, limit });
});

router.get("/:slug", async (req, res) => {
  const rows = await query("SELECT * FROM products WHERE slug = ?", [req.params.slug]);
  if (!rows.length) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  const r = await run(
    "INSERT INTO products (slug,title,category,subcategory,description,price,original_price,image_url,source_url,featured) VALUES (?,?,?,?,?,?,?,?,?,?)",
    [b.slug, b.title, b.category, b.subcategory || "", b.description || "", b.price || 0, b.original_price || 0, b.image_url || "", b.source_url || "", b.featured ? 1 : 0]
  );
  res.json({ id: r.insertId });
});

router.put("/:id", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  await run(
    "UPDATE products SET slug=?,title=?,category=?,subcategory=?,description=?,price=?,original_price=?,image_url=?,source_url=?,featured=? WHERE id=?",
    [b.slug, b.title, b.category, b.subcategory || "", b.description || "", b.price || 0, b.original_price || 0, b.image_url || "", b.source_url || "", b.featured ? 1 : 0, req.params.id]
  );
  res.json({ ok: true });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM products WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

// bulk insert for scraper
router.post("/bulk", authMiddleware, async (req: AuthRequest, res) => {
  const items = req.body?.items || [];
  let inserted = 0;
  for (const b of items) {
    try {
      await run(
        "INSERT INTO products (slug,title,category,subcategory,description,price,original_price,image_url,source_url,featured) VALUES (?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title), price=VALUES(price), original_price=VALUES(original_price), image_url=VALUES(image_url)",
        [b.slug, b.title, b.category, b.subcategory || "", b.description || "", b.price || 0, b.original_price || 0, b.image_url || "", b.source_url || "", b.featured ? 1 : 0]
      );
      inserted++;
    } catch (e) {
      // skip duplicates/errors
    }
  }
  res.json({ inserted });
});

export default router;
