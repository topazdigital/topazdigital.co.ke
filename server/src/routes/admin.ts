import { Router } from "express";
import { query } from "../db.js";
import { authMiddleware, AuthRequest } from "../middleware/auth.js";

const router = Router();

router.get("/dashboard", authMiddleware, async (_req: AuthRequest, res) => {
  const [products] = await Promise.all([query<any>("SELECT COUNT(*) c FROM products")]);
  const services = await query<any>("SELECT COUNT(*) c FROM services");
  const cyber = await query<any>("SELECT COUNT(*) c FROM cyber_services");
  const messages = await query<any>("SELECT COUNT(*) c FROM contact_messages");
  const unread = await query<any>("SELECT COUNT(*) c FROM contact_messages WHERE read_flag = 0");
  const orders = await query<any>("SELECT COUNT(*) c FROM orders");
  res.json({
    products: Number(products[0].c),
    services: Number(services[0].c),
    cyberServices: Number(cyber[0].c),
    messages: Number(messages[0].c),
    unreadMessages: Number(unread[0].c),
    orders: Number(orders[0].c),
  });
});

router.get("/messages", authMiddleware, async (_req: AuthRequest, res) => {
  const rows = await query("SELECT * FROM contact_messages ORDER BY created_at DESC");
  res.json(rows);
});

export default router;
