import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.post("/", async (req, res) => {
  const b = req.body || {};
  if (!b.name || !b.email || !b.message) return res.status(400).json({ error: "Missing fields" });
  await run(
    "INSERT INTO contact_messages (name,email,phone,subject,message) VALUES (?,?,?,?,?)",
    [b.name, b.email, b.phone || "", b.subject || "", b.message]
  );
  res.json({ ok: true });
});

router.get("/", authMiddleware, async (_req, res) => {
  const rows = await query("SELECT * FROM contact_messages ORDER BY created_at DESC");
  res.json(rows);
});

router.put("/:id/read", authMiddleware, async (req: AuthRequest, res) => {
  await run("UPDATE contact_messages SET read_flag = 1 WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  await run("DELETE FROM contact_messages WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
});

export default router;
