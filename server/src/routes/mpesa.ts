import { Router } from "express";
import { query, run } from "../db.js";

// PayHero M-Pesa STK push.
// Set these in server/.env to enable:
// PAYHERO_USERNAME, PAYHERO_PASSWORD, PAYHERO_CHANNEL_ID,
// optional PAYHERO_CALLBACK_URL (default https://topazdigital.co.ke/api/mpesa/callback).
const router = Router();
const PAYHERO_BASE = "https://backend.payhero.co.ke";
const DEFAULT_CALLBACK = "https://topazdigital.co.ke/api/mpesa/callback";

function payheroAuth() {
  const user = process.env.PAYHERO_USERNAME;
  const pass = process.env.PAYHERO_PASSWORD;
  if (!user || !pass) throw Object.assign(new Error("M-Pesa is not configured yet"), { status: 503 });
  return "Basic " + Buffer.from(`${user}:${pass}`).toString("base64");
}

// PayHero STK push works with the local format shown in their docs: 07XXXXXXXX or 01XXXXXXXX.
function normalizePhone(phone: string) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("254")) return "0" + digits.slice(3);
  if (digits.startsWith("0")) return digits;
  if (digits.startsWith("7") || digits.startsWith("1")) return "0" + digits;
  return digits;
}

// PayHero sets success:true for the API call itself, even while a payment is queued.
// Only the status field says whether the customer paid. Status values: QUEUED, SUCCESS, FAILED.
function payheroState(data: any) {
  const s = String(data?.status || data?.response?.Status || "").toUpperCase();
  if (s === "SUCCESS" || s === "SUCCESSFUL") return "paid";
  if (s === "FAILED" || s === "CANCELLED" || s === "CANCELED") return "failed";
  return "pending";
}

function payheroReceipt(data: any) {
  return String(data?.provider_reference || data?.payment_reference || data?.receipt || "").trim();
}

async function payheroStatus(reference: string) {
  const r = await fetch(`${PAYHERO_BASE}/api/v2/transaction-status?reference=${encodeURIComponent(reference)}`, {
    headers: { Authorization: payheroAuth() },
    signal: AbortSignal.timeout(15000),
  });
  const data: any = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.message || data?.error || "Could not check payment status");
  return data;
}

