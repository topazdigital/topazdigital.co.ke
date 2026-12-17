import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const path = req.query.path as string | undefined;
  if (path) {
    const rows = await query("SELECT * FROM seo_pages WHERE path = ?", [path]);
    return res.json(rows[0] || null);
  }
  const rows = await query("SELECT * FROM seo_pages ORDER BY path ASC");
  res.json(rows);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  await run(
    "INSERT INTO seo_pages (path,title,description,keywords,og_image) VALUES (?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description), keywords=VALUES(keywords), og_image=VALUES(og_image)",
    [b.path, b.title || "", b.description || "", b.keywords || "", b.og_image || ""]
  );
  res.json({ ok: true });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM seo_pages WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

export default router;
