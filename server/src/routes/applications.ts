import { Router } from "express";
import { query, run } from "../db.js";

const router = Router();

export const applicationStatuses = ["received", "in_progress", "ready", "collected"];

const makeRef = () => "TZA-" + Math.random().toString(36).slice(2, 8).toUpperCase();

// Public: create a cyber service application and get a tracking reference.
router.post("/", async (req, res) => {
  const b = req.body || {};
  const name = String(b.customer_name || "").trim();
  const phone = String(b.customer_phone || "").trim();
  const service = String(b.service_title || "").trim();
  const slug = String(b.service_slug || "").trim();
  if (!name || !phone || !service) {
    return res.status(400).json({ error: "Name, phone and service are required" });
  }
  let ref = makeRef();
  for (let i = 0; i < 5; i++) {
    const exists = await query<any>("SELECT id FROM applications WHERE ref = ?", [ref]);
    if (!exists.length) break;
    ref = makeRef();
  }
  await run(
    "INSERT INTO applications (ref, service_slug, service_title, customer_name, customer_phone, status, notes) VALUES (?,?,?,?,?,?,?)",
    [ref, slug, service, name, phone, "received", String(b.notes || "").slice(0, 1000)]
  );
  res.json({ ok: true, ref, status: "received" });
});

// Public: check an application status.
router.get("/:ref", async (req, res) => {
  const rows = await query<any>(
    "SELECT ref, service_title, customer_name, status, notes, created_at FROM applications WHERE ref = ?",
    [String(req.params.ref || "").trim().toUpperCase()]
  );
  if (!rows.length) return res.status(404).json({ error: "Reference not found" });
  const a = rows[0];
  res.json({
    ref: a.ref,
    service: a.service_title,
    name: a.customer_name,
    status: a.status,
    note: a.notes || "",
    created_at: a.created_at,
  });
});

export default router;
