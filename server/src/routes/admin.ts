import { Router } from "express";
import { query, run } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";
import { applicationStatuses } from "./applications.js";

const router = Router();

router.get("/dashboard", authMiddleware, async (_req: AuthRequest, res) => {
  const [products] = await Promise.all([query<any>("SELECT COUNT(*) c FROM products")]);
  const services = await query<any>("SELECT COUNT(*) c FROM services");
  const cyber = await query<any>("SELECT COUNT(*) c FROM cyber_services");
  const messages = await query<any>("SELECT COUNT(*) c FROM contact_messages");
  const unread = await query<any>("SELECT COUNT(*) c FROM contact_messages WHERE read_flag = 0");
  const orders = await query<any>("SELECT COUNT(*) c FROM orders");
  const pendingOrders = await query<any>("SELECT COUNT(*) c FROM orders WHERE status = 'pending'");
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
  const total = await query<any>("SELECT COUNT(*) c FROM visits");
  const top = await query<any>(
    "SELECT path, COUNT(*) c FROM visits GROUP BY path ORDER BY c DESC LIMIT 8"
  );
  const daily = await query<any>(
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
  const rows = await query<any>("SELECT * FROM orders ORDER BY created_at DESC LIMIT 300");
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

export default router;
