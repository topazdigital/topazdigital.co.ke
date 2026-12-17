import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Sparkles, Zap, Shield, Globe, Star, ChevronRight, Phone } from "lucide-react";
import { servicesApi, cyberApi, productsApi, hostingApi } from "@/lib/api";
import SEO from "@/components/SEO";

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "60+", label: "Cyber Services" },
  { value: "24/7", label: "Support" },
];

const features = [
  { icon: Zap, title: "Lightning Fast", desc: "Optimized builds that load in milliseconds." },
  { icon: Shield, title: "Secure by Default", desc: "SSL, backups and monitoring included." },
  { icon: Globe, title: "Kenya-First", desc: "Local payments, local support, local prices." },
  { icon: Sparkles, title: "Modern Design", desc: "Pixel-perfect UI that converts visitors." },
];

export default function Home() {
  const [services, setServices] = useState<any[]>([]);
  const [cyber, setCyber] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [hosting, setHosting] = useState<any[]>([]);

  useEffect(() => {
    servicesApi.list({ featured: "1" }).then((d: any) => setServices(Array.isArray(d) ? d.slice(0, 6) : [])).catch(() => {});
    cyberApi.list({ featured: "1" }).then((d: any) => setCyber(Array.isArray(d) ? d.slice(0, 8) : [])).catch(() => {});
    productsApi.list({ limit: 8 }).then((d: any) => setProducts(d?.items || [])).catch(() => {});
    hostingApi.list().then((d: any) => setHosting(Array.isArray(d) ? d : [])).catch(() => {});
  }, []);

  return (
    <>
      <SEO title="Topaz Digital | Kenya's Digital Growth Partner" description="Topaz Digital offers web design, development, SEO, hosting, domains and Kenyan cyber services (KRA, eCitizen, TSC). Nairobi, Kenya." />
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-mesh opacity-60" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-topaz-500/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow" />

        <div className="container-x relative pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm mb-6">
                <Sparkles size={14} className="text-topaz-400" />
                <span className="text-navy-100">Kenya's #1 Digital Growth Partner</span>
              </div>
              <h1 className="heading text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6">
                We build digital <span className="gradient-text">experiences</span> that grow your business.
              </h1>
              <p className="text-lg text-navy-200 max-w-xl mb-8 leading-relaxed">
                From stunning websites and SEO to hosting, domains and every Kenyan cyber service — KRA, eCitizen, TSC, NTSA and more. One partner. Endless possibilities.
              </p>
              <div className="flex flex-wrap gap-3 mb-10">
                <Link to="/contact" className="btn-primary">Start Your Project <ArrowRight size={18} /></Link>
                <Link to="/services" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!border-topaz-400">Explore Services</Link>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-navy-300">
                {["No hidden fees", "Local support", "Fast delivery"].map(t => (
                  <span key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-topaz-400" /> {t}</span>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-topaz-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10 shadow-2xl animate-float" />
                <div className="absolute inset-6 rounded-2xl bg-navy-900/80 border border-white/10 p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-topaz-500/20 flex items-center justify-center"><Zap className="text-topaz-400" size={20} /></div>
                    <div>
                      <div className="text-sm text-navy-300">Revenue Growth</div>
                      <div className="text-2xl font-display font-bold text-white">+127%</div>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-topaz-400 to-cyan-400 rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {["SEO", "Web Design", "Hosting", "Cyber"].map(s => (
                      <div key={s} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-medium">{s}</div>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-topaz-400 to-cyan-400 border-2 border-navy-900" />)}
                    </div>
                    <div className="text-xs text-navy-300">Trusted by 500+ businesses</div>
                  </div>
                </div>
                {/* floating badges */}
                <div className="absolute -top-6 -left-6 px-4 py-2 rounded-xl glass text-sm font-medium animate-float" style={{ animationDelay: "1s" }}>🚀 Launched in 3 days</div>
                <div className="absolute -bottom-6 -right-6 px-4 py-2 rounded-xl glass text-sm font-medium animate-float" style={{ animationDelay: "2s" }}>⭐ 4.9/5 Rating</div>
              </div>
            </div>
          </div>

          {/* stats */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-display font-bold gradient-text">{s.value}</div>
                <div className="text-sm text-navy-300 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-topaz-600 font-semibold text-sm uppercase tracking-wider mb-3">Why Topaz</p>
            <h2 className="heading text-3xl sm:text-4xl text-navy-900">Everything you need to win online.</h2>
            <p className="text-navy-600 mt-4">A single partner for design, development, marketing, hosting and Kenyan government services.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(f => (
              <div key={f.title} className="card p-6">
                <div className="w-12 h-12 rounded-xl bg-topaz-50 flex items-center justify-center mb-4">
                  <f.icon className="text-topaz-600" size={22} />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{f.title}</h3>
                <p className="text-sm text-navy-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-navy-50">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-topaz-600 font-semibold text-sm uppercase tracking-wider mb-3">Our Services</p>
              <h2 className="heading text-3xl sm:text-4xl text-navy-900">Digital solutions that scale.</h2>
            </div>
            <Link to="/services" className="btn-ghost text-topaz-600 font-semibold">View all services <ChevronRight size={16} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.length === 0 && Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card p-6 h-40 animate-pulse bg-navy-100" />
            ))}
            {services.map(s => (
              <Link key={s.id} to={`/services/${s.slug}`} className="card p-6 group">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-topaz-100 to-topaz-50 flex items-center justify-center mb-4 group-hover:scale-110 transition">
                  <Zap className="text-topaz-600" size={20} />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2 group-hover:text-topaz-600 transition">{s.title}</h3>
                <p className="text-sm text-navy-600 line-clamp-2">{s.short_desc}</p>
                <div className="mt-4 text-topaz-600 text-sm font-semibold flex items-center gap-1">Learn more <ArrowRight size={14} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CYBER */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-topaz-600 font-semibold text-sm uppercase tracking-wider mb-3">Cyber Services</p>
              <h2 className="heading text-3xl sm:text-4xl text-navy-900 mb-4">All Kenyan government services, handled for you.</h2>
              <p className="text-navy-600 mb-6">KRA, eCitizen, TSC, NTSA, NHIF, NSSF, HELB and 60+ more — fast, accurate and affordable.</p>
              <Link to="/cyber" className="btn-primary">Browse Cyber Services <ArrowRight size={18} /></Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cyber.length ? cyber.map(c => (
                <Link key={c.id} to={`/cyber/${c.slug}`} className="p-3 rounded-xl border border-navy-100 hover:border-topaz-400 hover:bg-topaz-50 text-center text-xs font-medium text-navy-800 transition">
                  {c.title}
                </Link>
              )) : Array.from({ length: 8 }).map((_, i) => <div key={i} className="p-3 rounded-xl border border-navy-100 h-12 animate-pulse bg-navy-50" />)}
            </div>
          </div>
        </div>
      </section>

      {/* SHOP */}
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Shop</p>
              <h2 className="heading text-3xl sm:text-4xl">Premium themes, plugins & scripts.</h2>
            </div>
            <Link to="/shop" className="btn-secondary !bg-transparent !text-white !border-white/30">Browse shop <ChevronRight size={16} /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.length === 0 && Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse" />)}
            {products.slice(0, 8).map(p => (
              <Link key={p.id} to={`/shop/${p.slug}`} className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-topaz-400 transition">
                <div className="aspect-video bg-navy-800 overflow-hidden">
                  {p.image_url && <img src={p.image_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />}
                </div>
                <div className="p-4">
                  <div className="text-xs text-topaz-400 mb-1 capitalize">{p.category}</div>
                  <h3 className="text-sm font-semibold line-clamp-2 mb-2">{p.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-topaz-400 font-bold">${p.price}</span>
                    {p.original_price > p.price && <span className="text-navy-400 text-xs line-through">${p.original_price}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOSTING */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-topaz-600 font-semibold text-sm uppercase tracking-wider mb-3">Hosting</p>
            <h2 className="heading text-3xl sm:text-4xl text-navy-900">Fast, secure hosting for Kenya.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hosting.map(h => (
              <div key={h.id} className={`card p-6 ${h.popular ? "ring-2 ring-topaz-400" : ""}`}>
                {h.popular && <div className="text-xs font-bold text-topaz-600 mb-2">POPULAR</div>}
                <h3 className="font-display font-bold text-navy-900 text-xl">{h.name}</h3>
                <div className="mt-3"><span className="text-3xl font-display font-bold text-navy-900">KES {h.price}</span><span className="text-navy-500 text-sm">/{h.period}</span></div>
                <ul className="mt-4 space-y-2 text-sm text-navy-600">
                  {(typeof h.features === "string" ? JSON.parse(h.features) : h.features || []).map((f: string) => (
                    <li key={f} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" /> {f}</li>
                  ))}
                </ul>
                <Link to="/hosting" className="btn-primary w-full mt-6 text-sm">Choose Plan</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-r from-topaz-500 to-topaz-600 text-white">
        <div className="container-x text-center">
          <h2 className="heading text-3xl sm:text-4xl mb-4">Ready to grow your business?</h2>
          <p className="text-topaz-50 mb-8 max-w-xl mx-auto">Let's build something great together. Talk to our team today.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-secondary">Contact Us <ArrowRight size={18} /></Link>
            <a href="tel:+254723744915" className="btn-secondary"><Phone size={18} /> Call +254 723 744 915</a>
          </div>
        </div>
      </section>
    </>
  );
}

