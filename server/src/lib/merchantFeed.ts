// Builds a Google Merchant Center product feed (RSS 2.0 + g: namespace)
// from the shop products. Used at /feed/google-merchant.xml.

import crypto from "crypto";

export const FEED_SITE = "https://topazdigital.co.ke";

export type FeedProduct = {
  id?: number | string;
  slug?: string;
  title?: string;
  description?: string;
  price?: number | string;
  original_price?: number | string;
  image_url?: string;
  category?: string;
  subcategory?: string;
  featured?: number | string;
};

const CATEGORY_NAMES: Record<string, string> = {
  wordpress: "WordPress",
  "app-mobile": "Mobile Apps",
  scripts: "Scripts",
  html: "HTML Templates",
  "cms-theme": "CMS Themes",
  game: "Games",
  "source-code": "Source Code",
};

function xmlEscape(value: string): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function cleanText(value: unknown, max: number): string {
  const text = decodeEntities(String(value ?? ""))
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;
}

function absoluteImage(url: unknown): string {
  const raw = String(url ?? "").trim();
  if (!raw) return "";
  // Product images are served from our own domain, same rule as the shop page.
  const abs = raw.match(/^(?:https?:)?\/\/([^/]+)\/wp-content\/uploads\/(.+)$/);
  if (abs) return `${FEED_SITE}/api/img/${abs[1].toLowerCase()}/${abs[2]}`;
  const rel = raw.match(/\/wp-content\/uploads\/(.+)$/);
  if (rel) return `${FEED_SITE}/api/img/${rel[1]}`;
  if (raw.startsWith("/")) return FEED_SITE + raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  return "";
}

function productType(p: FeedProduct): string {
  const cat = CATEGORY_NAMES[String(p.category || "").toLowerCase()] || cleanText(p.category, 60);
  const sub = cleanText(p.subcategory, 60);
  return [cat, sub ? sub.charAt(0).toUpperCase() + sub.slice(1) : ""].filter(Boolean).join(" > ").slice(0, 750);
}

export function buildMerchantFeedXml(products: FeedProduct[]): { xml: string; count: number; skipped: number } {
  const items: string[] = [];
  let skipped = 0;

  for (const p of products) {
    const slug = String(p.slug ?? "").trim();
    const title = cleanText(p.title, 150);
    const price = Number(p.price);
    const image = absoluteImage(p.image_url);
    if (!slug || !title || !Number.isFinite(price) || price <= 0 || !image) {
      skipped++;
      continue;
    }

    const descRaw = cleanText(p.description, 5000);
    const description =
      descRaw.length >= 60
        ? descRaw
        : cleanText(`${title}. ${descRaw || "Digital product from the Topaz Digital Shop. Instant download after payment."}`, 5000);

    // Google ids must be unique and at most 50 characters.
    const id =
      p.id !== undefined && p.id !== null && String(p.id) !== ""
        ? String(p.id)
        : "s" + crypto.createHash("sha1").update(slug).digest("hex").slice(0, 24);
    const link = `${FEED_SITE}/shop/${encodeURIComponent(slug)}`;
    const type = productType(p);

    items.push(
      [
        "    <item>",
        `      <g:id>${xmlEscape(id)}</g:id>`,
        `      <g:title>${xmlEscape(title)}</g:title>`,
        `      <g:description>${xmlEscape(description)}</g:description>`,
        `      <g:link>${xmlEscape(link)}</g:link>`,
        `      <g:image_link>${xmlEscape(image)}</g:image_link>`,
        `      <g:price>${price.toFixed(2)} USD</g:price>`,
        "      <g:availability>in_stock</g:availability>",
        "      <g:condition>new</g:condition>",
        "      <g:brand>Topaz Digital</g:brand>",
        "      <g:identifier_exists>no</g:identifier_exists>",
        type ? `      <g:product_type>${xmlEscape(type)}</g:product_type>` : "",
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n")
    );
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n` +
    `  <channel>\n` +
    `    <title>Topaz Digital Shop</title>\n` +
    `    <link>${FEED_SITE}/shop</link>\n` +
    `    <description>Digital products from the Topaz Digital Shop: WordPress themes and plugins, mobile apps, scripts and templates.</description>\n` +
    items.join("\n") +
    (items.length ? "\n" : "") +
    `  </channel>\n` +
    `</rss>\n`;

  return { xml, count: items.length, skipped };
}
