import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function ServiceDetail() {
  const { slug } = useParams();
  const [s, setS] = useState<any>(null);
  useEffect(() => { if (slug) servicesApi.get(slug).then(setS).catch(() => {}); }, [slug]);
  if (!s) return <div className="section container-x text-center">Loading…</div>;
  return (
    <>
      <SEO title={`${s.title} | Topaz Digital`} description={s.short_desc} />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative">
          <Link to="/services" className="text-topaz-400 text-sm mb-4 inline-block">← Back to services</Link>
          <h1 className="heading text-4xl sm:text-5xl mb-4">{s.title}</h1>
          <p className="text-navy-200 max-w-2xl text-lg">{s.short_desc}</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 prose max-w-none">
            <p className="text-navy-700 leading-relaxed whitespace-pre-line">{s.description}</p>
          </div>
          <aside className="card p-6 h-fit">
            <h3 className="font-display font-semibold text-navy-900 mb-3">Get a quote</h3>
            {s.price_from > 0 && <div className="text-2xl font-bold text-topaz-600 mb-4">From KES {Number(s.price_from).toLocaleString()}</div>}
            <Link to="/contact" className="btn-primary w-full">Request Quote <ArrowRight size={16} /></Link>
            <ul className="mt-5 space-y-2 text-sm text-navy-600">
              {["Free consultation", "Clear timeline", "Dedicated support"].map(t => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" />{t}</li>)}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}