// Safaricom / PayHero sends the result here after the customer enters the PIN.
router.post("/callback", async (req, res) => {
  try {
    const body = req.body || {};
    const r = body.response || body;
    const orderRef = String(r.ExternalReference || r.User_Reference || body.external_reference || "").trim().toUpperCase();
    const transRef = String(r.Transaction_Reference || body.reference || r.CheckoutRequestID || "").trim();
    const receipt = String(r.provider_reference || r.MPESA_Reference || r.MpesaReceiptNumber || r.payment_reference || "").trim();
    const callbackOk =
      body.status === true &&
      (r.ResultCode === undefined || Number(r.ResultCode) === 0) &&
      (!r.Status || /success/i.test(String(r.Status)));

    if (orderRef) {
      const rows = await query("SELECT id, status, payment_ref FROM orders WHERE ref = ?", [orderRef]);
      if (rows.length && rows[0].status !== "paid") {
        const order = rows[0];
        if (callbackOk) {
          // Confirm with PayHero before marking the order paid.
          let verified = false;
          let verifiedReceipt = receipt;
          for (const ref of [transRef, order.payment_ref].filter(Boolean)) {
            try {
              const st = await payheroStatus(String(ref));
              if (payheroState(st) === "paid") {
                verified = true;
                verifiedReceipt = payheroReceipt(st) || receipt || "";
                break;
              }
            } catch (e: any) {
              console.error("PayHero verify error:", e?.message || e);
            }
          }
          if (verified) {
            await run("UPDATE orders SET status = 'paid', payment_ref = ? WHERE id = ?", [
              verifiedReceipt || transRef || order.payment_ref || null,
              order.id,
            ]);
          }
        } else {
          await run("UPDATE orders SET status = 'payment_failed' WHERE id = ? AND status <> 'paid'", [order.id]);
        }
      }
    }
  } catch (e) {
    console.error("PayHero callback error", e);
  }
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

// Start an STK push for an order.
router.post("/stkpush", async (req, res) => {
  try {
    const { order_ref, phone } = req.body || {};
    const phoneNumber = normalizePhone(phone);
    if (!order_ref || phoneNumber.length !== 10 || !/^0[17]\d{8}$/.test(phoneNumber)) {
      return res.status(400).json({ error: "A valid order and phone number are required" });
    }
    const rows = await query("SELECT * FROM orders WHERE ref = ?", [String(order_ref).trim().toUpperCase()]);
    if (!rows.length) return res.status(404).json({ error: "Order not found" });
    const order = rows[0];
    if (order.status === "paid") return res.status(400).json({ error: "Order is already paid" });

    const auth = payheroAuth();
    const channelId = Number(process.env.PAYHERO_CHANNEL_ID || 0);
    if (!channelId) throw Object.assign(new Error("M-Pesa is not configured yet"), { status: 503 });
    const amount = Math.max(1, Math.round(Number(order.amount) || 0));
    const callbackUrl = process.env.PAYHERO_CALLBACK_URL || DEFAULT_CALLBACK;

    const r = await fetch(`${PAYHERO_BASE}/api/v2/payments`, {
      method: "POST",
      headers: { Authorization: auth, "Content-Type": "application/json" },
      body: JSON.stringify({
        amount,
        phone_number: phoneNumber,
        channel_id: channelId,
        provider: "m-pesa",
        external_reference: order.ref,
        customer_name: order.customer_name || "Customer",
        callback_url: callbackUrl,
      }),
      signal: AbortSignal.timeout(25000),
    });
    const data: any = await r.json().catch(() => ({}));
    console.log("PayHero STK response:", r.status, JSON.stringify(data));
    if (
      !r.ok ||
      data.success === false ||
      !data.reference ||
      (data.status && String(data.status).toUpperCase() !== "QUEUED" && String(data.status).toUpperCase() !== "SUCCESS")
    ) {
      return res.status(502).json({
        error: data.message || data.error || data.error_message || "M-Pesa prompt was not sent. Try again.",
      });
    }
    await run("UPDATE orders SET payment_ref = ?, payment_method = 'mpesa' WHERE id = ?", [
      String(data.reference),
      order.id,
    ]);
    res.json({
      ok: true,
      message: "Check your phone and enter your M-Pesa PIN to complete payment.",
      reference: data.reference,
    });
  } catch (e: any) {
    res.status(e.status || 500).json({ error: e.message || "M-Pesa request failed" });
  }
});

// Poll the order status. If the callback was missed, ask PayHero directly.
router.get("/status/:ref", async (req, res) => {
  try {
    const ref = String(req.params.ref || "").trim().toUpperCase();
    const rows = await query("SELECT id, ref, status, payment_ref FROM orders WHERE ref = ?", [ref]);
    if (!rows.length) return res.status(404).json({ error: "Order not found" });
    let order = rows[0];
    if (order.status === "pending" && order.payment_ref && process.env.PAYHERO_USERNAME && process.env.PAYHERO_PASSWORD) {
      try {
        const st = await payheroStatus(String(order.payment_ref));
        const state = payheroState(st);
        if (state === "paid") {
          const receipt = payheroReceipt(st) || order.payment_ref;
          await run("UPDATE orders SET status = 'paid', payment_ref = ? WHERE id = ?", [receipt, order.id]);
          order = { ...order, status: "paid", payment_ref: receipt };
        } else if (state === "failed") {
          await run("UPDATE orders SET status = 'payment_failed' WHERE id = ? AND status = 'pending'", [order.id]);
          order = { ...order, status: "payment_failed" };
        }
      } catch (e: any) {
        console.error("PayHero status error:", e?.message || e);
      }
    }
    res.json({ ref: order.ref, status: order.status, receipt: order.status === "paid" ? order.payment_ref : null });
  } catch (e: any) {
    res.status(500).json({ error: e.message || "Could not check status" });
  }
});

export default router;
