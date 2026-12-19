import { Router } from "express";
import { query, run } from "../db.js";
import {
  payheroConfigured,
  normalizePhone,
  payheroState,
  payheroReceipt,
  payheroStatus,
  payheroStkPush,
} from "../lib/payhero.js";
import { markServiceOrderPaid } from "../lib/serviceOrders.js";

// PayHero M-Pesa STK push for shop orders and domain/hosting orders.
// Env: PAYHERO_USERNAME, PAYHERO_PASSWORD, PAYHERO_CHANNEL_ID,
// optional PAYHERO_CALLBACK_URL (default https://topazdigital.co.ke/api/mpesa/callback).
const router = Router();

async function findOrder(ref: string): Promise<{ table: "orders" | "service_orders"; order: any } | null> {
  const refUp = String(ref || "").trim().toUpperCase();
  if (!refUp) return null;
  const rows = await query("SELECT * FROM orders WHERE ref = ?", [refUp]);
  if (rows.length) return { table: "orders", order: rows[0] };
  const srows = await query("SELECT * FROM service_orders WHERE ref = ?", [refUp]);
  if (srows.length) return { table: "service_orders", order: srows[0] };
  return null;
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
      const found = await findOrder(orderRef);
      if (found?.table === "orders") {
        const order = found.order;
        if (order.status !== "paid") {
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
      } else if (found?.table === "service_orders") {
        const order = found.order;
        if (callbackOk) {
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
          if (verified) await markServiceOrderPaid(order.ref, verifiedReceipt || transRef || order.payment_ref || "");
        } else {
          await run("UPDATE service_orders SET status = 'payment_failed' WHERE id = ? AND status = 'pending'", [order.id]);
        }
      }
    }
  } catch (e) {
    console.error("PayHero callback error", e);
  }
  res.json({ ResultCode: 0, ResultDesc: "Accepted" });
});

// Start an STK push for an order (shop, domain or hosting).
router.post("/stkpush", async (req, res) => {
  try {
    const { order_ref, phone } = req.body || {};
    const found = await findOrder(String(order_ref || ""));
    if (!found) return res.status(404).json({ error: "Order not found" });
    const order = found.order;
    if (["paid", "provisioning", "active", "processing", "delivered"].includes(order.status)) {
      return res.status(400).json({ error: "Order is already paid" });
    }
    if (found.table === "service_orders" && !["pending", "payment_failed"].includes(order.status)) {
      return res.status(400).json({ error: "This order cannot be paid now. Please contact us on WhatsApp." });
    }
    const phoneNumber = normalizePhone(String(phone || ""));
    if (phoneNumber.length !== 10 || !/^0[17]\d{8}$/.test(phoneNumber)) {
      return res.status(400).json({ error: "Enter a valid M-Pesa phone number." });
    }
    const result = await payheroStkPush({
      reference: order.ref,
      phone: phoneNumber,
      amount: Number(order.amount) || 0,
      customerName: order.customer_name || "Customer",
    });
    if (found.table === "orders") {
      await run("UPDATE orders SET payment_ref = ?, payment_method = 'mpesa' WHERE id = ?", [result.reference, order.id]);
    } else {
      await run(
        "UPDATE service_orders SET payment_ref = ?, payment_method = 'mpesa', status = CASE WHEN status = 'payment_failed' THEN 'pending' ELSE status END WHERE id = ?",
        [result.reference, order.id]
      );
    }
    res.json({ ok: true, message: result.message, reference: result.reference });
  } catch (e: any) {
    res.status(e.status || 500).json({ error: e.message || "M-Pesa request failed" });
  }
});

// Poll the order status. If the callback was missed, ask PayHero directly.
router.get("/status/:ref", async (req, res) => {
  try {
    const ref = String(req.params.ref || "").trim().toUpperCase();
    const found = await findOrder(ref);
    if (!found) return res.status(404).json({ error: "Order not found" });

    if (found.table === "orders") {
      let order = found.order;
      if (order.status === "pending" && order.payment_ref && payheroConfigured()) {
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
      return res.json({ ref: order.ref, status: order.status, receipt: order.status === "paid" ? order.payment_ref : null });
    }

    let order = found.order;
    if (order.status === "pending" && order.payment_ref && payheroConfigured()) {
      try {
        const st = await payheroStatus(String(order.payment_ref));
        const state = payheroState(st);
        if (state === "paid") {
          const receipt = payheroReceipt(st) || order.payment_ref;
          await markServiceOrderPaid(order.ref, receipt);
          const rows = await query("SELECT * FROM service_orders WHERE id = ?", [order.id]);
          if (rows.length) order = rows[0];
        } else if (state === "failed") {
          await run("UPDATE service_orders SET status = 'payment_failed' WHERE id = ? AND status = 'pending'", [order.id]);
          order = { ...order, status: "payment_failed" };
        }
      } catch (e: any) {
        console.error("PayHero status error:", e?.message || e);
      }
    }
    return res.json({
      ref: order.ref,
      status: order.status,
      kind: order.kind,
      receipt: ["paid", "provisioning", "active", "provisioning_failed"].includes(order.status) ? order.payment_ref : null,
    });
  } catch (e: any) {
    res.status(500).json({ error: e.message || "Could not check status" });
  }
});

export default router;
