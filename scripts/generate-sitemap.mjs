// Builds client/public/sitemap.xml from the seed data and guide slugs.
// Run with: npm run sitemap (it also runs before npm run build).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), "utf8"));
const base = "https://topazdigital.co.ke";
const today = new Date().toISOString().slice(0, 10);

const services = readJson("client/src/data/services.json");
const cyber = readJson("client/src/data/cyber.json");
const products = readJson("client/src/data/products.json");

const guideFiles = ["client/src/lib/content.ts", "client/src/lib/schoolGuides.ts", "client/src/lib/bestGuides.ts", "client/src/lib/moreBestGuides.ts", "client/src/lib/moreHowGuides.ts", "client/src/lib/moreBestGuides2.ts", "client/src/lib/moreHowGuides2.ts", "client/src/lib/moreBestGuides3.ts", "client/src/lib/moreHowGuides3.ts"];
const blogSlugs = guideFiles.flatMap((rel) => {
  const text = fs.readFileSync(path.join(root, rel), "utf8");
  return [...text.matchAll(/^\s{4}slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
});

const urls = [
  { loc: "/", priority: "1.0", changefreq: "weekly" },
  { loc: "/services", priority: "0.9", changefreq: "weekly" },
  { loc: "/cyber", priority: "0.9", changefreq: "weekly" },
  { loc: "/shop", priority: "0.8", changefreq: "weekly" },
  { loc: "/hosting", priority: "0.8", changefreq: "monthly" },
  { loc: "/domains", priority: "0.8", changefreq: "monthly" },
  { loc: "/work", priority: "0.8", changefreq: "monthly" },
  { loc: "/about", priority: "0.6", changefreq: "monthly" },
  { loc: "/contact", priority: "0.7", changefreq: "monthly" },
  { loc: "/quote", priority: "0.8", changefreq: "monthly" },
  { loc: "/reviews", priority: "0.7", changefreq: "weekly" },
  { loc: "/blog", priority: "0.8", changefreq: "weekly" },
  { loc: "/track", priority: "0.5", changefreq: "monthly" },
  { loc: "/downloads", priority: "0.8", changefreq: "weekly" },
  { loc: "/privacy", priority: "0.3", changefreq: "yearly" },
  { loc: "/terms", priority: "0.3", changefreq: "yearly" },
  { loc: "/return-policy", priority: "0.3", changefreq: "yearly" },
  ...services.map((s) => ({ loc: `/services/${s.slug}`, priority: "0.7", changefreq: "monthly" })),
  ...cyber.map((c) => ({ loc: `/cyber/${c.slug}`, priority: "0.7", changefreq: "monthly" })),
  ...products.map((p) => ({ loc: `/shop/${p.slug}`, priority: "0.6", changefreq: "monthly" })),
  ...blogSlugs.map((slug) => ({ loc: `/blog/${slug}`, priority: "0.7", changefreq: "monthly" })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url>\n    <loc>${base}${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  )
  .join("\n")}
</urlset>
`;

const out = path.join(root, "client/public/sitemap.xml");
fs.writeFileSync(out, xml, "utf8");
console.log(`sitemap.xml written: ${urls.length} URLs (${blogSlugs.length} guides)`);
