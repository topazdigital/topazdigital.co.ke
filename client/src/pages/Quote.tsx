import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, CheckCircle2, Clock3, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { QuoteArt } from "@/components/Graphics";
import CtaBanner from "@/components/CtaBanner";
import { Squiggle } from "@/components/Brand";
import { SITE, waLink } from "@/lib/site";

type ProjectType = {
  id: string;
  label: string;
  desc: string;
  base: number;
  days: number;
  monthly?: boolean;
  perPage?: number;
  defaultPages?: number;
};

const projectTypes: ProjectType[] = [
  { id: "landing", label: "Landing Page", desc: "One strong page to promote a service, event or offer.", base: 25000, days: 4, perPage: 5000, defaultPages: 1 },
  { id: "business", label: "Business Website", desc: "A complete website with services, about, gallery and contact pages.", base: 60000, days: 12, perPage: 7000, defaultPages: 5 },
  { id: "ecommerce", label: "Online Store", desc: "Sell products online with cart, checkout and order management.", base: 120000, days: 24, perPage: 7000, defaultPages: 8 },
  { id: "webapp", label: "Web App / System", desc: "A custom portal, booking system, dashboard or management tool.", base: 180000, days: 36, perPage: 6000, defaultPages: 10 },
  { id: "branding", label: "Logo & Brand Kit", desc: "Logo, colours, fonts and social media templates for your brand.", base: 20000, days: 6 },
  { id: "marketing", label: "SEO & Marketing", desc: "A monthly plan that helps customers find and choose you online.", base: 30000, days: 0, monthly: true },
];

const features = [
  { id: "payments", label: "Online payments", price: 25000, desc: "Card, M-Pesa or PayPal checkout" },
  { id: "booking", label: "Booking or appointments", price: 20000, desc: "Let customers book a time or service" },
  { id: "blog", label: "Blog / news section", price: 12000, desc: "Post updates and articles yourself" },
  { id: "multilingual", label: "Extra language", price: 15000, desc: "English and Kiswahili, or another language" },
  { id: "copy", label: "Copywriting", price: 8000, desc: "We write clear, selling text for your pages" },
  { id: "customdesign", label: "Premium custom design", price: 18000, desc: "A design built from scratch for your brand" },
];

const addons = [
  { id: "domain", label: "Domain + 1 year hosting", price: 9000, desc: ".co.ke or .com with first year of hosting" },
  { id: "seo", label: "SEO starter setup", price: 20000, desc: "Google Business Profile, keywords and meta tags" },
  { id: "maintenance", label: "Care plan (per month)", price: 8000, monthly: true, desc: "Updates, backups, small changes and support" },
  { id: "whatsapp", label: "WhatsApp chat button", price: 5000, desc: "Let visitors message you in one tap" },
];

const kes = (n: number) => `KES ${Math.round(n).toLocaleString()}`;
const roundTo = (n: number, step: number) => Math.ceil(n / step) * step;

