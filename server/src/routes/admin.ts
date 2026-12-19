import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { applicationStatuses } from "./applications.js";
import * as truehost from "../lib/truehost.js";
import * as whm from "../lib/whm.js";
import { payheroConfigured } from "../lib/payhero.js";
import { provisionServiceOrder } from "../lib/serviceOrders.js";

function parseJsonObject(value: any): any {
  try {
    const v = JSON.parse(value || "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

const router = Router();

router.get("/dashboard", authMiddleware, async (_req: AuthRequest, res) => {
  const [products] = await Promise.all([query("SELECT COUNT(*) c FROM products")]);
  const services = await query("SELECT COUNT(*) c FROM services");
  const cyber = await query("SELECT COUNT(*) c FROM cyber_services");
  const messages = await query("SELECT COUNT(*) c FROM contact_messages");
  const unread = await query("SELECT COUNT(*) c FROM contact_messages WHERE read_flag = 0");
  const orders = await query("SELECT COUNT(*) c FROM orders");
  const pendingOrders = await query("SELECT COUNT(*) c FROM orders WHERE status = 'pending'");
  res.json({
    products: Number(products[0].c),
    services: Number(services[0].c),
    cyberServices: Number(cyber[0].c),
    messages: Number(messages[0].c),
    unreadMessages: Number(unread[0].c),
    orders: Number(orders[0].c),
    pendingOrders: Number(pendingOrders[0].c),
  });
});

router.get("/stats", authMiddleware, async (_req: AuthRequest, res) => {
  const total = await query("SELECT COUNT(*) c FROM visits");
  const top = await query(
    "SELECT path, COUNT(*) c FROM visits GROUP BY path ORDER BY c DESC LIMIT 8"
  );
  const daily = await query(
    "SELECT DATE(created_at) d, COUNT(*) c FROM visits WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) GROUP BY DATE(created_at) ORDER BY d ASC"
  );
  res.json({
    totalVisits: Number(total[0].c),
    topPages: top.map((r: any) => ({ path: r.path, visits: Number(r.c) })),
    last7Days: daily.map((r: any) => ({ date: r.d, visits: Number(r.c) })),
  });
});

router.get("/messages", authMiddleware, async (_req: AuthRequest, res) => {
  const rows = await query("SELECT * FROM contact_messages ORDER BY created_at DESC");
  res.json(rows);
});

// ── Shop orders ──────────────────────────────────────────────
router.get("/orders", authMiddleware, async (_req: AuthRequest, res) => {
  const rows = await query("SELECT * FROM orders ORDER BY created_at DESC LIMIT 300");
  res.json(
    rows.map((o: any) => {
      let items: any[] = [];
      try {
        items = JSON.parse(o.items_json || "{}").items || [];
      } catch {
        items = [];
      }
      return { ...o, items };
    })
  );
});

router.patch("/orders/:id/status", authMiddleware, async (req: AuthRequest, res) => {
  const allowed = ["pending", "paid", "processing", "delivered", "cancelled", "payment_failed"];
  const status = String(req.body?.status || "");
  if (!allowed.includes(status)) return res.status(400).json({ error: "Invalid status" });
  await run("UPDATE orders SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ ok: true });
});

// ── Cyber applications ───────────────────────────────────────
router.get("/applications", authMiddleware, async (_req: AuthRequest, res) => {
  const rows = await query("SELECT * FROM applications ORDER BY created_at DESC LIMIT 300");
  res.json(rows);
});

router.patch("/applications/:id/status", authMiddleware, async (req: AuthRequest, res) => {
  const status = String(req.body?.status || "");
  if (!applicationStatuses.includes(status)) return res.status(400).json({ error: "Invalid status" });
  await run("UPDATE applications SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ ok: true });
});

// ── Domain & hosting orders ──────────────────────────────────
router.get("/service-orders", authMiddleware, async (_req: AuthRequest, res) => {
  const rows = await query("SELECT * FROM service_orders ORDER BY created_at DESC LIMIT 300");
  res.json({
    config: {
      registrar: truehost.truehostConfigured(),
      hosting: whm.whmConfigured(),
      mpesa: payheroConfigured(),
    },
    items: rows.map((o: any) => ({
      ...o,
      item: parseJsonObject(o.item_json),
      secret: parseJsonObject(o.provision_secret),
    })),
  });
});

router.post("/service-orders/:id/provision", authMiddleware, async (req: AuthRequest, res) => {
  await provisionServiceOrder(String(req.params.id));
  const rows = await query("SELECT * FROM service_orders WHERE id = ?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: "Order not found" });
  res.json({
    ok: true,
    order: { ...rows[0], item: parseJsonObject(rows[0].item_json), secret: parseJsonObject(rows[0].provision_secret) },
  });
});

router.patch("/service-orders/:id", authMiddleware, async (req: AuthRequest, res) => {
  const allowed = ["pending", "paid", "provisioning_failed", "active", "cancelled", "payment_failed"];
  const b = req.body || {};
  const rows = await query("SELECT * FROM service_orders WHERE id = ?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: "Order not found" });
  const sets: string[] = [];
  const params: any[] = [];
  if (b.status !== undefined) {
    if (!allowed.includes(String(b.status))) return res.status(400).json({ error: "Invalid status" });
    sets.push("status = ?");
    params.push(String(b.status));
    if (b.status === "active") sets.push("completed_at = NOW()");
  }
  if (b.provision_ref !== undefined) {
    sets.push("provision_ref = ?");
    params.push(String(b.provision_ref || "").slice(0, 190) || null);
  }
  if (b.provision_message !== undefined) {
    sets.push("provision_message = ?");
    params.push(String(b.provision_message || "").slice(0, 900) || null);
  }
  if (b.provision_secret !== undefined) {
    const s = b.provision_secret;
    const hasValue = s && typeof s === "object" && Object.values(s).some((v) => String(v || "").trim());
    sets.push("provision_secret = ?");
    params.push(hasValue ? JSON.stringify(s) : null);
  }
  if (b.expires_at !== undefined) {
    sets.push("expires_at = ?");
    params.push(b.expires_at ? String(b.expires_at).slice(0, 10) : null);
  }
  if (b.admin_notes !== undefined) {
    sets.push("admin_notes = ?");
    params.push(String(b.admin_notes || "").slice(0, 2000) || null);
  }
  if (sets.length) {
    params.push(rows[0].id);
    await run(`UPDATE service_orders SET ${sets.join(", ")} WHERE id = ?`, params);
  }
  const fresh = await query("SELECT * FROM service_orders WHERE id = ?", [rows[0].id]);
  res.json({
    ok: true,
    order: fresh.length ? { ...fresh[0], item: parseJsonObject(fresh[0].item_json), secret: parseJsonObject(fresh[0].provision_secret) } : null,
  });
});

export default router;
