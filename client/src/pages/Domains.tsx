import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { domainsApi } from "@/lib/api";
import { ArrowRight, BadgeCheck, CheckCircle2, Globe2, Headphones, RefreshCw, Search, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import ShareButtons from "@/components/ShareButtons";
import { Squiggle } from "@/components/Brand";
import { fallbackDomains } from "@/lib/fallback";
import OrderModal from "@/components/OrderModal";

const included = [
  { icon: Search, title: "Free domain search", desc: "Check availability across popular Kenyan and global endings." },
  { icon: ShieldCheck, title: "Nameserver setup", desc: "We point your domain to your website, email or app." },
  { icon: RefreshCw, title: "Renewal reminders", desc: "We remind you before your domain expires so you never lose it." },
  { icon: Headphones, title: "Human support", desc: "Call or WhatsApp us when you need help connecting things." },
];

const steps = [
  { no: "01", title: "Search for your name", desc: "Type your business name and pick an ending like .co.ke or .com." },
  { no: "02", title: "Confirm availability", desc: "We check the registry and confirm the price and renewal cost." },
  { no: "03", title: "Register & go live", desc: "Pay by M-Pesa. We register the domain in minutes and set up nameservers for you." },
];

function DomainsVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
      <div className="relative rounded-[2rem] border border-navy-100 bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white"><Globe2 size={20} /></span>
          <div>
            <p className="text-sm font-extrabold text-navy-950">Find your domain</p>
            <p className="text-[11px] font-medium text-navy-500">Nameservers set up for you</p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-navy-200 bg-[#f8faff] p-2 pl-4">
          <span className="min-w-0 flex-1 truncate text-sm font-bold text-navy-950">yourbrand<span className="text-brand-600">.co.ke</span></span>
          <span className="rounded-xl bg-topaz-500 px-3.5 py-2 text-xs font-extrabold text-white">Check</span>
        </div>

        <div className="mt-5 space-y-2.5">
          {[
            { name: "yourbrand.co.ke", price: "KES 1,200", status: "Available", badge: "KE" },
            { name: "yourbrand.com", price: "KES 1,500", status: "Available", badge: "" },
            { name: "yourbrand.africa", price: "KES 2,500", status: "Available", badge: "" },
          ].map((d, i) => (
            <div key={d.name} className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${i === 0 ? "border-emerald-200 bg-emerald-50/70" : "border-navy-100 bg-white"}`}>
              <div className="flex min-w-0 items-center gap-2.5">
                {d.badge ? (
                  <span className="flex h-5 w-7 shrink-0 items-center justify-center rounded-md bg-navy-950 text-[8px] font-extrabold tracking-wide text-white" aria-hidden="true">{d.badge}</span>
                ) : (
                  <Globe2 size={16} className="shrink-0 text-brand-600" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-navy-950">{d.name}</p>
                  <p className="flex items-center gap-1 text-[10px] font-bold text-emerald-600"><CheckCircle2 size={11} /> {d.status}</p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-extrabold text-navy-900">{d.price}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-5 -right-2 flex animate-float items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-soft sm:-right-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-topaz-500 text-white"><BadgeCheck size={16} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Every domain</p>
          <p className="text-[11px] font-extrabold text-navy-950">DNS setup</p>
        </div>
      </div>
    </div>
  );
}

export default function Domains() {
  const [tlds, setTlds] = useState<any[]>(fallbackDomains);
  const [name, setName] = useState("");
  const [tld, setTld] = useState(".co.ke");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const [buying, setBuying] = useState<any>(null);

  useEffect(() => {
    domainsApi.list().then((d: any) => { if (Array.isArray(d) && d.length) { setTlds(d); if (!d.some((t: any) => t.tld === ".co.ke")) setTld(d[0].tld); } }).catch(() => {});
  }, []);

  const check = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const clean = name.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\.(co\.ke|com|org|net|africa|ke|or\.ke|sc\.ke|info|biz)$/, "").replace(/[^a-z0-9-]/g, "");
    if (!clean) {
      setError("Type a domain name first, for example “yourbrand”.");
      setResult(null);
      return;
    }
    setChecking(true);
    setError("");
    setResult(null);
    try {
      const r = await domainsApi.check(clean, tld);
      setResult({ ...r, sld: clean, tld });
    } catch (e: any) {
      setError(e?.response?.data?.error || "We couldn’t check that domain right now. Please try again, or call us on +254 723 744 915.");
    }
    setChecking(false);
  };

  return (
    <>
      <SEO
        title="Domain Registration in Kenya | .co.ke, .com & More | Topaz Digital"
        description="Search and register .co.ke, .com, .org, .africa and more with Topaz Digital. Free DNS management, email forwarding and local support."
        keywords="domain registration Kenya, buy .co.ke domain, .com domain Kenya, domain search, Topaz Digital domains"
      />

      <PageHero
        eyebrow="Domain Names"
        title={
          <>
            Find Your Perfect{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Domain Name.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="Your domain is your home online. Search .co.ke, .com, .org, .africa and more, check live availability, then register in minutes. We set up nameservers for you."
        visual={<DomainsVisual />}
      >
        <a href="#domain-search" className="btn-primary">Search Domains <ArrowRight size={17} /></a>
        <a href="tel:+254723744915" className="btn-secondary">Call +254 723 744 915</a>
      </PageHero>

      <section id="domain-search" className="section scroll-mt-24 bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-[2rem] border border-navy-100 bg-[#f8faff] p-4 shadow-card sm:rounded-[2.25rem] sm:p-8">
              <div className="text-center">
                <span className="eyebrow justify-center">Check Availability</span>
                <h2 className="mt-2 font-display text-xl font-extrabold tracking-tight text-navy-950 sm:mt-3 sm:text-3xl">Is your name still free?</h2>
              </div>

              <form onSubmit={check} className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500" size={19} />
                  <input
                    value={name}
                    onChange={(e) => { setName(e.target.value); setError(""); }}
                    placeholder="yourbrand"
                    aria-label="Domain name"
                    autoComplete="off"
                    className="input-base !py-3 !pl-12 !text-base sm:!py-4"
                  />
                </div>
                <select
                  value={tld}
                  onChange={(e) => { setTld(e.target.value); setResult(null); setError(""); }}
                  aria-label="Domain ending"
                  className="input-base !w-full !py-3 font-extrabold sm:!w-36 sm:!py-4"
                >
                  {tlds.map((t) => <option key={t.id || t.tld} value={t.tld}>{t.tld}</option>)}
                </select>
                <button type="submit" disabled={checking} className="btn-blue !py-3 sm:!py-4 sm:min-w-[8.5rem]">
                  {checking ? "Checking…" : "Check Domain"}
                </button>
              </form>

              {error && (
                <div className="mt-4 rounded-2xl border border-topaz-200 bg-topaz-50 px-4 py-3.5 text-sm font-semibold text-navy-800">
                  {error}
                </div>
              )}

              {result && (
                <div className={`mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${result.available ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
                  <div className="flex items-center gap-3">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${result.available ? "bg-emerald-500 text-white" : "bg-rose-500 text-white"}`}>
                      {result.available ? <CheckCircle2 size={22} /> : <Search size={20} />}
                    </span>
                    <div>
                      <p className="font-display text-lg font-extrabold text-navy-950">{result.domain}</p>
                      <p className={`text-sm font-bold ${result.available ? "text-emerald-700" : "text-rose-700"}`}>
                        {result.available ? `Great news — it’s available for KES ${Number(result.price).toLocaleString()} / year.` : "Sorry, this domain is already taken. Try another name or ending."}
                      </p>
                    </div>
                  </div>
                  {result.available && (
                    <div className="flex w-full shrink-0 flex-col items-stretch gap-2 sm:w-auto sm:items-end">
                      <button type="button" onClick={() => setBuying(result)} className="btn-primary w-full sm:w-auto">
                        Buy Now — KES {Number(result.price).toLocaleString()} <ArrowRight size={16} />
                      </button>
                      <a href={`https://wa.me/254723744915?text=${encodeURIComponent(`Hi Topaz Digital, I have a question about registering ${result.domain}.`)}`} target="_blank" rel="noopener noreferrer" className="text-center text-[11px] font-bold text-navy-600 underline hover:text-brand-700">
                        Ask a question on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-4 text-center text-xs font-medium text-navy-500">
                Prices are per year. Availability is checked live before you pay.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-5xl sm:mt-14">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Popular Endings</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">Pick a name that fits your brand.</h2>
              </div>
              <p className="text-xs font-semibold text-navy-500">Yearly price in Kenyan Shillings</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-3">
              {tlds.map((t) => (
                <button
                  key={t.id || t.tld}
                  onClick={() => { setTld(t.tld); setResult(null); setError(""); document.getElementById("domain-search")?.scrollIntoView({ behavior: "smooth" }); }}
                  className="group relative flex items-center justify-between gap-2 rounded-2xl border border-navy-100 bg-white p-3 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft sm:gap-3 sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-topaz-500 group-hover:text-white sm:flex">
                      <Globe2 size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-base font-extrabold text-navy-950 sm:text-lg">{t.tld}</p>
                      <p className="text-[10px] font-semibold text-navy-500 sm:text-[11px]">Renews at KES {Number(t.renewal || t.price).toLocaleString()}/yr</p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-navy-400">From</p>
                    <p className="font-display text-sm font-extrabold text-topaz-600 sm:text-base">KES {Number(t.price).toLocaleString()}</p>
                  </div>
                  {Boolean(t.popular) && (
                    <span className="absolute -top-2.5 right-4 rounded-full bg-topaz-500 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-orange">Popular</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <span className="eyebrow">Included With Every Domain</span>
              <h2 className="section-title mt-3">More than just a name.</h2>
              <p className="lead mt-4">We help you register, connect and manage your domain without the technical headache.</p>
              <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4">
                {included.map((x) => (
                  <div key={x.title} className="rounded-2xl border border-navy-100 bg-white p-4 shadow-card sm:p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-topaz-50 text-topaz-600"><x.icon size={19} /></span>
                    <h3 className="mt-3 text-sm font-extrabold text-navy-950">{x.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy-600">{x.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-navy-950 p-5 text-white sm:rounded-[2.25rem] sm:p-9">
              <span className="eyebrow !text-topaz-400">How It Works</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Your brand online in three steps.</h2>
              <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-6">
                {steps.map((s) => (
                  <div key={s.no} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 font-display text-sm font-extrabold text-topaz-400">{s.no}</span>
                    <div>
                      <h3 className="font-display text-base font-extrabold text-white">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-navy-200">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                <Link to="/hosting" className="btn-primary">Pair It With Hosting <ArrowRight size={16} /></Link>
                <a href="https://wa.me/254723744915" target="_blank" rel="noopener noreferrer" className="btn-glass">WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="container-x flex justify-center">
          <ShareButtons title="Domain Registration in Kenya | Topaz Digital" text="Search and register .co.ke, .com and more with Topaz Digital." className="justify-center" />
        </div>
      </section>

      <CtaBanner
        title="Need a Domain and Website Together?"
        text="We can register your domain, set up hosting and build a website that makes your brand shine."
        primaryLabel="Get a Bundle Quote"
      />

      {buying && (
        <OrderModal
          kind="domain"
          title={`Register ${buying.domain}`}
          lines={[
            { label: "Domain", value: buying.domain },
            { label: "Registration", value: "1 year" },
            { label: "Renewal after 1 year", value: `KES ${Number(buying.renewal || buying.price).toLocaleString()}/year` },
          ]}
          total={Number(buying.price)}
          sld={buying.sld}
          tld={buying.tld}
          onClose={() => setBuying(null)}
        />
      )}
    </>
  );
}
