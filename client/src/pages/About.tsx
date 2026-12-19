import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HeartHandshake, Lightbulb, Phone, Quote, Rocket, ShieldCheck, Star, Target } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import TeamAvatar from "@/components/TeamAvatar";
import { Squiggle } from "@/components/Brand";
import { team } from "@/lib/site";

const stats = [
  { value: "500+", label: "Projects delivered", desc: "Websites, brands and digital tools." },
  { value: "150+", label: "Happy clients", desc: "Businesses across Kenya and beyond." },
  { value: "60+", label: "Cyber services", desc: "Government services handled with care." },
  { value: "24/7", label: "Support & care", desc: "We are here when you need us." },
];

const values = [
  { icon: HeartHandshake, title: "Clients first", desc: "We listen before we build. Your goals shape every decision we make.", tone: "bg-brand-50 text-brand-600" },
  { icon: Lightbulb, title: "Keep it simple", desc: "No confusing jargon or bloated solutions. Just what works for you.", tone: "bg-topaz-50 text-topaz-600" },
  { icon: ShieldCheck, title: "Be honest", desc: "Clear prices, realistic timelines and straight answers, always.", tone: "bg-emerald-50 text-emerald-600" },
  { icon: Star, title: "Deliver quality", desc: "We sweat the small details so your brand looks and works its best.", tone: "bg-violet-50 text-violet-600" },
];

function AboutVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 -rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
      <div className="relative grid grid-cols-2 gap-3">
        <div className="col-span-2 overflow-hidden rounded-[2rem] border-[5px] border-white bg-brand-50 shadow-soft">
          <img
            src="/images/hero-woman.webp"
            alt="A Topaz Digital team member smiling while working on a laptop"
            className="aspect-[16/9] w-full object-cover object-[50%_28%]"
            loading="lazy"
            decoding="async"
            width={800}
            height={800}
          />
        </div>
        <div className="overflow-hidden rounded-[1.5rem] border-[5px] border-white bg-brand-50 shadow-card">
          <img
            src="/images/workspace.webp"
            alt="A bright workspace with a laptop showing a blue and orange design"
            className="aspect-[4/3.2] h-full w-full object-cover"
            loading="lazy"
            decoding="async"
            width={900}
            height={669}
          />
        </div>
        <div className="flex flex-col justify-center rounded-[1.5rem] bg-topaz-500 p-5 text-white shadow-orange">
          <p className="font-display text-4xl font-extrabold leading-none">5+</p>
          <p className="mt-2 text-sm font-extrabold leading-snug">Years helping brands grow online.</p>
          <div className="mt-4 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-2 flex animate-float items-center gap-2.5 rounded-2xl border border-white bg-white px-3.5 py-2.5 shadow-soft sm:-left-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white"><ShieldCheck size={17} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Proudly built in</p>
          <p className="text-[11px] font-extrabold text-navy-950">Nairobi, Kenya</p>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <>
      <SEO
        title="About Topaz Digital | Your Digital Growth Partner in Kenya"
        description="Learn about Topaz Digital, a Kenyan digital agency helping businesses grow with web design, marketing, hosting and cyber services. Meet our mission and values."
        keywords="about Topaz Digital, digital agency Kenya, web design company Nairobi, Kenyan tech agency"
      />

      <PageHero
        eyebrow="About Topaz Digital"
        title={
          <>
            We Are{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Topaz Digital.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="A full-service digital agency built for Kenya and Africa. We help businesses look great online, reach more customers and get everyday digital tasks done — simply and affordably."
        visual={<AboutVisual />}
      >
        <Link to="/contact" className="btn-primary">Work With Us <ArrowRight size={17} /></Link>
        <Link to="/services" className="btn-secondary">Explore Our Services</Link>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid items-center gap-7 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title mt-3">
              A Kenyan Agency With a{" "}
              <span className="text-topaz-500">Global Outlook.</span>
            </h2>
            <p className="lead mt-5">
              Topaz Digital started with a simple belief: every Kenyan business deserves a strong digital presence, not just the big ones. Today we are a team of designers, developers, marketers and cyber-service specialists who love seeing our clients win.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              From a single landing page to a full online store, from a KRA return to a complete brand identity, we bring the same care, clarity and commitment to every job.
            </p>

            <div className="mt-5 rounded-2xl border-l-4 border-topaz-500 bg-topaz-50/70 p-4 sm:mt-7 sm:p-5">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-navy-800">
                <Quote size={18} className="mt-0.5 shrink-0 text-topaz-600" />
                <span><strong className="font-extrabold">Our mission:</strong> to empower Kenyan businesses with world-class digital tools and services at fair prices, backed by local support you can trust.</span>
              </p>
            </div>

            <ul className="mt-5 grid gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-3">
              {[
                "Transparent pricing, no hidden fees",
                "Local team, local support",
                "Fast turnaround times",
                "Quality that lasts after launch",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-semibold text-navy-700">
                  <CheckCircle2 size={17} className="shrink-0 text-topaz-500" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
            {[
              { icon: Target, title: "Our Vision", desc: "To be East Africa’s most trusted digital partner for growing businesses.", tone: "bg-brand-50 text-brand-600" },
              { icon: Rocket, title: "What We Do", desc: "Design, build, market, host and support — everything your business needs online.", tone: "bg-topaz-50 text-topaz-600" },
              { icon: HeartHandshake, title: "How We Work", desc: "We listen, plan clearly, deliver on time and stay available after launch.", tone: "bg-emerald-50 text-emerald-600" },
              { icon: ShieldCheck, title: "Our Promise", desc: "Honest advice, fair prices and digital work we are proud to put our name on.", tone: "bg-violet-50 text-violet-600" },
            ].map((c) => (
              <div key={c.title} className={`${c.title === "What We Do" ? "sm:translate-y-6" : ""}`}>
                <div className="card card-hover h-full p-4 sm:p-6">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-2xl sm:h-12 sm:w-12 ${c.tone}`}><c.icon size={21} /></span>
                  <h3 className="mt-3 font-display text-base font-extrabold text-navy-950 sm:mt-4 sm:text-lg">{c.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy-600 sm:mt-2 sm:text-sm">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-brand-50/70">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-topaz-200/40 blur-3xl" />
        </div>
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">What Drives Us</span>
            <h2 className="section-title mt-3">Values we work by, every day.</h2>
            <p className="lead mt-4">They are simple, and we take them seriously.</p>
          </div>
          <div className="mt-7 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="card card-hover relative overflow-hidden p-4 sm:p-6">
                <span className={`absolute inset-x-0 top-0 h-1 ${["bg-brand-600", "bg-topaz-500", "bg-emerald-500", "bg-violet-600"][i]}`} aria-hidden="true" />
                <span className={`flex h-10 w-10 items-center justify-center rounded-2xl sm:h-12 sm:w-12 ${v.tone}`}><v.icon size={21} /></span>
                <h3 className="mt-3 font-display text-base font-extrabold text-navy-950 sm:mt-4 sm:text-lg">{v.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-navy-600 sm:mt-2 sm:text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── TEAM ───────────────────────── */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Meet the Team</span>
            <h2 className="section-title mt-3">
              The People Behind{" "}
              <span className="text-topaz-500">Your Growth.</span>
            </h2>
            <p className="lead mt-4">
              A small, focused team of designers, developers, marketers and cyber-service specialists. You work with real people who care about your result.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.role} delay={i * 80} className="h-full">
                <div className="card card-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[4/3.4] overflow-hidden bg-brand-50">
                    <TeamAvatar variant={m.avatar} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-2 top-2 inline-flex rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[10px]">
                      {m.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-xl sm:h-10 sm:w-10 ${m.tone}`}>
                      <Star size={15} fill="currentColor" />
                    </span>
                    <h3 className="mt-2 font-display text-sm font-extrabold text-navy-950 sm:mt-4 sm:text-lg">{m.role}</h3>
                    <p className="mt-1.5 line-clamp-3 flex-1 text-[11px] leading-relaxed text-navy-600 sm:mt-2 sm:text-sm">{m.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[2rem] border border-brand-100 bg-brand-50/70 p-4 text-center sm:mt-9 sm:flex-row sm:p-6 sm:text-left">
            <div>
              <p className="font-display text-base font-extrabold text-navy-950">Want to join the team or work with us?</p>
              <p className="mt-0.5 text-sm text-navy-600">We are always happy to hear from talented people and ambitious businesses.</p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">Get in Touch <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-5 py-7 text-white sm:rounded-[2.25rem] sm:px-10 sm:py-10 lg:px-12">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
              <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-topaz-500/20 blur-3xl" />
              <div className="bg-dots absolute left-8 top-8 h-24 w-24 opacity-20" />
            </div>
            <div className="relative grid gap-5 sm:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <span className="eyebrow !text-topaz-400">By the Numbers</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Results that keep clients coming back.</h2>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary">Start a Project <ArrowRight size={16} /></Link>
                  <a href="tel:+254723744915" className="btn-glass"><Phone size={16} /> Call Us</a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur sm:p-5">
                    <p className="font-display text-2xl font-extrabold text-topaz-400 sm:text-3xl">{s.value}</p>
                    <p className="mt-1 text-xs font-extrabold text-white">{s.label}</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-navy-300">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let’s Grow Your Business Together?"
        text="Whether you need a new website, more customers or help with a government service, our team is ready."
        primaryLabel="Get in Touch"
      />
    </>
  );
}
