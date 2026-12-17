import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function Services() {
  const [items, setItems] = useState<any[]>([]);
  const [cat, setCat] = useState("All");
  useEffect(() => { servicesApi.list().then((d: any) => setItems(Array.isArray(d) ? d : [])).catch(() => {}); }, []);
  const cats = ["All", ...Array.from(new Set(items.map(i => i.category)))];
  const filtered = cat === "All" ? items : items.filter(i => i.category === cat);
  return (
    <>
      <SEO title="Digital Services | Topaz Digital" description="Full-service digital agency: web design, development, SEO, marketing, hosting and domains." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Services</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">Specialist digital solutions for every goal.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">From strategy to launch and beyond, we deliver end-to-end digital services.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-wrap gap-2 mb-8">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat === c ? "bg-topaz-500 text-white" : "bg-navy-50 text-navy-700 hover:bg-navy-100"}`}>{c}</button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(s => (
              <Link key={s.id} to={`/services/${s.slug}`} className="card p-6 group">
                <h3 className="font-display font-semibold text-navy-900 mb-2 group-hover:text-topaz-600 transition">{s.title}</h3>
                <p className="text-sm text-navy-600 line-clamp-3">{s.short_desc}</p>
                {s.price_from > 0 && <div className="mt-4 text-topaz-600 font-bold">From KES {Number(s.price_from).toLocaleString()}</div>}
                <div className="mt-3 text-topaz-600 text-sm font-semibold flex items-center gap-1">Learn more <ArrowRight size={14} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}