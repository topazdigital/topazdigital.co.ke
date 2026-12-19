import { Router } from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = path.resolve(__dirname, "..", "..", "uploads", "products");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";
const inflight = new Map<string, Promise<Buffer>>();

const router = Router();

function isAllowed(u: URL) {
  return (u.hostname === "sky-coder.com" || u.hostname === "www.sky-coder.com") && u.pathname.startsWith("/wp-content/uploads/");
}

router.get("/", async (req, res) => {
  try {
    const raw = String(req.query.url || "");
    let u: URL;
    try { u = new URL(raw); } catch { return res.status(400).json({ error: "Bad image URL" }); }
    if (u.protocol !== "https:" || !isAllowed(u)) return res.status(400).json({ error: "Image host not allowed" });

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
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length < 200 || buf.length > 15 * 1024 * 1024) throw new Error("Bad image size");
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
  } catch (e: any) {
    res.status(502).json({ error: e?.message || "Image fetch failed" });
  }
});

export default router;
