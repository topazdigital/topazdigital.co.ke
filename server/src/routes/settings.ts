import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM settings");
  const obj: Record<string, string> = {};
  for (const r of rows as any[]) obj[r.key] = r.value;
  res.json(obj);
});

router.get("/:key", async (req, res) => {
  const rows = await query("SELECT * FROM settings WHERE `key` = ?", [req.params.key]);
  res.json(rows[0] || null);
});

router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  const b = req.body || {};
  await run(
    "INSERT INTO settings (`key`,`value`) VALUES (?,?) ON DUPLICATE KEY UPDATE `value`=VALUES(`value`)",
    [b.key, b.value]
  );
  res.json({ ok: true });
});

export default router;
