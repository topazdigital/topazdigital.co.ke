import { Router } from "express";
import { run } from "../db.js";

const router = Router();

// Public: record a page visit for the admin stats view.
router.post("/", async (req, res) => {
  const path = String(req.body?.path || "").slice(0, 250) || "/";
  const referrer = String(req.body?.referrer || "").slice(0, 250);
  if (!path.startsWith("/") || path.startsWith("/admin")) return res.json({ ok: true });
  try {
    await run("INSERT INTO visits (path, referrer) VALUES (?,?)", [path, referrer || null]);
  } catch {
    // Never block a page for stats.
  }
  res.json({ ok: true });
});

export default router;
