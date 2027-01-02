import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, Package, Search, ShoppingBag, ShoppingCart, Sparkles, X } from "lucide-react";
import { productsApi } from "@/lib/api";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { Squiggle } from "@/components/Brand";
import { fallbackProducts } from "@/lib/fallback";
import { useCart } from "@/lib/cart";
import { usdToKes } from "@/lib/site";
import { productImage } from "@/lib/image";

const PAGE_SIZE = 12;

const cats = [
  { v: "", l: "All" },
  { v: "source-code", l: "Source Code" },
  { v: "wordpress", l: "WordPress" },
  { v: "app-mobile", l: "Mobile Apps" },
  { v: "scripts", l: "Scripts" },
  { v: "html", l: "HTML" },
  { v: "cms-theme", l: "CMS Themes" },
  { v: "game", l: "Games" },
];

function ShopVisual({ total }: { total: number }) {
  const preview = fallbackProducts.filter((p) => p.image_url).slice(0, 3);
  const label = `${(total > 0 ? total : 22700).toLocaleString()}+`;
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rotate-2 rounded-[2.75rem] bg-gradient-to-br from-brand-100 via-white to-topaz-100" aria-hidden="true" />
      <div className="relative rounded-[2rem] border border-navy-100 bg-white p-4 shadow-soft sm:p-5">
        <div className="flex items-center justify-between px-1 pb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-topaz-500 text-white"><ShoppingBag size={16} /></span>
            <div>
              <p className="text-xs font-extrabold text-navy-950">Topaz Shop</p>
              <p className="text-[10px] font-medium text-navy-500">Ready-made digital products</p>
            </div>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-extrabold text-brand-700">{label} items</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 overflow-hidden rounded-2xl border border-navy-100 bg-[#f8faff]">
            <div className="aspect-[16/8] overflow-hidden bg-brand-100">
              {preview[0]?.image_url && (
                <img src={productImage(preview[0].image_url)} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
              )}
            </div>
            <div className="flex items-center justify-between gap-2 p-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-topaz-600">Featured product</p>
                <p className="truncate text-xs font-extrabold text-navy-950">{preview[0]?.title || "Premium theme"}</p>
              </div>
              <span className="shrink-0 rounded-full bg-navy-950 px-3 py-1.5 text-xs font-extrabold text-white">${preview[0]?.price ?? 29}</span>
            </div>
          </div>
          <div className="rounded-2xl border border-navy-100 bg-[#f8faff] p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Package size={18} /></span>
            <p className="mt-2.5 font-display text-lg font-extrabold text-navy-950">{label}</p>
            <p className="text-[10px] font-semibold text-navy-500">Products ready to use</p>
          </div>
          <div className="rounded-2xl border border-navy-100 bg-[#f8faff] p-3.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-topaz-50 text-topaz-600"><Sparkles size={18} /></span>
            <p className="mt-2.5 font-display text-lg font-extrabold text-navy-950">Instant</p>
            <p className="text-[10px] font-semibold text-navy-500">Download after purchase</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-8 -left-2 flex animate-float items-center gap-2 rounded-2xl border border-white bg-white px-3 py-2.5 shadow-soft sm:-left-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-white"><CheckCircle2 size={16} /></span>
        <div>
          <p className="text-[9px] font-bold text-navy-500">Lifetime updates</p>
          <p className="text-[11px] font-extrabold text-navy-950">Included</p>
        </div>
      </div>
    </div>
  );
}

