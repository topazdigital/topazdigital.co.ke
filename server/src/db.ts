import mysql from "mysql2/promise";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Load server/.env even when the process starts from the repo root (e.g. PM2).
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

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "topaz_digital",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: "utf8mb4",
});

(pool as any).on("error", (err: any) => {
  console.error("MySQL pool error:", err?.message || err);
});

export async function query(sql: string, params: any[] = []): Promise<any> {
  try {
    const [rows] = await pool.execute(sql, params);
    return rows as any;
  } catch (e: any) {
    console.error("DB query error:", e?.message || e);
    return [];
  }
}

export async function run(sql: string, params: any[] = []): Promise<any> {
  try {
    const [res] = await pool.execute(sql, params);
    return res as any;
  } catch (e: any) {
    console.error("DB run error:", e?.message || e);
    return { insertId: 0, affectedRows: 0 } as any;
  }
}