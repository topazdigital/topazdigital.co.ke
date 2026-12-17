import { Router } from "express";
import bcrypt from "bcryptjs";
import { query, run } from "../db.js";
import { signToken } from "../middleware/auth.js";

const router = Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });
  const rows = await query<any>("SELECT * FROM admins WHERE email = ?", [email]);
  if (!rows.length) return res.status(401).json({ error: "Invalid credentials" });
  const admin = rows[0];
  const ok = await bcrypt.compare(password, admin.password_hash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = signToken({ id: admin.id, email: admin.email, name: admin.name });
  res.json({ token, admin: { id: admin.id, email: admin.email, name: admin.name } });
});

router.post("/register", async (req, res) => {
  // Only allow if no admins exist (bootstrap) OR via admin token
  const count = await query<any>("SELECT COUNT(*) c FROM admins");
  if (Number(count[0].c) > 0) {
    // require auth handled separately; for simplicity block public registration after first admin
    return res.status(403).json({ error: "Registration disabled" });
  }
  const { email, password, name } = req.body || {};
  if (!email || !password || !name) return res.status(400).json({ error: "Missing fields" });
  const hash = await bcrypt.hash(password, 10);
  const r = await run("INSERT INTO admins (email, password_hash, name) VALUES (?,?,?)", [email, hash, name]);
  const token = signToken({ id: r.insertId, email, name });
  res.json({ token, admin: { id: r.insertId, email, name } });
});

router.get("/me", async (req, res) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "Unauthorized" });
  res.json({ ok: true });
});

export default router;