function pageWindow(current: number, totalPages: number): (number | "…")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set<number>([1, totalPages, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((n) => pages.add(n));
  if (current >= totalPages - 2) [totalPages - 3, totalPages - 2, totalPages - 1].forEach((n) => pages.add(n));
  const sorted = [...pages].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

export default function Shop() {
  const [items, setItems] = useState<any[]>(fallbackProducts.slice(0, PAGE_SIZE));
  const [total, setTotal] = useState(fallbackProducts.length);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [sub, setSub] = useState("");
  const [page, setPage] = useState(1);
  const { add, count } = useCart();
  const [added, setAdded] = useState("");

  const addToCart = (p: any) => {
    add({ id: p.id, slug: p.slug, title: p.title, price: Number(p.price), image_url: p.image_url });
    setAdded(p.slug);
    setTimeout(() => setAdded(""), 1500);
  };

  // Server-side search, filter and paging so the full catalog (22k+ items) works.
  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(() => {
      setLoading(true);
      productsApi
        .list({
          page,
          limit: PAGE_SIZE,
          category: cat || undefined,
          subcategory: sub || undefined,
          q: q.trim() || undefined,
        })
        .then((d: any) => {
          if (cancelled) return;
          if (Array.isArray(d?.items)) setItems(d.items);
          if (typeof d?.total === "number") setTotal(d.total);
          if (d?.counts) setCounts(d.counts);
        })
        .catch(() => {})
        .finally(() => { if (!cancelled) setLoading(false); });
    }, q ? 300 : 0);
    return () => { cancelled = true; clearTimeout(t); };
  }, [q, cat, sub, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const firstItem = total === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(safePage * PAGE_SIZE, total);
  const pages = useMemo(() => pageWindow(safePage, totalPages), [safePage, totalPages]);

  const goTo = (p: number) => {
    setPage(Math.max(1, Math.min(totalPages, p)));
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <SEO
        title="Shop Themes, Plugins & Scripts | Topaz Digital"
        description="Buy premium WordPress themes, plugins, mobile apps, scripts and templates. Instant download, lifetime updates and friendly local support."
        keywords="buy WordPress themes Kenya, premium plugins, mobile app templates, scripts, HTML templates"
      />

      <PageHero
        eyebrow="Topaz Digital Shop"
        title={
          <>
            Launch Faster With Premium{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Digital Products.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="Themes, plugins, scripts and mobile apps at prices that make sense for African businesses. Pick a product, download it and start building today."
        visual={<ShopVisual total={total} />}
      >
        <a href="#products" className="btn-primary">Browse Products <ArrowRight size={17} /></a>
        <Link to="/contact" className="btn-secondary">Need a Custom Build?</Link>
      </PageHero>

      <section id="products" className="section scroll-mt-24 bg-white">
        <div className="container-x">
          <div className="rounded-[2rem] border border-navy-100 bg-[#f8faff] p-5 sm:p-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500" size={19} />
              <input
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
                placeholder="Search themes, plugins, apps and scripts…"
                aria-label="Search products"
                className="input-base !py-3 !pl-12 !pr-12 sm:!py-4"
              />
              {q && (
                <button onClick={() => { setQ(""); setPage(1); }} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-400 transition hover:bg-navy-100 hover:text-navy-700">
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
              {cats.map((c) => (
                <button
                  key={c.v}
                  onClick={() => { setCat(c.v); setSub(""); setPage(1); }}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-extrabold transition ${cat === c.v ? "bg-brand-600 text-white shadow-blue" : "border border-navy-100 bg-white text-navy-700 hover:border-brand-300 hover:bg-brand-50"}`}
                >
                  {c.l} {c.v && counts[c.v] ? <span className={cat === c.v ? "text-brand-100" : "text-navy-400"}>{counts[c.v].toLocaleString()}</span> : null}
                </button>
              ))}
            </div>

            {cat === "wordpress" && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-navy-200 pt-4">
                <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-navy-500">Type:</span>
                {[{ v: "", l: "All WordPress" }, { v: "theme", l: "Themes" }, { v: "plugin", l: "Plugins" }].map((s) => (
                  <button
                    key={s.v}
                    onClick={() => { setSub(s.v); setPage(1); }}
                    className={`rounded-full px-3.5 py-2 text-[11px] font-extrabold transition ${sub === s.v ? "bg-navy-950 text-white" : "bg-white text-navy-600 hover:bg-navy-100"}`}
                  >
                    {s.l}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-navy-600">
              Showing <span className="text-navy-950">{firstItem}–{lastItem}</span> of <span className="text-navy-950">{total.toLocaleString()}</span> products
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {count > 0 && (
                <Link to="/cart" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-700 hover:text-brand-800">
                  <ShoppingCart size={15} /> View cart ({count})
                </Link>
              )}
              <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-500">
                <CheckCircle2 size={15} className="text-topaz-500" /> Secure checkout · Instant download · Lifetime updates
              </p>
            </div>
          </div>

          {items.length === 0 && !loading ? (
            <div className="mt-8 rounded-[2rem] border border-dashed border-navy-200 bg-[#f8faff] py-16 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card"><Search size={24} /></span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950">No products match your search.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">Try another keyword or category. We add new products regularly.</p>
              <button onClick={() => { setQ(""); setCat(""); setSub(""); setPage(1); }} className="btn-blue mt-6">Show All Products</button>
            </div>
          ) : (
            <div className={`mt-5 grid grid-cols-2 gap-3 transition-opacity sm:mt-6 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 ${loading ? "opacity-60" : ""}`}>
              {items.map((p) => (
                <div key={p.id || p.slug} className="card card-hover group flex flex-col overflow-hidden">
                  <Link to={`/shop/${p.slug}`} className="flex flex-1 flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-50">
                    {p.image_url ? (
                      <img
                        src={productImage(p.image_url)}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      decoding="async"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-brand-300"><Package size={40} /></div>
                    )}
                    <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-brand-700 shadow-sm backdrop-blur sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                      {String(p.category || "product").replace("-", " ")}{p.subcategory ? ` · ${p.subcategory}` : ""}
                    </span>
                    {p.original_price > p.price && (
                      <span className="absolute right-2 top-2 rounded-full bg-topaz-500 px-2 py-0.5 text-[9px] font-extrabold text-white shadow-orange sm:right-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                        Save {Math.round((1 - p.price / p.original_price) * 100)}%
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-3 pb-1.5 sm:p-4 sm:pb-2">
                    <h3 className="line-clamp-2 min-h-[2.25rem] text-[13px] font-extrabold leading-snug text-navy-950 transition group-hover:text-brand-700 sm:min-h-[2.5rem] sm:text-sm">{p.title}</h3>
                    <div className="mt-auto flex items-end justify-between gap-2 pt-2.5 sm:pt-4">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-base font-extrabold text-topaz-600 sm:text-xl">${p.price}</span>
                          {p.original_price > p.price && <span className="text-xs font-medium text-navy-400 line-through">${p.original_price}</span>}
                        </div>
                        <p className="mt-0.5 hidden text-[10px] font-semibold text-navy-500 sm:block">One-time · ≈ KES {usdToKes(Number(p.price)).toLocaleString()}</p>
                      </div>
                      <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-hover:bg-topaz-500 group-hover:text-white sm:flex">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                  </Link>
                  <div className="px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
                    <button
                      type="button"
                      onClick={() => addToCart(p)}
                      aria-label={`Add ${p.title} to cart`}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-2 py-2 text-[11px] font-extrabold transition sm:px-4 sm:py-2.5 sm:text-xs ${added === p.slug ? "bg-emerald-500 text-white" : "bg-brand-600 text-white hover:bg-brand-700"}`}
                    >
                      {added === p.slug ? <><Check size={14} /> Added to cart</> : <><ShoppingCart size={14} /> Add to cart</>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-10">
              <button
                onClick={() => goTo(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex h-10 items-center gap-1 rounded-full border border-navy-200 bg-white px-4 text-xs font-extrabold text-navy-700 transition hover:border-brand-400 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={14} /> Prev
              </button>
              {pages.map((n, idx) =>
                n === "…" ? (
                  <span key={`e${idx}`} className="px-1 text-xs font-extrabold text-navy-400">…</span>
                ) : (
                  <button
                    key={n}
                    onClick={() => goTo(n)}
                    aria-label={`Page ${n}`}
                    aria-current={safePage === n ? "page" : undefined}
                    className={`h-10 min-w-10 rounded-full px-3 text-xs font-extrabold transition ${safePage === n ? "bg-brand-600 text-white shadow-blue" : "border border-navy-200 bg-white text-navy-700 hover:border-brand-400 hover:text-brand-700"}`}
                  >
                    {n}
                  </button>
                )
              )}
              <button
                onClick={() => goTo(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex h-10 items-center gap-1 rounded-full border border-navy-200 bg-white px-4 text-xs font-extrabold text-navy-700 transition hover:border-brand-400 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="Need Something Built Just for You?"
        text="Can’t find the right product? We design and build custom websites, apps and systems from scratch."
        primaryLabel="Talk to a Developer"
      />
    </>
  );
}