export default function Quote() {
  const [typeId, setTypeId] = useState("business");
  const [pages, setPages] = useState(5);
  const [picked, setPicked] = useState<string[]>(["seo"]);
  const [addonsPicked, setAddonsPicked] = useState<string[]>(["domain", "maintenance"]);
  const [rush, setRush] = useState(false);

  const type = projectTypes.find((t) => t.id === typeId) || projectTypes[1];
  const isWebsite = !!type.perPage;

  const toggle = (list: string[], setList: (v: string[]) => void, id: string) =>
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const chooseType = (t: ProjectType) => {
    setTypeId(t.id);
    setPages(t.defaultPages || 1);
  };

  const calc = useMemo(() => {
    const lines: { label: string; amount: number; monthly?: boolean }[] = [];
    lines.push({ label: type.label, amount: type.base, monthly: type.monthly });

    let extraPages = 0;
    if (isWebsite && type.perPage) {
      extraPages = Math.max(0, pages - 1);
      if (extraPages > 0) {
        lines.push({ label: `${extraPages} extra page${extraPages === 1 ? "" : "s"}`, amount: extraPages * type.perPage });
      }
    }

    let featuresTotal = 0;
    for (const f of features) {
      if (picked.includes(f.id)) {
        lines.push({ label: f.label, amount: f.price });
        featuresTotal += f.price;
      }
    }

    let monthly = type.monthly ? type.base : 0;
    for (const a of addons) {
      if (addonsPicked.includes(a.id)) {
        lines.push({ label: a.label, amount: a.price, monthly: a.monthly });
        if (a.monthly) monthly += a.price;
      }
    }

    const oneOff = lines.filter((l) => !l.monthly).reduce((s, l) => s + l.amount, 0);
    const rushCost = rush && oneOff > 0 ? Math.round(oneOff * 0.3) : 0;
    if (rushCost > 0) lines.push({ label: "Rush delivery (+30%)", amount: rushCost });

    const totalOneOff = roundTo(oneOff + rushCost, 5000);
    const low = totalOneOff;
    const high = totalOneOff > 0 ? roundTo(totalOneOff * 1.25, 5000) : 0;

    let days = 0;
    if (!type.monthly) {
      days = Math.max(2, Math.round(type.days + extraPages * 0.6 + picked.length * 2));
      if (rush) days = Math.max(2, Math.ceil(days * 0.65));
    }

    return { lines, low, high, monthly, days, rushCost };
  }, [type, pages, picked, addonsPicked, rush, isWebsite]);

  const summary = [
    `Hello Topaz Digital, I used the instant estimate on your website.`,
    ``,
    `Project: ${type.label}`,
    isWebsite ? `Pages: ${pages}` : null,
    picked.length ? `Features: ${features.filter((f) => picked.includes(f.id)).map((f) => f.label).join(", ")}` : null,
    addonsPicked.length ? `Add-ons: ${addons.filter((a) => addonsPicked.includes(a.id)).map((a) => a.label).join(", ")}` : null,
    rush ? `Rush delivery: Yes` : null,
    ``,
    calc.low > 0 ? `Estimated one-time range: KES ${calc.low.toLocaleString()} – ${calc.high.toLocaleString()}` : null,
    calc.monthly > 0 ? `Estimated monthly: KES ${calc.monthly.toLocaleString()}` : null,
    calc.days > 0 ? `Estimated timeline: about ${calc.days} working days` : null,
    ``,
    `Please confirm the final quote.`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <SEO
        title="Instant Project Estimate | Website Cost Calculator Kenya | Topaz Digital"
        description="Estimate the cost of a website, online store, branding or SEO plan in Kenya in seconds. Choose your pages and features to see a price range and timeline."
        keywords="website cost Kenya, website price calculator Kenya, web design quote Nairobi, online store cost Kenya"
      />

      <PageHero
        eyebrow="Instant Estimate"
        title={
          <>
            Know Your Cost{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Before You Call.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="Pick what you need and see a fair price range in seconds. This is a guide to help you plan. We confirm the final quote after a short chat about your project."
        visual={<QuoteArt />}
      />

      <section className="section bg-white !pt-10">
        <div className="container-x grid items-start gap-5 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            {/* Step 1: project type */}
            <div className="card p-4 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-xs font-extrabold text-white">1</span>
                <h2 className="font-display text-lg font-extrabold text-navy-950">What do you need?</h2>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {projectTypes.map((t) => {
                  const active = t.id === typeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => chooseType(t)}
                      aria-pressed={active}
                      className={`rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-brand-500 bg-brand-50 ring-2 ring-brand-200"
                          : "border-navy-100 bg-white hover:border-brand-300 hover:bg-brand-50/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-navy-950">{t.label}</span>
                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${active ? "border-brand-600 bg-brand-600 text-white" : "border-navy-200"}`}>
                          {active && <CheckCircle2 size={13} />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-navy-600">{t.desc}</p>
                      <p className="mt-2.5 text-[11px] font-extrabold text-topaz-600">From {kes(t.base)}{t.monthly ? " / month" : ""}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: pages + features */}
            <div className="card p-4 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-topaz-500 text-xs font-extrabold text-white">2</span>
                <h2 className="font-display text-lg font-extrabold text-navy-950">Size and features</h2>
              </div>

              {isWebsite && (
                <div className="mt-5 rounded-2xl border border-navy-100 bg-[#f8faff] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <label htmlFor="pages" className="text-sm font-extrabold text-navy-900">Number of pages</label>
                      <p className="mt-0.5 text-[11px] font-medium text-navy-500">Home, About, Services, Contact and so on. Extra pages cost {kes(type.perPage || 7000)} each.</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button type="button" onClick={() => setPages((p) => Math.max(1, p - 1))} aria-label="Fewer pages" className="h-9 w-9 rounded-full border border-navy-200 bg-white text-lg font-extrabold text-navy-700 hover:border-brand-400">−</button>
                      <input
                        id="pages"
                        type="number"
                        min={1}
                        max={40}
                        value={pages}
                        onChange={(e) => setPages(Math.min(40, Math.max(1, Number(e.target.value) || 1)))}
                        className="h-9 w-14 rounded-xl border border-navy-200 bg-white text-center text-sm font-extrabold text-navy-950"
                      />
                      <button type="button" onClick={() => setPages((p) => Math.min(40, p + 1))} aria-label="More pages" className="h-9 w-9 rounded-full border border-navy-200 bg-white text-lg font-extrabold text-navy-700 hover:border-brand-400">+</button>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-navy-500">Add features</p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {features.map((f) => {
                  const active = picked.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggle(picked, setPicked, f.id)}
                      aria-pressed={active}
                      className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active ? "border-brand-400 bg-brand-50" : "border-navy-100 bg-white hover:border-brand-300"
                      }`}
                    >
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${active ? "border-brand-600 bg-brand-600 text-white" : "border-navy-200"}`}>
                        {active && <CheckCircle2 size={13} />}
                      </span>
                      <span>
                        <span className="flex flex-wrap items-center gap-x-2 text-sm font-extrabold text-navy-950">
                          {f.label} <span className="text-[11px] font-extrabold text-topaz-600">+{kes(f.price)}</span>
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-relaxed text-navy-600">{f.desc}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: add-ons */}
            <div className="card p-4 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-xs font-extrabold text-white">3</span>
                <h2 className="font-display text-lg font-extrabold text-navy-950">Add-ons and delivery</h2>
              </div>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {addons.map((a) => {
                  const active = addonsPicked.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggle(addonsPicked, setAddonsPicked, a.id)}
                      aria-pressed={active}
                      className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active ? "border-topaz-400 bg-topaz-50" : "border-navy-100 bg-white hover:border-topaz-300"
                      }`}
                    >
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${active ? "border-topaz-500 bg-topaz-500 text-white" : "border-navy-200"}`}>
                        {active && <CheckCircle2 size={13} />}
                      </span>
                      <span>
                        <span className="flex flex-wrap items-center gap-x-2 text-sm font-extrabold text-navy-950">
                          {a.label} <span className="text-[11px] font-extrabold text-topaz-600">+{kes(a.price)}{a.monthly ? "/mo" : ""}</span>
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-relaxed text-navy-600">{a.desc}</span>
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setRush((v) => !v)}
                  aria-pressed={rush}
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                    rush ? "border-rose-400 bg-rose-50" : "border-navy-100 bg-white hover:border-rose-300"
                  }`}
                >
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${rush ? "border-rose-500 bg-rose-500 text-white" : "border-navy-200"}`}>
                    {rush && <CheckCircle2 size={13} />}
                  </span>
                  <span>
                    <span className="flex flex-wrap items-center gap-x-2 text-sm font-extrabold text-navy-950">
                      Rush delivery <span className="text-[11px] font-extrabold text-rose-600">+30%</span>
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-navy-600">We move your project to the front of the queue.</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Estimate card */}
          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2.25rem] border border-navy-100 bg-white shadow-soft">
              <div className="relative overflow-hidden bg-navy-950 p-4 text-white sm:p-7">
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div className="absolute -right-14 -top-16 h-44 w-44 rounded-full bg-brand-600/40 blur-3xl" />
                  <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-topaz-500/25 blur-3xl" />
                </div>
                <div className="relative flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">
                    <Calculator size={14} /> Your estimate
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold text-navy-100">{type.label}</span>
                </div>
                <p className="relative mt-5 text-xs font-semibold text-navy-300">Estimated one-time cost</p>
                <p className="relative mt-1 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-[2.1rem]">
                  {calc.low > 0 ? `${kes(calc.low)} – ${kes(calc.high)}` : "Custom quote"}
                </p>
                {calc.monthly > 0 && (
                  <p className="relative mt-2 inline-flex rounded-full bg-topaz-500/20 px-3 py-1 text-xs font-extrabold text-topaz-200">
                    + {kes(calc.monthly)} / month
                  </p>
                )}
                {calc.days > 0 && (
                  <p className="relative mt-4 flex items-center gap-2 text-xs font-semibold text-navy-200">
                    <Clock3 size={14} className="text-topaz-400" /> About {calc.days} working day{calc.days === 1 ? "" : "s"}
                    {rush && <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-extrabold text-rose-200">Rush</span>}
                  </p>
                )}
              </div>

              <div className="p-4 sm:p-7">
                <ul className="space-y-2.5 text-sm">
                  {calc.lines.map((l, i) => (
                    <li key={l.label + i} className="flex items-start justify-between gap-3">
                      <span className="text-navy-600">{l.label}</span>
                      <span className="shrink-0 font-bold text-navy-950">{kes(l.amount)}{l.monthly ? " / mo" : ""}</span>
                    </li>
                  ))}
                  {calc.lines.length === 0 && <li className="text-navy-500">Select a project type to begin.</li>}
                </ul>

                <div className="mt-5 rounded-2xl bg-[#f8faff] p-4 text-xs leading-relaxed text-navy-600">
                  <p className="flex items-start gap-2">
                    <ShieldCheck size={15} className="mt-0.5 shrink-0 text-brand-600" />
                    This is a guide, not a final quote. The final price depends on your exact content, design needs and integrations. We always agree the scope and price before we start.
                  </p>
                </div>

                <a href={waLink(summary)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full !py-3.5">
                  <MessageCircle size={17} /> Send This Estimate on WhatsApp
                </a>
                <Link to="/contact" className="btn-secondary mt-3 w-full !py-3.5">
                  Continue to Contact Form <ArrowRight size={16} />
                </Link>
                <a href={`tel:${SITE.phone}`} className="btn-ghost mt-3 w-full !justify-center !py-2 text-xs">
                  <Phone size={14} /> Or call {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-topaz-100 bg-topaz-50 p-4 text-xs leading-relaxed text-navy-700">
              <Sparkles size={16} className="mt-0.5 shrink-0 text-topaz-600" />
              <span><strong className="font-extrabold text-navy-950">Tip:</strong> Have your logo, photos and text ready before we start. It speeds up your project and keeps the cost on the lower end of the range.</span>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner
        title="Happy With the Estimate? Let’s Make It Real."
        text="Send us your estimate on WhatsApp or book a free chat. We will confirm the scope, price and timeline."
        primaryLabel="Get a Final Quote"
      />
    </>
  );
}
