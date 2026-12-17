import { CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";

export default function About() {
  return (
    <>
      <SEO title="About Topaz Digital | Kenya's Digital Agency" description="Topaz Digital is Kenya's digital growth partner for web, SEO, hosting, domains and cyber services." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">About</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">We are Topaz Digital.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">A full-service digital agency built for Africa and Kenya. We help businesses grow online with design, development, marketing, hosting and all government cyber services.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading text-3xl text-navy-900 mb-4">Our mission</h2>
            <p className="text-navy-700 leading-relaxed mb-6">To empower Kenyan businesses with world-class digital tools and services at fair prices. We combine local understanding with global standards.</p>
            <ul className="space-y-3">
              {["Transparent pricing, no hidden fees", "Local team, local support", "Fast turnaround times", "Quality that lasts"].map(t => (
                <li key={t} className="flex items-center gap-2 text-navy-700"><CheckCircle2 size={16} className="text-topaz-500" /> {t}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{ v: "500+", l: "Projects" }, { v: "98%", l: "Satisfaction" }, { v: "60+", l: "Cyber services" }, { v: "24/7", l: "Support" }].map(s => (
              <div key={s.l} className="card p-6 text-center">
                <div className="text-3xl font-display font-bold text-topaz-600">{s.v}</div>
                <div className="text-sm text-navy-600 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}