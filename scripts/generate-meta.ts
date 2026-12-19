// Builds server/generated/meta.json with guide titles, descriptions and share images.
// The server reads it to add link preview tags (Open Graph / Twitter) to guide links.
// Run with: npm run meta (it also runs before npm run build).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blogPosts } from "../client/src/lib/content";
import { guideShareImage } from "../client/src/lib/blogImages";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const guides: Record<string, { title: string; description: string; image: string; category: string; date: string }> = {};
for (const p of blogPosts) {
  guides[p.slug] = {
    title: p.title,
    description: p.excerpt || "",
    image: guideShareImage(p.category, p.image),
    category: p.category || "",
    date: p.date || "",
  };
}

const outDir = path.join(root, "server/generated");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "meta.json"), JSON.stringify({ guides }));
console.log(`meta.json written: ${Object.keys(guides).length} guides`);
