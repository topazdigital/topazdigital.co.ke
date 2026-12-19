import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { fileURLToPath } from "url";
import { pool } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
for (const p of [
  path.resolve(__dirname, "..", ".env"),
  path.resolve(process.cwd(), "server", ".env"),
  path.resolve(process.cwd(), ".env"),
]) {
  if (fs.existsSync(p)) {
    dotenv.config({ path: p });
    break;
  }
}

const ROOT = [path.resolve(process.cwd(), ".."), process.cwd()].find((d) =>
  fs.existsSync(path.join(d, "database", "seed_products.json"))
) || path.resolve(process.cwd(), "..");

// Strict helpers: seed must not hide database errors.
async function exec(sql: string, params: any[] = []): Promise<any> {
  const [res] = await pool.query(sql, params);
  return res as any;
}

async function loadJson(name: string) {
  const p = path.join(ROOT, "database", name);
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

// Create any missing tables in the configured database.
async function ensureSchema() {
  const schemaPath = path.join(ROOT, "database", "schema.sql");
  if (!fs.existsSync(schemaPath)) return;
  const raw = fs.readFileSync(schemaPath, "utf8");
  const statements = raw
    .split("\n")
    .filter((line) => !/^\s*--/.test(line))
    .join("\n")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s && !/^CREATE\s+DATABASE/i.test(s) && !/^USE\s+/i.test(s));
  for (const stmt of statements) {
    await exec(stmt);
  }
  console.log(`Schema checked: ${statements.length} statements`);
}

