import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Clock3, FileText, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { cyberApi, applicationsApi } from "@/lib/api";
import { getCyberFormFields } from "@/lib/cyberForms";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { CyberArt } from "@/components/Graphics";
import CtaBanner from "@/components/CtaBanner";
import ShareButtons from "@/components/ShareButtons";
import ServiceIcon from "@/components/ServiceIcon";
import { fallbackCyber, getFallbackCyberService } from "@/lib/fallback";
import { waLink } from "@/lib/site";

const categoryIcon: Record<string, string> = {
  KRA: "finance",
  eCitizen: "globe",
  TSC: "education",
  NTSA: "car",
  Health: "health",
  Education: "education",
  County: "county",
  Finance: "finance",
  Telecom: "telecom",
  IT: "it",
  Other: "other",
};

const steps = [
  { no: "01", title: "Send your details", desc: "Call, WhatsApp or use the contact form. Share the service you need and we will confirm the requirements." },
  { no: "02", title: "We process it", desc: "Our team completes the application or filing and keeps you updated at every stage." },
  { no: "03", title: "You get the result", desc: "Collect your document, receive it by email or download it from the official portal." },
];

export default function CyberDetail() {
  const { slug } = useParams();
  const [c, setC] = useState<any>(() => getFallbackCyberService(slug) || null);
  const fields = c ? getCyberFormFields(c) : [];
  const [values, setValues] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [createdRef, setCreatedRef] = useState("");

  useEffect(() => {
    setC(getFallbackCyberService(slug) || null);
    setValues({});
    setCreatedRef("");
    setFormError("");
    if (slug) cyberApi.get(slug).then((d) => { if (d) setC(d); }).catch(() => {});
  }, [slug]);

  const setValue = (name: string, value: any) => setValues((v) => ({ ...v, [name]: value }));

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!c) return;
    const name = String(values.full_name || values.name || "").trim();
    const phone = String(values.phone || "").trim();
    if (!name) return setFormError("Please enter your full name.");
    if (phone.replace(/\D/g, "").length < 9) return setFormError("Please enter a valid phone number.");
    // required fields
    for (const f of fields) {
      if (f.required && f.type !== "file") {
        if (!String(values[f.name] ?? "").trim()) return setFormError(`Please fill in: ${f.label}.`);
      }
    }
    for (const f of fields) {
      if (f.required && f.type === "file") {
        const v = values[f.name];
        if (!v || (Array.isArray(v) ? v.length === 0 : !v)) return setFormError(`Please upload: ${f.label}.`);
      }
    }
    setFormError("");
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("customer_name", name);
      fd.append("customer_phone", phone);
      fd.append("customer_email", String(values.email || ""));
      fd.append("service_slug", c.slug);
      fd.append("service_title", c.title);
      for (const f of fields) {
        if (f.type === "file") continue;
        if (values[f.name] !== undefined && values[f.name] !== null) fd.append(f.name, String(values[f.name]));
      }
      for (const f of fields) {
        if (f.type !== "file") continue;
        const v = values[f.name];
        if (!v) continue;
        const list = Array.isArray(v) ? v : [v];
        for (const file of list) fd.append(f.name, file);
      }
      const d: any = await applicationsApi.createForm(fd);
      setCreatedRef(d.ref);
    } catch (err: any) {
      setFormError(err?.response?.data?.error || "Could not submit your application. Please try again or contact us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!c) {
    return (
      <section className="section bg-hero">
        <div className="container-x text-center">
          <span className="eyebrow-pill">Service not found</span>
          <h1 className="page-title mt-5">We couldn’t find that cyber service.</h1>
          <p className="lead mx-auto mt-4 max-w-xl">Browse all 60+ services or send us a message and we will help you find what you need.</p>
          <Link to="/cyber" className="btn-blue mt-8"><ArrowLeft size={16} /> Back to Cyber Services</Link>
        </div>
      </section>
    );
  }

  const requirements = String(c.requirements || "")
    .split(/[,;\n]/)
    .map((r) => r.trim())
    .filter(Boolean);
  const related = fallbackCyber.filter((x) => x.slug !== c.slug && x.category === c.category).slice(0, 3);

  return (
    <>
      <SEO
        title={`${c.title} | Cyber Services Kenya | Topaz Digital`}
        description={`${c.short_desc} Apply online with Topaz Digital. Price from KES ${c.price}, turnaround ${c.turnaround}.`}
        keywords={`${c.title}, ${c.category}, Kenya, cyber service, KRA, eCitizen, TSC, Topaz Digital`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: c.title,
          description: c.short_desc,
          serviceType: `${c.category} cyber service`,
          areaServed: { "@type": "Country", name: "Kenya" },
          provider: { "@type": "Organization", name: "Topaz Digital", url: "https://topazdigital.co.ke" },
          offers: { "@type": "Offer", priceCurrency: "KES", price: Number(c.price), url: `https://topazdigital.co.ke/cyber/${c.slug}`, availability: "https://schema.org/InStock" },
        }}
      />

      <PageHero
        eyebrow={`${c.category} Service`}
        crumbs={[{ label: "Cyber Services", to: "/cyber" }, { label: c.category, to: `/cyber?category=${encodeURIComponent(c.category)}` }, { label: c.title }]}
        title={c.title}
        description={c.short_desc}
        visual={<CyberArt />}
      >
        <Link to={`/contact?service=${encodeURIComponent(c.slug)}`} className="btn-primary">Request This Service <ArrowRight size={17} /></Link>
        <Link to={`/track?service=${encodeURIComponent(c.slug)}`} className="btn-secondary"><ClipboardCheck size={16} /> Get a Tracking Reference</Link>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-14">
          <div>
            <span className="eyebrow">Service Overview</span>
            <h2 className="section-title mt-3 !text-3xl">What we do for you.</h2>
            <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-navy-700">{c.description || c.short_desc}</p>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-navy-100 bg-[#f8faff] p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600"><FileText size={21} /></span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy-950">What you need</h3>
                {requirements.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-navy-700">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-500" /> {r}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-navy-600">Contact us and we will confirm the requirements for your case.</p>
                )}
                <p className="mt-5 rounded-xl bg-white px-3 py-2.5 text-[11px] font-semibold text-navy-500">
                  Don’t have everything on the list? Talk to us first. We can often help.
                </p>
              </div>

              <div className="rounded-[1.75rem] bg-navy-950 p-6 text-white">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-topaz-400"><ShieldCheck size={21} /></span>
                <h3 className="mt-4 font-display text-lg font-extrabold">Why apply with Topaz?</h3>
                <ul className="mt-4 space-y-3.5">
                  {[
                    "We know the portals and the common mistakes to avoid.",
                    "We check your details before submitting to save time.",
                    "You get a real person to follow up with by phone or WhatsApp.",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-200">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-400" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <span className="eyebrow">How It Works</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">Three simple steps.</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {steps.map((p) => (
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
              <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-brand-800 p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-topaz-400">
                    <ServiceIcon name={categoryIcon[c.category] || "other"} size={21} />
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-topaz-300">{c.category}</span>
                </div>
                <p className="mt-5 text-xs font-semibold text-navy-300">Service price</p>
                <p className="mt-1 font-display text-3xl font-extrabold">KES {Number(c.price).toLocaleString()}</p>
              </div>
              <div className="p-6">
                <div className="space-y-3.5 text-sm">
                  <div className="flex items-start justify-between gap-3"><span className="flex items-center gap-2 text-navy-500"><Clock3 size={15} /> Turnaround</span><span className="text-right font-bold text-navy-900">{c.turnaround || "Fast"}</span></div>
                  <div className="flex items-start justify-between gap-3"><span className="text-navy-500">Category</span><span className="font-bold text-navy-900">{c.category}</span></div>
                  <div className="flex items-start justify-between gap-3"><span className="text-navy-500">Support</span><span className="font-bold text-navy-900">Phone & WhatsApp</span></div>
                </div>
                <Link to={`/contact?service=${encodeURIComponent(c.slug)}`} className="btn-primary mt-6 w-full">Request Service <ArrowRight size={16} /></Link>
                <Link to={`/track?service=${encodeURIComponent(c.slug)}`} className="btn-secondary mt-3 w-full"><ClipboardCheck size={15} /> Get a Tracking Reference</Link>
                <a href={waLink(`Hi Topaz Digital! I need help with ${c.title}.`)} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-3 w-full"><MessageCircle size={15} /> Chat on WhatsApp</a>
                <a href="tel:+254723744915" className="btn-ghost mt-3 w-full !justify-center !text-xs"><Phone size={14} /> +254 723 744 915</a>
                <p className="mt-4 text-center text-[11px] font-medium text-navy-500">Government portal fees, where applicable, are paid separately and shown to you upfront.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-[#f8faff]">
        <div className="container-x max-w-3xl">
          <div className="card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600"><FileText size={21} /></span>
              <div>
                <span className="eyebrow">Apply for this service</span>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-navy-950">Submit your details</h2>
                <p className="mt-1.5 text-sm text-navy-600">Fill in the required details and upload your documents. We will give you a tracking reference.</p>
              </div>
            </div>

            {createdRef ? (
              <div className="mt-6">
                <div className="rounded-2xl bg-navy-950 p-5 text-center text-white">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">Your reference number</p>
                  <p className="mt-2 font-display text-3xl font-extrabold tracking-wider">{createdRef}</p>
                  <p className="mt-2 text-xs font-semibold text-navy-200">{c.title}</p>
                </div>
                <div className="mt-4 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-xs leading-relaxed text-navy-700">
                  <strong className="font-extrabold text-navy-950">What happens next:</strong> Send your reference and any remaining documents to us on WhatsApp so we can start processing.
                </div>
                <a href={waLink(`Hello Topaz Digital, I have submitted an application.\nReference: ${createdRef}\nService: ${c.title}\nName: ${String(values.full_name || "")}\nPhone: ${String(values.phone || "")}\n\nI will send my documents here.`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full !py-3.5">
                  <MessageCircle size={17} /> Send Documents on WhatsApp
                </a>
                <button onClick={() => { setCreatedRef(""); setValues({}); }} className="btn-secondary mt-3 w-full !py-3">Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submitForm} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {fields.map((f) => {
                    if (f.type === "textarea") {
                      return (
                        <div key={f.name} className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs font-extrabold text-navy-800">{f.label}{f.required ? " *" : ""}</label>
                          <textarea className="input-base resize-y" rows={3} placeholder={f.placeholder} value={values[f.name] || ""} onChange={(e) => setValue(f.name, e.target.value)} />
                          {f.help && <p className="mt-1 text-[11px] text-navy-500">{f.help}</p>}
                        </div>
                      );
                    }
                    if (f.type === "select") {
                      return (
                        <div key={f.name}>
                          <label className="mb-1.5 block text-xs font-extrabold text-navy-800">{f.label}{f.required ? " *" : ""}</label>
                          <select className="input-base" value={values[f.name] || ""} onChange={(e) => setValue(f.name, e.target.value)}>
                            <option value="">Select…</option>
                            {(f.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </div>
                      );
                    }
                    if (f.type === "file") {
                      return (
                        <div key={f.name} className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs font-extrabold text-navy-800">{f.label}{f.required ? " *" : ""}</label>
                          <input type="file" accept={f.accept} multiple={f.multiple} className="input-base" onChange={(e) => setValue(f.name, e.target.files ? Array.from(e.target.files) : null)} />
                          {f.help && <p className="mt-1 text-[11px] text-navy-500">{f.help}</p>}
                        </div>
                      );
                    }
                    return (
                      <div key={f.name}>
                        <label className="mb-1.5 block text-xs font-extrabold text-navy-800">{f.label}{f.required ? " *" : ""}</label>
                        <input type={f.type === "number" ? "number" : f.type === "date" ? "date" : f.type === "tel" ? "tel" : f.type === "email" ? "email" : "text"} className="input-base" placeholder={f.placeholder} value={values[f.name] || ""} onChange={(e) => setValue(f.name, e.target.value)} />
                        {f.help && <p className="mt-1 text-[11px] text-navy-500">{f.help}</p>}
                      </div>
                    );
                  })}
                </div>
                {formError && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{formError}</p>}
                <button type="submit" disabled={submitting} className="btn-primary w-full !py-3.5">
                  {submitting ? "Submitting…" : "Submit Application"} <ArrowRight size={16} />
                </button>
                <p className="flex items-start gap-1.5 text-[11px] font-medium text-navy-500">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand-500" />
                  No payment is needed to submit. We confirm the price and requirements with you before work starts.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-4">
          <div className="container-x">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">More in {c.category}</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">Other services you may need.</h2>
              </div>
              <Link to={`/cyber?category=${encodeURIComponent(c.category)}`} className="btn-ghost hidden sm:inline-flex">View all <ArrowRight size={15} /></Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id || r.slug} to={`/cyber/${r.slug}`} className="card card-hover group flex items-center justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-display text-base font-extrabold text-navy-950 group-hover:text-brand-700">{r.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-navy-500">{r.turnaround} · KES {Number(r.price).toLocaleString()}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-topaz-500 group-hover:text-white"><ArrowRight size={16} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-6">
        <div className="container-x flex justify-center">
          <ShareButtons title={`${c.title} | Topaz Digital`} text={`${c.title} in Kenya from Topaz Digital.`} className="justify-center" />
        </div>
      </section>

      <CtaBanner
        title="Let’s Handle That Application for You?"
        text="Send us the service name and your question. We will confirm the requirements, cost and timeline right away."
        primaryLabel="Start Your Request"
      />
    </>
  );
}
