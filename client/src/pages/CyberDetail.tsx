import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cyberApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function CyberDetail() {
  const { slug } = useParams();
  const [c, setC] = useState<any>(null);
  useEffect(() => { if (slug) cyberApi.get(slug).then(setC).catch(() => {}); }, [slug]);
  if (!c) return <div className="section container-x text-center">Loading…</div>;
  return (
    <>
      <SEO title={`${c.title} | Topaz Digital`} description={c.short_desc} />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative">
          <Link to="/cyber" className="text-topaz-400 text-sm mb-4 inline-block">← Back to cyber services</Link>
          <h1 className="heading text-4xl sm:text-5xl mb-4">{c.title}</h1>
          <p className="text-navy-200 max-w-2xl text-lg">{c.short_desc}</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <p className="text-navy-700 leading-relaxed whitespace-pre-line mb-6">{c.description}</p>
            {c.requirements && (
              <>
                <h3 className="font-display font-semibold text-navy-900 mb-2">Requirements</h3>
                <p className="text-navy-600 whitespace-pre-line">{c.requirements}</p>
              </>
            )}
          </div>
          <aside className="card p-6 h-fit">
            <h3 className="font-display font-semibold text-navy-900 mb-3">Service details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-navy-500">Price</span><span className="font-bold text-topaz-600">KES {c.price}</span></div>
              <div className="flex justify-between"><span className="text-navy-500">Turnaround</span><span className="font-medium">{c.turnaround}</span></div>
              <div className="flex justify-between"><span className="text-navy-500">Category</span><span className="font-medium">{c.category}</span></div>
            </div>
            <Link to="/contact" className="btn-primary w-full mt-6">Request Service <ArrowRight size={16} /></Link>
            <a href="tel:+254723744915" className="btn-secondary w-full mt-3 text-center">Call Us</a>
          </aside>
        </div>
      </section>
    </>
  );
}