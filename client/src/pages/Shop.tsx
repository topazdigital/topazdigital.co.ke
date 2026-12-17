import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";
import { productsApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function Shop() {
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [sub, setSub] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    productsApi.list({ q: q || undefined, category: cat || undefined, subcategory: sub || undefined, page, limit: 24 }).then((d: any) => {
      setItems(d?.items || []); setTotal(d?.total || 0); setLoading(false);
    }).catch(() => setLoading(false));
  }, [q, cat, sub, page]);

  const cats = [
    { v: "", l: "All" },
    { v: "wordpress", l: "WordPress" },
    { v: "app-mobile", l: "Mobile Apps" },
    { v: "scripts", l: "Scripts" },
    { v: "html", l: "HTML" },
    { v: "cms-theme", l: "CMS Themes" },
    { v: "game", l: "Games" },
  ];

  return (
    <>
      <SEO title="Shop Themes & Plugins | Topaz Digital" description="Buy premium WordPress themes, plugins, scripts and mobile apps." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Shop</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">Premium digital products.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">Themes, plugins, scripts and mobile apps at unbeatable prices.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
              <input value={q} onChange={e => { setQ(e.target.value); setPage(1); }} placeholder="Search products..." className="w-full pl-10 pr-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {cats.map(c => (
              <button key={c.v} onClick={() => { setCat(c.v); setSub(""); setPage(1); }} className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${cat === c.v ? "bg-topaz-500 text-white" : "bg-navy-50 text-navy-700 hover:bg-navy-100"}`}>{c.l}</button>
            ))}
          </div>
          {cat === "wordpress" && (
            <div className="flex flex-wrap gap-2 mb-6">
              {[{ v: "", l: "All" }, { v: "theme", l: "Themes" }, { v: "plugin", l: "Plugins" }].map(s => (
                <button key={s.v} onClick={() => { setSub(s.v); setPage(1); }} className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${sub === s.v ? "bg-navy-900 text-white" : "bg-navy-100 text-navy-700 hover:bg-navy-200"}`}>{s.l}</button>
              ))}
            </div>
          )}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-72 rounded-2xl bg-navy-50 animate-pulse" />)}</div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map(p => (
                  <Link key={p.id} to={`/shop/${p.slug}`} className="card overflow-hidden group">
                    <div className="aspect-video bg-navy-100 overflow-hidden">
                      {p.image_url && <img src={p.image_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy" />}
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-topaz-600 mb-1 capitalize">{p.category}{p.subcategory ? ` · ${p.subcategory}` : ""}</div>
                      <h3 className="text-sm font-semibold line-clamp-2 mb-2 text-navy-900">{p.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-topaz-600 font-bold">${p.price}</span>
                        {p.original_price > p.price && <span className="text-navy-400 text-xs line-through">${p.original_price}</span>}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              {items.length === 0 && <div className="text-center text-navy-500 py-10">No products found.</div>}
              {total > 24 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: Math.ceil(total / 24) }).map((_, i) => (
                    <button key={i} onClick={() => setPage(i + 1)} className={`w-9 h-9 rounded-lg text-sm font-medium ${page === i + 1 ? "bg-topaz-500 text-white" : "bg-navy-50 text-navy-700"}`}>{i + 1}</button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}