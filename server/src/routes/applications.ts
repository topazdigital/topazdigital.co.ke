import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { query, run } from "../db.js";
import { compressImageFile } from "../lib/images.js";

const router = Router();

export const applicationStatuses = ["received", "in_progress", "ready", "collected"];

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(__dirname, "..", "..", "uploads", "applications");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    const base = path.basename(file.originalname || "file", ext).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40);
    cb(null, `${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${base}${ext}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024, files: 20 } });

const makeRef = () => "TZA-" + Math.random().toString(36).slice(2, 8).toUpperCase();

// Public: create a cyber service application and get a tracking reference.
router.post("/", (req, res, next) => {
  if (req.is("multipart/form-data")) {
    upload.any()(req, res, next);
  } else {
    next();
  }
}, async (req, res) => {
  const b = req.body || {};
  const name = String(b.customer_name || b.full_name || "").trim();
  const phone = String(b.customer_phone || b.phone || "").trim();
  const email = String(b.customer_email || b.email || "").trim();
  const service = String(b.service_title || b.service || "").trim();
  const slug = String(b.service_slug || b.slug || "").trim();
  if (!name || !phone || !service) {
    return res.status(400).json({ error: "Name, phone and service are required" });
  }

  // Collect all text fields as details (excluding internal-ish duplicates is fine; keep all).
  const details: Record<string, any> = { ...b };

  // Collect uploaded files.
  const files: { field: string; name: string; path: string; size: number }[] = [];
  const uploaded = (req as any).files as Express.Multer.File[] | undefined;
  if (Array.isArray(uploaded)) {
    for (const f of uploaded) {
      // Shrink uploaded photos and scans so they load fast.
      await compressImageFile(f.path, { max: 1600, quality: 78 });
      let size = f.size;
      try { size = fs.statSync(f.path).size; } catch {}
      files.push({
        field: f.fieldname,
        name: f.originalname,
        path: `/uploads/applications/${f.filename}`,
        size,
      });
    }
  }

  let ref = makeRef();
  for (let i = 0; i < 5; i++) {
    const exists = await query("SELECT id FROM applications WHERE ref = ?", [ref]);
    if (!exists.length) break;
    ref = makeRef();
  }
  await run(
    "INSERT INTO applications (ref, service_slug, service_title, customer_name, customer_phone, customer_email, status, notes, details, files) VALUES (?,?,?,?,?,?,?,?,?,?)",
    [ref, slug, service, name, phone, email, "received", String(b.notes || "").slice(0, 1000), JSON.stringify(details), JSON.stringify(files)]
  );
  res.json({ ok: true, ref, status: "received", files });
});

// Public: check an application status.
router.get("/:ref", async (req, res) => {
  const rows = await query(
    "SELECT ref, service_title, customer_name, status, notes, details, files, created_at FROM applications WHERE ref = ?",
    [String(req.params.ref || "").trim().toUpperCase()]
  );
  if (!rows.length) return res.status(404).json({ error: "Reference not found" });
  const a = rows[0];
  let details = null;
  let files = [];
  try { details = a.details ? JSON.parse(a.details) : null; } catch {}
  try { files = a.files ? JSON.parse(a.files) : []; } catch {}
  res.json({
    ref: a.ref,
    service: a.service_title,
    name: a.customer_name,
    status: a.status,
    note: a.notes || "",
    details,
    files,
    created_at: a.created_at,
  });
});

export default router;