import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Copy,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { TrackArt } from "@/components/Graphics";
import CtaBanner from "@/components/CtaBanner";
import { fallbackCyber } from "@/lib/fallback";
import {
  APP_STATUSES,
  ORDER_STATUSES,
  createApplication,
  statusLabel,
  trackReference,
  type LocalApplication,
  type TrackResult,
} from "@/lib/applications";
import { SITE, waLink } from "@/lib/site";

function Timeline({ steps, current, kind }: { steps: string[]; current: string; kind: "application" | "order" }) {
  const idx = steps.indexOf(current);
  const failed = current === "payment_failed" || current === "cancelled";
  return (
    <div>
      {failed ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-bold text-rose-700">
          This {kind} is marked as “{statusLabel(current)}”. Please contact us on WhatsApp so we can help.
        </div>
      ) : (
        <ol className="grid gap-3 sm:grid-cols-4">
          {steps.map((s, i) => {
            const done = idx >= 0 && i <= idx;
            const active = i === idx;
            return (
              <li key={s} className="relative">
                <div className={`h-1.5 rounded-full ${done ? "bg-gradient-to-r from-brand-600 to-topaz-500" : "bg-navy-100"}`} />
                <div className="mt-3 flex items-start gap-2.5">
                  <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${done ? "bg-brand-600 text-white" : "border-2 border-navy-200 bg-white text-navy-400"}`}>
                    {done ? <CheckCircle2 size={14} /> : <span className="text-[10px] font-extrabold">{i + 1}</span>}
                  </span>
                  <div>
                    <p className={`text-xs font-extrabold ${active ? "text-brand-700" : done ? "text-navy-900" : "text-navy-400"}`}>
                      {statusLabel(s)}
                    </p>
                    {active && <p className="mt-0.5 text-[10px] font-semibold text-topaz-600">Current stage</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export default function Track() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const initialRef = searchParams.get("ref") || "";

  // Start an application
  const [serviceSlug, setServiceSlug] = useState(() =>
    fallbackCyber.some((c) => c.slug === initialService) ? initialService : ""
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [createErr, setCreateErr] = useState("");
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState<LocalApplication | null>(null);
  const [copied, setCopied] = useState(false);

  // Check status
  const [refInput, setRefInput] = useState(initialRef);
  const [trackBusy, setTrackBusy] = useState(false);
  const [trackErr, setTrackErr] = useState("");
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState<TrackResult | null>(null);

  const check = async (value?: string) => {
    const ref = (value ?? refInput).trim();
    if (!ref) {
      setTrackErr("Enter your reference number first.");
      return;
    }
    setTrackErr("");
    setChecked(false);
    setTrackBusy(true);
    const found = await trackReference(ref);
    setResult(found);
    setChecked(true);
    setTrackBusy(false);
  };

  useEffect(() => {
    if (initialRef) check(initialRef);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submitCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const svc = fallbackCyber.find((c) => c.slug === serviceSlug);
    if (!svc) return setCreateErr("Please choose the service you need.");
    if (name.trim().length < 2) return setCreateErr("Please enter your full name.");
    if (phone.replace(/\D/g, "").length < 9) return setCreateErr("Please enter a valid phone number.");
    setCreateErr("");
    setCreating(true);
    const app = await createApplication({
      service_slug: svc.slug,
      service_title: svc.title,
      customer_name: name.trim(),
      customer_phone: phone.trim(),
    });
    setCreated(app);
    setRefInput(app.ref);
    setCreating(false);
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard may be blocked
    }
  };

  const selectedService = fallbackCyber.find((c) => c.slug === serviceSlug);
  const grouped = fallbackCyber.reduce<Record<string, any[]>>((acc, c) => {
    (acc[c.category] ||= []).push(c);
    return acc;
  }, {});

  return (
    <>
      <SEO
        title="Track Your Application or Order | Topaz Digital"
        description="Start a cyber service application, get a tracking reference and check the status of your application or shop order."
        keywords="track cyber application Kenya, order status Topaz Digital, cyber service reference"
      />

      <PageHero
        eyebrow="Apply & Track"
        title={
          <>
            Track Your Application{" "}
            <span className="text-topaz-500">or Order.</span>
          </>
        }
        description="Start a cyber service and get a reference number, or check the status of an existing application or shop order."
        visual={<TrackArt />}
      />

      <section className="section bg-white !pt-10">
        <div className="container-x grid items-start gap-8 lg:grid-cols-2">
          {/* Start a cyber application */}
          <div className="card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600"><ClipboardCheck size={21} /></span>
              <div>
                <span className="eyebrow">Start a cyber application</span>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-navy-950">Get a tracking reference</h2>
                <p className="mt-1.5 text-sm text-navy-600">Tell us who you are and which service you need. We will give you a reference to follow your request.</p>
              </div>
            </div>

            {created ? (
              <div className="mt-6">
                <div className="rounded-2xl bg-navy-950 p-5 text-center text-white">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">Your reference number</p>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    <p className="font-display text-3xl font-extrabold tracking-wider">{created.ref}</p>
                    <button onClick={() => copy(created.ref)} aria-label="Copy reference number" className="rounded-lg bg-white/10 p-2 transition hover:bg-white/20">
                      {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-navy-200">{created.serviceTitle} · {created.name}</p>
                </div>

                <div className="mt-4 rounded-2xl border border-navy-100 bg-[#f8faff] p-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-navy-500">What happens next</p>
                  <Timeline steps={APP_STATUSES} current={created.status} kind="application" />
                </div>

                <div className="mt-4 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-xs leading-relaxed text-navy-700">
                  <strong className="font-extrabold text-navy-950">Keep this reference safe.</strong> Send your documents and the reference number to us on WhatsApp so we can start processing your request.
                </div>

                <a
                  href={waLink(`Hello Topaz Digital, I have started a cyber application.\nReference: ${created.ref}\nService: ${created.serviceTitle}\nName: ${created.name}\nPhone: ${created.phone}\n\nI will send my documents here.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-4 w-full !py-3.5"
                >
                  <MessageCircle size={17} /> Send Documents on WhatsApp
                </a>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <Link to={`/cyber/${created.serviceSlug}`} className="btn-secondary w-full !py-3">View Service Details</Link>
                  <button onClick={() => { setCreated(null); setName(""); setPhone(""); setServiceSlug(""); }} className="btn-secondary w-full !py-3">Start Another</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submitCreate} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="track-service" className="mb-1.5 block text-xs font-extrabold text-navy-800">Which service do you need? *</label>
                  <select id="track-service" required value={serviceSlug} onChange={(e) => setServiceSlug(e.target.value)} className="input-base">
                    <option value="">Select a service…</option>
                    {Object.entries(grouped).map(([cat, list]) => (
                      <optgroup key={cat} label={cat}>
                        {list.map((c) => (
                          <option key={c.slug} value={c.slug}>{c.title} — KES {Number(c.price).toLocaleString()}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  {selectedService && (
                    <p className="mt-2 text-[11px] font-semibold text-navy-500">
                      {selectedService.turnaround ? `Usual turnaround: ${selectedService.turnaround}. ` : ""}
                      {selectedService.requirements ? `You will need: ${selectedService.requirements}.` : ""}
                    </p>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="track-name" className="mb-1.5 block text-xs font-extrabold text-navy-800">Full name *</label>
                    <input id="track-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Jane Wanjiku" className="input-base" autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="track-phone" className="mb-1.5 block text-xs font-extrabold text-navy-800">Phone / WhatsApp *</label>
                    <input id="track-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XX XXX XXX" className="input-base" autoComplete="tel" />
                  </div>
                </div>
                {createErr && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{createErr}</p>}
                <button type="submit" disabled={creating} className="btn-primary w-full !py-3.5">
                  {creating ? "Creating your reference…" : "Get My Reference"} <ArrowRight size={16} />
                </button>
                <p className="flex items-start gap-1.5 text-[11px] font-medium text-navy-500">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand-500" />
                  No payment is needed to get a reference. We confirm the price and requirements with you on WhatsApp before work starts.
                </p>
              </form>
            )}
          </div>

          {/* Check status */}
          <div className="card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Search size={20} /></span>
              <div>
                <span className="eyebrow">Check status</span>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-navy-950">Track an application or order</h2>
                <p className="mt-1.5 text-sm text-navy-600">Enter the reference from your application (starts with TZA-) or your order (starts with TZD-, TZD-D- or TZD-H-).</p>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); check(); }} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500" size={18} />
                <input
                  value={refInput}
                  onChange={(e) => setRefInput(e.target.value.toUpperCase())}
                  placeholder="e.g. TZA-ABC123"
                  aria-label="Reference number"
                  className="input-base !pl-11 uppercase"
                />
              </div>
              <button type="submit" disabled={trackBusy} className="btn-blue shrink-0 !py-3.5">
                {trackBusy ? "Checking…" : "Check Status"}
              </button>
            </form>
            {trackErr && <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{trackErr}</p>}

            {checked && !result && (
              <div className="mt-6 rounded-2xl border border-topaz-200 bg-topaz-50 p-5">
                <p className="font-display text-base font-extrabold text-navy-950">We couldn’t find that reference.</p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-700">
                  Check the code and try again. If you got your reference from us on WhatsApp, send us a message and we will check it for you.
                </p>
                <a href={waLink(`Hi Topaz Digital, I'm trying to track reference ${refInput || "(reference)"} but it was not found.`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 !px-4 !py-2.5 !text-xs">
                  <MessageCircle size={14} /> Ask Us to Check
                </a>
              </div>
            )}

            {result && (
              <div className="mt-6">
                <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl bg-navy-950 p-5 text-white">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">{result.kind === "application" ? "Cyber application" : result.service === "domain" ? "Domain order" : result.service === "hosting" ? "Hosting order" : "Shop order"}</p>
                    <p className="mt-1 font-display text-xl font-extrabold">{result.ref}</p>
                    <p className="mt-0.5 text-sm text-navy-200">{result.title}{result.name ? ` · ${result.name}` : ""}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold ${result.status === "collected" || result.status === "delivered" || result.status === "paid" || result.status === "active" ? "bg-emerald-500 text-white" : result.status === "payment_failed" || result.status === "cancelled" ? "bg-rose-500 text-white" : "bg-topaz-500 text-white"}`}>
                    <Clock3 size={13} /> {statusLabel(result.status)}
                  </span>
                </div>

                <div className="mt-4 rounded-2xl border border-navy-100 bg-[#f8faff] p-4">
                  {result.kind === "order" ? (
                    result.service ? (
                      <Timeline
                        steps={["pending", "paid", "active"]}
                        current={result.status === "provisioning" || result.status === "provisioning_failed" ? "paid" : result.status}
                        kind="order"
                      />
                    ) : (
                      <Timeline steps={ORDER_STATUSES} current={result.status} kind="order" />
                    )
                  ) : (
                    <Timeline steps={APP_STATUSES} current={result.status} kind="application" />
                  )}
                </div>

                {result.kind === "order" && (
                  <div className="mt-4 rounded-2xl border border-navy-100 bg-white p-4">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-navy-500"><ShoppingBag size={14} /> Order items</p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {(result.items || []).map((it, i) => (
                        <li key={i} className="flex items-start justify-between gap-3">
                          <span className="text-navy-700">{it.qty} × {it.title}</span>
                          <span className="shrink-0 font-bold text-navy-950">{result.currency === "KES" ? `KES ${Number(it.price * it.qty).toLocaleString()}` : `$${(it.price * it.qty).toFixed(2)}`}</span>
                        </li>
                      ))}
                    </ul>
                    {result.total && result.currency !== "KES" ? (
                      <p className="mt-3 flex items-center justify-between border-t border-dashed border-navy-200 pt-2.5 text-sm font-extrabold text-navy-950">
                        <span>Total</span><span>KES {Number(result.total).toLocaleString()}</span>
                      </p>
                    ) : null}
                  </div>
                )}

                {result.note && (
                  <p className="mt-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm text-navy-800">
                    <strong className="font-extrabold">Note from our team:</strong> {result.note}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a href={waLink(`Hi Topaz Digital, I'm checking on ${result.kind === "order" ? "order" : "application"} ${result.ref} (${result.title}). Current status shows: ${statusLabel(result.status)}.`)} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 !text-xs">
                    <MessageCircle size={15} /> Ask About This {result.kind === "order" ? "Order" : "Application"}
                  </a>
                  <span className="text-[11px] font-medium text-navy-500">Need help? Call {SITE.phoneDisplay}</span>
                </div>
                {result.local && (
                  <p className="mt-3 text-[11px] leading-relaxed text-navy-500">
                    This reference is saved on this device. Send it to us on WhatsApp so we can update its progress.
                  </p>
                )}
              </div>
            )}

            {!created && !result && (
              <div className="mt-6 rounded-2xl border border-dashed border-navy-200 bg-[#f8faff] p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-navy-500">Where do I find my reference?</p>
                <ul className="mt-3 space-y-2.5 text-sm text-navy-700">
                  <li className="flex items-start gap-2.5"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-500" /> Cyber application: shown right after you click “Get My Reference” above, and sent to us with your details.</li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-500" /> Shop order: shown on your order confirmation screen after checkout.</li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-500" /> Lost your reference? Send us a WhatsApp message with your name and we will look it up.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a Hand With Your Application?"
        text="Send us a WhatsApp message with your reference number. We will check the progress and reply quickly."
        primaryLabel="Chat With Us"
      />
    </>
  );
}
