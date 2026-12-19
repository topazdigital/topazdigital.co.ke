// Scrapes the full sky-coder.com catalog (themes, plugins, apps, scripts, games, HTML)
// using the public WooCommerce Store API. Saves to database/seed_products.json.
// Run: node scripts/scrape-skycoder.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const SITE = "https://sky-coder.com";
const API = (page, perPage = 100) =>
  `${SITE}/?rest_route=/wc/store/v1/products&per_page=${perPage}&page=${page}`;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "database", "seed_products.json");
const CONCURRENCY = 4;
const RETRIES = 4;

let cookie = "";
let cookieAt = 0;

async function refreshCookie() {
  const res = await fetch(SITE + "/", { headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" }, signal: AbortSignal.timeout(30000) });
  const html = await res.text();
  const m = html.match(/_dgjsc=([a-f0-9]{32}:[0-9]{14})/);
  // Sometimes the site serves pages directly; only set the cookie when a challenge is shown.
  cookie = m ? "_dgjsc=" + m[1] : "";
  cookieAt = Date.now();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchPage(page) {
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      if (!cookie || Date.now() - cookieAt > 20 * 60 * 1000) await refreshCookie();
      const res = await fetch(API(page), {
        headers: { "User-Agent": UA, "Cookie": cookie, "Accept": "application/json", "Accept-Language": "en-US,en;q=0.9" },
        signal: AbortSignal.timeout(60000),
      });
      if (res.status === 403 || res.status === 418) {
        await refreshCookie();
        throw new Error("challenge " + res.status);
      }
      if (!res.ok) throw new Error("HTTP " + res.status);
      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch { throw new Error("not JSON"); }
      if (!Array.isArray(data)) throw new Error("unexpected response");
      return { data, total: Number(res.headers.get("x-wp-total") || 0), totalPages: Number(res.headers.get("x-wp-totalpages") || 0) };
    } catch (e) {
      if (attempt === RETRIES) throw e;
      await sleep(1500 * (attempt + 1));
    }
  }
  throw new Error("unreachable");
}

function decodeHtml(s = "") {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
    .replace(/&ndash;/g, "–").replace(/&mdash;/g, "—").replace(/&rsquo;/g, "'").replace(/&hellip;/g, "…")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 170);
}

function mapCategory(catSlugs) {
  const set = new Set(catSlugs);
  if (set.has("wordpress") || set.has("wordpress-theme") || set.has("wordpress-plugin")) {
    const isPlugin = set.has("wordpress-plugin") || catSlugs.some((s) => s.includes("plugin"));
    return { category: "wordpress", subcategory: isPlugin ? "plugin" : "theme" };
  }
  if (set.has("app-mobile") || set.has("android")) return { category: "app-mobile", subcategory: "" };
  if (set.has("scripts") || set.has("php-scripts") || set.has("javascript")) return { category: "scripts", subcategory: "" };
  if (set.has("game") || set.has("html5-games")) return { category: "game", subcategory: "" };
  if (set.has("html") || set.has("html-templates")) return { category: "html", subcategory: "" };
  if (set.has("cms-theme")) return { category: "cms-theme", subcategory: "" };
  const first = catSlugs[0] || "scripts";
  const fallback = { "native-web": "app-mobile", "ios": "app-mobile", "theme": "cms-theme", "magento": "cms-theme", "graphic-river": "html" };
  return { category: fallback[first] || first, subcategory: "" };
}

function toNumber(v) {
  const n = parseFloat(String(v ?? "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function parseProduct(p, existingSlug) {
  const title = decodeHtml(p.name || "");
  if (!title) return null;
  const cats = (p.categories || []).map((c) => c.slug);
  const { category, subcategory } = mapCategory(cats);
  const minor = Math.pow(10, Number(p.prices?.currency_minor_unit ?? 2));
  const price = toNumber(p.prices?.price) / minor;
  let original = toNumber(p.prices?.regular_price) / minor;
  if (!original || original < price) original = price;
  const rawDesc = p.short_description || p.description || "";
  const description = decodeHtml(rawDesc).slice(0, 500);
  const img = p.images?.[0]?.src || p.images?.[0]?.thumbnail || "";
  return {
    slug: existingSlug || slugify(p.slug || title),
    title: title.slice(0, 250),
    category,
    subcategory,
    description,
    price: Math.round(price * 100) / 100,
    original_price: Math.round(original * 100) / 100,
    image_url: img,
    source_url: p.permalink || "",
    featured: 0,
  };
}

async function main() {
  // Keep existing slugs for products we already had, so links and DB rows stay stable.
  const oldSlugs = new Map();
  if (fs.existsSync(OUT)) {
    try {
      for (const p of JSON.parse(fs.readFileSync(OUT, "utf8"))) if (p.source_url && p.slug) oldSlugs.set(p.source_url, p.slug);
    } catch {}
  }

  await refreshCookie();
  const first = await fetchPage(1);
  const totalPages = first.totalPages || 228;
  const total = first.total || 0;
  console.log(`API reports ${total} products on ${totalPages} pages`);

  const pages = new Array(totalPages + 1);
  pages[1] = first.data;
  let nextPage = 2;
  let done = 1;
  const started = Date.now();

  async function worker() {
    while (true) {
      const pg = nextPage++;
      if (pg > totalPages) return;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const r = await fetchPage(pg);
          pages[pg] = r.data;
          break;
        } catch (e) {
          if (attempt === 2) console.error("FAILED page", pg, e.message);
          await sleep(2000);
        }
      }
      done++;
      if (done % 10 === 0 || done === totalPages) {
        console.log(`fetched ${done}/${totalPages} pages (${((Date.now() - started) / 1000).toFixed(0)}s)`);
      }
      await sleep(120);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const raw = pages.slice(1).flat();
  console.log("Fetched products:", raw.length);

  const seenSource = new Set();
  const slugSeen = new Set();
  const products = [];
  for (const p of raw) {
    const key = p.permalink || String(p.id);
    if (seenSource.has(key)) continue;
    seenSource.add(key);
    const mapped = parseProduct(p, oldSlugs.get(p.permalink));
    if (!mapped) continue;
    let slug = mapped.slug;
    let n = 1;
    const base = slug;
    while (slugSeen.has(slug)) slug = `${base}-${n++}`;
    mapped.slug = slug;
    slugSeen.add(slug);
    products.push(mapped);
  }

  const counts = {};
  for (const p of products) counts[p.category] = (counts[p.category] || 0) + 1;
  const withImages = products.filter((p) => p.image_url).length;
  fs.writeFileSync(OUT, JSON.stringify(products, null, 2));
  console.log("Wrote", products.length, "products to", OUT);
  console.log("Categories:", JSON.stringify(counts));
  console.log("With images:", withImages);
}

main().catch((e) => { console.error(e); process.exit(1); });
