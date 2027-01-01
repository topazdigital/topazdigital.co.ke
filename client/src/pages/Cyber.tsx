import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, Phone, Search, ShieldCheck, X } from "lucide-react";
import { cyberApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import ServiceIcon from "@/components/ServiceIcon";
import FaqSection from "@/components/FaqSection";
import { Squiggle } from "@/components/Brand";
import { cyberCategoryNames, fallbackCyber } from "@/lib/fallback";
import { cyberFaqs } from "@/lib/content";

const categoryStyles: Record<string, { tone: string; icon: string }> = {
  KRA: { tone: "bg-brand-50 text-brand-600", icon: "finance" },
  eCitizen: { tone: "bg-topaz-50 text-topaz-600", icon: "globe" },
  TSC: { tone: "bg-violet-50 text-violet-600", icon: "education" },
  NTSA: { tone: "bg-emerald-50 text-emerald-600", icon: "car" },
  Health: { tone: "bg-rose-50 text-rose-600", icon: "health" },
  Education: { tone: "bg-sky-50 text-sky-600", icon: "education" },
  County: { tone: "bg-amber-50 text-amber-600", icon: "county" },
  Finance: { tone: "bg-teal-50 text-teal-600", icon: "finance" },
  Telecom: { tone: "bg-indigo-50 text-indigo-600", icon: "telecom" },
  IT: { tone: "bg-fuchsia-50 text-fuchsia-600", icon: "it" },
  Other: { tone: "bg-slate-100 text-slate-600", icon: "other" },
};

function CyberVisual() {
  const tiles = [
    { title: "KRA & Tax", desc: "Returns, PIN, TCC", icon: "finance", tone: "bg-brand-50 text-brand-600", badge: "From KES 300" },
    { title: "eCitizen", desc: "Passport, ID, business", icon: "globe", tone: "bg-topaz-50 text-topaz-600", badge: "Guided same day" },
    { title: "TSC", desc: "Numbers, transfers, leave", icon: "education", tone: "bg-violet-50 text-violet-600", badge: "From KES 200" },
    { title: "NTSA", desc: "Licences, logbooks", icon: "car", tone: "bg-emerald-50 text-emerald-600", badge: "From KES 500" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 -rotate-2 rounded-[2.75rem] bg-gradient-to-br from-topaz-100 via-white to-brand-100" aria-hidden="true" />
      <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
        <div className="col-span-2 overflow-hidden rounded-[1.65rem] border-4 border-white bg-brand-100 shadow-card">
          <img src="/images/hero-woman.webp" alt="A smiling Kenyan businesswoman using her laptop in Nairobi" className="h-36 w-full object-cover object-[50%_22%]" loading="lazy" decoding="async" width={800} height={800} />
        </div>
        {tiles.map((t, i) => (
          <div key={t.title} className={`rounded-[1.65rem] border border-navy-100 bg-white p-4 shadow-card sm:p-5 ${i % 2 ? "translate-y-4" : ""}`}>
            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${t.tone}`}><ServiceIcon name={t.icon} size={21} /></span>
            <h3 className="mt-4 font-display text-base font-extrabold text-navy-950">{t.title}</h3>
            <p className="mt-1 text-xs font-medium text-navy-500">{t.desc}</p>
            <span className="mt-3 inline-flex rounded-full bg-[#f5f8ff] px-2.5 py-1 text-[10px] font-extrabold text-brand-700">{t.badge}</span>
          </div>
        ))}
      </div>
      <div className="absolute -bottom-9 left-1/2 flex w-max -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-navy-950 px-4 py-3 text-white shadow-soft">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-topaz-500 text-white"><ShieldCheck size={18} /></span>
        <div>
          <p className="text-[10px] font-semibold text-navy-300">One trusted team for</p>
          <p className="text-xs font-extrabold">60+ Kenyan cyber services</p>
        </div>
      </div>
    </div>
  );
}

export default function Cyber() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category");
  const [items, setItems] = useState<any[]>(fallbackCyber);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(initialCat && cyberCategoryNames.includes(initialCat) ? initialCat : "All");
  const initialLimit = () => (typeof window !== "undefined" && window.innerWidth < 640 ? 4 : 6);
  const [limit, setLimit] = useState(initialLimit);

  useEffect(() => {
    const c = searchParams.get("category");
    if (c && cyberCategoryNames.includes(c)) setCat(c);
  }, [searchParams]);

  useEffect(() => {
    cyberApi.list().then((d: any) => { if (Array.isArray(d) && d.length) setItems(d); }).catch(() => {});
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    items.forEach((i) => { map[i.category] = (map[i.category] || 0) + 1; });
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((i) => {
      const inCat = cat === "All" || i.category === cat;
      const inQuery = !needle || [i.title, i.short_desc, i.category].join(" ").toLowerCase().includes(needle);
      return inCat && inQuery;
    });
  }, [items, q, cat]);

  const shown = useMemo(() => filtered.slice(0, limit), [filtered, limit]);

  useEffect(() => { setLimit(initialLimit()); }, [q, cat]);

  const chooseCat = (c: string) => {
    setCat(c);
    if (c === "All") setSearchParams({}, { replace: true });
    else setSearchParams({ category: c }, { replace: true });
  };

  return (
    <>
      <SEO
        title="Cyber Services Kenya | KRA, eCitizen, TSC, NTSA | Topaz Digital"
        description="Apply for KRA filing, eCitizen, TSC, NTSA, NHIF/SHA, HELB, county and business services online. Fast, accurate and affordable cyber services in Kenya."
        keywords="KRA filing, eCitizen services, TSC number application, NTSA, NHIF SHA, HELB, cyber cafe Kenya"
      />

      <PageHero
        eyebrow="Cyber Services"
        title={
          <>
            All Kenyan Government Services,{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              One Trusted Place.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="KRA, eCitizen, TSC, NTSA, NHIF/SHA, HELB and more. Skip the queues and confusing portals. We handle the paperwork so you don’t have to."
        visual={<CyberVisual />}
      >
        <a href="https://wa.me/254723744915" target="_blank" rel="noopener noreferrer" className="btn-primary">
          <MessageCircle size={17} /> Chat on WhatsApp
        </a>
        <a href="tel:+254723744915" className="btn-secondary"><Phone size={16} /> +254 723 744 915</a>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x">
          <div className="rounded-[2rem] border border-navy-100 bg-[#f8faff] p-5 sm:p-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500" size={19} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search services: KRA, passport, TSC, driving licence…"
                aria-label="Search cyber services"
                className="input-base !py-3 !pl-12 !pr-12 sm:!py-4"
              />
              {q && (
                <button onClick={() => setQ("")} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-400 transition hover:bg-navy-100 hover:text-navy-700">
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {cyberCategoryNames.map((c) => (
                <button
                  key={c}
                  onClick={() => chooseCat(c)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${cat === c ? "bg-brand-600 text-white shadow-blue" : "border border-navy-100 bg-white text-navy-700 hover:border-brand-300 hover:bg-brand-50"}`}
                >
                  {c} {c !== "All" && counts[c] ? <span className={cat === c ? "text-brand-100" : "text-navy-400"}>{counts[c]}</span> : null}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs font-semibold text-emerald-800">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />
            <span>Security promise: we never ask for your SHA password or PIN. We only need the details required to process your request.</span>
          </div>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-navy-600">
              Showing <span className="text-navy-950">{filtered.length}</span> of {items.length} services
              {cat !== "All" && <> in <span className="text-brand-700">{cat}</span></>}
            </p>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-500">
              <ShieldCheck size={15} className="text-topaz-500" /> Prices include our service fee. Government fees are shown before you pay.
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-[2rem] border border-dashed border-navy-200 bg-[#f8faff] py-16 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card"><Search size={24} /></span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950">No services match that search.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">Try a different word or category. We can also help with many services that are not listed.</p>
              <button onClick={() => { setQ(""); chooseCat("All"); }} className="btn-blue mt-6">Show All Services</button>
            </div>
          ) : (
            <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {shown.map((c, i) => {
                const style = categoryStyles[c.category] || categoryStyles.Other;
                const accents = ["from-brand-600 to-brand-400","from-topaz-500 to-topaz-300","from-violet-600 to-violet-400","from-emerald-600 to-emerald-400","from-rose-500 to-rose-300","from-sky-600 to-sky-400"];
                const bgs = ["from-brand-100 via-brand-50 to-white","from-topaz-100 via-topaz-50 to-white","from-violet-100 via-violet-50 to-white","from-emerald-100 via-emerald-50 to-white","from-rose-100 via-rose-50 to-white","from-sky-100 via-sky-50 to-white"];
                const accent = accents[i % accents.length];
                const bg = bgs[i % bgs.length];
                return (
                  <Link key={c.id || c.slug} to={`/cyber/${c.slug}`} className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-navy-100/80 bg-gradient-to-br ${bg} shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-brand-200 hover:shadow-soft`}>
                    <div className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${accent} opacity-25 blur-3xl transition-opacity duration-300 group-hover:opacity-45`} aria-hidden="true" />
                    <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} aria-hidden="true" />
                    <div className="relative flex-1 p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <span className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${style.tone} shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                          <ServiceIcon name={style.icon} size={21} />
                          <span className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br ${accent} text-[9px] font-extrabold text-white shadow-sm`}>{String(i + 1).padStart(2, "0")}</span>
                        </span>
                        <span className="rounded-full bg-topaz-50 px-3 py-1.5 text-xs font-extrabold text-topaz-700">
                          KES {Number(c.price).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-600 sm:mt-4">{c.category}</p>
                      <h3 className="mt-1 font-display text-[15px] font-extrabold leading-snug text-navy-950 transition group-hover:text-brand-700 sm:text-base">{c.title}</h3>
                      <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-navy-600 sm:mt-2 sm:text-sm">{c.short_desc}</p>
                      <div className="mt-3 flex items-center justify-between gap-3 border-t border-dashed border-navy-100 pt-2.5 sm:mt-4 sm:pt-3.5">
                        <span className="flex items-center gap-1.5 text-[11px] font-bold text-navy-500">
                          <Clock3 size={13} className="text-brand-500" /> {c.turnaround || "Fast"}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-brand-600">
                          View details <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {filtered.length > limit && (
            <div className="mt-6 flex justify-center">
              <button type="button" onClick={() => setLimit((n) => n + 12)} className="btn-blue">
                Show more services ({shown.length} of {filtered.length})
              </button>
            </div>
          )}

          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-[2rem] bg-gradient-to-r from-brand-700 to-brand-600 p-5 text-white sm:flex-row sm:p-8">
            <div className="flex items-start gap-4">
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 sm:flex"><MessageCircle size={22} /></span>
              <div>
                <h3 className="font-display text-lg font-extrabold sm:text-xl">Not sure what you need? Just ask.</h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-brand-100">Send us a message on WhatsApp with your question. We will tell you the exact requirements, price and turnaround before you commit.</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link to="/track" className="btn-glass">Track an Application <ArrowRight size={16} /></Link>
              <a href="https://wa.me/254723744915" target="_blank" rel="noopener noreferrer" className="btn-primary">
                Ask on WhatsApp <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { title: "Clear requirements", desc: "We tell you exactly what to bring or send before you pay." },
              { title: "Fast turnaround", desc: "Many services are completed the same day." },
              { title: "Private & secure", desc: "Your personal documents are handled with care. We never ask for your SHA password or PIN." },
            ].map((x) => (
              <div key={x.title} className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-white p-4 shadow-card sm:p-5">
                <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-topaz-500" />
                <div>
                  <h3 className="text-sm font-extrabold text-navy-950">{x.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-navy-600">{x.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={cyberFaqs} eyebrow="Cyber Services FAQs" title="Questions? We have answers." />

      <CtaBanner
        title="Need Help With a Government Service?"
        text="Call or WhatsApp us with your question. We will guide you through the requirements and handle the rest."
        primaryLabel="Send Us a Message"
      />
    </>
  );
}