async function main() {
  const conn = await exec("SELECT DATABASE() AS db");
  console.log("Database:", conn[0]?.db || "(none)");

  await ensureSchema();

  // admin
  const adminEmail = process.env.ADMIN_EMAIL || "admin@topazdigital.co.ke";
  const adminPass = process.env.ADMIN_PASSWORD || "Topaz@2026";
  const existingAdmin = await exec("SELECT id FROM admins WHERE email = ?", [adminEmail]);
  if (!existingAdmin.length) {
    const hash = await bcrypt.hash(adminPass, 10);
    await exec("INSERT INTO admins (email, password_hash, name) VALUES (?,?,?)", [adminEmail, hash, "Topaz Admin"]);
    console.log("Admin created:", adminEmail);
  } else {
    console.log("Admin exists:", adminEmail);
  }

  // settings
  const settings = [
    ["site_name", "Topaz Digital"],
    ["site_tagline", "Kenya's Digital Growth Partner"],
    ["phone", "+254723744915"],
    ["email", "info@topazdigital.co.ke"],
    ["address", "Nairobi, Kenya"],
    ["domain", "topazdigital.co.ke"],
  ];
  for (const [k, v] of settings) {
    await exec("INSERT INTO settings (`key`,`value`) VALUES (?,?) ON DUPLICATE KEY UPDATE `value`=VALUES(`value`)", [k, v]);
  }

  // services
  const services = await loadJson("seed_services.json");
  for (const s of services) {
    await exec(
      "INSERT INTO services (slug,title,category,short_desc,description,icon,price_from,featured,sort_order) VALUES (?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title)",
      [s.slug, s.title, s.category, s.short_desc, s.description, s.icon, s.price_from, s.featured ? 1 : 0, s.sort_order]
    );
  }
  console.log("Services seeded:", services.length);

  const cyber = await loadJson("seed_cyber.json");
  for (const c of cyber) {
    await exec(
      "INSERT INTO cyber_services (slug,title,category,short_desc,description,requirements,price,turnaround,featured,sort_order) VALUES (?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title)",
      [c.slug, c.title, c.category, c.short_desc, c.description, c.requirements, c.price, c.turnaround, c.featured ? 1 : 0, c.sort_order]
    );
  }
  console.log("Cyber services seeded:", cyber.length);

  const cats = await loadJson("seed_categories.json");
  for (const c of cats) {
    await exec(
      "INSERT INTO categories (slug,name,parent,sort_order) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name)",
      [c.slug, c.name, c.parent, c.sort_order]
    );
  }
  console.log("Categories seeded:", cats.length);

  const hosting = await loadJson("seed_hosting.json");
  for (const h of hosting) {
    await exec(
      "INSERT INTO hosting_plans (slug,name,category,price,yearly_price,period,storage,bandwidth,features,popular,sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), price=VALUES(price), yearly_price=VALUES(yearly_price), period=VALUES(period), storage=VALUES(storage), bandwidth=VALUES(bandwidth), features=VALUES(features), popular=VALUES(popular), sort_order=VALUES(sort_order)",
      [h.slug, h.name, h.category || "shared", h.price, h.yearly_price || 0, h.period, h.storage, h.bandwidth, JSON.stringify(h.features), h.popular ? 1 : 0, h.sort_order]
    );
  }
  console.log("Hosting seeded:", hosting.length);

  const domains = await loadJson("seed_domains.json");
  for (const d of domains) {
    await exec(
      "INSERT INTO domain_tlds (tld,price,renewal,popular) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE price=VALUES(price)",
      [d.tld, d.price, d.renewal, d.popular ? 1 : 0]
    );
  }
  console.log("Domains seeded:", domains.length);

  // products (if scraped file exists)
  const prodPath = path.join(ROOT, "database", "seed_products.json");
  if (fs.existsSync(prodPath)) {
    const products = JSON.parse(fs.readFileSync(prodPath, "utf8"));
    // Batch inserts so a catalog of thousands of products seeds quickly.
    const BATCH = 200;
    for (let i = 0; i < products.length; i += BATCH) {
      const chunk = products.slice(i, i + BATCH);
      const values: any[] = [];
      const placeholders = chunk.map((p: any) => {
        values.push(p.slug, String(p.title || "").slice(0, 250), p.category || "scripts", p.subcategory || "", p.description || "", p.price || 0, p.original_price || 0, String(p.image_url || "").slice(0, 500), String(p.source_url || "").slice(0, 500), p.featured ? 1 : 0);
        return "(?,?,?,?,?,?,?,?,?,?)";
      }).join(",");
      await exec(
        `INSERT INTO products (slug,title,category,subcategory,description,price,original_price,image_url,source_url,featured) VALUES ${placeholders} ON DUPLICATE KEY UPDATE title=VALUES(title), category=VALUES(category), subcategory=VALUES(subcategory), description=VALUES(description), price=VALUES(price), original_price=VALUES(original_price), image_url=VALUES(image_url), source_url=VALUES(source_url)`,
        values
      );
      if ((i / BATCH) % 10 === 0) console.log(`Products seeded: ${Math.min(i + BATCH, products.length)}/${products.length}`);
    }
    const check = await exec("SELECT COUNT(*) AS c FROM products");
    console.log("Products seeded:", products.length, "| rows in DB:", Number(check[0]?.c || 0));
  } else {
    console.log("No seed_products.json found, skipping products.");
  }

  // seo defaults
  const seoDefaults = [
    ["/", "Topaz Digital | Kenya's Digital Growth Partner", "Topaz Digital offers web design, development, SEO, hosting, domains and Kenyan cyber services (KRA, eCitizen, TSC). Based in Nairobi, Kenya.", "digital agency kenya, web design nairobi, kra filing, ecitizen, tsc, hosting kenya"],
    ["/services", "Digital Services | Topaz Digital", "Full-service digital agency: web design, development, SEO, marketing, hosting and domains.", "web design, seo, digital marketing kenya"],
    ["/cyber", "Cyber Services Kenya | KRA, eCitizen, TSC | Topaz Digital", "All Kenyan cyber services: KRA filing, eCitizen, TSC, NTSA, NHIF, NSSF and more.", "kra filing, ecitizen services, tsc application, ntsa, kenya cyber cafe"],
    ["/shop", "Shop Themes & Plugins | Topaz Digital", "Buy premium WordPress themes, plugins, scripts and mobile apps.", "wordpress themes, plugins, scripts, buy themes"],
    ["/contact", "Contact Topaz Digital | +254723744915", "Get in touch with Topaz Digital for web design, SEO, hosting and cyber services.", "contact topaz digital"],
  ];
  for (const [p, t, d, k] of seoDefaults) {
    await exec("INSERT INTO seo_pages (path,title,description,keywords) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title)", [p, t, d, k]);
  }

  await pool.end();
  console.log("Seed complete.");
}

main().catch((e) => { console.error("Seed failed:", e?.message || e); process.exit(1); });
