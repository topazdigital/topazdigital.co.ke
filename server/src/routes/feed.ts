import { Router } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "../db.js";
import { buildMerchantFeedXml, FeedProduct } from "../lib/merchantFeed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = Router();

// Cache the feed in memory so Google's fetch does not hit the database every time.
const CACHE_MS = 30 * 60 * 1000;
let cache: { at: number; xml: string } | null = null;
let building: Promise<string> | null = null;

function seedCatalog(): FeedProduct[] {
  const candidates = [
    path.resolve(process.cwd(), "database", "seed_products.json"),
    path.resolve(process.cwd(), "..", "database", "seed_products.json"),
    path.resolve(__dirname, "..", "..", "..", "database", "seed_products.json"),
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, "utf8"));
    } catch (e: any) {
      console.error("[feed] seed load error:", e?.message || e);
    }
  }
  return [];
}

async function loadProducts(): Promise<FeedProduct[]> {
  try {
    const [rows] = await pool.query(
      "SELECT id, slug, title, description, price, original_price, image_url, category, subcategory, featured FROM products ORDER BY id DESC"
    );
    const list = rows as FeedProduct[];
    if (list.length) return list;
  } catch (e: any) {
    console.error("[feed] DB error:", e?.message || e);
  }
  return seedCatalog();
}

async function getFeedXml(): Promise<string> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.xml;
  if (!building) {
    building = (async () => {
      const products = await loadProducts();
      const { xml, count, skipped } = buildMerchantFeedXml(products);
      console.log(`[feed] built google-merchant.xml: ${count} items, ${skipped} skipped`);
      cache = { at: Date.now(), xml };
      return xml;
    })().finally(() => {
      building = null;
    });
  }
  return building;
}

router.get("/google-merchant.xml", async (_req, res) => {
  try {
    const xml = await getFeedXml();
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=1800");
    res.send(xml);
  } catch (e: any) {
    console.error("[feed] error:", e?.message || e);
    res.status(500).type("text/plain").send("Feed error");
  }
});

export default router;
