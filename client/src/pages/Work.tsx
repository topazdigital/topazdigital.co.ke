import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock3,
  Globe,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import Brand, { Squiggle } from "@/components/Brand";
import { SITE, works, waLink } from "@/lib/site";

const facts = [
  { label: "Founded", value: "2021" },
  { label: "Based in", value: "Nairobi, Kenya" },
  { label: "Team", value: "Designers, developers & marketers" },
  { label: "Availability", value: "Mon – Sat, 8am – 8pm" },
];

const skills = [
  { name: "Web Design & Development", value: 98 },
  { name: "Brand Identity & Graphics", value: 94 },
  { name: "SEO & Digital Marketing", value: 92 },
  { name: "Hosting & Domain Setup", value: 96 },
  { name: "Kenyan Cyber Services", value: 98 },
];

const strengths = [
  "Mobile-first websites that load fast",
  "Clear pricing and honest timelines",
  "Local support by phone and WhatsApp",
  "We stay after launch with care and updates",
];

function HeroVisual() {
  const picks = [works[0], works[1], works[6], works[3]];
  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      <div className="absolute -inset-4 rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-200 via-white to-topaz-200" aria-hidden="true" />
      <div className="absolute -inset-4 -rotate-2 rounded-[2.75rem] border border-brand-200/70" aria-hidden="true" />
      <div className="relative rounded-[2.5rem] border-[6px] border-white bg-white p-4 shadow-soft">
        <div className="flex items-center justify-between gap-3 px-1 pb-3">
          <div className="flex items-center gap-2.5">
            <Brand compact />
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700">
            <BadgeCheck size={12} /> Proof of work
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {picks.map((w) => (
            <div key={w.domain} className="overflow-hidden rounded-2xl border border-navy-100 bg-[#f8faff]">
              <img
                src={w.image}
                alt={`${w.title} website preview`}
                className="aspect-[16/10] w-full object-cover object-top"
                loading="lazy"
                width={1184}
                height={740}
              decoding="async"
              />
              <div className="px-2.5 py-2">
                <p className="truncate text-[11px] font-extrabold text-navy-900">{w.title}</p>
                <p className="truncate text-[9px] font-semibold text-navy-500">{w.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 flex animate-float items-center gap-2.5 rounded-2xl border border-white bg-white px-3.5 py-2.5 shadow-soft sm:-left-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-topaz-500 text-white">
          <Briefcase size={17} />
        </span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Delivered</p>
          <p className="text-[11px] font-extrabold text-navy-950">500+ projects</p>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <>
      <SEO
        title="Our Work & Proof of Work | Topaz Digital Kenya"
        description="See proof of work from Topaz Digital: live websites, brands and digital platforms built for Kenyan businesses. Company profile, skills and real project results."
        keywords="Topaz Digital portfolio, web design Kenya proof of work, website portfolio Nairobi, case studies Kenya"
      />

      <PageHero
        eyebrow="Proof of Work"
        title={
          <>
            Real Work.{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Real Proof.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="This is our CV, shown as proof of work. Browse live websites and brands we have built for Kenyan businesses. Every project is real and you can visit it today."
        crumbs={[{ label: "Our Work" }]}
        visual={<HeroVisual />}
      >
        <Link to="/contact" className="btn-blue">
          Start Your Project <ArrowRight size={17} />
        </Link>
        <a href="#case-studies" className="btn-secondary">
          See Case Studies
        </a>
      </PageHero>

      {/* Stats strip */}
      <section className="relative -mt-6 pb-2">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-3 rounded-[2rem] border border-navy-100 bg-white p-4 shadow-soft sm:grid-cols-4 sm:gap-4 sm:p-8">
            {[
              { value: "500+", label: "Projects delivered", icon: Briefcase, tone: "bg-brand-50 text-brand-600" },
              { value: "150+", label: "Happy clients", icon: Star, tone: "bg-topaz-50 text-topaz-600" },
              { value: "9", label: "Live showcase sites", icon: Globe, tone: "bg-violet-50 text-violet-600" },
              { value: "5+", label: "Years of experience", icon: TrendingUp, tone: "bg-emerald-50 text-emerald-600" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12 ${s.tone}`}>
                  <s.icon size={21} />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold leading-none text-navy-950 sm:text-2xl">{s.value}</p>
                  <p className="mt-1 text-xs font-semibold text-navy-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── COMPANY CV ───────────────────────── */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Company Profile</span>
            <h2 className="section-title mt-3">
              Our Digital <span className="text-topaz-500">CV.</span>
            </h2>
            <p className="lead mt-4">
              Who we are, what we are good at and the work that backs it up.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
            {/* Profile card */}
            <Reveal className="h-full">
              <aside className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-950 p-5 text-white shadow-soft sm:rounded-[2.25rem] sm:p-8">
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-600/40 blur-3xl" />
                  <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-topaz-500/25 blur-3xl" />
                  <div className="absolute right-6 top-6 h-24 w-24 rounded-full border-[14px] border-white/[0.06]" />
                </div>
                <div className="relative">
                  <Brand light />
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-topaz-300 sm:mt-5">
                    <Sparkles size={12} /> Full-service digital agency
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200 sm:mt-5">
                    A Kenyan team of designers, developers and marketers. We help businesses look sharp online, reach more customers and get everyday digital tasks done.
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 sm:mt-6 sm:space-y-3 sm:pt-5">
                    {facts.map((f) => (
                      <div key={f.label} className="flex items-start justify-between gap-4 text-sm">
                        <dt className="font-semibold text-navy-300">{f.label}</dt>
                        <dd className="text-right font-extrabold text-white">{f.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-2.5 border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
                    <a href={`tel:${SITE.phone}`} className="btn-primary !px-4 !py-2.5 !text-xs">
                      <Phone size={14} /> Call us
                    </a>
                    <a
                      href={waLink("Hi Topaz Digital, I'd like to discuss a project.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glass !px-4 !py-2.5 !text-xs"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </aside>
            </Reveal>

            {/* Summary, skills, experience */}
            <div className="grid gap-4 sm:gap-6">
              <Reveal>
                <div className="card p-4 sm:p-8">
                  <span className="eyebrow">Professional Summary</span>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-navy-950 sm:text-2xl">
                    We design, build and grow digital products that work for Kenyan businesses.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-600">
                    From a simple landing page to a full eCommerce store, a brand identity or a government service, we bring the same care and clarity to every job. We handle the design, the code, the hosting and the support, so you have one team to call.
                  </p>
                  <ul className="mt-4 grid gap-2 sm:mt-5 sm:grid-cols-2 sm:gap-2.5">
                    {strengths.map((t) => (
                      <li key={t} className="flex items-start gap-2.5 text-sm font-semibold text-navy-700">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-topaz-500" /> {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="card p-4 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow">Core Skills</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-[11px] font-extrabold text-brand-700">
                      <ShieldCheck size={13} /> Verified experience
                    </span>
                  </div>
                  <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                    {skills.map((s) => (
                      <div key={s.name}>
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <span className="font-extrabold text-navy-900">{s.name}</span>
                          <span className="font-display text-sm font-extrabold text-brand-600">{s.value}%</span>
                        </div>
                        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-navy-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-topaz-500"
                            style={{ width: `${s.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="card p-4 sm:p-8">
                  <span className="eyebrow">Experience Highlights</span>
                  <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
                    {works.slice(0, 4).map((w, i) => (
                      <div key={w.domain} className="relative flex gap-3 border-b border-dashed border-navy-100 pb-4 last:border-0 last:pb-0 sm:gap-4 sm:pb-5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                          <Layers size={19} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <h4 className="font-display text-base font-extrabold text-navy-950">{w.title}</h4>
                            <span className="inline-flex items-center gap-1 rounded-full bg-topaz-50 px-2.5 py-0.5 text-[10px] font-extrabold text-topaz-700">
                              <Calendar size={11} /> {w.year}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs font-bold text-brand-600">{w.role}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{w.desc}</p>
                        </div>
                        <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-50 font-display text-xs font-extrabold text-navy-400 sm:flex">
                          0{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-navy-500">
                    <Clock3 size={14} className="text-topaz-500" /> More projects are shown below as proof of work.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── CASE STUDIES / PROOF OF WORK ───────────────────────── */}
      <section id="case-studies" className="section relative scroll-mt-24 overflow-hidden bg-brand-50/70">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-topaz-200/40 blur-3xl" />
        </div>
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Proof of Work</span>
            <h2 className="section-title mt-3">
              Selected Projects. <span className="text-topaz-500">Live Today.</span>
            </h2>
            <p className="lead mt-4">
              Each card shows the client, our role and what we delivered. Tap any project to open the live website.
            </p>
          </div>

          <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {works.map((w, i) => (
              <Reveal key={w.href} delay={(i % 3) * 70} className="h-full w-[86%] shrink-0 snap-center sm:w-auto">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-navy-100 bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-brand-200 hover:shadow-soft">
                  {/* browser bar */}
                  <div className="flex items-center gap-1.5 border-b border-navy-100 bg-[#f8faff] px-4 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-navy-500 shadow-sm">
                      <ShieldCheck size={10} className="shrink-0 text-emerald-500" />
                      <span className="truncate">{w.domain}</span>
                    </span>
                  </div>

                  {/* cover image */}
                  <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${w.accent}`}>
                    {w.image ? (
                      <img
                        src={w.image}
                        alt={`${w.title} website preview`}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        width={1184}
                        height={740}
                      decoding="async"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-white/90">
                        <Globe size={40} />
                      </div>
                    )}
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-navy-800 shadow-sm backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-extrabold leading-snug text-navy-950 group-hover:text-brand-700">
                          {w.title}
                        </h3>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold text-brand-600">
                          <span>{w.role}</span>
                          <span className="text-navy-300">•</span>
                          <span className="text-navy-500">{w.year}</span>
                        </p>
                      </div>
                      <span className="rounded-full bg-topaz-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-topaz-700">
                        {w.tag}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-navy-600">{w.desc}</p>

                    {w.results && (
                      <ul className="mt-4 flex-1 space-y-1.5">
                        {w.results.map((r) => (
                          <li key={r} className="flex items-start gap-2 text-xs font-medium text-navy-700">
                            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-topaz-500" /> {r}
                          </li>
                        ))}
                      </ul>
                    )}

                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-between gap-2 rounded-2xl border border-navy-100 bg-[#f8faff] px-4 py-3 text-xs font-extrabold text-navy-900 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Globe size={14} /> Visit live site
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row">
            <Link to="/contact" className="btn-blue">
              Start a Project Like These <ArrowRight size={17} />
            </Link>
            <Link to="/quote" className="btn-secondary">
              Estimate Your Cost
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want proof like this for your business?"
        text="Tell us what you need. We will show you the plan, the price and the timeline before we start."
        primaryLabel="Get a Quote"
      />
    </>
  );
}
