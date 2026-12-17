import { Router } from "express";
import { query, run } from "../db.js";

// Optional M-Pesa STK push (Daraja). Set these in server/.env to enable:
// MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE, MPESA_PASSKEY,
// MPESA_CALLBACK_URL, MPESA_ENV (sandbox | production), MPESA_TX_TYPE.
const router = Router();
const BASE = process.env.MPESA_ENV === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";

async function darajaToken() {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  if (!key || !secret) throw Object.assign(new Error("M-Pesa is not configured"), { status: 503 });
  const auth = Buffer.from(`${key}:${secret}`).toString("base64");
  const r = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  if (!r.ok) throw new Error("Could not get M-Pesa token");
  const data: any = await r.json();
  return data.access_token as string;
}

router.post("/stkpush", async (req, res) => {
  try {
    const { order_ref, phone } = req.body || {};
    const digits = String(phone || "").replace(/\D/g, "");
    const msisdn = digits.startsWith("254") ? digits : digits.startsWith("0") ? "254" + digits.slice(1) : "254" + digits;
    if (!order_ref || msisdn.length !== 12) {
      return res.status(400).json({ error: "A valid order and phone number are required" });
    }
    const rows = await query<any>("SELECT * FROM orders WHERE ref = ?", [String(order_ref).trim().toUpperCase()]);
    if (!rows.length) return res.status(404).json({ error: "Order not found" });
    const order = rows[0];
    if (order.status === "paid") return res.status(400).json({ error: "Order is already paid" });

    const shortcode = process.env.MPESA_SHORTCODE || "174379";
    const passkey = process.env.MPESA_PASSKEY;
    const callback = process.env.MPESA_CALLBACK_URL;
    if (!passkey || !callback) throw Object.assign(new Error("M-Pesa is not configured"), { status: 503 });

    const token = await darajaToken();
    const timestamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
    const password = Buffer.from(shortcode + passkey + timestamp).toString("base64");
    const amount = Math.max(1, Math.round(Number(order.amount) || 0));
    const r = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: process.env.MPESA_TX_TYPE || "CustomerPayBillOnline",
        Amount: amount,
        PartyA: msisdn,
        PartyB: shortcode,
        PhoneNumber: msisdn,
        CallBackURL: callback,
        AccountReference: order.ref,
        TransactionDesc: "Topaz Digital order",
      }),
    });
    const data: any = await r.json();
    if (!r.ok || data.ResponseCode !== "0") {
      return res.status(502).json({ error: data.errorMessage || data.ResponseDescription || "M-Pesa request failed" });
    }
    await run("UPDATE orders SET payment_ref = ? WHERE id = ?", [data.CheckoutRequestID, order.id]);
    res.json({ ok: true, message: data.CustomerMessage || "Check your phone and enter your M-Pesa PIN.", checkoutRequestId: data.CheckoutRequestID });
  } catch (e: any) {
    res.status(e.status || 500).json({ error: e.message || "M-Pesa request failed" });
  }
});

// Safaricom calls this URL after the customer enters their PIN.
router.post("/callback", async (req, res) => {
  try {
    const cb = req.body?.Body?.stkCallback;
    if (cb?.CheckoutRequestID) {
      const status = cb.ResultCode === 0 ? "paid" : "payment_failed";
      await run("UPDATE orders SET status = ? WHERE payment_ref = ?", [status, cb.CheckoutRequestID]);
    }
  } catch (e) {
    console.error("M-Pesa callback error", e);
  }
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

export default router;
