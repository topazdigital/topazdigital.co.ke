// Pulls product catalogs from other GPL shops (WooCommerce Store API) and
// merges them into database/seed_products.json.
// Run: node scripts/scrape-more-sources.mjs [host ...]
// Default sources: gpl247.com, gplwppass.com, gpldownload.com
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "database", "seed_products.json");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const SOURCES = args.length ? args : ["gpl247.com", "gplwppass.com", "gpldownload.com"];
const CONCURRENCY = 3;
const RETRIES = 4;
const PER_PAGE = 100;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function decodeHtml(s = "") {
  return String(s)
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

// Key used to detect the same product across shops.
function titleKey(title) {
  return decodeHtml(title).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
}

// Shop plans (not products) that show up in some lists.
function isShopPlan(title) {
  return /^(premium )?lifetime membership$|^(all[- ]access|monthly|yearly|lifetime) (membership|plan|pass)$|membership plan$/i.test(
    String(title || "").trim()
  );
}

function mapCategory(cats) {
  const text = cats.join(" ");
  if (/plugin|addon|add-on|extension/.test(text)) return { category: "wordpress", subcategory: "plugin" };
  if (/game/.test(text)) return { category: "game", subcategory: "" };
  if (/(^|[- ])(app|apps|android|ios|mobile)([- ]|$)/.test(text)) return { category: "app-mobile", subcategory: "" };
  if (/template-kit|elementor-kit|template kit/.test(text)) return { category: "wordpress", subcategory: "theme" };
  if (/script|php|javascript|codecanyon/.test(text)) return { category: "scripts", subcategory: "" };
  if (/shopify|cms|magento|joomla|drupal/.test(text)) return { category: "cms-theme", subcategory: "" };
  if (/html|template/.test(text)) return { category: "html", subcategory: "" };
  if (/theme/.test(text)) return { category: "wordpress", subcategory: "theme" };
  return { category: "wordpress", subcategory: "theme" };
}

function parseProduct(p) {
  const title = decodeHtml(p.name || "");
  if (!title) return null;
  const minor = Math.pow(10, Number(p.prices?.currency_minor_unit ?? 2));
  const price = Number(p.prices?.price) / minor;
  let original = Number(p.prices?.regular_price) / minor;
  if (!Number.isFinite(original) || original < price) original = price;
  if (!Number.isFinite(price) || price <= 0) return null;
  const img = p.images?.[0]?.src || p.images?.[0]?.thumbnail || "";
  if (!img) return null;
  const { category, subcategory } = mapCategory((p.categories || []).map((c) => c.slug));
  const description = decodeHtml(p.short_description || p.description || "").slice(0, 500);
  return {
    slug: slugify(p.slug || title),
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

async function fetchPage(host, page) {
  const url = `https://${host}/?rest_route=/wc/store/v1/products&per_page=${PER_PAGE}&page=${page}&orderby=id&order=asc`;
  let lastErr;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA, "Accept": "application/json", "Accept-Language": "en-US,en;q=0.9" },
        signal: AbortSignal.timeout(45000),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error("unexpected response");
      return {
        data,
        total: Number(res.headers.get("x-wp-total") || 0),
        totalPages: Number(res.headers.get("x-wp-totalpages") || 0),
      };
    } catch (e) {
      lastErr = e;
      if (attempt < RETRIES) await sleep(1500 * (attempt + 1));
    }
  }
  throw lastErr;
}

async function scrapeSource(host) {
  const first = await fetchPage(host, 1);
  const totalPages = first.totalPages || 1;
  const total = first.total || 0;
  console.log(`[${host}] API reports ${total} products on ${totalPages} pages`);
  const pages = new Array(totalPages + 1);
  pages[1] = first.data;
  let nextPage = 2;
  let done = 1;
  async function worker() {
    while (true) {
      const pg = nextPage++;
      if (pg > totalPages) return;
      try {
        const r = await fetchPage(host, pg);
        pages[pg] = r.data;
      } catch (e) {
        console.error(`[${host}] FAILED page ${pg}:`, e.message);
      }
      done++;
      if (done % 20 === 0 || done === totalPages) console.log(`[${host}] fetched ${done}/${totalPages} pages`);
      await sleep(120);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  const raw = pages.slice(1).filter(Boolean).flat();
  console.log(`[${host}] fetched ${raw.length} raw products`);
  const out = [];
  const seen = new Set();
  for (const p of raw) {
    const key = p.permalink || String(p.id);
    if (seen.has(key)) continue;
    seen.add(key);
    const mapped = parseProduct(p);
    if (mapped && !isShopPlan(mapped.title)) out.push(mapped);
  }
  console.log(`[${host}] usable products: ${out.length}`);
  return out;
}

async function main() {
  const all = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : [];
  console.log("Existing products:", all.length);

  const titles = new Set();
  const slugs = new Set();
  for (const p of all) {
    if (p.title) titles.add(titleKey(p.title));
    if (p.slug) slugs.add(p.slug);
  }

  for (const host of SOURCES) {
    const tag = host.replace(/^www\./, "").split(".")[0];
    let products = [];
    try {
      products = await scrapeSource(host);
    } catch (e) {
      console.error(`[${host}] source failed:`, e.message);
      continue;
    }
    let added = 0;
    let dupTitle = 0;
    let dupUrl = 0;
    const existingUrls = new Set(all.map((p) => p.source_url));
    for (const p of products) {
      if (p.source_url && existingUrls.has(p.source_url)) { dupUrl++; continue; }
      const key = titleKey(p.title);
      if (titles.has(key)) { dupTitle++; continue; }
      let slug = p.slug || slugify(p.title);
      const base = slug;
      let n = 1;
      while (slugs.has(slug)) slug = `${base}-${tag}${n > 1 ? "-" + n : ""}`, n++;
      p.slug = slug;
      titles.add(key);
      slugs.add(slug);
      existingUrls.add(p.source_url);
      all.push(p);
      added++;
    }
    console.log(`[${host}] added ${added} | duplicate title ${dupTitle} | duplicate URL ${dupUrl}`);
  }

  fs.writeFileSync(OUT, JSON.stringify(all));
  const counts = {};
  const hosts = {};
  for (const p of all) {
    counts[p.category] = (counts[p.category] || 0) + 1;
    try { const h = new URL(p.source_url).host.replace(/^www\./, ""); hosts[h] = (hosts[h] || 0) + 1; } catch {}
  }
  console.log("Wrote", all.length, "products to", OUT);
  console.log("Categories:", JSON.stringify(counts));
  console.log("Sources:", JSON.stringify(hosts));
}

main().catch((e) => { console.error(e); process.exit(1); });
