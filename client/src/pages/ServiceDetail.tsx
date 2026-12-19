import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, Clock3, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { servicesApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { ServiceArt } from "@/components/Graphics";
import CtaBanner from "@/components/CtaBanner";
import ShareButtons from "@/components/ShareButtons";
import ServiceIcon, { tones } from "@/components/ServiceIcon";
import { fallbackServices, getFallbackService } from "@/lib/fallback";
import { waLink } from "@/lib/site";

const includedByCategory: Record<string, string[]> = {
  Development: [
    "A custom build shaped around your business goals",
    "Mobile-friendly design that works on every screen",
    "Fast loading pages with clean, secure code",
    "Training and support after launch",
  ],
  Marketing: [
    "A clear strategy based on your goals and audience",
    "Keyword, competitor and market research",
    "Content and campaign setup done for you",
    "Simple monthly reports that show real results",
  ],
  Design: [
    "Concepts that match your brand personality",
    "Print-ready and digital-ready files",
    "Unlimited revisions on the agreed scope",
    "Full ownership of your final artwork",
  ],
  Hosting: [
    "99.9% uptime on reliable servers",
    "Free SSL certificate and daily backups",
    "Email and cPanel access included",
    "Local support when you need help",
  ],
  Domains: [
    "Free domain search and availability check",
    "DNS management and email forwarding",
    "Renewal reminders so you never lose your name",
    "Help connecting your domain to your website",
  ],
  Technical: [
    "Regular updates, backups and security checks",
    "Fast response when something goes wrong",
    "Clear monthly summary of what we fixed",
    "A named contact who knows your setup",
  ],
  Cyber: [
    "Fast, accurate application processing",
    "Clear list of requirements before you pay",
    "Updates by phone or WhatsApp",
    "Your documents kept private and secure",
  ],
};

const process = [
  { no: "01", title: "Share your brief", desc: "Call, WhatsApp or fill in the contact form. Tell us what you need." },
  { no: "02", title: "Get a plan & quote", desc: "We send a clear scope, timeline and fixed price. No hidden fees." },
  { no: "03", title: "Launch & grow", desc: "We deliver, hand over and stay close for support and improvements." },
];

export default function ServiceDetail() {
  const { slug } = useParams();
  const [s, setS] = useState<any>(() => getFallbackService(slug) || null);

  useEffect(() => {
    setS(getFallbackService(slug) || null);
    if (slug) servicesApi.get(slug).then((d) => { if (d) setS(d); }).catch(() => {});
  }, [slug]);

  if (!s) {
    return (
      <section className="section bg-hero">
        <div className="container-x text-center">
          <span className="eyebrow-pill">Service not found</span>
          <h1 className="page-title mt-5">We couldn’t find that service.</h1>
          <p className="lead mx-auto mt-4 max-w-xl">It may have been renamed. Browse all our services or contact us and we will point you in the right direction.</p>
          <Link to="/services" className="btn-blue mt-8"><ArrowLeft size={16} /> Back to Services</Link>
        </div>
      </section>
    );
  }

  const included = includedByCategory[s.category] || includedByCategory.Development;
  const related = fallbackServices.filter((x) => x.slug !== s.slug && x.category === s.category).slice(0, 3);

  return (
    <>
      <SEO
        title={`${s.title} in Kenya | Topaz Digital`}
        description={s.short_desc}
        keywords={`${s.title}, ${s.category}, Kenya, digital service, Topaz Digital`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.short_desc,
          serviceType: s.category,
          areaServed: { "@type": "Country", name: "Kenya" },
          provider: { "@type": "Organization", name: "Topaz Digital", url: "https://topazdigital.co.ke" },
          ...(s.price_from > 0
            ? { offers: { "@type": "Offer", priceCurrency: "KES", price: Number(s.price_from), url: `https://topazdigital.co.ke/services/${s.slug}` } }
            : {}),
        }}
      />

      <PageHero
        eyebrow={s.category || "Digital Service"}
        crumbs={[{ label: "Services", to: "/services" }, { label: s.title }]}
        title={s.title}
        description={s.short_desc}
        visual={<ServiceArt />}
      >
        <Link to={`/contact?service=${encodeURIComponent(s.slug)}`} className="btn-primary">Request a Quote <ArrowRight size={17} /></Link>
        <a href="tel:+254723744915" className="btn-secondary"><Phone size={16} /> +254 723 744 915</a>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-14">
          <div>
            <span className="eyebrow">Overview</span>
            <h2 className="section-title mt-3 !text-3xl">What this service covers.</h2>
            <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-navy-700">{s.description || s.short_desc}</p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-navy-100 bg-[#f8faff] p-6">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tones[0]}`}><CheckCircle2 size={21} /></span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy-950">What’s included</h3>
                <ul className="mt-4 space-y-3">
                  {included.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-700">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-500" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-navy-950 p-6 text-white">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-topaz-400"><ShieldCheck size={21} /></span>
                  <h3 className="mt-4 font-display text-lg font-extrabold">The Topaz promise</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">
                    You get a clear scope, honest pricing and a real person to talk to. We do not disappear after the invoice is paid.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Local support", "Fixed quotes", "On-time delivery"].map((t) => (
                    <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-navy-100">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12">
              <span className="eyebrow">How It Works</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">Simple from start to finish.</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {process.map((p) => (
                  <div key={p.no} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                    <span className="font-display text-2xl font-extrabold text-topaz-500">{p.no}</span>
                    <h3 className="mt-2 text-sm font-extrabold text-navy-950">{p.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-600">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="card overflow-hidden p-0">
              <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white"><ServiceIcon name={s.icon} size={21} /></span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider">{s.category}</span>
                </div>
                <p className="mt-5 text-xs font-semibold text-brand-100">Starting from</p>
                <p className="mt-1 font-display text-3xl font-extrabold">
                  {s.price_from > 0 ? `KES ${Number(s.price_from).toLocaleString()}` : "Custom quote"}
                </p>
              </div>
              <div className="p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3"><span className="text-navy-500">Free consultation</span><span className="font-bold text-emerald-600">Yes</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-navy-500">Quote</span><span className="font-bold text-navy-900">Fixed & clear</span></div>
                  <div className="flex items-center justify-between gap-3"><span className="text-navy-500">Support</span><span className="font-bold text-navy-900">Local team</span></div>
                </div>
                <Link to={`/contact?service=${encodeURIComponent(s.slug)}`} className="btn-primary mt-6 w-full">Request a Quote <ArrowRight size={16} /></Link>
                <a href={waLink(`Hi Topaz Digital! I'd like a quote for ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-3 w-full"><MessageCircle size={15} /> Chat on WhatsApp</a>
                <Link to="/quote" className="btn-ghost mt-3 w-full !justify-center !text-xs">Estimate your cost <ArrowRight size={14} /></Link>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-navy-500">
                  <Clock3 size={13} className="text-brand-500" /> We reply within one business day
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-topaz-100 bg-topaz-50 p-4">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-navy-700">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-topaz-600" />
                <span><strong className="font-extrabold text-navy-950">Bundle and save.</strong> Combine this with hosting or a care plan and get a better monthly rate.</span>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-4">
          <div className="container-x">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Related Services</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">You may also need these.</h2>
              </div>
              <Link to="/services" className="btn-ghost hidden sm:inline-flex">All services <ArrowRight size={15} /></Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <Link key={r.id || r.slug} to={`/services/${r.slug}`} className="card card-hover group p-5">
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tones[i % tones.length]}`}><ServiceIcon name={r.icon} size={20} /></span>
                    <BadgeCheck size={18} className="text-navy-300 transition group-hover:text-topaz-500" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-extrabold text-navy-950 group-hover:text-brand-700">{r.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-navy-600">{r.short_desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-6">
        <div className="container-x flex justify-center">
          <ShareButtons title={`${s.title} in Kenya | Topaz Digital`} text={`${s.title} in Kenya from Topaz Digital.`} className="justify-center" />
        </div>
      </section>

      <CtaBanner
        title="Ready to Start Your Project?"
        text="Tell us what you need and we will send a clear plan and quote."
        primaryLabel="Get a Free Quote"
      />
    </>
  );
}
