import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import { contactApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { fallbackCyber, fallbackHosting, fallbackServices, getFallbackCyberService, getFallbackProduct, getFallbackService } from "@/lib/fallback";
import { Squiggle } from "@/components/Brand";
import { ContactArt } from "@/components/Graphics";

const emptyForm = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");

  useEffect(() => {
    const param = searchParams.get("service");
    if (!param) return;
    let subject = "";
    let detail = "";
    if (param.startsWith("hosting-")) {
      const slug = param.replace("hosting-", "");
      const plan = fallbackHosting.find((h) => h.slug === slug);
      subject = plan ? `Hosting plan: ${plan.name}` : "Hosting enquiry";
      detail = plan ? `I am interested in the ${plan.name} hosting plan (KES ${Number(plan.price).toLocaleString()}/${plan.period}).` : "I would like help choosing a hosting plan.";
    } else {
      const svc = getFallbackService(param);
      const cy = getFallbackCyberService(param);
      const prod = getFallbackProduct(param);
      if (svc) {
        subject = `Service enquiry: ${svc.title}`;
        detail = `I would like a quote for ${svc.title}.`;
      } else if (cy) {
        subject = `Cyber service: ${cy.title}`;
        detail = `I would like help with ${cy.title}.`;
      } else if (prod) {
        subject = `Shop product: ${prod.title.slice(0, 60)}`;
        detail = `I am interested in ${prod.title}.`;
      }
    }
    setForm((f) => ({ ...f, subject: f.subject || subject, message: f.message || detail }));
  }, [searchParams]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await contactApi.send(form);
      setStatus("ok");
      setForm(emptyForm);
    } catch {
      setStatus("err");
    }
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const quickCards = [
    { icon: Phone, label: "Call us", value: "+254 723 744 915", href: "tel:+254723744915", tone: "bg-brand-50 text-brand-600", note: "Mon – Sat, 8am – 8pm" },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: "https://wa.me/254723744915", tone: "bg-emerald-50 text-emerald-600", note: "Fastest way to reach us" },
    { icon: Mail, label: "Email us", value: "info@topazdigital.co.ke", href: "mailto:info@topazdigital.co.ke", tone: "bg-topaz-50 text-topaz-600", note: "We reply within one day" },
    { icon: MapPin, label: "Visit us", value: "Nairobi, Kenya", href: "#", tone: "bg-violet-50 text-violet-600", note: "Appointments recommended" },
  ];

  return (
    <>
      <SEO
        title="Contact Topaz Digital | Call +254 723 744 915"
        description="Get in touch with Topaz Digital for web design, SEO, hosting, domains, shop products and Kenyan cyber services. Call, WhatsApp, email or send us a message."
        keywords="contact Topaz Digital, web design quote Kenya, cyber services contact, digital agency Nairobi contact"
      />

      <PageHero
        align="center"
        eyebrow="Contact Us"
        title={
          <>
            Let’s Build Something{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Great Together.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="Have a project in mind or need help with a service? Tell us what you need. We usually reply within one business day — often much faster."
        visual={<ContactArt />}
      >
        <a href="tel:+254723744915" className="btn-primary"><Phone size={17} /> Call +254 723 744 915</a>
        <a href="https://wa.me/254723744915" target="_blank" rel="noopener noreferrer" className="btn-secondary"><MessageCircle size={17} /> WhatsApp Us</a>
      </PageHero>

      <section className="pb-4">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickCards.map((c) => {
            const inner = (
              <>
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${c.tone}`}><c.icon size={21} /></span>
                <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-navy-400">{c.label}</p>
                <p className="mt-1 break-words font-display text-base font-extrabold text-navy-950">{c.value}</p>
                <p className="mt-1 text-xs font-medium text-navy-500">{c.note}</p>
              </>
            );
            return c.href === "#" ? (
              <div key={c.label} className="card p-5 sm:p-6">{inner}</div>
            ) : (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined} className="card card-hover group p-5 sm:p-6">
                {inner}
              </a>
            );
          })}
        </div>
      </section>

      <section className="section bg-white !pt-14">
        <div className="container-x grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div>
            <span className="eyebrow">How We Can Help</span>
            <h2 className="section-title mt-3">Tell us what you need.</h2>
            <p className="lead mt-4">
              Whether it is a new website, a redesign, an online store, a cyber service or a custom software project, start here. The more you share, the better we can help.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { no: "01", title: "We read your message", desc: "A real person reviews your request and matches it to the right team member." },
                { no: "02", title: "We reply with next steps", desc: "You get a clear answer, a few questions if needed, and a quote or plan where relevant." },
                { no: "03", title: "We get to work", desc: "Once you are happy, we agree the timeline and start. No pressure and no hidden costs." },
              ].map((s) => (
                <div key={s.no} className="flex gap-4 rounded-2xl border border-navy-100 bg-[#f8faff] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white font-display text-xs font-extrabold text-topaz-600 shadow-card">{s.no}</span>
                  <div>
                    <h3 className="text-sm font-extrabold text-navy-950">{s.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-navy-600">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-2xl bg-navy-950 p-5 text-white">
              <p className="flex items-center gap-2 text-sm font-extrabold"><Clock3 size={17} className="text-topaz-400" /> Opening hours</p>
              <div className="mt-3 space-y-2 text-sm text-navy-200">
                <div className="flex justify-between gap-4"><span>Monday – Friday</span><span className="font-bold text-white">8:00am – 8:00pm</span></div>
                <div className="flex justify-between gap-4"><span>Saturday</span><span className="font-bold text-white">9:00am – 6:00pm</span></div>
                <div className="flex justify-between gap-4"><span>Sunday & holidays</span><span className="font-bold text-topaz-400">By appointment</span></div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/services" className="btn-ghost !px-0">Browse services <ArrowRight size={15} /></Link>
              <span className="text-navy-200">·</span>
              <Link to="/cyber" className="btn-ghost !px-0">Browse cyber services <ArrowRight size={15} /></Link>
            </div>
          </div>

          <div className="relative lg:self-start">
            <div className="absolute -inset-3 -rotate-1 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
            <form onSubmit={submit} className="relative rounded-[2.25rem] border border-navy-100 bg-white p-6 shadow-soft sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-950">Send us a message</h2>
                  <p className="mt-1.5 text-sm text-navy-600">Fields marked * are required.</p>
                </div>
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600 sm:flex"><Send size={21} /></span>
              </div>

              {status === "ok" && (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-extrabold">Message sent successfully.</p>
                    <p className="mt-0.5 text-xs leading-relaxed">Thank you. We will get back to you within one business day.</p>
                  </div>
                </div>
              )}

              {status === "err" && (
                <div className="mt-5 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-sm text-navy-800">
                  <p className="font-extrabold">We couldn’t send your message right now.</p>
                  <p className="mt-0.5 text-xs leading-relaxed">Please try again in a moment, or reach us directly:</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href="https://wa.me/254723744915" target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2 !text-xs"><MessageCircle size={14} /> WhatsApp Us</a>
                    <a href="tel:+254723744915" className="btn-secondary !px-4 !py-2 !text-xs"><Phone size={14} /> Call Us</a>
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-extrabold text-navy-800">Full name *</label>
                  <input id="contact-name" required placeholder="e.g. Jane Wanjiku" value={form.name} onChange={set("name")} className="input-base" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-extrabold text-navy-800">Email address *</label>
                  <input id="contact-email" required type="email" placeholder="you@company.co.ke" value={form.email} onChange={set("email")} className="input-base" autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-extrabold text-navy-800">Phone / WhatsApp</label>
                  <input id="contact-phone" type="tel" placeholder="07XX XXX XXX" value={form.phone} onChange={set("phone")} className="input-base" autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-extrabold text-navy-800">Subject</label>
                  <input id="contact-subject" placeholder="e.g. New website" value={form.subject} onChange={set("subject")} className="input-base" />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-extrabold text-navy-800">Your message *</label>
                <textarea id="contact-message" required rows={5} placeholder="Tell us a little about your project, timeline and budget (if you have one)…" value={form.message} onChange={set("message")} className="input-base resize-y" />
              </div>

              <button type="submit" disabled={status === "sending"} className="btn-primary mt-5 w-full !py-4">
                {status === "sending" ? "Sending your message…" : "Send Message"} <Send size={16} />
              </button>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-navy-500">
                <ShieldCheck size={14} className="text-brand-500" /> Your details are private. We never share your information.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
