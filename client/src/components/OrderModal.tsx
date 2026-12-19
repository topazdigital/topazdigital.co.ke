import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Loader2, MessageCircle, ShieldCheck, X } from "lucide-react";
import { domainsApi, hostingApi, mpesaApi } from "@/lib/api";
import { SITE, waLink } from "@/lib/site";

type Props = {
  kind: "domain" | "hosting";
  title: string;
  lines: { label: string; value: string }[];
  total: number;
  sld?: string;
  tld?: string;
  plan?: { slug: string; name: string; category?: string; price: number; yearly_price?: number; period?: string };
  onClose: () => void;
};

type Step = "form" | "stk" | "done" | "failed";

const empty = { name: "", email: "", phone: "", company: "", city: "Nairobi", address: "", domain: "", notes: "" };

export default function OrderModal({ kind, title, lines, total, sld, tld, plan, onClose }: Props) {
  const [form, setForm] = useState(empty);
  const [step, setStep] = useState<Step>("form");
  const monthly = kind === "hosting" ? Number(plan?.price || total) : Number(total);
  const yearly = Number(plan?.yearly_price || 0) || monthly * 12;
  const category = plan?.category || "shared";
  const [months, setMonths] = useState<number>(kind === "hosting" && category === "shared" ? 12 : 1);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [ref, setRef] = useState("");
  const [amount, setAmount] = useState(total);
  const [orderStatus, setOrderStatus] = useState("");
  const displayAmount = ref ? amount : kind === "hosting" ? (months === 12 ? yearly : monthly) : Number(total);
  const shownLines = lines.map((l) => (l.label === "Billing" ? { ...l, value: months === 12 ? "12 months" : "1 month" } : l));
  const timer = useRef<number | null>(null);
  const stopped = useRef(false);
  const pollCount = useRef(0);

  const stopPolling = () => {
    if (timer.current) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      stopped.current = true;
      stopPolling();
    };
  }, [onClose]);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const startPolling = (orderRef: string) => {
    stopPolling();
    stopped.current = false;
    pollCount.current = 0;
    timer.current = window.setInterval(async () => {
      if (stopped.current) return;
      pollCount.current += 1;
      try {
        const s: any = await mpesaApi.status(orderRef);
        if (stopped.current) return;
        const st = String(s.status || "");
        if (st === "active" || st === "provisioning_failed") {
          setOrderStatus(st);
          setStep("done");
          stopPolling();
        } else if (st === "paid" || st === "provisioning") {
          setOrderStatus(st);
          // Payment is confirmed. Keep checking for a short while in case setup finishes.
          setStep("done");
          if (pollCount.current >= 12) stopPolling();
        } else if (st === "payment_failed") {
          setOrderStatus(st);
          setErr("The M-Pesa request was cancelled or timed out. You can try again.");
          setStep("failed");
          stopPolling();
        } else if (pollCount.current >= 45) {
          setOrderStatus(st || "pending");
          setStep("done");
          stopPolling();
        }
      } catch {
        // Keep polling.
      }
    }, 4000);
  };

  const push = async (orderRef: string) => {
    setErr("");
    setStep("stk");
    try {
      const m: any = await mpesaApi.stkpush({ order_ref: orderRef, phone: form.phone });
      setInfo(m.message || "Check your phone and enter your M-Pesa PIN to complete payment.");
      startPolling(orderRef);
    } catch (e: any) {
      setInfo("");
      setErr(e?.response?.data?.error || "We could not send the M-Pesa prompt. Try again, or send us a message on WhatsApp.");
      setStep("failed");
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (form.name.trim().length < 2) return setErr("Please enter your full name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) return setErr("Please enter a valid email address.");
    if (form.phone.replace(/\D/g, "").length < 9) return setErr("Please enter a valid M-Pesa phone number.");
    if (kind === "hosting" && form.domain.trim() && !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(form.domain.trim())) {
      return setErr("Enter a valid domain name, for example yourbrand.co.ke, or leave it blank.");
    }
    setErr("");
    setBusy(true);
    try {
      let d: any;
      if (kind === "domain") {
        d = await domainsApi.order({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          sld,
          tld,
          company: form.company.trim(),
          city: form.city.trim(),
          address: form.address.trim(),
        });
      } else {
        d = await hostingApi.order({
          slug: plan?.slug,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          domain: form.domain.trim(),
          notes: form.notes.trim(),
          months,
        });
      }
      setRef(d.ref);
      if (d.amount) setAmount(Number(d.amount));
      await push(d.ref);
    } catch (e: any) {
      setErr(e?.response?.data?.error || "We could not start your order. Please try again or send us a message on WhatsApp.");
      setStep("failed");
    }
    setBusy(false);
  };

  const label = kind === "domain" ? "domain" : "hosting plan";
  const waMessage = [
    `Hello Topaz Digital, I have an order on your website.`,
    "",
    `Reference: ${ref || "(not created yet)"}`,
    `Item: ${title}`,
    `Amount: KES ${displayAmount.toLocaleString()}`,
    kind === "hosting" ? `Paid for: ${months === 12 ? "12 months" : "1 month"}` : "",
    form.name ? `Name: ${form.name.trim()}` : "",
    form.phone ? `Phone: ${form.phone.trim()}` : "",
    "",
    "Please help me complete it.",
  ]
    .filter((l) => l !== "")
    .join("\n");

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white shadow-soft sm:rounded-[2rem]">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-navy-100 bg-white px-5 py-4 sm:px-6">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-600">{kind === "domain" ? "Domain order" : "Hosting order"}</p>
            <h2 className="mt-0.5 font-display text-lg font-extrabold tracking-tight text-navy-950">{title}</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-600 transition hover:bg-navy-100">
            <X size={17} />
          </button>
        </div>

        <div className="px-5 py-5 sm:px-6">
          <div className="rounded-2xl border border-navy-100 bg-[#f8faff] p-4">
            <ul className="space-y-1.5 text-sm">
              {shownLines.map((l) => (
                <li key={l.label} className="flex items-start justify-between gap-3">
                  <span className="text-navy-600">{l.label}</span>
                  <span className="text-right font-bold text-navy-950">{l.value}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-dashed border-navy-200 pt-3 text-sm font-extrabold text-navy-950">
              <span>Pay today</span>
              <span>KES {displayAmount.toLocaleString()}</span>
            </div>
          </div>

          {step === "form" && (
            <form onSubmit={submit} className="mt-5 space-y-3.5">
              {kind === "hosting" && (
                <div>
                  <p className="mb-2 text-xs font-extrabold text-navy-800">How long do you want to pay for?</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setMonths(12)}
                      aria-pressed={months === 12}
                      className={`rounded-2xl border p-3 text-left transition ${months === 12 ? "border-brand-600 bg-brand-50 ring-2 ring-brand-200" : "border-navy-100 bg-white hover:border-brand-200"}`}
                    >
                      <span className="block text-xs font-extrabold text-navy-950">12 months</span>
                      <span className="mt-0.5 block font-display text-base font-extrabold text-topaz-600">KES {yearly.toLocaleString()}</span>
                      <span className="mt-0.5 block text-[10px] font-semibold text-navy-500">One full year, paid once</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMonths(1)}
                      aria-pressed={months === 1}
                      className={`rounded-2xl border p-3 text-left transition ${months === 1 ? "border-brand-600 bg-brand-50 ring-2 ring-brand-200" : "border-navy-100 bg-white hover:border-brand-200"}`}
                    >
                      <span className="block text-xs font-extrabold text-navy-950">1 month</span>
                      <span className="mt-0.5 block font-display text-base font-extrabold text-topaz-600">KES {monthly.toLocaleString()}</span>
                      <span className="mt-0.5 block text-[10px] font-semibold text-navy-500">One month at a time</span>
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] font-medium leading-relaxed text-navy-500">
                    12 months covers a full year of hosting. You pay the full amount once by M-Pesa.
                  </p>
                </div>
              )}
              <div>
                <label htmlFor="om-name" className="mb-1.5 block text-xs font-extrabold text-navy-800">Full name *</label>
                <input id="om-name" required value={form.name} onChange={set("name")} placeholder="e.g. Jane Wanjiku" className="input-base" autoComplete="name" />
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="om-email" className="mb-1.5 block text-xs font-extrabold text-navy-800">Email address *</label>
                  <input id="om-email" required type="email" value={form.email} onChange={set("email")} placeholder="you@company.co.ke" className="input-base" autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="om-phone" className="mb-1.5 block text-xs font-extrabold text-navy-800">M-Pesa phone *</label>
                  <input id="om-phone" required type="tel" value={form.phone} onChange={set("phone")} placeholder="07XX XXX XXX" className="input-base" autoComplete="tel" />
                </div>
              </div>

              {kind === "domain" && (
                <>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="om-company" className="mb-1.5 block text-xs font-extrabold text-navy-800">Business name (optional)</label>
                      <input id="om-company" value={form.company} onChange={set("company")} placeholder="If you register for a company" className="input-base" autoComplete="organization" />
                    </div>
                    <div>
                      <label htmlFor="om-city" className="mb-1.5 block text-xs font-extrabold text-navy-800">Town</label>
                      <input id="om-city" value={form.city} onChange={set("city")} placeholder="Nairobi" className="input-base" />
                    </div>
                  </div>
                  <p className="text-[11px] font-medium leading-relaxed text-navy-500">We need a contact name, email, phone and town for the domain record. Your details are not shown publicly.</p>
                </>
              )}

              {kind === "hosting" && (
                <>
                  <div>
                    <label htmlFor="om-domain" className="mb-1.5 block text-xs font-extrabold text-navy-800">Domain name for your hosting</label>
                    <input id="om-domain" value={form.domain} onChange={set("domain")} placeholder="yourbrand.co.ke" className="input-base" autoComplete="off" />
                    <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-navy-500">
                      Use a domain you already own. Need a new one? <a href="/domains" className="font-bold text-brand-700 underline">Register a domain first</a>, or leave this blank and we will ask you on WhatsApp.
                    </p>
                  </div>
                  {category !== "shared" && (
                    <p className="rounded-xl border border-topaz-200 bg-topaz-50 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-navy-700">
                      Our team sets up VPS and cloud servers by hand. After you pay, we will contact you on WhatsApp to confirm the setup.
                    </p>
                  )}
                  <div>
                    <label htmlFor="om-notes" className="mb-1.5 block text-xs font-extrabold text-navy-800">Notes (optional)</label>
                    <textarea id="om-notes" rows={2} value={form.notes} onChange={set("notes")} placeholder="Tell us about your website or anything we should know." className="input-base resize-y" />
                  </div>
                </>
              )}

              {err && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{err}</p>}

              <button type="submit" disabled={busy} className="btn-primary w-full !py-3.5">
                {busy ? "Starting your order…" : `Pay KES ${displayAmount.toLocaleString()} with M-Pesa`} <ArrowRight size={16} />
              </button>
              <p className="flex items-start justify-center gap-1.5 text-center text-[11px] font-medium text-navy-500">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand-500" />
                You will get an M-Pesa prompt on your phone. Payment is handled by PayHero.
              </p>
            </form>
          )}

          {step === "stk" && (
            <div className="mt-5 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600">
                <Loader2 size={26} className="animate-spin" />
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950">Check your phone</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-navy-600">{info || "Enter your M-Pesa PIN on the prompt to complete payment."}</p>
              <div className="mt-4 rounded-2xl bg-navy-950 p-4 text-white">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">Order reference</p>
                <p className="mt-1 font-display text-xl font-extrabold tracking-wide">{ref}</p>
                <p className="mt-1 text-xs text-navy-300">Amount: KES {amount.toLocaleString()}</p>
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-navy-500">
                <Clock3 size={13} /> Waiting for payment… this page updates on its own.
              </p>
            </div>
          )}

          {step === "done" && (
            <div className="mt-5">
              <div className={`rounded-2xl border p-4 text-sm ${orderStatus === "active" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}>
                <p className="flex items-center gap-2 font-extrabold">
                  <CheckCircle2 size={18} /> {orderStatus === "active" ? "Payment received. Your order is ready!" : orderStatus === "pending" ? "Order received" : "Payment received!"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed">
                  {orderStatus === "active"
                    ? kind === "domain"
                      ? "Your domain is registered and active. We will send your setup details on WhatsApp or email shortly."
                      : "Your hosting account is ready. We will send your cPanel login details on WhatsApp or email shortly."
                    : orderStatus === "pending"
                    ? "If you completed the M-Pesa prompt, wait a minute and check your order again. If you did not pay, use the button below to try again."
                    : "We are finishing your setup now. Keep your reference safe. We will send your details on WhatsApp or email shortly."}
                </p>
              </div>
              <div className="mt-4 rounded-2xl bg-navy-950 p-4 text-center text-white">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">Order reference</p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-wide">{ref}</p>
                <p className="mt-1 text-xs text-navy-300">{title} · KES {amount.toLocaleString()}</p>
              </div>
              <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full !py-3">
                <MessageCircle size={17} /> Send Details on WhatsApp
              </a>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <a href={`/track?ref=${encodeURIComponent(ref)}`} className="btn-secondary w-full !py-3">Track This Order</a>
                <button onClick={onClose} className="btn-secondary w-full !py-3">Close</button>
              </div>
              {orderStatus === "pending" && (
                <button onClick={() => push(ref)} className="mt-3 w-full text-center text-xs font-bold text-brand-700 underline">Try M-Pesa again</button>
              )}
            </div>
          )}

          {step === "failed" && (
            <div className="mt-5">
              <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-semibold text-rose-800">{err || "Something went wrong."}</div>
              {ref && (
                <div className="mt-4 rounded-2xl bg-navy-950 p-4 text-center text-white">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">Order reference</p>
                  <p className="mt-1 font-display text-2xl font-extrabold tracking-wide">{ref}</p>
                  <p className="mt-1 text-xs text-navy-300">{title} · KES {amount.toLocaleString()}</p>
                </div>
              )}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ref && (
                  <button onClick={() => push(ref)} className="btn-primary w-full !py-3">
                    Try M-Pesa Again <ArrowRight size={15} />
                  </button>
                )}
                <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className={`btn-secondary w-full !py-3 ${!ref ? "sm:col-span-2" : ""}`}>
                  <MessageCircle size={16} /> Get Help on WhatsApp
                </a>
              </div>
              <p className="mt-3 text-center text-[11px] font-medium text-navy-500">Or call {SITE.phoneDisplay}. We can finish your {label} order by phone.</p>
              {!ref && (
                <button onClick={() => { setStep("form"); setErr(""); }} className="mt-3 w-full text-center text-xs font-bold text-brand-700 underline">Back to the form</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
