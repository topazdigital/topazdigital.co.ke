import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Code2,
  Megaphone,
  Layers,
  CheckCircle2,
  Star,
  Globe,
  Search,
  Server,
  ShieldCheck,
  Zap,
  Quote,
  Lightbulb,
  PenTool,
  Rocket,
  Phone,
  Briefcase,
  Smile,
  Clock3,
  ChevronRight,
  BadgeCheck,
  Compass,
  Map as MapIcon,
  Mountain,
  MessageCircle,
  Building2,
  Home as HomeIcon,
  Trophy,
  Plane,
  KeyRound,
  Lock,
  BookOpen,
  Calculator,
  type LucideIcon,
} from "lucide-react";
import { servicesApi, cyberApi, productsApi, hostingApi } from "@/lib/api";
import SEO from "@/components/SEO";
import Brand, { Squiggle } from "@/components/Brand";
import ServiceIcon, { tones } from "@/components/ServiceIcon";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { BrowserChartArt, DoodleArrow, GridPattern, Sparkle } from "@/components/Graphics";
import CountUp from "@/components/CountUp";
import ReviewsSection from "@/components/ReviewsSection";
import { works, type Work } from "@/lib/site";
import { blogPosts } from "@/lib/content";
import { fallbackServices, fallbackCyber, fallbackProducts, fallbackHosting, parseFeatures } from "@/lib/fallback";
import { productImage } from "@/lib/image";

const stats = [
  { value: "500+", label: "Projects Delivered", icon: Briefcase },
  { value: "150+", label: "Happy Clients", icon: Smile },
  { value: "16+", label: "Digital Services", icon: Layers },
  { value: "24/7", label: "Support & Care", icon: Clock3 },
];

const advantages = [
  { title: "One partner, every solution", desc: "From your first domain to your first 1,000 customers, we cover design, code, marketing, hosting and cyber services." },
  { title: "Built for Kenyan businesses", desc: "We understand the local market, mobile money and how your customers search, compare and buy." },
  { title: "Clear prices, no surprises", desc: "Fixed quotes, honest timelines and support you can reach by phone or WhatsApp." },
  { title: "We stay after launch", desc: "Updates, backups, SEO and support keep your website fast, safe and growing." },
];

const steps: { no: string; title: string; desc: string; icon: LucideIcon; tone: string }[] = [
  { no: "01", title: "Discover", desc: "We listen first. We learn about your business, your customers and your goals.", icon: Lightbulb, tone: "bg-brand-50 text-brand-600" },
  { no: "02", title: "Design", desc: "We turn the plan into a clear, beautiful experience that fits your brand.", icon: PenTool, tone: "bg-topaz-50 text-topaz-600" },
  { no: "03", title: "Develop", desc: "We build a fast, secure product that works beautifully on every screen.", icon: Code2, tone: "bg-violet-50 text-violet-600" },
  { no: "04", title: "Deliver & Grow", desc: "We launch, measure and improve with SEO, content and ongoing support.", icon: Rocket, tone: "bg-emerald-50 text-emerald-600" },
];

const cyberTiles = [
  { title: "KRA & Tax", category: "KRA", icon: "finance", tone: "bg-brand-50 text-brand-600" },
  { title: "eCitizen", category: "eCitizen", icon: "globe", tone: "bg-topaz-50 text-topaz-600" },
  { title: "TSC Services", category: "TSC", icon: "education", tone: "bg-violet-50 text-violet-600" },
  { title: "NTSA", category: "NTSA", icon: "car", tone: "bg-emerald-50 text-emerald-600" },
  { title: "NHIF / SHA", category: "Health", icon: "health", tone: "bg-rose-50 text-rose-600" },
  { title: "HELB & KUCCPS", category: "Education", icon: "education", tone: "bg-sky-50 text-sky-600" },
  { title: "County Services", category: "County", icon: "county", tone: "bg-amber-50 text-amber-600" },
  { title: "Business & More", category: "All", icon: "business", tone: "bg-slate-100 text-slate-700" },
];

const curatedTiles = [
  { slug: "web-design-development", label: "Web Design", icon: "globe" },
  { slug: "seo-services", label: "SEO & Growth", icon: "search" },
  { slug: "social-media-marketing", label: "Digital Marketing", icon: "share-2" },
  { slug: "ecommerce-development", label: "eCommerce", icon: "shopping-cart" },
  { slug: "graphic-design", label: "Branding", icon: "pen-tool" },
  { slug: "hosting-services", label: "Hosting", icon: "server" },
  { slug: "cyber-cafe-services", label: "Cyber Services", icon: "landmark" },
];

