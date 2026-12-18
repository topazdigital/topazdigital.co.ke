import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

function slugify(s: string) {
  return String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 180);
}

const CATEGORY_MAP: Record<string, string> = {
  "identity & civil registration": "eCitizen",
  "driving & transport": "NTSA",
  "business & trade": "eCitizen",
  "education": "Education",
  "land & property": "eCitizen",
  "health": "Health",
  "courts & legal": "eCitizen",
  "county services": "County",
  "social services": "eCitizen",
  "environment": "Environment",
  "finance": "Finance",
  "agriculture": "Agriculture",
};

async function fetchHtml(url: string) {
  const r = await fetch(url, { headers: { "User-Agent": "TopazDigitalBot/1.0 (+https://topazdigital.co.ke)" } });
  if (!r.ok) throw new Error(`Fetch failed: ${r.status}`);
  return r.text();
}

function parseEcitizenServices(html: string) {
  // Strip tags but keep newlines
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|h1|h2|h3|h4|h5|h6|li|div|tr|td)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+/g, " ");
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const out: { title: string; category: string }[] = [];
  let currentCategory = "eCitizen";
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const cleaned = line.replace(/[🪪🚗🏢🎓🏡🏥⚖️🗺️🤝🌿💰🌾]/g, "").trim().toLowerCase();
    let j = i + 1;
    while (j < lines.length && !lines[j]) j++;
    const next = lines[j] || "";
    const isHeader = /^\d+\s*service/i.test(next.trim());
    const key = Object.keys(CATEGORY_MAP).find((k) => cleaned === k || cleaned.includes(k));
    if (key && isHeader) {
      currentCategory = CATEGORY_MAP[key];
      continue;
    }
    // detect service name: next non-empty meaningful line contains Apply
    if (/apply/i.test(next) && line.length > 2 && line.length < 120 && !/^\d+\s*services?$/i.test(line) && !/^apply$/i.test(line)) {
      // avoid duplicates
      if (!out.find((o) => o.title.toLowerCase() === line.toLowerCase())) {
        out.push({ title: line, category: currentCategory });
      }
    }
  }
  return out;
}

const router = Router();

router.get("/", async (req, res) => {
  try {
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
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const rows = await query("SELECT * FROM cyber_services WHERE slug = ?", [req.params.slug]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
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

// Admin: import services scraped from eCitizen support centre (or any URL with the same layout)
router.post("/import-ecitizen", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const url = String(req.body?.url || "https://support.ecitizen.go.ke/services").trim();
    const html = await fetchHtml(url);
    const parsed = parseEcitizenServices(html);
    // current max sort_order
    const maxRows = await query("SELECT COALESCE(MAX(sort_order),0) AS m FROM cyber_services");
    let sort = (maxRows[0]?.m || 0) + 1;
    let imported = 0;
    const skipped: string[] = [];
    for (const s of parsed) {
      const slug = slugify(s.title);
      if (!slug) continue;
      const existing = await query("SELECT id FROM cyber_services WHERE slug = ?", [slug]);
      if (existing.length) { skipped.push(slug); continue; }
      await run(
        "INSERT INTO cyber_services (slug,title,category,short_desc,description,requirements,price,turnaround,featured,sort_order) VALUES (?,?,?,?,?,?,?,?,?,?)",
        [slug, s.title, s.category, s.title + " (imported from eCitizen)", "Imported from eCitizen. Review and edit before publishing.", "See eCitizen portal", 200, "Guided", 0, sort++]
      );
      imported++;
    }
    res.json({ imported, total: parsed.length, skipped: skipped.length });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
