import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, CheckCircle2, Phone, Sparkles, Star } from "lucide-react";
import { servicesApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import ServiceIcon from "@/components/ServiceIcon";
import FaqSection from "@/components/FaqSection";
import { Squiggle } from "@/components/Brand";
import { fallbackServices } from "@/lib/fallback";
import { servicesFaqs } from "@/lib/content";

function ServicesVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
      <div className="relative rounded-[2rem] border border-navy-100 bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-center justify-between border-b border-navy-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-topaz-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-extrabold text-brand-700">Your growth plan</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { icon: "globe", label: "Design", tone: "bg-brand-50 text-brand-600" },
            { icon: "search", label: "SEO", tone: "bg-topaz-50 text-topaz-600" },
            { icon: "shopping-cart", label: "eCommerce", tone: "bg-violet-50 text-violet-600" },
            { icon: "landmark", label: "Cyber", tone: "bg-emerald-50 text-emerald-600" },
          ].map((t) => (
            <div key={t.label} className="rounded-2xl border border-navy-100 bg-[#f8faff] p-3.5">
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${t.tone}`}><ServiceIcon name={t.icon} size={18} /></span>
              <p className="mt-2.5 text-xs font-extrabold text-navy-900">{t.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-navy-950 p-4 text-white">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-navy-300">Average client growth</p>
            <span className="rounded-full bg-topaz-500 px-2.5 py-1 text-[10px] font-extrabold">+127%</span>
          </div>
          <div className="mt-3 flex h-16 items-end gap-2">
            {[35, 50, 42, 66, 58, 82, 100].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t-md ${i === 6 ? "bg-topaz-400" : "bg-brand-500/70"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="mt-2 text-[10px] font-medium text-navy-400">Strategy · Design · Build · Grow</p>
        </div>
      </div>

      <div className="absolute -left-3 -top-6 flex animate-float items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-soft sm:-left-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-topaz-500 text-white"><Sparkles size={15} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">No hidden fees</p>
          <p className="text-[11px] font-extrabold text-navy-950">Clear quotes</p>
        </div>
      </div>
      <div className="absolute -bottom-5 -right-2 flex animate-float items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-soft animation-delay-150 sm:-right-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white"><BadgeCheck size={16} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Trusted by</p>
          <p className="text-[11px] font-extrabold text-navy-950">150+ clients</p>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [items, setItems] = useState<any[]>(fallbackServices);
  const [cat, setCat] = useState("All");
  const initialLimit = () => (typeof window !== "undefined" && window.innerWidth < 640 ? 4 : 9);
  const [limit, setLimit] = useState(initialLimit);

  useEffect(() => {
    servicesApi.list().then((d: any) => { if (Array.isArray(d) && d.length) setItems(d); }).catch(() => {});
  }, []);

  const cats = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))], [items]);
  const filtered = cat === "All" ? items : items.filter((i) => i.category === cat);
  const shown = filtered.slice(0, limit);

  useEffect(() => { setLimit(initialLimit()); }, [cat]);

  return (
    <>
      <SEO
        title="Digital Services in Kenya | Web Design, SEO & More | Topaz Digital"
        description="Full-service digital agency in Kenya: web design, development, SEO, digital marketing, branding, eCommerce, hosting and domains."
        keywords="web design Kenya, digital agency Nairobi, SEO services, eCommerce development, branding"
      />

      <PageHero
        eyebrow="Our Digital Services"
        title={
          <>
            Big Ideas. Smart Strategy.{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Real Results.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="From your first website to a full digital growth engine, we bring strategy, design, technology and marketing together under one roof."
        visual={<ServicesVisual />}
      >
        <Link to="/contact" className="btn-primary">Get a Free Quote <ArrowRight size={17} /></Link>
        <Link to="/quote" className="btn-secondary">Instant Estimate</Link>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2 className="section-title mt-3">Specialist services for every goal.</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-navy-600">
              Pick one service or combine several. Tell us what you want to achieve and we will shape a package around it.
            </p>
          </div>

          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${cat === c ? "bg-brand-600 text-white shadow-blue" : "border border-navy-100 bg-white text-navy-700 hover:border-brand-300 hover:bg-brand-50"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="mt-5 text-xs font-semibold text-navy-500">
            Showing <span className="text-navy-950">{filtered.length}</span> of {items.length} services
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {shown.map((s, i) => {
              const accents = ["from-brand-600 to-brand-400","from-topaz-500 to-topaz-300","from-violet-600 to-violet-400","from-emerald-600 to-emerald-400","from-rose-500 to-rose-300","from-sky-600 to-sky-400"];
              const bgs = ["from-brand-100 via-brand-50 to-white","from-topaz-100 via-topaz-50 to-white","from-violet-100 via-violet-50 to-white","from-emerald-100 via-emerald-50 to-white","from-rose-100 via-rose-50 to-white","from-sky-100 via-sky-50 to-white"];
              const iconGrads = ["bg-gradient-to-br from-brand-500 to-brand-700","bg-gradient-to-br from-topaz-400 to-topaz-600","bg-gradient-to-br from-violet-500 to-violet-700","bg-gradient-to-br from-emerald-500 to-emerald-700","bg-gradient-to-br from-rose-400 to-rose-600","bg-gradient-to-br from-sky-500 to-sky-700"];
              const accent = accents[i % accents.length];
              const bg = bgs[i % bgs.length];
              const iconGrad = iconGrads[i % iconGrads.length];
              return (
              <Link key={s.id || s.slug} to={`/services/${s.slug}`} className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-navy-100/80 bg-gradient-to-br ${bg} shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-brand-200 hover:shadow-soft`}>
                <div className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${accent} opacity-25 blur-3xl transition-opacity duration-300 group-hover:opacity-45`} aria-hidden="true" />
                <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} aria-hidden="true" />
                <div className="relative flex-1 p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${iconGrad} text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-14 sm:w-14`}>
                      <ServiceIcon name={s.icon} size={24} />
                      <span className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${accent} text-[9px] font-extrabold text-white shadow-sm`}>{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="rounded-full bg-[#f5f8ff] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-navy-500">
                      {s.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-extrabold leading-snug text-navy-950 transition group-hover:text-brand-700 sm:mt-5 sm:text-lg">{s.title}</h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-navy-600 sm:mt-2 sm:line-clamp-3 sm:text-sm">{s.short_desc}</p>
                  <div className="mt-4 flex items-end justify-between gap-3 border-t border-dashed border-navy-100 pt-3 sm:mt-5 sm:pt-4">
                    <div>
                      {s.price_from > 0 ? (
                        <>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-navy-400">From</p>
                          <p className="font-display text-base font-extrabold text-navy-950 sm:text-lg">KES {Number(s.price_from).toLocaleString()}</p>
                        </>
                      ) : (
                        <p className="text-sm font-extrabold text-navy-950">Custom quote</p>
                      )}
                    </div>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${accent} text-white shadow-sm transition group-hover:scale-110`}>
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
              );
            })}
          </div>

          {filtered.length > limit && (
            <div className="mt-6 flex justify-center">
              <button type="button" onClick={() => setLimit((n) => n + 9)} className="btn-blue">
                Show more services ({shown.length} of {filtered.length})
              </button>
            </div>
          )}

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[2rem] border border-brand-100 bg-brand-50/70 p-5 text-center sm:flex-row sm:p-6 sm:text-left">
            <div className="flex items-center gap-4">
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-topaz-500 shadow-card sm:flex"><Star size={22} fill="currentColor" /></span>
              <div>
                <p className="font-display text-base font-extrabold text-navy-950">Not sure which service you need?</p>
                <p className="mt-0.5 text-sm text-navy-600">Talk to us. We will give you honest advice, even if the answer is “you don’t need it yet”.</p>
              </div>
            </div>
            <a href="tel:+254723744915" className="btn-primary shrink-0"><Phone size={16} /> Call +254 723 744 915</a>
          </div>
        </div>
      </section>

      <FaqSection items={servicesFaqs} eyebrow="Services FAQs" title="Questions? We have answers." />

      <CtaBanner
        title="Have a Project in Mind? Let’s Make It Extraordinary?"
        text="Share your idea and goals with us. We will respond with a clear plan, timeline and quote."
        primaryLabel="Request a Free Quote"
      />
    </>
  );
}
