import sharp from "sharp";
import fs from "fs";
import path from "path";

const COMPRESSIBLE = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export function isCompressibleImage(filePath: string): boolean {
  return COMPRESSIBLE.has(path.extname(filePath).toLowerCase());
}

/** Resize and recompress an image buffer in the same format. Returns the original buffer on any error. */
export async function compressImageBuffer(buf: Buffer, ext: string, opts: { max?: number; quality?: number } = {}): Promise<Buffer> {
  const e = ext.toLowerCase();
  const max = opts.max ?? 1600;
  const quality = opts.quality ?? 78;
  try {
    const base = sharp(buf, { failOn: "none" })
      .rotate()
      .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true });
    const candidates: Buffer[] = [];
    if (e === ".png") {
      candidates.push(await base.clone().png({ compressionLevel: 9, palette: true, quality: 85, effort: 7 }).toBuffer());
      candidates.push(await base.clone().png({ compressionLevel: 9, effort: 10 }).toBuffer());
    } else if (e === ".webp") {
      candidates.push(await base.clone().webp({ quality, effort: 5 }).toBuffer());
    } else {
      candidates.push(await base.clone().jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer());
    }
    const best = candidates.filter((b) => b.length > 0).sort((a, b) => a.length - b.length)[0];
    return best && best.length < buf.length ? best : buf;
  } catch (err: any) {
    console.error("[image-compress] buffer failed:", err?.message || err);
    return buf;
  }
}

/** Compress an uploaded image file in place. Non-image files and GIFs are left alone. */
export async function compressImageFile(filePath: string, opts: { max?: number; quality?: number } = {}): Promise<boolean> {
  if (!isCompressibleImage(filePath)) return false;
  try {
    const before = fs.statSync(filePath).size;
    const ext = path.extname(filePath);
    const out = await compressImageBuffer(fs.readFileSync(filePath), ext, opts);
    if (out.length < before) {
      fs.writeFileSync(filePath, out);
      return true;
    }
    return false;
  } catch (err: any) {
    console.error("[image-compress] file failed:", filePath, err?.message || err);
    return false;
  }
}
