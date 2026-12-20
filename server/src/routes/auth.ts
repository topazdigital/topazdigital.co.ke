import { Router } from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import { query, run } from "../db.js";
import { signToken, authMiddleware, AuthRequest } from "../middleware/auth.js";
import { adminGate, adminGateLogout } from "../middleware/adminGate.js";

const router = Router();

// Slow down password guessing: 10 failed attempts per IP in 15 minutes.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Try again in 15 minutes." },
});

router.post("/login", adminGate, loginLimiter, async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });
  const rows = await query("SELECT * FROM admins WHERE email = ?", [email]);
  if (!rows.length) return res.status(401).json({ error: "Invalid credentials" });
  const admin = rows[0];
  const ok = await bcrypt.compare(password, admin.password_hash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });
  const token = signToken({ id: admin.id, email: admin.email, name: admin.name });
  res.json({ token, admin: { id: admin.id, email: admin.email, name: admin.name } });
});

router.post("/register", adminGate, async (req, res) => {
  // Only allow if no admins exist (bootstrap) OR via admin token
  const count = await query("SELECT COUNT(*) c FROM admins");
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

router.post("/logout", adminGateLogout);

router.post("/change-password", authMiddleware, async (req: AuthRequest, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: "Enter your current password and a new password" });
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ error: "New password must be at least 8 characters" });
  }
  if (String(newPassword) === String(currentPassword)) {
    return res.status(400).json({ error: "New password must be different from the current password" });
  }
  const rows = await query("SELECT * FROM admins WHERE id = ?", [req.admin?.id]);
  if (!rows.length) return res.status(404).json({ error: "Admin not found" });
  const ok = await bcrypt.compare(String(currentPassword), rows[0].password_hash);
  if (!ok) return res.status(400).json({ error: "Current password is not correct" });
  const hash = await bcrypt.hash(String(newPassword), 10);
  await run("UPDATE admins SET password_hash = ? WHERE id = ?", [hash, rows[0].id]);
  res.json({ ok: true });
});

router.get("/me", adminGate, authMiddleware, async (req: AuthRequest, res) => {
  res.json({ ok: true, admin: req.admin });
});

export default router;
