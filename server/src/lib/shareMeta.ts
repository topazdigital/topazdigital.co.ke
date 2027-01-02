import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { query } from "../db.js";

// Server-side link preview tags (Open Graph + Twitter) for crawlers that do not run JavaScript,
// such as WhatsApp, Facebook, LinkedIn and Telegram.

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://topazdigital.co.ke";
const DEFAULT_IMAGE = "/images/og/og-default.jpg";
const DEFAULT_TITLE = "Topaz Digital | We Build Digital Success Together in Kenya";
const DEFAULT_DESCRIPTION = "Topaz Digital builds websites, brands and online growth for Kenyan businesses. Web design, SEO, hosting, domains, premium digital products and 60+ cyber services.";

export type PageMeta = {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
  url?: string;
};

const PAGES: Record<string, { title: string; description: string }> = {
  "/": { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  "/services": { title: "Digital Services in Kenya | Web Design, SEO & More | Topaz Digital", description: "Full-service digital agency in Kenya: web design, development, SEO, digital marketing, branding, eCommerce, hosting and domains." },
  "/cyber": { title: "Cyber Services Kenya | KRA, eCitizen, TSC, NTSA | Topaz Digital", description: "Apply for KRA filing, eCitizen, TSC, NTSA, NHIF/SHA, HELB, county and business services online. Fast, accurate and affordable cyber services in Kenya." },
  "/shop": { title: "Shop Themes, Plugins & Scripts | Topaz Digital", description: "Buy premium WordPress themes, plugins, mobile apps, scripts and templates. Instant download, lifetime updates and friendly local support." },
  "/hosting": { title: "Web Hosting in Kenya | Shared, VPS & Cloud Plans | Topaz Digital", description: "Fast, secure and reliable web hosting in Kenya. Shared cPanel hosting, Linux VPS, managed cloud and Kenya VPS plans. Pay month by month or for 12 months by M-Pesa." },
  "/domains": { title: "Domain Registration in Kenya | .co.ke, .com & More | Topaz Digital", description: "Search and register .co.ke, .com, .org, .africa and more with Topaz Digital. Free DNS management, email forwarding and local support." },
  "/work": { title: "Our Work & Proof of Work | Topaz Digital Kenya", description: "See proof of work from Topaz Digital: live websites, brands and digital platforms built for Kenyan businesses. Company profile, skills and real project results." },
  "/about": { title: "About Topaz Digital | Your Digital Growth Partner in Kenya", description: "Learn about Topaz Digital, a Kenyan digital agency helping businesses grow with web design, marketing, hosting and cyber services. Meet our mission and values." },
  "/contact": { title: "Contact Topaz Digital | Call +254 723 744 915", description: "Get in touch with Topaz Digital for web design, SEO, hosting, domains, shop products and Kenyan cyber services. Call, WhatsApp, email or send us a message." },
  "/quote": { title: "Instant Project Estimate | Website Cost Calculator Kenya | Topaz Digital", description: "Estimate the cost of a website, online store, branding or SEO plan in Kenya in seconds. Choose your pages and features to see a price range and timeline." },
  "/reviews": { title: "Client Reviews | Topaz Digital Kenya", description: "Read real reviews from Kenyan businesses and individuals who trusted Topaz Digital with websites, branding, cyber services and digital products. Share your own experience." },
  "/blog": { title: "How-To Guides for Kenya — M-Pesa, eCitizen, NTSA, KRA & More | Topaz Digital", description: "Simple, practical how-to guides for Kenya: M-Pesa statement, eCitizen registration, NTSA inspection booking, driving licence renewal, good conduct, KRA PIN, SHA and more." },
  "/track": { title: "Track Your Application or Order | Topaz Digital", description: "Track the status of your Topaz Digital cyber application, domain or hosting order with your reference number." },
  "/downloads": { title: "Free Downloads — Government Forms, Printer Reset Tools & Agreements | Topaz Digital", description: "Download the P3 form, police abstract, NTSA transfer links, KRA forms, land forms, court forms, WicReset and printer adjustment tools. Official links in one place." },
  "/privacy": { title: "Privacy Policy | Topaz Digital", description: "How Topaz Digital collects, uses and protects your personal information when you use our website, shop and cyber services." },
  "/terms": { title: "Terms of Service | Topaz Digital", description: "The terms that apply when you use the Topaz Digital website, buy from our shop or order web design, hosting and cyber services." },
  "/return-policy": { title: "Return & Refund Policy | Topaz Digital", description: "How returns, fixes and refunds work for digital products bought from the Topaz Digital Shop: themes, plugins, scripts, apps and templates." },
};

const CATEGORY_SHARE: Record<string, string> = {
  "eCitizen": "/images/og/og-blog-ecitizen.jpg",
  "KRA & Tax": "/images/og/og-blog-kra.jpg",
  "NTSA & Vehicles": "/images/og/og-blog-vehicles.jpg",
  "DCI & Police": "/images/og/og-blog-police.jpg",
  "M-Pesa & Money": "/images/og/og-blog-money.jpg",
  "Business": "/images/og/og-blog-business.jpg",
  "Health & SHA": "/images/og/og-blog-health.jpg",
  "Education & Funding": "/images/og/og-blog-education.jpg",
  "Web & Business": "/images/og/og-blog-web.jpg",
  "Domains & Hosting": "/images/og/og-blog-hosting.jpg",
  "TSC & Education": "/images/og/og-blog-tsc.jpg",
};

type GuideMeta = { title: string; description: string; image: string; category: string; date: string };

let guides: Record<string, GuideMeta> = {};
try {
  const file = path.resolve(__dirname, "..", "..", "generated", "meta.json");
  guides = JSON.parse(fs.readFileSync(file, "utf8")).guides || {};
} catch {
  guides = {};
}

const clean = (v: any) => String(v || "").replace(/\s+/g, " ").trim();

function toAbsoluteImage(url?: any): string {
  const raw = clean(url);
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${SITE}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

function productImage(url?: any): string {
  const raw = clean(url);
  const m = raw.match(/\/wp-content\/uploads\/(.+)$/);
  if (m) return `${SITE}/api/img/${m[1]}`;
  return toAbsoluteImage(raw);
}

async function safeQuery(sql: string, params: any[]): Promise<any[]> {
  try {
    return (await query(sql, params)) as any[];
  } catch {
    return [];
  }
}

async function buildMeta(pathname: string): Promise<PageMeta> {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return { title: "Admin | Topaz Digital", description: "Topaz Digital admin.", noindex: true, url: `${SITE}${pathname}` };
  }

  let meta: PageMeta = { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
  const page = PAGES[pathname];
  if (page) meta = { ...page };

  const blogMatch = pathname.match(/^\/blog\/([^/]+)$/);
  const serviceMatch = pathname.match(/^\/services\/([^/]+)$/);
  const cyberMatch = pathname.match(/^\/cyber\/([^/]+)$/);
  const shopMatch = pathname.match(/^\/shop\/([^/]+)$/);

  if (blogMatch) {
    const slug = blogMatch[1];
    const rows = await safeQuery("SELECT title, excerpt, image_url, category FROM blogs WHERE slug = ?", [slug]);
    const row = rows[0];
    if (row && row.title) {
      meta = {
        title: `${clean(row.title)} | Topaz Digital`,
        description: clean(row.excerpt).slice(0, 300) || DEFAULT_DESCRIPTION,
        image: productImage(row.image_url) || CATEGORY_SHARE[row.category] || DEFAULT_IMAGE,
        type: "article",
      };
    } else if (guides[slug]) {
      const g = guides[slug];
      meta = {
        title: `${clean(g.title)} | Topaz Digital`,
        description: clean(g.description).slice(0, 300) || DEFAULT_DESCRIPTION,
        image: g.image || DEFAULT_IMAGE,
        type: "article",
        publishedTime: g.date || undefined,
      };
    }
  } else if (serviceMatch) {
    const rows = await safeQuery("SELECT title, short_desc FROM services WHERE slug = ?", [serviceMatch[1]]);
    if (rows[0]?.title) {
      meta = {
        title: `${clean(rows[0].title)} in Kenya | Topaz Digital`,
        description: clean(rows[0].short_desc).slice(0, 300) || DEFAULT_DESCRIPTION,
        image: DEFAULT_IMAGE,
      };
    }
  } else if (cyberMatch) {
    const rows = await safeQuery("SELECT title, short_desc FROM cyber_services WHERE slug = ?", [cyberMatch[1]]);
    if (rows[0]?.title) {
      const desc = clean(rows[0].short_desc);
      meta = {
        title: `${clean(rows[0].title)} | Cyber Services Kenya | Topaz Digital`,
        description: (desc ? `${desc} ` : "") + "Apply online with Topaz Digital.",
        image: DEFAULT_IMAGE,
      };
    }
  } else if (shopMatch) {
    const rows = await safeQuery("SELECT title, description, image_url FROM products WHERE slug = ?", [shopMatch[1]]);
    if (rows[0]?.title) {
      meta = {
        title: `${clean(rows[0].title)} | Topaz Digital Shop`,
        description: (clean(rows[0].description) || clean(rows[0].title)).slice(0, 160),
        image: productImage(rows[0].image_url) || DEFAULT_IMAGE,
      };
    }
  }

  // Admin SEO overrides (Admin > SEO).
  const seo = await safeQuery("SELECT title, description, og_image FROM seo_pages WHERE path = ?", [pathname]);
  if (seo[0]) {
    if (seo[0].title) meta.title = clean(seo[0].title);
    if (seo[0].description) meta.description = clean(seo[0].description);
    if (seo[0].og_image) meta.image = seo[0].og_image;
  }

  meta.url = `${SITE}${pathname === "/" ? "/" : pathname}`;
  return meta;
}

const cache = new Map<string, { at: number; meta: PageMeta }>();
const CACHE_MS = 30_000;

export function normalizePath(rawPath: string): string {
  let p = String(rawPath || "/").split("?")[0].split("#")[0];
  try {
    p = decodeURIComponent(p);
  } catch {}
  p = p.replace(/\/+$/, "");
  return p || "/";
}

export async function getPageMeta(rawPath: string): Promise<PageMeta> {
  const pathname = normalizePath(rawPath);
  const hit = cache.get(pathname);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.meta;
  const meta = await buildMeta(pathname);
  cache.set(pathname, { at: Date.now(), meta });
  if (cache.size > 500) {
    for (const [k, v] of cache) if (Date.now() - v.at > CACHE_MS) cache.delete(k);
  }
  return meta;
}

const esc = (s: any) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function renderMeta(m: PageMeta): string {
  const img = toAbsoluteImage(m.image || DEFAULT_IMAGE);
  const isOg = /\/images\/og\/[^/]+\.jpg$/i.test(img);
  const tag = (key: string, content: string, attr: "name" | "property" = "name") =>
    `    <meta ${attr}="${key}" content="${esc(content)}" data-rh="true" />`;
  const lines = [
    `    <title data-rh="true">${esc(m.title)}</title>`,
    tag("description", m.description),
    m.noindex ? tag("robots", "noindex, nofollow") : `    <link rel="canonical" href="${esc(m.url)}" data-rh="true" />`,
    tag("og:site_name", "Topaz Digital", "property"),
    tag("og:locale", "en_KE", "property"),
    tag("og:type", m.type || "website", "property"),
    tag("og:title", m.title, "property"),
    tag("og:description", m.description, "property"),
    tag("og:url", m.url || `${SITE}/`, "property"),
    tag("og:image", img, "property"),
    ...(isOg ? [tag("og:image:type", "image/jpeg", "property"), tag("og:image:width", "1200", "property"), tag("og:image:height", "630", "property")] : []),
    tag("og:image:alt", m.title, "property"),
    ...(m.type === "article" && m.publishedTime ? [tag("article:published_time", m.publishedTime, "property")] : []),
    tag("twitter:card", "summary_large_image"),
    tag("twitter:title", m.title),
    tag("twitter:description", m.description),
    tag("twitter:image", img),
    tag("twitter:image:alt", m.title),
  ];
  return lines.join("\n");
}

/** Replace the default head tags in index.html with the tags for this page. */
export function injectMeta(html: string, meta: PageMeta): string {
  let out = html;
  out = out.replace(/<title[^>]*>[\s\S]*?<\/title>\s*/i, "");
  out = out.replace(/<meta\s+(?:name|property)="(?:description|robots|twitter:[^"]+|og:[^"]+|article:[^"]+)"[^>]*?>\s*/gi, "");
  out = out.replace(/<link\s+rel="canonical"[^>]*?>\s*/gi, "");
  return out.replace(/<\/head>/i, `${renderMeta(meta)}\n  </head>`);
}
