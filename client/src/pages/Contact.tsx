import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { contactApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try { await contactApi.send(form); setStatus("ok"); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }
    catch { setStatus("err"); }
  };
  return (
    <>
      <SEO title="Contact Topaz Digital | +254723744915" description="Get in touch with Topaz Digital for web design, SEO, hosting and cyber services." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Contact</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">Let's talk.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">We'd love to hear about your project. Reach out and we'll respond within 24 hours.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="heading text-2xl text-navy-900 mb-6">Get in touch</h2>
            <ul className="space-y-4 text-navy-700">
              <li className="flex items-center gap-3"><Phone className="text-topaz-500" size={20} /> <a href="tel:+254723744915" className="hover:text-topaz-600">+254 723 744 915</a></li>
              <li className="flex items-center gap-3"><Mail className="text-topaz-500" size={20} /> <a href="mailto:info@topazdigital.co.ke" className="hover:text-topaz-600">info@topazdigital.co.ke</a></li>
              <li className="flex items-center gap-3"><MapPin className="text-topaz-500" size={20} /> Nairobi, Kenya</li>
            </ul>
          </div>
          <form onSubmit={submit} className="card p-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
              <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
              <input placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
            </div>
            <textarea required placeholder="Message" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
            <button disabled={status === "sending"} className="btn-primary w-full">
              {status === "sending" ? "Sending…" : "Send Message"} <Send size={16} />
            </button>
            {status === "ok" && <p className="text-green-600 text-sm">Message sent! We'll get back to you soon.</p>}
            {status === "err" && <p className="text-red-600 text-sm">Something went wrong. Please try again or call us.</p>}
          </form>
        </div>
      </section>
    </>
  );
}