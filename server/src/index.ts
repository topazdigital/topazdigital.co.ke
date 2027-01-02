import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import { pool } from "./db.js";

import authRoutes from "./routes/auth.js";
import servicesRoutes from "./routes/services.js";
import cyberRoutes from "./routes/cyber.js";
import productsRoutes from "./routes/products.js";
import { scrapeListingUrl } from "./routes/products.js";
import categoriesRoutes from "./routes/categories.js";
import hostingRoutes from "./routes/hosting.js";
import domainsRoutes from "./routes/domains.js";
import contactRoutes from "./routes/contact.js";
import seoRoutes from "./routes/seo.js";
import adminRoutes from "./routes/admin.js";
import settingsRoutes from "./routes/settings.js";
import ordersRoutes from "./routes/orders.js";
import applicationsRoutes from "./routes/applications.js";
import mpesaRoutes from "./routes/mpesa.js";
import trackRoutes from "./routes/track.js";
import blogsRoutes from "./routes/blogs.js";
import imageRoutes from "./routes/images.js";
import feedRoutes from "./routes/feed.js";
import { getPageMeta, injectMeta } from "./lib/shareMeta.js";
import { adminGate, adminGatePage, adminGateSubmit } from "./middleware/adminGate.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4000);

// The app runs behind Apache on the VPS, so trust one proxy hop.
app.set("trust proxy", 1);

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*", credentials: true }));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Product image cache (before the rate limiter so image grids load freely)
app.use("/api/img", imageRoutes);

// Google Merchant Center product feed (all shop products)
app.use("/feed", feedRoutes);

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
app.use("/api", (req, res, next) => (req.path.startsWith("/img") ? next() : limiter(req, res, next)));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "topaz-digital" }));

// Quick database check. Shows the real MySQL error instead of an empty list.
app.get("/api/health/db", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT DATABASE() AS db, (SELECT COUNT(*) FROM products) AS products");
    res.json({ ok: true, ...(rows as any)[0] });
  } catch (e: any) {
    res.status(500).json({ ok: false, error: e?.message || "DB error" });
  }
});

// Hidden admin entry. A correct key sets a private cookie, then opens the login page.
const gateLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false });
app.get("/admin-access", gateLimiter, adminGatePage);
app.post("/admin-access", gateLimiter, adminGateSubmit);

app.use("/api/auth", authRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/cyber", cyberRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/hosting", hostingRoutes);
app.use("/api/domains", domainsRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/seo", seoRoutes);
app.use("/api/admin", adminGate, adminRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/mpesa", mpesaRoutes);
app.use("/api/track", trackRoutes);
app.use("/api/blogs", blogsRoutes);

// The admin area is private. Without the access cookie, /admin is a plain 404.
app.use("/admin", adminGate);

// Keep admin pages out of search engines
app.use(["/admin", "/admin/login"], (_req, res, next) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  next();
});

// Cache headers for static files served by Node.
// Apache proxies everything here, so .htaccess does not set these.
const CACHE_IMMUTABLE = "public, max-age=31536000, immutable";
const CACHE_MEDIA = "public, max-age=2592000";
function setStaticCache(res: express.Response, filePath: string) {
  const p = filePath.replace(/\\/g, "/");
  if (/\/assets\//.test(p)) res.setHeader("Cache-Control", CACHE_IMMUTABLE);
  else if (/\.(webp|jpe?g|png|gif|svg|ico|woff2?)$/i.test(p)) res.setHeader("Cache-Control", CACHE_MEDIA);
  else if (/\.html?$/i.test(p)) res.setHeader("Cache-Control", "no-cache");
}

// Serve uploaded files
app.use("/uploads", express.static("uploads", { setHeaders: setStaticCache }));
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, "..", "..", "client", "dist");
// index: false sends every page request through the meta-tag injection below.
app.use(express.static(clientDist, { index: false, setHeaders: setStaticCache }));

let indexCache: { at: number; html: string } | null = null;
function indexTemplate(): string {
  const file = path.join(clientDist, "index.html");
  const mtime = fs.statSync(file).mtimeMs;
  if (!indexCache || indexCache.at !== mtime) indexCache = { at: mtime, html: fs.readFileSync(file, "utf8") };
  return indexCache.html;
}

app.get("*", async (req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/uploads")) return next();
  res.setHeader("Cache-Control", "no-cache");
  try {
    // Add title, description and image tags so shared links show a preview.
    const meta = await getPageMeta(req.path);
    res.type("html").send(injectMeta(indexTemplate(), meta));
  } catch (e) {
    console.error("[share-meta]", e);
    res.sendFile(path.join(clientDist, "index.html"), (err) => { if (err) next(); });
  }
});

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

app.listen(PORT, () => {
  console.log(`Topaz Digital API running on port ${PORT}`);
  // Optional automatic product scraping (set AUTO_SCRAPE_URLS="url1,url2"; interval in minutes via AUTO_SCRAPE_INTERVAL_MIN, default 60)
  const urls = (process.env.AUTO_SCRAPE_URLS || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (urls.length) {
    const intervalMin = Math.max(5, Number(process.env.AUTO_SCRAPE_INTERVAL_MIN || 60));
    const run = async () => {
      for (const u of urls) {
        try {
          const r = await scrapeListingUrl(u, 200, 100000);
          console.log(`[auto-scrape] ${u} -> imported ${r.imported}/${r.total}`);
        } catch (e: any) {
          console.error("[auto-scrape] error", u, e?.message);
        }
      }
    };
    // run once shortly after startup, then on interval
    setTimeout(run, 10000);
    setInterval(run, intervalMin * 60 * 1000);
    console.log(`[auto-scrape] scheduled ${urls.length} URL(s) every ${intervalMin} min`);
  }
});

process.on("unhandledRejection", (err) => { console.error("Unhandled rejection:", err); });
process.on("uncaughtException", (err) => { console.error("Uncaught exception:", err); });

export default app;
