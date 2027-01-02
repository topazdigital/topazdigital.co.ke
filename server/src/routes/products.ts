import { Router } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

// In-memory copy of the scraped catalog. Used only when the database has no
// products (for example before seeding), so the shop always shows the full list.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
let catalogCache: any[] | null = null;
function loadCatalog(): any[] {
  if (catalogCache) return catalogCache;
  const candidates = [
    path.resolve(process.cwd(), "database", "seed_products.json"),
    path.resolve(process.cwd(), "..", "database", "seed_products.json"),
    path.resolve(__dirname, "..", "..", "..", "database", "seed_products.json"),
  ];
  catalogCache = [];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) {
        catalogCache = JSON.parse(fs.readFileSync(p, "utf8"));
        break;
      }
    } catch (e: any) {
      console.error("Catalog load error:", e?.message || e);
    }
  }
  return catalogCache!;
}
// Never expose where a product was sourced from.
function publicProduct(p: any) {
  if (!p) return p;
  const copy = { ...p };
  delete copy.source_url;
  if (typeof copy.image_url === "string") {
    const m = copy.image_url.match(/^(?:https?:)?\/\/([^/]+)\/wp-content\/uploads\/(.+)$/);
    if (m) copy.image_url = `/api/img/${m[1].toLowerCase()}/${m[2]}`;
    else {
      const rel = copy.image_url.match(/\/wp-content\/uploads\/(.+)$/);
      if (rel) copy.image_url = `/api/img/${rel[1]}`;
    }
  }
  return copy;
}
function catalogCounts(items: any[]) {
  const counts: Record<string, number> = {};
  for (const p of items) counts[p.category] = (counts[p.category] || 0) + 1;
  return counts;
}
function catalogList(opts: { category?: string; subcategory?: string; featured?: string; q?: string; page: number; limit: number }) {
  const all = loadCatalog();
  const needle = opts.q ? String(opts.q).toLowerCase() : "";
  const filtered = all
    .filter((p: any) => {
      if (opts.category && p.category !== opts.category) return false;
      if (opts.subcategory && p.subcategory !== opts.subcategory) return false;
      if (opts.featured === "1" && !p.featured) return false;
      if (needle && !`${p.title || ""} ${p.description || ""}`.toLowerCase().includes(needle)) return false;
      return true;
    })
    .reverse();
  const offset = (opts.page - 1) * opts.limit;
  return {
    items: filtered.slice(offset, offset + opts.limit).map(publicProduct),
    total: filtered.length,
    page: opts.page,
    limit: opts.limit,
    counts: catalogCounts(all),
  };
}

