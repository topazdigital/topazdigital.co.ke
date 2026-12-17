import fs from "fs";
import path from "path";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const BASE = "https://sky-coder.com";

async function fetchHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "en-US,en;q=0.9" } });
  if (!res.ok) throw new Error(res.status + " " + url);
  return await res.text();
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}

function decodeHtml(s) {
  return s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#8211;/g, "–").replace(/&#8217;/g, "'").replace(/&nbsp;/g, " ");
}

const listingUrls = [
  "https://sky-coder.com/",
  "https://sky-coder.com/product-category/wordpress/",
  "https://sky-coder.com/product-category/wordpress/wordpress-theme/",
  "https://sky-coder.com/product-category/wordpress/wordpress-plugin/",
  "https://sky-coder.com/product-category/app-mobile/",
  "https://sky-coder.com/product-category/app-mobile/android/",
  "https://sky-coder.com/product-category/scripts/",
  "https://sky-coder.com/product-category/scripts/php-scripts/",
  "https://sky-coder.com/product-category/html/",
  "https://sky-coder.com/product-category/cms-theme/",
];

async function collectProductUrls() {
  const urls = new Set();
  for (const u of listingUrls) {
    try {
      const html = await fetchHtml(u);
      const re = /href="(https:\/\/sky-coder\.com\/product\/[^"]+)"/g;
      let m;
      while ((m = re.exec(html)) !== null) urls.add(m[1]);
      console.log(u, "-> total", urls.size);
    } catch (e) {
      console.error("FAIL listing", u, e.message);
    }
    await new Promise(r => setTimeout(r, 400));
  }
  return [...urls];
}

const CAT_MAP = {
  "wordpress": "wordpress",
  "app-mobile": "app-mobile",
  "scripts": "scripts",
  "html": "html",
  "cms-theme": "cms-theme",
  "game": "game",
};

function parseProduct(html, url) {
  const titleMatch = html.match(/<h1[^>]*class="product_title[^"]*"[^>]*>([\s\S]*?)<\/h1>/);
  const title = titleMatch ? decodeHtml(titleMatch[1].replace(/<[^>]+>/g, "").trim()) : "";
  const ogImg = html.match(/property="og:image" content="([^"]+)"/);
  const image = ogImg ? ogImg[1] : "";
  const ogDesc = html.match(/property="og:description" content="([^"]*)"/);
  const metaDesc = html.match(/name="description" content="([^"]*)"/);
  const description = decodeHtml((ogDesc?.[1] || metaDesc?.[1] || "").trim());

  // category from rel="tag" product-category links
  const tagLinks = [...html.matchAll(/href="https:\/\/sky-coder\.com\/product-category\/([^"]+)"[^>]*rel="tag"/g)].map(m => m[1].replace(/\/$/, ""));
  // fallback: rel tag may come before href
  if (!tagLinks.length) {
    const alt = [...html.matchAll(/rel="tag"[^>]*href="https:\/\/sky-coder\.com\/product-category\/([^"]+)"/g)].map(m => m[1].replace(/\/$/, ""));
    tagLinks.push(...alt);
  }
  let category = "scripts";
  let subcategory = "";
  if (tagLinks.length) {
    const top = tagLinks[0].split("/")[0];
    category = CAT_MAP[top] || top;
    if (category === "wordpress") {
      const spec = tagLinks[tagLinks.length - 1];
      if (spec.includes("plugin")) subcategory = "plugin";
      else subcategory = "theme";
    }
  }

  // prices
  const delMatch = html.match(/<del[^>]*>[\s\S]*?&#36;<\/span>([\d.,]+)[\s\S]*?<\/del>/);
  const insMatch = html.match(/<ins[^>]*>[\s\S]*?&#36;<\/span>([\d.,]+)[\s\S]*?<\/ins>/);
  const original = delMatch ? parseFloat(delMatch[1].replace(/,/g, "")) : 0;
  let current = insMatch ? parseFloat(insMatch[1].replace(/,/g, "")) : 0;
  if (!current) {
    const metaPrice = html.match(/property="product:price:amount" content="([\d.,]+)"/);
    current = metaPrice ? parseFloat(metaPrice[1].replace(/,/g, "")) : 0;
  }
  if (!original) {
    // no sale; original = current
  }

  if (!title) return null;
  return {
    slug: slugify(title),
    title,
    category,
    subcategory,
    description: description.slice(0, 500),
    price: current,
    original_price: original || current,
    image_url: image,
    source_url: url,
    featured: 0,
  };
}

async function main() {
  const urls = await collectProductUrls();
  console.log("Total unique product urls:", urls.length);
  const target = urls.slice(0, 90);
  const products = [];
  for (let i = 0; i < target.length; i++) {
    const u = target[i];
    try {
      const html = await fetchHtml(u);
      const p = parseProduct(html, u);
      if (p) products.push(p);
      console.log(i + 1, "/", target.length, p ? p.title.slice(0, 50) + " | " + p.category + " $" + p.price : "SKIP");
    } catch (e) {
      console.error("ERR", u, e.message);
    }
    await new Promise(r => setTimeout(r, 300));
  }
  const seen = new Set();
  const unique = products.filter(p => {
    if (seen.has(p.title)) return false;
    seen.add(p.title);
    return true;
  });
  // dedupe slugs
  const slugSeen = new Set();
  for (const p of unique) {
    let s = p.slug;
    let n = 1;
    while (slugSeen.has(s)) { s = p.slug + "-" + n++; }
    p.slug = s;
    slugSeen.add(s);
  }
  const out = path.join(process.cwd(), "..", "database", "seed_products.json");
  fs.writeFileSync(out, JSON.stringify(unique, null, 2));
  console.log("Wrote", unique.length, "products to", out);
}

main().catch(e => { console.error(e); process.exit(1); });
