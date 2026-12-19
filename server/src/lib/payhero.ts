// Shared PayHero M-Pesa helpers. Used by shop orders and service orders
// (domains and hosting).
const DEFAULT_BASE = "https://backend.payhero.co.ke";
const DEFAULT_CALLBACK = "https://topazdigital.co.ke/api/mpesa/callback";

export function payheroConfigured() {
  return !!(process.env.PAYHERO_USERNAME && process.env.PAYHERO_PASSWORD && process.env.PAYHERO_CHANNEL_ID);
}

export function payheroAuth() {
  const user = process.env.PAYHERO_USERNAME;
  const pass = process.env.PAYHERO_PASSWORD;
  if (!user || !pass) throw httpError(503, "M-Pesa is not configured yet");
  return "Basic " + Buffer.from(`${user}:${pass}`).toString("base64");
}

function baseUrl() {
  return (process.env.PAYHERO_BASE_URL || DEFAULT_BASE).replace(/\/+$/, "");
}

export function httpError(status: number, message: string) {
  return Object.assign(new Error(message), { status });
}

// PayHero STK push works with the local format: 07XXXXXXXX or 01XXXXXXXX.
export function normalizePhone(phone: string) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("254")) return "0" + digits.slice(3);
  if (digits.startsWith("0")) return digits;
  if (digits.startsWith("7") || digits.startsWith("1")) return "0" + digits;
  return digits;
}

// PayHero sets success:true for the API call itself, even while a payment is queued.
// Only the status field says whether the customer paid. Status values: QUEUED, SUCCESS, FAILED.
export function payheroState(data: any): "paid" | "failed" | "pending" {
  const s = String(data?.status || data?.response?.Status || "").toUpperCase();
  if (s === "SUCCESS" || s === "SUCCESSFUL") return "paid";
  if (s === "FAILED" || s === "CANCELLED" || s === "CANCELED") return "failed";
  return "pending";
}

export function payheroReceipt(data: any) {
  return String(data?.provider_reference || data?.payment_reference || data?.receipt || "").trim();
}

export async function payheroStatus(reference: string) {
  const r = await fetch(`${baseUrl()}/api/v2/transaction-status?reference=${encodeURIComponent(reference)}`, {
    headers: { Authorization: payheroAuth() },
    signal: AbortSignal.timeout(15000),
  });
  const data: any = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.message || data?.error || "Could not check payment status");
  return data;
}

export async function payheroStkPush(input: { reference: string; phone: string; amount: number; customerName?: string }) {
  const phoneNumber = normalizePhone(input.phone);
  if (phoneNumber.length !== 10 || !/^0[17]\d{8}$/.test(phoneNumber)) {
    throw httpError(400, "Enter a valid M-Pesa phone number.");
  }
  const auth = payheroAuth();
  const channelId = Number(process.env.PAYHERO_CHANNEL_ID || 0);
  if (!channelId) throw httpError(503, "M-Pesa is not configured yet");
  const amount = Math.max(1, Math.round(Number(input.amount) || 0));
  const callbackUrl = process.env.PAYHERO_CALLBACK_URL || DEFAULT_CALLBACK;

  const r = await fetch(`${baseUrl()}/api/v2/payments`, {
    method: "POST",
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount,
      phone_number: phoneNumber,
      channel_id: channelId,
      provider: "m-pesa",
      external_reference: input.reference,
      customer_name: input.customerName || "Customer",
      callback_url: callbackUrl,
    }),
    signal: AbortSignal.timeout(25000),
  });
  const data: any = await r.json().catch(() => ({}));
  console.log("PayHero STK response:", r.status, JSON.stringify(data));
  const statusUp = String(data.status || "").toUpperCase();
  if (
    !r.ok ||
    data.success === false ||
    !data.reference ||
    (statusUp && statusUp !== "QUEUED" && statusUp !== "SUCCESS")
  ) {
    throw httpError(502, data.message || data.error || data.error_message || "M-Pesa prompt was not sent. Try again.");
  }
  return {
    reference: String(data.reference),
    message: "Check your phone and enter your M-Pesa PIN to complete payment.",
  };
}