function slugify(s: string) {
  return String(s || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 180);
}
function stripTags(s: string) {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function decodeHtml(s: string) {
  return s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#8211;/g, "–").replace(/&#8217;/g, "'").replace(/&nbsp;/g, " ");
}
async function fetchHtml(url: string) {
  const r = await fetch(url, { headers: { "User-Agent": "TopazDigitalBot/1.0" } });
  if (!r.ok) throw new Error(`Fetch failed: ${r.status}`);
  return r.text();
}
function getMeta(html: string, key: string) {
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, "i"),
  ];
  for (const p of patterns) { const m = html.match(p); if (m) return m[1].trim(); }
  return "";
}
function parseProduct(html: string, url: string) {
  const title = decodeHtml(getMeta(html, "og:title") || (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() || ""));
  const image = getMeta(html, "og:image");
  const description = decodeHtml(getMeta(html, "og:description") || getMeta(html, "description")).slice(0, 500);
  let price = 0;
  const mp = html.match(/property="product:price:amount" content="([\d.,]+)"/i);
  if (mp) price = parseFloat(mp[1].replace(/,/g, ""));
  if (!price) {
    const m2 = html.match(/class="price"[^>]*>[\s\S]*?([\d.,]+)/i);
    if (m2) price = parseFloat(m2[1].replace(/,/g, ""));
  }
  let original = price;
  const del = html.match(/<del[^>]*>[\s\S]*?([\d.,]+)[\s\S]*?<\/del>/i);
  if (del) original = parseFloat(del[1].replace(/,/g, ""));
  const tagLinks = [...html.matchAll(/href="[^"]*product-category\/([^"/]+)"/g)].map((m) => m[1]);
  let category = "scripts";
  let subcategory = "";
  if (tagLinks.length) {
    const top = tagLinks[0];
    if (/wordpress/i.test(top)) { category = "wordpress"; subcategory = /plugin/i.test(html) ? "plugin" : "theme"; }
    else if (/app/i.test(top)) category = "app-mobile";
    else if (/script/i.test(top)) category = "scripts";
    else if (/html/i.test(top)) category = "html";
    else if (/cms/i.test(top)) category = "cms-theme";
    else category = top;
  }
  if (!title) return null;
  return { slug: slugify(title), title, category, subcategory, description, price, original_price: original || price, image_url: image, source_url: url, featured: 0 };
}

const router = Router();

router.get("/", async (req, res) => {
  try {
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
    const countRows = await query(
      "SELECT COUNT(*) c FROM products" + (where.length ? " WHERE " + where.join(" AND ") : ""),
      params.slice(0, params.length - 2)
    );
    const dbTotal = countRows.length ? Number(countRows[0]?.c || 0) : null;
    if (dbTotal === null || (dbTotal === 0 && !category && !subcategory && !q && featured !== "1")) {
      return res.json(catalogList({ category, subcategory, featured, q, page, limit }));
    }
    const countByCat = await query("SELECT category, COUNT(*) c FROM products GROUP BY category");
    const counts: Record<string, number> = {};
    for (const r of countByCat) counts[r.category] = Number(r?.c || 0);
    res.json({ items: rows.map(publicProduct), total: dbTotal, page, limit, counts });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const rows = await query("SELECT * FROM products WHERE slug = ?", [req.params.slug]);
    if (rows.length) return res.json(publicProduct(rows[0]));
    const fallback = loadCatalog().find((p: any) => p.slug === req.params.slug);
    if (!fallback) return res.status(404).json({ error: "Not found" });
    res.json(publicProduct(fallback));
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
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

// Admin: scrape a listing page for product links and import them
function collectProductLinks(html: string, base: string) {
  const set = new Set<string>();
  const re = /href="(https?:\/\/[^"']+\/product\/[^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) set.add(m[1]);
  const relRe = /href="(\/product\/[^"]+)"/g;
  while ((m = relRe.exec(html)) !== null) {
    try { set.add(new URL(m[1], base).href); } catch {}
  }
  return set;
}
function findNextPage(html: string, base: string): string | null {
  // rel="next"
  const rel = html.match(/<a[^>]+rel=["']next["'][^>]+href=["']([^"']+)["']/i) || html.match(/<a[^>]+href=["']([^"']+)["'][^>]+rel=["']next["']/i);
  if (rel) { try { return new URL(rel[1], base).href; } catch {} }
  // link rel next
  const lr = html.match(/<link[^>]+rel=["']next["'][^>]+href=["']([^"']+)["']/i);
  if (lr) { try { return new URL(lr[1], base).href; } catch {} }
  // "Next" text link
  const nx = html.match(/<a[^>]*href=["']([^"']+)["'][^>]*>\s*(?:Next|»|&raquo;|Next page)\s*<\/a>/i);
  if (nx) { try { return new URL(nx[1], base).href; } catch {} }
  // ?page=N or /page/N/
  const pm = base.match(/\/page\/(\d+)\/?/);
  if (pm) {
    const n = Number(pm[1]) + 1;
    return base.replace(/\/page\/\d+\/?/, `/page/${n}/`);
  }
  return null;
}

export async function scrapeListingUrl(startUrl: string, maxPages = 200, maxProducts = 100000) {
  maxPages = Math.min(maxPages, 1000);
  maxProducts = Math.min(maxProducts, 1000000);
  let current: string | null = startUrl;
  const allLinks = new Set<string>();
  let pages = 0;
  while (current && pages < maxPages && allLinks.size < maxProducts) {
    let html: string;
    try { html = await fetchHtml(current); } catch (e: any) { break; }
    const links = collectProductLinks(html, current);
    for (const l of links) { if (allLinks.size < maxProducts) allLinks.add(l); }
    pages++;
    const next = findNextPage(html, current);
    if (!next || next === current) break;
    current = next;
    await new Promise((r) => setTimeout(r, 300));
  }
  const links = [...allLinks];
  let imported = 0;
  const errors: string[] = [];
  for (const l of links) {
    try {
      const ph = await fetchHtml(l);
      const p = parseProduct(ph, l);
      if (!p) continue;
      await run(
        "INSERT INTO products (slug,title,category,subcategory,description,price,original_price,image_url,source_url,featured) VALUES (?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title), price=VALUES(price), original_price=VALUES(original_price), image_url=VALUES(image_url)",
        [p.slug, p.title, p.category, p.subcategory || "", p.description || "", p.price || 0, p.original_price || 0, p.image_url || "", p.source_url || "", p.featured ? 1 : 0]
      );
      imported++;
    } catch (e: any) {
      errors.push(l + ": " + e.message);
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  return { imported, total: links.length, pages, errors: errors.slice(0, 20) };
}

router.post("/scrape-listing", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const startUrl = String(req.body?.url || "").trim();
    if (!startUrl) return res.status(400).json({ error: "URL required" });
    const maxPages = Number(req.body?.maxPages || 200);
    const maxProducts = Number(req.body?.maxProducts || 100000);
    const result = await scrapeListingUrl(startUrl, maxPages, maxProducts);
    res.json(result);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
