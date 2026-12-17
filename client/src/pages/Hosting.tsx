import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { hostingApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function Hosting() {
  const [plans, setPlans] = useState<any[]>([]);
  useEffect(() => { hostingApi.list().then((d: any) => setPlans(Array.isArray(d) ? d : [])).catch(() => {}); }, []);
  return (
    <>
      <SEO title="Web Hosting Kenya | Topaz Digital" description="Fast, secure and reliable web hosting for Kenya. Shared, VPS and dedicated plans." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Hosting</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">Hosting that never sleeps.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">99.9% uptime, free SSL, daily backups and 24/7 support. Built for Kenya.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map(h => (
            <div key={h.id} className={`card p-6 ${h.popular ? "ring-2 ring-topaz-400 scale-105" : ""}`}>
              {h.popular && <div className="text-xs font-bold text-topaz-600 mb-2">POPULAR</div>}
              <h3 className="font-display font-bold text-navy-900 text-xl">{h.name}</h3>
              <div className="mt-3"><span className="text-3xl font-display font-bold text-navy-900">KES {Number(h.price).toLocaleString()}</span><span className="text-navy-500 text-sm">/{h.period}</span></div>
              <p className="text-sm text-navy-500 mt-1">{h.storage} · {h.bandwidth}</p>
              <ul className="mt-4 space-y-2 text-sm text-navy-600">
                {(typeof h.features === "string" ? JSON.parse(h.features) : h.features || []).map((f: string) => (
                  <li key={f} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" /> {f}</li>
                ))}
              </ul>
              <a href="tel:+254723744915" className="btn-primary w-full mt-6 text-sm">Get Started</a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}