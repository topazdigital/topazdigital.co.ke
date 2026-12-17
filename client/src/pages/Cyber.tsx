import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { cyberApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function Cyber() {
  const [items, setItems] = useState<any[]>([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    cyberApi.list({ q: q || undefined, category: cat === "All" ? undefined : cat }).then((d: any) => { setItems(Array.isArray(d) ? d : []); setLoading(false); }).catch(() => setLoading(false));
  }, [q, cat]);
  const cats = ["All", "KRA", "eCitizen", "TSC", "NTSA", "Health", "Education", "County", "Finance", "Telecom", "IT", "Other"];
  return (
    <>
      <SEO title="Cyber Services Kenya | KRA, eCitizen, TSC | Topaz Digital" description="All Kenyan cyber services: KRA filing, eCitizen, TSC, NTSA, NHIF, NSSF and more." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Cyber Services</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">All Kenyan government services, one place.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">Fast, accurate and affordable. We handle the paperwork so you don't have to.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search services (KRA, passport, TSC...)" className="w-full pl-10 pr-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${cat === c ? "bg-topaz-500 text-white" : "bg-navy-50 text-navy-700 hover:bg-navy-100"}`}>{c}</button>
            ))}
          </div>
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{Array.from({ length: 9 }).map((_, i) => <div key={i} className="h-28 rounded-xl bg-navy-50 animate-pulse" />)}</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map(c => (
                <Link key={c.id} to={`/cyber/${c.slug}`} className="card p-5 group">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-semibold text-navy-900 text-sm group-hover:text-topaz-600 transition">{c.title}</h3>
                    <span className="text-topaz-600 font-bold text-sm whitespace-nowrap">KES {c.price}</span>
                  </div>
                  <p className="text-xs text-navy-600 mt-2 line-clamp-2">{c.short_desc}</p>
                  <div className="mt-3 text-xs text-navy-400">{c.turnaround}</div>
                </Link>
              ))}
              {items.length === 0 && <div className="col-span-full text-center text-navy-500 py-10">No services found.</div>}
            </div>
          )}
        </div>
      </section>
    </>
  );
}