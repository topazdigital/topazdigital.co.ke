import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Cloud, DatabaseBackup, Headphones, LockKeyhole, MessageCircle, Server, ShieldCheck, Zap } from "lucide-react";
import { hostingApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { Squiggle } from "@/components/Brand";
import { fallbackHosting, parseFeatures } from "@/lib/fallback";
import { hostingFaqs } from "@/lib/content";
import { Helmet } from "react-helmet-async";
import OrderModal from "@/components/OrderModal";
import ShareButtons from "@/components/ShareButtons";

const perks = [
  { icon: Zap, title: "Fast SSD storage", desc: "Your pages load quickly, even at busy times." },
  { icon: ShieldCheck, title: "Free SSL security", desc: "A padlock and HTTPS on web hosting plans." },
  { icon: DatabaseBackup, title: "Backups included", desc: "Web hosting plans keep safe copies of your site." },
  { icon: Headphones, title: "Local support", desc: "Real people in Kenya, ready to help by phone." },
  { icon: Cloud, title: "99.9% uptime", desc: "Reliable servers so your business stays online." },
  { icon: LockKeyhole, title: "cPanel control", desc: "Easy email, files and database management on web hosting." },
];

const categoryLabel: Record<string, string> = {
  shared: "Shared hosting",
  vps: "Linux VPS",
  managed: "Managed cloud",
  kenya: "Kenya VPS",
};

const groups = [
  { key: "shared", title: "Web Hosting", desc: "cPanel shared hosting with free SSL, daily backups and 1-click WordPress." },
  { key: "vps", title: "Linux VPS Hosting", desc: "Root access and dedicated resources. Servers in Europe and the USA." },
  { key: "managed", title: "Managed Cloud Hosting", desc: "We manage the server for you. Unlimited websites and email accounts." },
  { key: "kenya", title: "Kenya Cloud VPS", desc: "Servers in Nairobi for fast local loading." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: hostingFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function HostingVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 -rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
      <div className="relative mb-4 overflow-hidden rounded-[2rem] border-[5px] border-white bg-brand-50 shadow-soft">
        <img src="/images/skyline.webp" alt="Nairobi skyline at sunset, home of our hosting support team" className="h-36 w-full object-cover" loading="lazy" decoding="async" width={1200} height={648} />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1.5 text-[10px] font-extrabold text-white backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Proudly hosted & supported from Nairobi
        </span>
      </div>
      <div className="relative rounded-[2rem] border border-navy-100 bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white"><Server size={20} /></span>
            <div>
              <p className="text-sm font-extrabold text-navy-950">Server status</p>
              <p className="text-[11px] font-medium text-navy-500">Topaz cloud · Nairobi</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Live
          </span>
        </div>

        <div className="mt-6 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-navy-400">Uptime this year</p>
            <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-navy-950">99.9<span className="text-topaz-500">%</span></p>
          </div>
          <span className="mb-1 inline-flex rounded-full bg-topaz-50 px-3 py-1.5 text-[11px] font-extrabold text-topaz-700">Above target</span>
        </div>

        <div className="mt-5 flex h-24 items-end gap-1.5">
          {[62, 78, 70, 86, 74, 92, 80, 96, 84, 100, 90, 98].map((h, i) => (
            <div key={i} className={`flex-1 rounded-t-md ${i === 9 || i === 11 ? "bg-topaz-400" : "bg-brand-500/75"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[9px] font-semibold text-navy-400"><span>Jan</span><span>Jun</span><span>Dec</span></div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-2xl border border-navy-100 bg-[#f8faff] p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><ShieldCheck size={17} /></span>
            <div>
              <p className="text-[10px] font-semibold text-navy-500">Security</p>
              <p className="text-xs font-extrabold text-navy-950">SSL active</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl border border-navy-100 bg-[#f8faff] p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><DatabaseBackup size={17} /></span>
            <div>
              <p className="text-[10px] font-semibold text-navy-500">Backups</p>
              <p className="text-xs font-extrabold text-navy-950">Today, 3:00am</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 -left-3 flex animate-float items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-soft sm:-left-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-topaz-500 text-white"><Zap size={15} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Load speed</p>
          <p className="text-[11px] font-extrabold text-navy-950">0.4 seconds</p>
        </div>
      </div>
    </div>
  );
}

export default function Hosting() {
  const [plans, setPlans] = useState<any[]>(fallbackHosting);
  const [buying, setBuying] = useState<any>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    hostingApi.list().then((d: any) => { if (Array.isArray(d) && d.length) setPlans(d); }).catch(() => {});
  }, []);

  // Old hosting links and shared links open the checkout for that plan.
  useEffect(() => {
    const slug = searchParams.get("plan");
    if (!slug || !plans.length) return;
    const match = plans.find((h) => h.slug === slug);
    if (match) setBuying(match);
    const next = new URLSearchParams(searchParams);
    next.delete("plan");
    setSearchParams(next, { replace: true });
  }, [searchParams, plans, setSearchParams]);

  return (
    <>
      <SEO
        title="Web Hosting in Kenya | Shared, VPS & Cloud Plans | Topaz Digital"
        description="Fast, secure and reliable web hosting in Kenya. Shared cPanel hosting, Linux VPS, managed cloud and Kenya VPS plans. Pay month by month or for 12 months by M-Pesa."
        keywords="web hosting Kenya, hosting Nairobi, VPS hosting Kenya, secure hosting, cPanel hosting, cloud hosting Kenya"
      />

      <PageHero
        eyebrow="Web Hosting"
        title={
          <>
            Hosting That{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Never Sleeps.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="Fast, secure and reliable hosting built for Kenyan businesses. Shared web hosting with cPanel, VPS servers with root access, and a local team you can actually reach."
        visual={<HostingVisual />}
      >
        <a href="#plans" className="btn-primary">View Hosting Plans <ArrowRight size={17} /></a>
        <a href="https://wa.me/254723744915" target="_blank" rel="noopener noreferrer" className="btn-secondary"><MessageCircle size={16} /> Ask a Question</a>
      </PageHero>

      <section id="plans" className="section scroll-mt-24 bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Simple Pricing</span>
            <h2 className="section-title mt-3">Choose the plan that fits you.</h2>
            <p className="lead mt-4">Shared web hosting, Linux VPS, managed cloud and Kenya VPS. Pay for 1 month or 12 months by M-Pesa.</p>
          </div>

          {groups.map((g) => {
            const list = plans.filter((h) => (h.category || "shared") === g.key);
            if (!list.length) return null;
            return (
              <div key={g.key} id={g.key} className="mt-10 scroll-mt-28 sm:mt-14">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-navy-950 sm:text-2xl">{g.title}</h3>
                    <p className="mt-1 text-sm text-navy-600">{g.desc}</p>
                  </div>
                  <p className="text-xs font-semibold text-navy-500">{list.length} plan{list.length === 1 ? "" : "s"}</p>
                </div>

                <div className={`mt-5 flex snap-x gap-4 overflow-x-auto px-1 pb-3 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 ${list.length >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                  {list.map((h) => {
                    const features = parseFeatures(h.features);
                    const popular = Boolean(h.popular);
                    const yearly = Number(h.yearly_price || 0) || Number(h.price) * 12;
                    return (
                      <div
                        key={h.id || h.slug}
                        className={`relative flex w-[84%] shrink-0 snap-start flex-col rounded-[2rem] p-5 transition-all duration-300 hover:-translate-y-1.5 sm:w-auto sm:p-7 ${
                          popular
                            ? "bg-gradient-to-b from-brand-700 to-brand-900 text-white shadow-blue"
                            : "border border-navy-100 bg-white text-navy-950 shadow-card hover:shadow-soft"
                        }`}
                      >
                        {popular && (
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-topaz-500 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-orange">
                            Most Popular
                          </span>
                        )}
                        <div className="flex items-center justify-between">
                          <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${popular ? "bg-white/15 text-white" : "bg-brand-50 text-brand-600"}`}>
                            <Server size={21} />
                          </span>
                          {!popular && <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy-400">{categoryLabel[h.category || "shared"] || "Hosting"}</span>}
                        </div>
                        <h4 className="mt-5 font-display text-xl font-extrabold">{h.name}</h4>
                        <div className="mt-3 flex items-end gap-1">
                          <span className="text-sm font-bold">KES</span>
                          <span className="font-display text-[2.4rem] font-extrabold leading-none tracking-tight">{Number(h.price).toLocaleString()}</span>
                          <span className={`pb-1 text-xs font-semibold ${popular ? "text-brand-100" : "text-navy-500"}`}>/{h.period || "month"}</span>
                        </div>
                        <p className={`mt-2 text-xs font-semibold ${popular ? "text-brand-100" : "text-navy-500"}`}>{h.storage} · {h.bandwidth}</p>
                        <p className={`mt-1 text-[11px] font-extrabold ${popular ? "text-topaz-200" : "text-brand-700"}`}>or KES {yearly.toLocaleString()} for 12 months</p>

                        <ul className="mt-6 flex-1 space-y-3">
                          {features.map((f) => (
                            <li key={f} className={`flex items-start gap-2.5 text-sm ${popular ? "text-brand-50" : "text-navy-700"}`}>
                              <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${popular ? "text-topaz-300" : "text-topaz-500"}`} /> {f}
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => setBuying(h)}
                          className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-sm font-extrabold transition ${
                            popular
                              ? "bg-topaz-500 text-white shadow-orange hover:bg-topaz-600"
                              : "bg-navy-950 text-white hover:bg-brand-700"
                          }`}
                        >
                          Order Now <ArrowRight size={15} />
                        </button>
                        <a href="tel:+254723744915" className={`mt-3 text-center text-[11px] font-bold ${popular ? "text-brand-100 hover:text-white" : "text-navy-500 hover:text-brand-700"}`}>
                          Or call +254 723 744 915
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <p className="mt-8 text-center text-xs font-medium text-navy-500">
            All prices are in Kenyan Shillings. Pay for 1 month or 12 months by M-Pesa. A domain name is sold separately.
          </p>
        </div>
      </section>

      <section className="pb-4">
        <div className="container-x">
          <div className="rounded-[2rem] border border-navy-100 bg-[#f8faff] p-4 sm:rounded-[2.25rem] sm:p-9">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow justify-center">Why Host With Us</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">The essentials, taken care of.</h2>
            </div>
            <div className="mt-5 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {perks.map((p) => (
                <div key={p.title} className="flex items-start gap-3.5 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><p.icon size={20} /></span>
                  <div>
                    <h3 className="text-sm font-extrabold text-navy-950">{p.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy-600">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
        </Helmet>
        <div className="container-x grid gap-6 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <span className="eyebrow">Hosting FAQs</span>
            <h2 className="section-title mt-3">Questions? We have answers.</h2>
            <p className="lead mt-4">Still unsure which plan is right? Tell us about your website and we will recommend the best fit.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:+254723744915" className="btn-primary">Call +254 723 744 915 <ArrowRight size={16} /></a>
              <Link to="/contact" className="btn-secondary">Send a Message</Link>
            </div>
          </div>

          <div className="space-y-3">
            {hostingFaqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group rounded-2xl border border-navy-100 bg-white p-4 shadow-card transition open:border-brand-200 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-sm font-extrabold text-navy-950 sm:text-base">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45 group-open:bg-topaz-500 group-open:text-white">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="container-x flex justify-center">
          <ShareButtons title="Web Hosting in Kenya | Topaz Digital" text="Web hosting, VPS and cloud hosting plans in Kenya. Pay by M-Pesa." className="justify-center" />
        </div>
      </section>

      <CtaBanner
        title="Need Help Choosing a Hosting Plan?"
        text="Tell us about your website and how many visitors you expect. We will recommend the right plan and help you move."
        primaryLabel="Get Hosting Advice"
      />

      {buying && (
        <OrderModal
          kind="hosting"
          title={buying.name}
          lines={[
            { label: "Plan", value: buying.name },
            { label: "Billing", value: `1 ${buying.period || "month"}` },
            ...(buying.storage ? [{ label: "Storage", value: buying.storage }] : []),
            ...(buying.bandwidth ? [{ label: "Bandwidth", value: buying.bandwidth }] : []),
          ]}
          total={Number(buying.price)}
          plan={{
            slug: buying.slug,
            name: buying.name,
            category: buying.category || "shared",
            price: Number(buying.price),
            yearly_price: Number(buying.yearly_price || 0),
            period: buying.period,
          }}
          onClose={() => setBuying(null)}
        />
      )}
    </>
  );
}
