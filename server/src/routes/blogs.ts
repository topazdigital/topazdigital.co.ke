import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

function slugify(s: string) {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

function stripTags(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function getMeta(html: string, key: string) {
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${key}["']`, "i"),
  ];
  for (const p of patterns) {
    const m = html.match(p);
    if (m) return m[1].trim();
  }
  return "";
}

async function fetchHtml(url: string) {
  const r = await fetch(url, {
    headers: { "User-Agent": "TopazDigitalBot/1.0 (+https://topazdigital.co.ke)" },
  });
  if (!r.ok) throw new Error(`Fetch failed: ${r.status}`);
  return r.text();
}

function htmlToContent(html: string) {
  // Prefer article/main content
  let block = "";
  const art = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  block = art ? art[1] : main ? main[1] : html;
  // convert block/paragraph boundaries to newlines
  let text = block
    .replace(/<\/(p|h1|h2|h3|h4|h5|h6|li|div|br)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  // strip tags
  text = stripTags(text);
  // collapse
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  // dedupe adjacent duplicates
  const out: string[] = [];
  for (const l of lines) {
    if (out.length && out[out.length - 1] === l) continue;
    out.push(l);
  }
  return out.join("\n\n");
}

async function scrapeUrl(url: string) {
  const html = await fetchHtml(url);
  const title = getMeta(html, "og:title") || getMeta(html, "twitter:title") || (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "");
  const excerpt = getMeta(html, "og:description") || getMeta(html, "description") || getMeta(html, "twitter:description");
  const image = getMeta(html, "og:image") || getMeta(html, "twitter:image");
  const author = getMeta(html, "author") || getMeta(html, "article:author");
  const published = getMeta(html, "article:published_time") || getMeta(html, "og:updated_time");
  const content = htmlToContent(html);
  return { title: stripTags(title), excerpt: stripTags(excerpt), image_url: image, author: stripTags(author), published_at: published, content, source_url: url };
}

function parseRss(xml: string) {
  const items: any[] = [];
  // RSS 2.0
  const rssItems = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const it of rssItems) {
    const get = (tag: string) => {
      const m = it.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
      return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : "";
    };
    items.push({
      title: stripTags(get("title")),
      link: get("link") || (it.match(/<link[^>]*href=["']([^"']+)["']/i)?.[1] || ""),
      excerpt: stripTags(get("description")),
      content: stripTags(get("content:encoded") || get("description")),
      author: stripTags(get("dc:creator") || get("author")),
      published: get("pubDate"),
      image: (it.match(/<enclosure[^>]+url=["']([^"']+)["']/i)?.[1] || it.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i)?.[1] || ""),
    });
  }
  // Atom
  if (!items.length) {
    const entries = xml.match(/<entry[\s\S]*?<\/entry>/gi) || [];
    for (const e of entries) {
      const get = (tag: string) => {
        const m = e.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
        return m ? m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").trim() : "";
      };
      const link = e.match(/<link[^>]+href=["']([^"']+)["']/i)?.[1] || get("id");
      items.push({
        title: stripTags(get("title")),
        link,
        excerpt: stripTags(get("summary")),
        content: stripTags(get("content") || get("summary")),
        author: stripTags(get("name") || get("author")),
        published: get("published") || get("updated"),
        image: "",
      });
    }
  }
  return items;
}

// Public: list
router.get("/", async (req, res) => {
  try {
    const status = (req.query.status as string) || "published";
    const limit = Math.min(Number(req.query.limit || 100), 500);
    let sql = "SELECT id,slug,title,excerpt,category,author,image_url,content,source_url,status,published_at,created_at FROM blogs";
    const params: any[] = [];
    if (status !== "all") { sql += " WHERE status = ?"; params.push(status); }
    sql += " ORDER BY COALESCE(published_at, created_at) DESC, id DESC LIMIT ?";
    params.push(limit);
    const rows = await query(sql, params);
    res.json(rows);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Public: single by slug
router.get("/slug/:slug", async (req, res) => {
  try {
    const rows = await query("SELECT * FROM blogs WHERE slug = ?", [req.params.slug]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: create
router.post("/", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const b = req.body || {};
    const slug = slugify(b.slug || b.title);
    if (!slug || !b.title) return res.status(400).json({ error: "Title required" });
    const r = await run(
      "INSERT INTO blogs (slug,title,excerpt,category,author,image_url,content,source_url,status,published_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
      [
        slug,
        b.title,
        b.excerpt || "",
        b.category || "General",
        b.author || "Topaz Digital",
        b.image_url || "",
        b.content || "",
        b.source_url || "",
        b.status || "published",
        b.published_at || null,
      ]
    );
    res.json({ id: r.insertId, slug });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: update
router.put("/:id", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const b = req.body || {};
    const slug = slugify(b.slug || b.title);
    await run(
      "UPDATE blogs SET slug=?,title=?,excerpt=?,category=?,author=?,image_url=?,content=?,source_url=?,status=?,published_at=? WHERE id=?",
      [slug, b.title, b.excerpt || "", b.category || "General", b.author || "Topaz Digital", b.image_url || "", b.content || "", b.source_url || "", b.status || "published", b.published_at || null, req.params.id]
    );
    res.json({ ok: true });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: delete
router.delete("/:id", authMiddleware, async (req: AuthRequest, res) => {
  try {
    await run("DELETE FROM blogs WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: scrape a single URL (returns data + saves as draft)
router.post("/scrape", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const url = String(req.body?.url || "").trim();
    if (!url) return res.status(400).json({ error: "URL required" });
    const data = await scrapeUrl(url);
    const slug = slugify(data.title) || slugify(url);
    // save as draft
    const r = await run(
      "INSERT INTO blogs (slug,title,excerpt,category,author,image_url,content,source_url,status,published_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
      [slug, data.title || "Untitled", data.excerpt || "", "Imported", data.author || "Topaz Digital", data.image_url || "", data.content || "", url, "draft", data.published_at || null]
    );
    res.json({ id: r.insertId, slug, ...data });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Admin: import from RSS/Atom feed
router.post("/import-rss", authMiddleware, async (req: AuthRequest, res) => {
  try {
    const url = String(req.body?.url || "").trim();
    if (!url) return res.status(400).json({ error: "Feed URL required" });
    const xml = await fetchHtml(url);
    const items = parseRss(xml);
    let imported = 0;
    const errors: string[] = [];
    for (const it of items) {
      try {
        const slug = slugify(it.title) || slugify(it.link);
        if (!slug) continue;
        // skip duplicates
        const existing = await query("SELECT id FROM blogs WHERE slug = ?", [slug]);
        if (existing.length) continue;
        await run(
          "INSERT INTO blogs (slug,title,excerpt,category,author,image_url,content,source_url,status,published_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
          [slug, it.title || "Untitled", it.excerpt || "", "Imported", it.author || "Topaz Digital", it.image || "", it.content || "", it.link || url, "draft", it.published || null]
        );
        imported++;
      } catch (e: any) {
        errors.push(e.message);
      }
    }
    res.json({ imported, total: items.length, errors });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
