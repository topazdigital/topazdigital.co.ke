import { Router } from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { compressImageBuffer } from "../lib/images.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = path.resolve(__dirname, "..", "..", "uploads", "products");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const inflight = new Map<string, Promise<Buffer>>();

// Hosts allowed in the /api/img/<host>/<path> image cache.
const ALLOWED_SOURCE_HOSTS = new Set([
  "sky-coder.com",
  "www.sky-coder.com",
  "gpl247.com",
  "www.gpl247.com",
  "gplwppass.com",
  "www.gplwppass.com",
  "gpldownload.com",
  "www.gpldownload.com",
]);

const router = Router();

function upstreamUrl(relPath: string): URL | null {
  const clean = String(relPath || "").replace(/^\/+/, "");
  if (!clean || clean.includes("..") || !/^[A-Za-z0-9_\-./]+$/.test(clean)) return null;
  if (!/\.(jpe?g|png|webp|gif|avif)$/i.test(clean)) return null;
  // New form: /api/img/<source-host>/<path> for products from other shops.
  const parts = clean.split("/");
  if (parts.length > 1 && parts[0].includes(".")) {
    const host = parts.shift()!.toLowerCase();
    if (!ALLOWED_SOURCE_HOSTS.has(host)) return null;
    return new URL(`https://${host}/wp-content/uploads/${parts.join("/")}`);
  }
  return new URL("https://sky-coder.com/wp-content/uploads/" + clean);
}

async function serveImage(u: URL, res: any) {
  const extMatch = u.pathname.match(/\.(jpe?g|png|webp|gif|avif)$/i);
  const ext = (extMatch ? extMatch[1] : "jpg").toLowerCase().replace("jpeg", "jpg");
  const hash = crypto.createHash("sha1").update(u.href).digest("hex");
  const file = path.join(CACHE_DIR, `${hash}.${ext}`);

  if (fs.existsSync(file)) {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    return res.sendFile(file);
  }

  let pending = inflight.get(hash);
  if (!pending) {
    pending = (async () => {
      const r = await fetch(u.href, { headers: { "User-Agent": UA, "Accept": "image/avif,image/webp,image/png,image/jpeg,*/*" }, signal: AbortSignal.timeout(25000) });
      if (!r.ok) throw new Error("Upstream HTTP " + r.status);
      const type = r.headers.get("content-type") || "";
      if (!type.startsWith("image/")) throw new Error("Not an image");
      let buf: Buffer = Buffer.from(await r.arrayBuffer());
      if (buf.length < 200 || buf.length > 15 * 1024 * 1024) throw new Error("Bad image size");
      // Resize and compress new cached product images before saving.
      if (ext !== "gif" && ext !== "avif") buf = await compressImageBuffer(buf, `.${ext}`, { max: 1200, quality: 78 });
      fs.mkdirSync(CACHE_DIR, { recursive: true });
      fs.writeFileSync(file, buf);
      return buf;
    })().finally(() => inflight.delete(hash));
    inflight.set(hash, pending);
  }
  const buf = await pending;
  res.setHeader("Content-Type", `image/${ext === "jpg" ? "jpeg" : ext}`);
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.send(buf);
}

// /api/img/2024/08/file.jpg
router.get("/*", async (req, res) => {
  try {
    const u = upstreamUrl(req.path);
    if (!u) return res.status(400).json({ error: "Bad image path" });
    await serveImage(u, res);
  } catch (e: any) {
    res.status(502).json({ error: e?.message || "Image fetch failed" });
  }
});

export default router;
