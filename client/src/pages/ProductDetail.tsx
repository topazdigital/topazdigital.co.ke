import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight, ExternalLink, CheckCircle2 } from "lucide-react";
import { productsApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function ProductDetail() {
  const { slug } = useParams();
  const [p, setP] = useState<any>(null);
  useEffect(() => { if (slug) productsApi.get(slug).then(setP).catch(() => {}); }, [slug]);
  if (!p) return <div className="section container-x text-center">Loading…</div>;
  return (
    <>
      <SEO title={`${p.title} | Topaz Digital Shop`} description={p.description?.slice(0, 160)} />
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-10">
          <div className="rounded-2xl overflow-hidden bg-navy-100">
            {p.image_url && <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />}
          </div>
          <div>
            <Link to="/shop" className="text-topaz-600 text-sm mb-4 inline-block">← Back to shop</Link>
            <div className="text-xs text-topaz-600 mb-2 capitalize">{p.category}{p.subcategory ? ` · ${p.subcategory}` : ""}</div>
            <h1 className="heading text-3xl text-navy-900 mb-4">{p.title}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-topaz-600">${p.price}</span>
              {p.original_price > p.price && <span className="text-navy-400 line-through">${p.original_price}</span>}
            </div>
            <p className="text-navy-700 leading-relaxed mb-6">{p.description}</p>
            <div className="flex flex-wrap gap-3">
              <a href={p.source_url} target="_blank" rel="noopener noreferrer" className="btn-primary">Buy Now <ExternalLink size={16} /></a>
              <Link to="/contact" className="btn-secondary">Need help? Contact us</Link>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-navy-600">
              {["Instant download", "Lifetime updates", "Premium support"].map(t => <li key={t} className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" />{t}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}