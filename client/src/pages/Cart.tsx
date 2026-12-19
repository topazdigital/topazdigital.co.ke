import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { CartArt } from "@/components/Graphics";
import CtaBanner from "@/components/CtaBanner";
import { useCart, saveLocalOrder, type LocalOrder } from "@/lib/cart";
import { ordersApi, mpesaApi } from "@/lib/api";
import { SITE, usdToKes, waLink } from "@/lib/site";
import { productImage } from "@/lib/image";

type OrderResult = {
  ref: string;
  totalKes: number;
  totalUsd: number;
  items: { title: string; qty: number; price: number }[];
  viaApi: boolean;
  mpesaOk: boolean;
  mpesaMessage: string;
  method: string;
};

const emptyForm = { customer_name: "", customer_email: "", customer_phone: "", payment_method: "mpesa", notes: "" };

export default function Cart() {
  const { items, remove, setQty, clear, count, total } = useCart();
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [result, setResult] = useState<OrderResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [payStatus, setPayStatus] = useState<"idle" | "pending" | "paid" | "failed">("idle");
  const [receipt, setReceipt] = useState("");

  useEffect(() => {
    if (!result || !result.mpesaOk) return;
    let stop = false;
    const check = async () => {
      try {
        const s: any = await mpesaApi.status(result.ref);
        if (stop) return true;
        if (s.status === "paid") {
          setPayStatus("paid");
          setReceipt(s.receipt || "");
          return true;
        }
        if (s.status === "payment_failed") {
          setPayStatus("failed");
          return true;
        }
      } catch {
        // keep checking
      }
      return false;
    };
    check();
    const id = setInterval(async () => {
      if (await check()) clearInterval(id);
    }, 4000);
    const stopTimer = setTimeout(() => clearInterval(id), 180000);
    return () => {
      stop = true;
      clearInterval(id);
      clearTimeout(stopTimer);
    };
  }, [result]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;
    if (form.customer_name.trim().length < 2) return setErr("Please enter your full name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.customer_email.trim())) return setErr("Please enter a valid email address.");
    const digits = form.customer_phone.replace(/\D/g, "");
    if (digits.length < 9) return setErr("Please enter a valid phone number for your order and M-Pesa.");
    setErr("");
    setBusy(true);

    const totalUsd = total;
    const totalKes = usdToKes(totalUsd);
    const orderItems = items.map((i) => ({ title: i.title, qty: i.qty, price: i.price }));

    let ref = "";
    let viaApi = false;
    try {
      const d: any = await ordersApi.create({
        ...form,
        items: items.map((i) => ({ product_id: i.id, slug: i.slug, qty: i.qty })),
      });
      ref = d.ref;
      viaApi = true;
    } catch {
      ref = "TZD-L" + Date.now().toString(36).slice(-6).toUpperCase();
    }

    let mpesaOk = false;
    let mpesaMessage = "";
    if (viaApi && form.payment_method === "mpesa") {
      try {
        const m: any = await mpesaApi.stkpush({ order_ref: ref, phone: form.customer_phone });
        mpesaOk = true;
        setPayStatus("pending");
        setReceipt("");
        mpesaMessage = m.message || "Check your phone and enter your M-Pesa PIN to complete payment.";
      } catch (e: any) {
        mpesaMessage = e?.response?.data?.error || "";
      }
    }

    const local: LocalOrder = {
      ref,
      name: form.customer_name.trim(),
      email: form.customer_email.trim(),
      phone: form.customer_phone.trim(),
      items: orderItems,
      total: totalKes,
      totalUsd,
      status: "pending",
      createdAt: new Date().toISOString(),
      payment_method: form.payment_method,
      notes: form.notes.trim() || undefined,
    };
    saveLocalOrder(local);
    setResult({ ref, totalKes, totalUsd, items: orderItems, viaApi, mpesaOk, mpesaMessage, method: form.payment_method });
    clear();
    setForm(emptyForm);
    setBusy(false);
    window.scrollTo(0, 0);
  };

  const copyRef = async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard may be blocked; the code is visible on screen
    }
  };

  if (result) {
    const orderMessage = [
      "Hello Topaz Digital, I have just placed an order on your website.",
      "",
      `Order reference: ${result.ref}`,
      ...result.items.map((i) => `- ${i.qty} × ${i.title} ($${i.price})`),
      "",
      `Total: $${result.totalUsd} (about KES ${result.totalKes.toLocaleString()})`,
      result.method === "bank" ? "Payment method: Bank transfer" : "Payment method: M-Pesa",
      "",
      "Please confirm my order and send the download details.",
    ].join("\n");

    return (
      <>
        <SEO title="Order Received | Topaz Digital Shop" description="Your Topaz Digital shop order has been received." noindex />
        <section className="section bg-hero">
          <div className="container-x">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-[2.25rem] border border-navy-100 bg-white shadow-soft">
              <div className="bg-navy-950 p-7 text-center text-white sm:p-9">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <CheckCircle2 size={28} />
                </span>
                <h1 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Order received!</h1>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-navy-200">
                  Thank you. Your order was saved. Complete the payment below and we will send your download details.
                </p>
                <div className="mx-auto mt-5 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-topaz-300">Order reference</span>
                  <span className="font-display text-lg font-extrabold tracking-wide">{result.ref}</span>
                  <button onClick={() => copyRef(result.ref)} aria-label="Copy order reference" className="rounded-lg bg-white/10 p-1.5 text-white transition hover:bg-white/20">
                    {copied ? <CheckCircle2 size={15} /> : <Copy size={15} />}
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {payStatus === "paid" ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                    <p className="font-extrabold">Payment received. Thank you!</p>
                    <p className="mt-1 text-xs leading-relaxed">
                      We received KES {result.totalKes.toLocaleString()}{receipt ? ` (receipt ${receipt})` : ""}. We will send your download details on WhatsApp or email shortly.
                    </p>
                  </div>
                ) : result.mpesaOk ? (
                  <div className={`rounded-2xl border p-4 text-sm ${payStatus === "failed" ? "border-rose-200 bg-rose-50 text-rose-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}>
                    <p className="font-extrabold">{payStatus === "failed" ? "M-Pesa payment was not completed." : "M-Pesa request sent to your phone."}</p>
                    <p className="mt-1 text-xs leading-relaxed">
                      {payStatus === "failed"
                        ? "The prompt was cancelled or timed out. Place the order again to get a new prompt, or pay manually below."
                        : `${result.mpesaMessage} Waiting for payment… this page updates automatically.`}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-sm text-navy-800">
                    <p className="font-extrabold">
                      {result.method === "bank" ? "Bank transfer payment" : "Complete your M-Pesa payment"}
                    </p>
                    {result.method === "bank" ? (
                      <p className="mt-1 text-xs leading-relaxed">
                        Send us a WhatsApp message with your order reference <strong>{result.ref}</strong> and we will share our bank details. We deliver your files once the payment reflects.
                      </p>
                    ) : (
                      <>
                        <p className="mt-1 text-xs leading-relaxed">
                          Send <strong>KES {result.totalKes.toLocaleString()}</strong> by M-Pesa to <strong>{SITE.phoneDisplay}</strong> (Topaz Digital). Use your order reference <strong>{result.ref}</strong> as the reason. Then send us the M-Pesa confirmation on WhatsApp.
                        </p>
                        {result.mpesaMessage && (
                          <p className="mt-2 rounded-xl bg-white/70 px-3 py-2 text-[11px] leading-relaxed text-navy-600">
                            Automatic M-Pesa prompt is not available right now ({result.mpesaMessage}). Use the manual steps above.
                          </p>
                        )}
                      </>
                    )}
                  </div>
                )}

                <div className="mt-6 rounded-2xl border border-navy-100 bg-[#f8faff] p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-navy-500">Order summary</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    {result.items.map((i) => (
                      <li key={i.title} className="flex items-start justify-between gap-3">
                        <span className="text-navy-700">{i.qty} × {i.title}</span>
                        <span className="shrink-0 font-bold text-navy-950">${(i.price * i.qty).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex items-center justify-between border-t border-dashed border-navy-200 pt-3 text-sm font-extrabold text-navy-950">
                    <span>Total</span>
                    <span>${result.totalUsd.toFixed(2)} <span className="text-xs font-bold text-navy-500">≈ KES {result.totalKes.toLocaleString()}</span></span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-navy-500">
                    Prices are set in US dollars. The KES amount uses an indicative rate; we confirm the exact shilling amount on WhatsApp before you pay.
                  </p>
                </div>

                <a href={waLink(orderMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full !py-3.5">
                  <MessageCircle size={17} /> Send Order on WhatsApp
                </a>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Link to={`/track?ref=${encodeURIComponent(result.ref)}`} className="btn-secondary w-full !py-3">Track This Order</Link>
                  <Link to="/shop" className="btn-secondary w-full !py-3">Continue Shopping</Link>
                </div>
                <p className="mt-4 text-center text-[11px] font-medium text-navy-500">
                  We confirm every order by WhatsApp or email before delivery. Questions? Call {SITE.phoneDisplay}.
                </p>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Your Cart & Checkout | Topaz Digital Shop"
        description="Review your cart and check out securely. Pay by M-Pesa or bank transfer and get your digital products delivered fast."
        noindex
      />

      <PageHero
        eyebrow="Topaz Shop"
        crumbs={[{ label: "Shop", to: "/shop" }, { label: "Cart & Checkout" }]}
        title="Your Cart"
        description={count > 0 ? `You have ${count} item${count === 1 ? "" : "s"} in your cart. Review your order and check out below.` : "Your cart is waiting for something great."}
        visual={<CartArt />}
      />

      <section className="section bg-white !pt-10">
        <div className="container-x">
          {items.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-[2rem] border border-dashed border-navy-200 bg-[#f8faff] py-16 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card"><ShoppingBag size={28} /></span>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-navy-950">Your cart is empty.</h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-navy-600">
                Browse themes, plugins, scripts and mobile apps in the shop. Add what you like and come back here to check out.
              </p>
              <Link to="/shop" className="btn-blue mt-6">Browse the Shop <ArrowRight size={16} /></Link>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="space-y-4">
                  {items.map((i) => (
                    <div key={i.slug} className="flex flex-col gap-4 rounded-3xl border border-navy-100 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
                      <Link to={`/shop/${i.slug}`} className="h-24 w-full shrink-0 overflow-hidden rounded-2xl bg-brand-50 sm:h-20 sm:w-28">
                        {i.image_url ? (
                          <img src={productImage(i.image_url)} alt={i.title} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center text-brand-300"><ShoppingBag size={26} /></span>
                        )}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link to={`/shop/${i.slug}`} className="line-clamp-2 text-sm font-extrabold leading-snug text-navy-950 hover:text-brand-700">{i.title}</Link>
                        <p className="mt-1 text-xs font-semibold text-navy-500">${i.price} each</p>
                        <button onClick={() => remove(i.slug)} className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-700">
                          <Trash2 size={12} /> Remove
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="inline-flex items-center rounded-full border border-navy-200 bg-white">
                          <button onClick={() => setQty(i.slug, i.qty - 1)} aria-label={`Decrease quantity of ${i.title}`} className="flex h-8 w-8 items-center justify-center rounded-l-full text-navy-700 hover:bg-brand-50"><Minus size={14} /></button>
                          <span className="w-8 text-center text-sm font-extrabold text-navy-950" aria-live="polite">{i.qty}</span>
                          <button onClick={() => setQty(i.slug, i.qty + 1)} aria-label={`Increase quantity of ${i.title}`} className="flex h-8 w-8 items-center justify-center rounded-r-full text-navy-700 hover:bg-brand-50"><Plus size={14} /></button>
                        </div>
                        <p className="font-display text-lg font-extrabold text-navy-950">${(i.price * i.qty).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link to="/shop" className="btn-ghost !px-0"><ArrowLeft size={15} /> Continue shopping</Link>
                  <button onClick={() => { if (confirm("Remove all items from your cart?")) clear(); }} className="text-xs font-bold text-navy-500 underline hover:text-rose-600">Clear cart</button>
                </div>
              </div>

              <aside>
                <form onSubmit={submit} className="rounded-[2rem] border border-navy-100 bg-white p-6 shadow-soft sm:p-7">
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950">Checkout</h2>
                  <p className="mt-1.5 text-sm text-navy-600">Enter your details to place your order.</p>

                  <div className="mt-5 rounded-2xl bg-navy-950 p-4 text-white">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="text-navy-200">{count} item{count === 1 ? "" : "s"}</span>
                      <span className="font-display text-xl font-extrabold">${total.toFixed(2)}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2 text-xs">
                      <span className="text-navy-300">Approx. M-Pesa amount</span>
                      <span className="font-bold text-topaz-300">KES {usdToKes(total).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="order-name" className="mb-1.5 block text-xs font-extrabold text-navy-800">Full name *</label>
                      <input id="order-name" required value={form.customer_name} onChange={set("customer_name")} placeholder="e.g. Jane Wanjiku" className="input-base" autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="order-email" className="mb-1.5 block text-xs font-extrabold text-navy-800">Email address *</label>
                      <input id="order-email" required type="email" value={form.customer_email} onChange={set("customer_email")} placeholder="you@company.co.ke" className="input-base" autoComplete="email" />
                    </div>
                    <div>
                      <label htmlFor="order-phone" className="mb-1.5 block text-xs font-extrabold text-navy-800">Phone / M-Pesa number *</label>
                      <input id="order-phone" required type="tel" value={form.customer_phone} onChange={set("customer_phone")} placeholder="07XX XXX XXX" className="input-base" autoComplete="tel" />
                    </div>
                    <div>
                      <label htmlFor="order-payment" className="mb-1.5 block text-xs font-extrabold text-navy-800">Payment method</label>
                      <select id="order-payment" value={form.payment_method} onChange={set("payment_method")} className="input-base">
                        <option value="mpesa">M-Pesa (prompt on my phone or manual)</option>
                        <option value="bank">Bank transfer</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="order-notes" className="mb-1.5 block text-xs font-extrabold text-navy-800">Notes (optional)</label>
                      <textarea id="order-notes" rows={2} value={form.notes} onChange={set("notes")} placeholder="Anything we should know about your order?" className="input-base resize-y" />
                    </div>
                  </div>

                  {err && <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{err}</p>}

                  <button type="submit" disabled={busy} className="btn-primary mt-5 w-full !py-4">
                    {busy ? "Placing your order…" : `Place Order — $${total.toFixed(2)}`} <ArrowRight size={16} />
                  </button>
                  <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-[11px] font-medium text-navy-500">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand-500" />
                    Digital products. Delivered by WhatsApp or email once payment is confirmed.
                  </p>
                </form>
              </aside>
            </div>
          )}
        </div>
      </section>

      {items.length > 0 && (
        <CtaBanner
          title="Need Help Before You Buy?"
          text="Ask us whether a product fits your project, or request installation. We reply fast on WhatsApp."
          primaryLabel="Ask a Question"
        />
      )}
    </>
  );
}