const workIcons: Record<string, LucideIcon> = {
  compass: Compass,
  map: MapIcon,
  mountain: Mountain,
  message: MessageCircle,
  building: Building2,
  home: HomeIcon,
  trophy: Trophy,
  plane: Plane,
  key: KeyRound,
};

function WorkCard({ w }: { w: Work }) {
  const Icon = workIcons[w.icon] || Compass;
  return (
    <a
      href={w.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${w.title} — visit the live website`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-navy-100 bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-brand-200 hover:shadow-soft"
    >
      <div className="flex items-center gap-1.5 border-b border-navy-100 bg-[#f8faff] px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-rose-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-navy-500 shadow-sm">
          <Lock size={9} className="shrink-0 text-emerald-500" />
          <span className="truncate">{w.domain}</span>
        </span>
      </div>
      <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${w.accent}`}>
        {w.image ? (
          <img
            src={w.image}
            alt={`${w.title} website preview`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            width={1184}
            height={740}
          decoding="async"
          />
        ) : (
          <>
            <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border-[18px] border-white/10" aria-hidden="true" />
            <div className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-white/10 blur-xl" aria-hidden="true" />
            <div className="bg-dots absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur"><Icon size={22} /></span>
              <div>
                <p className="font-display text-3xl font-extrabold leading-none tracking-tight">{w.initials}</p>
                <p className="mt-1.5 text-[11px] font-bold text-white/80">{w.title}</p>
              </div>
            </div>
          </>
        )}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-navy-800 shadow-sm backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-extrabold leading-snug text-navy-950 group-hover:text-brand-700">{w.title}</h3>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-topaz-500 group-hover:text-white">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-navy-600">{w.desc}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-navy-100 pt-3.5">
          <span className="rounded-full bg-topaz-50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-topaz-700">{w.tag}</span>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-600">
            Visit site <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const [services, setServices] = useState<any[]>(fallbackServices.filter((s) => s.featured));
  const [cyber, setCyber] = useState<any[]>(fallbackCyber);
  const [products, setProducts] = useState<any[]>(fallbackProducts.filter((p) => p.image_url).slice(0, 8));
  const [hosting, setHosting] = useState<any[]>(fallbackHosting);

  useEffect(() => {
    servicesApi.list({ featured: "1" }).then((d: any) => { if (Array.isArray(d) && d.length) setServices(d); }).catch(() => {});
    cyberApi.list({ featured: "1" }).then((d: any) => { if (Array.isArray(d) && d.length) setCyber(d); }).catch(() => {});
    productsApi.list({ limit: 8 }).then((d: any) => { if (d?.items?.length) setProducts(d.items); }).catch(() => {});
    hostingApi.list().then((d: any) => { if (Array.isArray(d) && d.length) setHosting(d); }).catch(() => {});
  }, []);

  const allServices = services.length ? services : fallbackServices;
  const tiles = curatedTiles.map((c) => {
    const found = allServices.find((s) => s.slug === c.slug);
    return { slug: c.slug, title: c.label, icon: found?.icon || c.icon };
  });

  const visibleProducts = (products.length ? products : fallbackProducts)
    .filter((p) => p.image_url)
    .slice(0, 4);
  const plans = (hosting.length ? hosting : fallbackHosting).slice(0, 3);
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      <SEO
        title="Topaz Digital | We Build Digital Success Together in Kenya"
        description="Topaz Digital builds websites, brands and online growth for Kenyan businesses. Web design, SEO, hosting, domains, premium digital products and 60+ cyber services."
        keywords="digital agency Kenya, web design Nairobi, SEO Kenya, hosting, domains, KRA filing, eCitizen, TSC"
      />

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-topaz-400/15 blur-3xl" />
          <div className="absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-brand-500/15 blur-3xl" />
          <div className="bg-dots absolute left-8 top-10 h-32 w-48 opacity-50" />
          <div className="absolute right-10 top-8 hidden h-28 w-28 rounded-full border-[14px] border-topaz-400/20 lg:block" />
          <GridPattern className="absolute bottom-16 right-[38%] hidden h-44 w-44 text-brand-500/10 lg:block" />
          <Sparkle className="absolute left-[46%] top-14 hidden h-6 w-6 text-topaz-400/70 lg:block" />
          <Sparkle className="absolute right-[6%] top-[46%] hidden h-4 w-4 text-brand-400/60 lg:block" />
          <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 90" preserveAspectRatio="none">
            <path d="M0 52 C 260 96 480 6 780 42 C 1040 74 1240 30 1440 58 V90 H0Z" fill="currentColor" />
          </svg>
        </div>

        <div className="container-x relative grid items-center gap-8 pb-16 pt-6 sm:gap-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-28 lg:pt-20">
          <div className="relative z-10">
            <Sparkle className="absolute -left-8 top-24 hidden h-8 w-8 text-topaz-400/80 lg:block" />
            <span className="eyebrow-pill">
              <span className="flex h-2 w-2"><span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-topaz-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-topaz-500" /></span>
              Innovate <span className="text-navy-300">•</span> Create <span className="text-navy-300">•</span> Grow
            </span>

            <h1 className="mt-4 font-display text-[2.05rem] font-extrabold leading-[1.08] tracking-tight text-navy-950 sm:mt-6 sm:text-5xl lg:text-[4.35rem]">
              We Build Digital Success{" "}
              <span className="relative inline-block whitespace-nowrap pb-3 text-topaz-500">
                Together.
                <Squiggle className="absolute -bottom-1 left-0 text-topaz-400" />
              </span>
            </h1>

            <p className="lead mt-4 max-w-xl sm:mt-6">
              From stunning websites and smart marketing to hosting, domains and every Kenyan cyber service — Topaz Digital helps ambitious businesses win online.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <Link to="/contact" className="btn-blue">
                Start Your Project <ArrowRight size={18} />
              </Link>
              <a href="#our-work" className="group inline-flex items-center gap-3 text-sm font-bold text-navy-900">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-600 shadow-card transition group-hover:scale-105 group-hover:bg-brand-600 group-hover:text-white sm:h-12 sm:w-12">
                  <Play size={16} fill="currentColor" />
                </span>
                <span>See Our Work</span>
              </a>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-5">
              <Link to="/quote" className="btn-ghost !px-0">
                <Calculator size={16} /> Get an instant cost estimate <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7">
              <div className="flex -space-x-2.5">
                {["WM", "JK", "AO", "NM"].map((initials, i) => (
                  <span
                    key={initials}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-extrabold text-white ${
                      ["bg-brand-600", "bg-topaz-500", "bg-violet-600", "bg-emerald-600"][i]
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-topaz-500">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                  <span className="ml-1 text-xs font-extrabold text-navy-900">4.9/5</span>
                </div>
                <p className="text-xs font-medium text-navy-500">Trusted by 150+ growing businesses</p>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[25rem] lg:max-w-[34rem]">
            <div className="absolute -inset-3 rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-300 via-white to-topaz-200" aria-hidden="true" />
            <div className="absolute -inset-3 -rotate-2 rounded-[2.75rem] border border-brand-200/70" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2.5rem] rounded-tr-[5.5rem] border-[6px] border-white bg-brand-100 shadow-soft">
              <img
                src="/images/hero-woman.webp"
                alt="A smiling Kenyan businesswoman working on her laptop with the Nairobi skyline behind her"
                className="aspect-[1/1.02] w-full object-cover"
                width={800}
                height={800}
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/45 to-transparent" aria-hidden="true" />
            </div>

            <div className="absolute -left-2 top-8 flex animate-float items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-soft backdrop-blur sm:-left-6 sm:top-12">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white"><Code2 size={17} /></span>
              <div>
                <p className="text-[10px] font-bold text-navy-500">Web & Mobile</p>
                <p className="text-xs font-extrabold text-navy-950">Development</p>
              </div>
            </div>

            <div className="absolute -right-2 top-[42%] flex animate-float items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-soft backdrop-blur animation-delay-150 sm:-right-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-topaz-500 text-white"><Megaphone size={17} /></span>
              <div>
                <p className="text-[10px] font-bold text-navy-500">Digital</p>
                <p className="text-xs font-extrabold text-navy-950">Marketing</p>
              </div>
            </div>

            <div className="absolute -bottom-4 left-3 flex animate-float items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-soft backdrop-blur animation-delay-300 sm:left-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white"><Layers size={17} /></span>
              <div>
                <p className="text-[10px] font-bold text-navy-500">Smart</p>
                <p className="text-xs font-extrabold text-navy-950">Software Solutions</p>
              </div>
            </div>

            <div className="absolute -right-1 -top-4 hidden rotate-3 rounded-2xl bg-topaz-500 px-4 py-2.5 text-center text-white shadow-orange sm:block">
              <p className="font-display text-xl font-extrabold leading-none">5+</p>
              <p className="text-[9px] font-bold uppercase tracking-wider">Years of impact</p>
            </div>

            <div className="absolute -bottom-8 -right-2 w-36 rotate-3 drop-shadow-xl sm:-bottom-10 sm:-right-5 sm:w-52 lg:-right-8 lg:w-56">
              <BrowserChartArt className="h-auto w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SERVICES STRIP ───────────────────────── */}
      <section className="relative -mt-6 pb-4">
        <div className="container-x">
          <div className="grid gap-6 rounded-[2rem] border border-navy-100 bg-white p-4 shadow-soft sm:gap-8 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
            <div className="lg:col-span-4">
              <span className="eyebrow">Our Services</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-3xl">
                Everything you need to grow online.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">
                One team for your website, brand, marketing and daily digital needs.
              </p>
              <Link to="/services" className="btn-ghost mt-4 !px-0">
                Explore All Services <ArrowRight size={16} />
              </Link>
            </div>

            <div className="flex snap-x gap-3 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 lg:col-span-8 xl:grid-cols-4">
              {tiles.map((s, i) => (
                <Link
                  key={s.slug + i}
                  to={s.slug === "cyber-cafe-services" ? "/cyber" : `/services/${s.slug}`}
                  className="group w-[46%] shrink-0 snap-start rounded-2xl border border-navy-100 bg-[#f8faff] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-card sm:w-auto sm:p-4"
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[i % tones.length]} transition-transform duration-300 group-hover:scale-110`}>
                    <ServiceIcon name={s.icon} size={20} />
                  </span>
                  <p className="mt-3 text-[13px] font-extrabold leading-snug text-navy-900 group-hover:text-brand-700">{s.title}</p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-navy-400 transition group-hover:text-topaz-600">
                    Learn more <ChevronRight size={12} />
                  </span>
                </Link>
              ))}
              <Link to="/services" className="group flex w-[46%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-navy-950 p-4 text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-800 sm:w-auto">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-topaz-400"><Zap size={19} /></span>
                <div>
                  <p className="mt-3 text-[13px] font-extrabold leading-snug">See all 16 services</p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-topaz-300">View all <ArrowRight size={12} /></span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── ADVANTAGE ───────────────────────── */}
      <section className="section relative overflow-hidden bg-white">
        <div className="container-x grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto hidden w-full max-w-[32rem] lg:block lg:max-w-none">
            <div className="absolute -left-6 top-4 h-[88%] w-[86%] rounded-[3rem] rounded-br-[7rem] bg-navy-950" aria-hidden="true" />
            <div className="absolute -bottom-5 -left-3 h-28 w-28 rounded-full bg-topaz-500" aria-hidden="true" />
            <div className="absolute -right-3 -top-5 hidden h-24 w-24 rounded-full border-[12px] border-brand-200 sm:block" aria-hidden="true" />
            <div className="bg-dots-orange absolute -right-4 bottom-16 h-28 w-28 opacity-70" aria-hidden="true" />

            <div className="relative ml-auto w-[91%] overflow-hidden rounded-[2.5rem] rounded-tl-[6rem] border-[7px] border-white bg-brand-50 shadow-soft">
              <img
                src="/images/workspace.webp"
                alt="A modern workspace with a laptop showing a blue and orange brand design"
                className="aspect-[16/10] w-full object-cover sm:aspect-[4/3]"
                loading="lazy"
                width={900}
                height={669}
              decoding="async"
              />
            </div>

            <div className="absolute right-1 top-6 flex animate-float items-center gap-2.5 rounded-2xl border border-navy-100 bg-white px-3.5 py-3 shadow-soft sm:-right-3">
              <Brand compact />
              <span className="hidden text-[10px] font-bold leading-tight text-navy-500 sm:block">Built to<br />perform</span>
            </div>

            <div className="absolute -bottom-6 right-4 hidden items-center gap-3 rounded-3xl bg-white p-4 pr-5 shadow-soft sm:right-8 sm:flex">
              <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-topaz-500 text-white">
                <span className="font-display text-xl font-extrabold leading-none">5+</span>
                <span className="text-[8px] font-bold uppercase tracking-wide">Years</span>
              </div>
              <div>
                <p className="text-sm font-extrabold text-navy-950">Digital excellence</p>
                <p className="text-[11px] font-medium text-navy-500">Design • Build • Grow</p>
              </div>
            </div>
          </Reveal>

          <div>
            <span className="eyebrow">The Topaz Advantage</span>
            <h2 className="section-title mt-3">
              More Than an Agency. Your{" "}
              <span className="relative inline-block whitespace-nowrap text-topaz-500">
                Growth Partner.
                <Squiggle className="absolute -bottom-2 left-0 text-topaz-300" />
              </span>
            </h2>
            <p className="lead mt-5">
              We combine creative design, solid engineering and local market know-how. The result is a digital presence that looks great, works hard and brings you real customers.
            </p>

            <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4">
              {advantages.map((a) => (
                <div key={a.title} className="flex gap-3 rounded-2xl border border-navy-100 bg-[#f9fbff] p-3.5 transition hover:border-brand-200 hover:bg-white hover:shadow-card sm:p-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-topaz-500 text-white">
                    <CheckCircle2 size={15} />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-navy-950">{a.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy-600">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link to="/contact" className="btn-primary">
                Get a Quote <ArrowRight size={17} />
              </Link>
              <a href="tel:+254723744915" className="btn-secondary">
                <Phone size={16} /> +254 723 744 915
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── OUR WORK ───────────────────────── */}
      <section id="our-work" className="section relative scroll-mt-24 overflow-hidden bg-brand-50/70">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-topaz-200/40 blur-3xl" />
        </div>
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Our Work</span>
            <h2 className="section-title mt-3">
              Real Brands. Real Websites.{" "}
              <span className="text-topaz-500">Live Today.</span>
            </h2>
            <p className="lead mt-4">
              Kenyan businesses trusted us with their online home. Tap any project to visit the live site.
            </p>
          </div>

          <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {works.map((w, i) => (
              <Reveal key={w.href} delay={(i % 3) * 80} className="h-full w-[84%] shrink-0 snap-center sm:w-auto">
                <WorkCard w={w} />
              </Reveal>
            ))}
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:mt-10 sm:flex-row sm:gap-3">
            <Link to="/contact" className="btn-blue">
              Start a Project Like These <ArrowRight size={17} />
            </Link>
            <Link to="/work" className="btn-secondary">
              <Briefcase size={16} /> View Full Proof of Work
            </Link>
            <Link to="/quote" className="btn-secondary">
              <Calculator size={16} /> Estimate Your Cost
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────────────────── APPROACH ───────────────────────── */}
      <section className="section relative overflow-hidden bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Our Approach</span>
            <h2 className="section-title mt-3">
              From Idea to <span className="text-topaz-500">Impact.</span>
            </h2>
            <p className="lead mt-4">A simple, proven process that keeps you informed at every step.</p>
          </div>

          <div className="relative mt-8 sm:mt-14">
            <div className="absolute left-[12%] right-[12%] top-10 hidden border-t-2 border-dashed border-brand-200 lg:block" aria-hidden="true" />
            <DoodleArrow className="absolute -top-8 left-1/2 hidden h-12 w-16 -translate-x-1/2 -scale-x-100 text-topaz-400 lg:block" />
            <Sparkle className="absolute -top-2 right-[22%] hidden h-5 w-5 text-brand-400/70 lg:block" />
            <div className="relative grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-8 lg:grid-cols-4 lg:gap-6">
              {steps.map((s, i) => (
                <Reveal key={s.no} delay={i * 90}>
                  <div className="group text-center">
                    <div className="relative mx-auto inline-flex">
                      <span className={`flex h-14 w-14 items-center justify-center rounded-full border-[5px] border-white sm:h-20 sm:w-20 sm:border-[6px] ${s.tone} shadow-card transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105`}>
                        <s.icon size={24} />
                      </span>
                      <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-navy-950 text-[10px] font-extrabold text-white ring-4 ring-white">
                        {s.no}
                      </span>
                      {i < steps.length - 1 && (
                        <span className="absolute -right-16 top-1/2 hidden -translate-y-1/2 translate-x-1/2 text-topaz-400 lg:block" aria-hidden="true">
                          <svg width="46" height="24" viewBox="0 0 46 24" fill="none">
                            <path d="M2 12h36m0 0-7-7m7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-base font-extrabold text-navy-950 sm:mt-5 sm:text-lg">{s.title}</h3>
                    <p className="mx-auto mt-2 max-w-[16rem] text-xs leading-relaxed text-navy-600 sm:text-sm">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── TESTIMONIAL + STATS ───────────────────────── */}
      <section className="section bg-brand-50/70">
        <div className="container-x grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-950 p-5 text-white sm:p-10 lg:p-12">
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/40 blur-3xl" />
                <div className="absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-topaz-500/20 blur-3xl" />
                <div className="absolute right-8 top-8 h-28 w-28 rounded-full border-[16px] border-white/[0.05]" />
              </div>
              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-topaz-500 text-white shadow-orange">
                    <Quote size={22} fill="currentColor" />
                  </span>
                  <div className="flex items-center gap-1 text-topaz-400">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                </div>

                <blockquote className="mt-5 font-display text-lg font-bold leading-relaxed text-white sm:mt-7 sm:text-2xl">
                  “Topaz Digital made moving our business online simple. They listened, delivered on time and helped us win our first online customers within weeks.”
                </blockquote>

                <div className="mt-auto flex items-center gap-3 pt-5 sm:pt-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-topaz-400 to-topaz-600 font-display text-sm font-extrabold text-white">
                    GW
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-white">Grace W.</p>
                    <p className="text-xs font-medium text-navy-300">Retail business owner, Nairobi</p>
                  </div>
                  <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold text-navy-200 sm:inline-flex">
                    <BadgeCheck size={13} className="text-topaz-400" /> Verified client
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {stats.map((s, i) => (
              <div key={s.label} className="group relative overflow-hidden rounded-[1.75rem] border border-navy-100 bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft sm:p-6">
                <span className={`absolute inset-x-0 top-0 h-1 ${["bg-brand-600", "bg-topaz-500", "bg-violet-600", "bg-emerald-500"][i]}`} aria-hidden="true" />
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tones[i]} transition-transform duration-300 group-hover:scale-110`}>
                  <s.icon size={19} />
                </span>
                <div className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:mt-4 sm:text-4xl">
                  <CountUp value={s.value} />
                </div>
                <div className="mt-1 text-xs font-semibold text-navy-500 sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── REVIEWS ───────────────────────── */}
      <ReviewsSection compact />

      {/* ───────────────────────── CYBER SERVICES ───────────────────────── */}
      <section className="section relative overflow-hidden bg-brand-50/70">
        <div className="container-x grid items-center gap-8 sm:gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <span className="eyebrow">Cyber Services</span>
            <h2 className="section-title mt-3">
              Kenyan Government Services,{" "}
              <span className="text-topaz-500">Handled for You.</span>
            </h2>
            <p className="lead mt-5">
              KRA, eCitizen, TSC, NTSA, NHIF/SHA, HELB and more. Skip the queues and the confusing portals. We handle the paperwork quickly, accurately and affordably.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "60+ services under one roof, from KRA returns to passport applications",
                "Fast turnaround with clear updates on WhatsApp or phone",
                "Track your application with a reference number",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-navy-700">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-topaz-500" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link to="/cyber" className="btn-blue">
                Browse Cyber Services <ArrowRight size={17} />
              </Link>
              <Link to="/track" className="btn-secondary">
                Track an Application
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative mb-3 hidden overflow-hidden rounded-[2rem] border-[5px] border-white bg-brand-50 shadow-card sm:mb-5 sm:block sm:rounded-[2.25rem]">
              <img
                src="/images/hero-woman.webp"
                alt="A smiling Kenyan businesswoman using a laptop in Nairobi, ready to help with cyber services"
                className="h-36 w-full object-cover object-[50%_22%] sm:h-52"
                loading="lazy"
                width={800}
                height={800}
              decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/75 to-transparent" aria-hidden="true" />
              <p className="absolute bottom-4 left-5 text-xs font-extrabold text-white sm:text-sm">Real people. Real help. Right here in Kenya.</p>
            </div>

            <div className="rounded-[2.25rem] border border-navy-100 bg-white p-4 shadow-card sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-topaz-500 text-white"><ShieldCheck size={18} /></span>
                  <div>
                    <p className="text-sm font-extrabold text-navy-950">Popular cyber services</p>
                    <p className="text-[11px] font-medium text-navy-500">Tap a category to see prices and requirements</p>
                  </div>
                </div>
                <span className="hidden rounded-full bg-brand-50 px-3 py-1.5 text-[11px] font-extrabold text-brand-700 sm:inline-flex">{cyber.length || 60}+ services</span>
              </div>
              <div className="flex snap-x gap-3 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-4 sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0">
                {cyberTiles.map((c) => (
                  <Link
                    key={c.title}
                    to={c.category === "All" ? "/cyber" : `/cyber?category=${encodeURIComponent(c.category)}`}
                    className="group w-[46%] shrink-0 snap-start rounded-2xl border border-navy-100 bg-[#f8faff] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:bg-white hover:shadow-card sm:w-auto sm:p-4"
                  >
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.tone} transition-transform duration-300 group-hover:scale-110`}>
                      <ServiceIcon name={c.icon} size={19} />
                    </span>
                    <p className="mt-3 text-[13px] font-extrabold text-navy-900 group-hover:text-brand-700">{c.title}</p>
                    <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-bold text-navy-400 group-hover:text-topaz-600">
                      View services <ChevronRight size={11} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="absolute -right-2 top-[46%] hidden rotate-6 items-center gap-2 rounded-2xl bg-brand-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-blue sm:flex">
              <Zap size={15} className="text-topaz-300" /> Same-day options
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SHOP ───────────────────────── */}
      <section className="section relative overflow-hidden bg-navy-950 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
          <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-topaz-500/20 blur-3xl" />
          <div className="bg-dots absolute right-12 top-10 h-32 w-32 opacity-20" />
        </div>
        <div className="container-x relative">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow !text-topaz-400">Topaz Shop</span>
              <Sparkle className="absolute right-10 top-0 hidden h-6 w-6 text-topaz-400/60 lg:block" />
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]">
                Premium Themes, Plugins &{" "}
                <span className="text-topaz-400">Ready-Made Scripts.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy-200 sm:text-base">
                Launch faster with proven digital products. Browse thousands of themes, plugins, apps and scripts at prices that make sense for African businesses.
              </p>
            </div>
            <Link to="/shop" className="btn-glass shrink-0">
              Browse the Shop <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-6 flex snap-x gap-3 overflow-x-auto px-1 pb-2 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5">
            {visibleProducts.map((p) => (
              <Link
                key={p.id || p.slug}
                to={`/shop/${p.slug}`}
                className="group w-[62%] shrink-0 snap-start overflow-hidden rounded-[1.65rem] border border-white/10 bg-white/[0.06] transition-all duration-300 hover:-translate-y-1.5 hover:border-topaz-400/60 hover:bg-white/[0.1] sm:w-auto"
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-navy-800">
                  <img
                    src={productImage(p.image_url)}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  decoding="async"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/80 px-2.5 py-1 text-[10px] font-bold capitalize text-topaz-300 backdrop-blur">
                    {String(p.category || "product").replace("-", " ")}
                  </span>
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="line-clamp-2 min-h-[2.5rem] text-[13px] font-bold leading-snug text-white">{p.title}</h3>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-lg font-extrabold text-topaz-400">${p.price}</span>
                      {p.original_price > p.price && <span className="text-[11px] text-navy-400 line-through">${p.original_price}</span>}
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-topaz-500">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-navy-300 sm:mt-7">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-topaz-400" /> Instant download</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-topaz-400" /> Lifetime updates</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-topaz-400" /> Secure checkout</span>
          </div>
        </div>
      </section>

      {/* ───────────────────────── HOSTING & DOMAINS ───────────────────────── */}
      <section className="section relative overflow-hidden bg-brand-50/70">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Hosting & Domains</span>
            <h2 className="section-title mt-3">
              A Fast Home for Your <span className="text-topaz-500">Next Big Idea.</span>
            </h2>
            <p className="lead mt-4">Secure hosting and a memorable domain — the foundations of every great website.</p>
          </div>

          <div className="relative mt-8 grid items-stretch gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            <Sparkle className="absolute -top-6 left-[38%] hidden h-5 w-5 text-topaz-400/60 sm:block" />
            {/* Domain card with real Nairobi skyline */}
            <div className="relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-5 text-white shadow-blue sm:rounded-[2.25rem] sm:p-9">
              <img
                src="/images/skyline.webp"
                alt="Nairobi skyline at sunset"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
                loading="lazy"
                width={1200}
                height={648}
              decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-800/90 via-brand-700/70 to-navy-950/85" aria-hidden="true" />
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-14 -left-10 h-48 w-48 rounded-full bg-topaz-400/30 blur-2xl" />
                <Globe className="absolute -bottom-8 -right-8 h-44 w-44 text-white/[0.07]" />
              </div>
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                  <Globe size={23} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-extrabold">Find your perfect domain.</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-100">
                  Search .co.ke, .com, .org, .africa and more. Free DNS and email forwarding included.
                </p>
              </div>

              <div className="relative mt-6">
                <Link to="/domains" className="flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-white/95 p-2 pl-4 text-navy-900 shadow-card transition hover:bg-white">
                  <span className="flex min-w-0 items-center gap-2 text-sm font-bold">
                    <Search size={17} className="shrink-0 text-brand-600" />
                    <span className="truncate">yourbrand<span className="text-navy-400">.co.ke</span></span>
                  </span>
                  <span className="shrink-0 rounded-xl bg-topaz-500 px-4 py-2.5 text-xs font-extrabold text-white">Search</span>
                </Link>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[".co.ke", ".com", ".org", ".africa"].map((tld) => (
                    <span key={tld} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold backdrop-blur">{tld}</span>
                  ))}
                </div>
                <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-brand-100">
                  <BadgeCheck size={15} className="text-topaz-300" /> Domains from KES 1,000 / year
                </p>
              </div>
            </div>

            {/* Hosting plans */}
            <div className="flex snap-x gap-3 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
              {plans.map((h) => {
                const features = parseFeatures(h.features).slice(0, 4);
                const popular = Boolean(h.popular);
                return (
                  <div
                    key={h.id || h.slug}
                    className={`relative flex w-[82%] shrink-0 snap-start flex-col rounded-[1.85rem] p-4 transition-all duration-300 hover:-translate-y-1.5 sm:w-auto sm:p-6 ${
                      popular
                        ? "bg-navy-950 text-white shadow-soft"
                        : "border border-navy-100 bg-white text-navy-950 shadow-card hover:shadow-soft"
                    }`}
                  >
                    {popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-topaz-500 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-orange">
                        Most Popular
                      </span>
                    )}
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${popular ? "bg-white/10 text-topaz-400" : "bg-brand-50 text-brand-600"}`}>
                      <Server size={19} />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-extrabold">{h.name}</h3>
                    <div className="mt-2 flex items-end gap-1">
                      <span className={`font-display text-[1.7rem] font-extrabold leading-none ${popular ? "text-white" : "text-navy-950"}`}>
                        KES {Number(h.price).toLocaleString()}
                      </span>
                    </div>
                    <p className={`mt-1 text-[11px] font-semibold ${popular ? "text-navy-300" : "text-navy-500"}`}>per {h.period || "month"} · {h.storage}</p>
                    <ul className="mt-4 flex-1 space-y-2">
                      {features.map((f) => (
                        <li key={f} className={`flex items-start gap-2 text-xs font-medium ${popular ? "text-navy-100" : "text-navy-600"}`}>
                          <CheckCircle2 size={14} className={`mt-0.5 shrink-0 ${popular ? "text-topaz-400" : "text-brand-500"}`} /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/hosting"
                      className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${
                        popular
                          ? "bg-topaz-500 text-white hover:bg-topaz-600"
                          : "border border-navy-200 bg-white text-navy-900 hover:border-brand-400 hover:text-brand-700"
                      }`}
                    >
                      Choose Plan <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── GUIDES ───────────────────────── */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Guides & Tips</span>
              <h2 className="section-title mt-3">
                Learn Something <span className="text-topaz-500">Useful Today.</span>
              </h2>
              <p className="lead mt-4">Simple guides on government services, websites and growing your business online in Kenya.</p>
            </div>
            <Link to="/blog" className="btn-secondary shrink-0">
              View All Guides <BookOpen size={16} />
            </Link>
          </div>

          <div className="mt-6 flex snap-x gap-4 overflow-x-auto px-1 pb-3 sm:mt-10 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3">
            {latestPosts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80} className="h-full w-[84%] shrink-0 snap-center sm:w-auto">
                <Link to={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                  <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${p.accent}`}>
                    {p.image ? (
                      <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-white/90"><BookOpen size={40} /></div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-brand-700 shadow-sm">
                      {p.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-navy-500">
                      <span>{p.readTime}</span>
                      <span className="h-1 w-1 rounded-full bg-navy-300" />
                      <span>{p.category}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-navy-950 transition group-hover:text-brand-700">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-navy-600">{p.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-600">
                      Read guide <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
