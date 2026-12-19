import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, Download, LifeBuoy, MessageCircle, ShieldCheck, ShoppingCart } from "lucide-react";
import { productsApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import ShareButtons from "@/components/ShareButtons";
import { fallbackProducts, getFallbackProduct } from "@/lib/fallback";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/site";
import { productImage } from "@/lib/image";

const included = [
  "Instant download after your purchase is confirmed",
  "Lifetime updates for the product you buy",
  "Documentation and setup guidance where provided",
  "Friendly local support by phone, WhatsApp or email",
];

const steps = [
  { no: "01", title: "Pick your product", desc: "Check the details on this page and make sure it fits your project." },
  { no: "02", title: "Buy securely", desc: "Add the product to your cart and check out securely on our cart page." },
  { no: "03", title: "Download & build", desc: "Get your files right away. Need help installing? Just ask us." },
];

export default function ProductDetail() {
  const { slug } = useParams();
  const [p, setP] = useState<any>(() => getFallbackProduct(slug) || null);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [related, setRelated] = useState<any[]>(fallbackProducts.filter((x) => x.slug !== slug && x.image_url).slice(0, 4));

  useEffect(() => {
    setP(getFallbackProduct(slug) || null);
    if (slug) productsApi.get(slug).then((d) => { if (d) setP(d); }).catch(() => {});
  }, [slug]);

  useEffect(() => {
    if (!p?.category || !p?.slug) return;
    productsApi.list({ category: p.category, limit: 6 }).then((d: any) => {
      const list = (d?.items || []).filter((x: any) => x.slug !== p.slug && x.image_url).slice(0, 4);
      if (list.length) setRelated(list);
    }).catch(() => {});
  }, [p?.category, p?.slug]);

  if (!p) {
    return (
      <section className="section bg-hero">
        <div className="container-x text-center">
          <span className="eyebrow-pill">Product not found</span>
          <h1 className="page-title mt-5">We couldn’t find that product.</h1>
          <p className="lead mx-auto mt-4 max-w-xl">It may have been removed from the shop. Browse other themes, plugins and scripts.</p>
          <Link to="/shop" className="btn-blue mt-8"><ArrowLeft size={16} /> Back to Shop</Link>
        </div>
      </section>
    );
  }

  const categoryLabel = String(p.category || "Digital product").replace("-", " ");

  const addToCart = () => {
    add({ id: p.id, slug: p.slug, title: p.title, price: Number(p.price), image_url: p.image_url }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const waQuestion = waLink(`Hi Topaz Digital! I have a question about "${String(p.title).slice(0, 80)}" in your shop.`);

  const productVisual = (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -inset-4 rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-soft">
        <div className="aspect-[16/11] overflow-hidden bg-brand-50">
          {p.image_url ? (
            <img src={productImage(p.image_url)} alt={p.title} className="h-full w-full object-cover" width={1184} height={880} decoding="async" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-brand-300"><Download size={48} /></div>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-topaz-600">{categoryLabel}{p.subcategory ? ` · ${p.subcategory}` : ""}</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-2xl font-extrabold text-navy-950">${p.price}</span>
              {p.original_price > p.price && <span className="text-sm font-semibold text-navy-400 line-through">${p.original_price}</span>}
            </div>
          </div>
          {p.original_price > p.price && (
            <span className="rounded-full bg-topaz-50 px-3 py-1.5 text-[11px] font-extrabold text-topaz-700">
              Save {Math.round((1 - p.price / p.original_price) * 100)}%
            </span>
          )}
        </div>
      </div>
      <div className="absolute -bottom-5 -right-2 flex animate-float items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-soft sm:-right-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-white"><Download size={16} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Delivery</p>
          <p className="text-[11px] font-extrabold text-navy-950">Instant download</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <SEO
        title={`${p.title} | Topaz Digital Shop`}
        description={(p.description || p.title).slice(0, 160)}
        keywords={`${p.title}, ${p.category}, WordPress, plugin, theme, script, Topaz Digital`}
        image={p.image_url ? `https://topazdigital.co.ke${productImage(p.image_url)}` : undefined}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.title,
          description: (p.description || p.title || "").slice(0, 300),
          category: categoryLabel,
          ...(p.image_url ? { image: [`https://topazdigital.co.ke${productImage(p.image_url)}`] } : {}),
          offers: {
            "@type": "Offer",
            priceCurrency: "USD",
            price: Number(p.price),
            availability: "https://schema.org/InStock",
            url: `https://topazdigital.co.ke/shop/${p.slug}`,
          },
        }}
      />

      <PageHero
        eyebrow="Topaz Shop"
        crumbs={[{ label: "Shop", to: "/shop" }, { label: p.title.length > 42 ? p.title.slice(0, 42) + "…" : p.title }]}
        title={p.title}
        titleClassName={p.title.length > 55 ? "!text-[1.9rem] sm:!text-[2.4rem] lg:!text-[2.55rem] !leading-[1.14]" : ""}
        description="A ready-made digital product you can download and use today. Secure checkout, instant delivery and local support if you get stuck."
        visual={productVisual}
      >
        <button type="button" onClick={addToCart} className="btn-primary">
          {added ? <><Check size={17} /> Added to Cart</> : <><ShoppingCart size={17} /> Add to Cart — ${p.price}</>}
        </button>
        <a href={waQuestion} target="_blank" rel="noopener noreferrer" className="btn-secondary"><MessageCircle size={16} /> Ask on WhatsApp</a>
        {added && <Link to="/cart" className="btn-ghost">View cart <ArrowRight size={15} /></Link>}
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-14">
          <div>
            <span className="eyebrow">Product Details</span>
            <h2 className="section-title mt-3 !text-3xl">Everything you need to know.</h2>
            <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-navy-700">
              {p.description && p.description.trim().length > 12 ? p.description : `This product gives you a strong starting point for your next project. It is ready to download and use, with our team available to help you get set up.`}
            </p>

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-navy-100 bg-[#f8faff] p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><CheckCircle2 size={21} /></span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-navy-950">What’s included</h3>
                <ul className="mt-4 space-y-3">
                  {included.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-700">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-topaz-500" /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between rounded-[1.75rem] bg-navy-950 p-6 text-white">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-topaz-400"><ShieldCheck size={21} /></span>
                  <h3 className="mt-4 font-display text-lg font-extrabold">Buy with confidence</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">
                    We only list products we believe are useful and good value. If you are unsure whether this product fits your project, ask us before you buy.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Secure checkout", "Instant delivery", "Local help"].map((t) => (
                    <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-navy-100">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12">
              <span className="eyebrow">How It Works</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">From checkout to download in minutes.</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {steps.map((s) => (
                  <div key={s.no} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                    <span className="font-display text-2xl font-extrabold text-topaz-500">{s.no}</span>
                    <h3 className="mt-2 text-sm font-extrabold text-navy-950">{s.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-600">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="card overflow-hidden p-0">
              <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-brand-800 p-6 text-white">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-topaz-300">{categoryLabel}{p.subcategory ? ` · ${p.subcategory}` : ""}</p>
                <h3 className="mt-2 line-clamp-2 font-display text-lg font-extrabold leading-snug">{p.title}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold">${p.price}</span>
                  {p.original_price > p.price && <span className="text-sm font-medium text-navy-300 line-through">${p.original_price}</span>}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-extrabold text-navy-700">Quantity</span>
                  <div className="inline-flex items-center rounded-full border border-navy-200">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="flex h-8 w-8 items-center justify-center text-navy-700 hover:text-brand-700">−</button>
                    <span className="w-8 text-center text-sm font-extrabold text-navy-950">{qty}</span>
                    <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity" className="flex h-8 w-8 items-center justify-center text-navy-700 hover:text-brand-700">+</button>
                  </div>
                </div>
                <button type="button" onClick={addToCart} className="btn-primary mt-4 w-full">
                  {added ? <><Check size={16} /> Added to Cart</> : <><ShoppingCart size={16} /> Add to Cart</>}
                </button>
                <a href={waQuestion} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-3 w-full"><MessageCircle size={15} /> Ask on WhatsApp</a>
                <Link to="/cart" className="btn-ghost mt-3 w-full !justify-center !text-xs">View cart <ArrowRight size={14} /></Link>
                <ul className="mt-5 space-y-2.5 text-xs font-medium text-navy-600">
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" /> One-time payment</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" /> Instant download</li>
                  <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-topaz-500" /> Lifetime updates</li>
                </ul>
                <p className="mt-4 text-center text-[11px] text-navy-500">Secure checkout on our cart page. Files are delivered once payment is confirmed.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-4">
          <div className="container-x">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">You May Also Like</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">More from the shop.</h2>
              </div>
              <Link to="/shop" className="btn-ghost hidden sm:inline-flex">Browse all <ArrowRight size={15} /></Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <Link key={r.id || r.slug} to={`/shop/${r.slug}`} className="card card-hover group overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden bg-brand-50">
                    <img src={productImage(r.image_url)} alt={r.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-2 min-h-[2.5rem] text-[13px] font-extrabold leading-snug text-navy-950 group-hover:text-brand-700">{r.title}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-display text-base font-extrabold text-topaz-600">${r.price}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-topaz-500 group-hover:text-white"><ArrowUpRight size={15} /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-6">
        <div className="container-x flex justify-center">
          <ShareButtons title={`${p.title} | Topaz Digital Shop`} text={`${p.title} from Topaz Digital Shop.`} className="justify-center" />
        </div>
      </section>

      <CtaBanner
        title="Want It Installed and Customised for You?"
        text="Our team can install, brand and adjust this product to fit your business. Ask for a quick quote."
        primaryLabel="Request Installation"
      />
    </>
  );
}
