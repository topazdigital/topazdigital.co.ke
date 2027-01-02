import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Clock3, Search, X } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { Squiggle } from "@/components/Brand";
import { BlogArt } from "@/components/Graphics";
import { useState, useEffect, useRef } from "react";
import { blogPosts } from "@/lib/content";
import { guideImage } from "@/lib/blogImages";
import { blogApi } from "@/lib/api";
import { Helmet } from "react-helmet-async";

type Post = { slug: string; title: string; excerpt: string; category: string; date: string; readTime: string; image?: string; accent: string };

function toPost(b: any): Post {
  const date = b.published_at || b.created_at || new Date().toISOString();
  const words = String(b.content || "").split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return {
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt || "",
    category: b.category || "General",
    date: String(date).slice(0, 10),
    readTime: b.readTime || `${mins} min read`,
    image: guideImage(b.image_url || b.image || undefined, b.category || "General"),
    accent: b.accent || "from-brand-600 to-brand-800",
  };
}

const staticPosts: Post[] = blogPosts.map((p) => toPost({ ...p, image_url: p.image, published_at: p.date, content: p.sections?.flatMap((s: any) => s.paragraphs || []).join(" ") || "" }));

function mergePosts(apiPosts: Post[]): Post[] {
  const map = new Map<string, Post>();
  for (const p of staticPosts) map.set(p.slug, p);
  for (const p of apiPosts) map.set(p.slug, p);
  return Array.from(map.values()).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });

const PAGE_SIZE = 13;

function pageList(current: number, total: number): (number | string)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const list: (number | string)[] = [1];
  if (current > 3) list.push("start-dots");
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) list.push(p);
  if (current < total - 2) list.push("end-dots");
  list.push(total);
  return list;
}

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>(staticPosts);
  useEffect(() => {
    blogApi.list().then((d: any) => {
      if (Array.isArray(d)) setPosts(mergePosts(d.map(toPost)));
    }).catch(() => {});
  }, []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setPage(1); }, [query, category]);
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const needle = query.trim().toLowerCase();
  const filtered = posts.filter((p) => {
    const inCat = category === "All" || p.category === category;
    const inText = !needle || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(needle);
    return inCat && inText;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagePosts = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const [featured, ...rest] = pagePosts;
  const goToPage = (next: number) => {
    const target = Math.min(Math.max(1, next), totalPages);
    setPage(target);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <SEO
        title="How-To Guides for Kenya — M-Pesa, eCitizen, NTSA, KRA & More | Topaz Digital"
        description="Simple, practical how-to guides for Kenya: M-Pesa statement, eCitizen registration, NTSA inspection booking, driving licence renewal, good conduct, KRA PIN, SHA and more."
        keywords="M-Pesa statement, eCitizen registration, NTSA inspection booking, KRA PIN, good conduct, driving licence renewal, SHA registration, business name registration, Kenya how to guides"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Topaz Digital Guides",
            url: "https://topazdigital.co.ke/blog",
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: `https://topazdigital.co.ke/blog/${p.slug}`,
              datePublished: p.date,
            })),
          })}
        </script>
      </Helmet>

      <PageHero
        align="center"
        eyebrow="Guides & Tips"
        title={
          <>
            Helpful Guides for{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Kenyan Businesses.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="Step-by-step answers for Kenyan government services, money, vehicles, business and going online. Written in plain English, no jargon."
        visual={<BlogArt />}
      />

      <section className="section bg-white">
        <div className="container-x">
          <div ref={topRef} className="mb-6 scroll-mt-28 sm:mb-8">
            <div className="relative mx-auto max-w-xl">
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides: M-Pesa statement, inspection, KRA PIN…"
                aria-label="Search guides"
                className="input-base !rounded-full !py-3.5 !pl-11 !pr-11"
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-700">
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-extrabold transition sm:text-xs ${
                    category === c ? "bg-navy-950 text-white" : "border border-navy-100 bg-white text-navy-600 hover:border-brand-200 hover:text-brand-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="mt-4 text-center text-xs font-semibold text-navy-500">
              {filtered.length} guide{filtered.length === 1 ? "" : "s"}
              {totalPages > 1 && <> · Page {currentPage} of {totalPages}</>}
            </p>
          </div>

          {!featured && (
            <div className="mx-auto max-w-xl rounded-[2rem] border border-dashed border-navy-200 bg-[#f8faff] py-14 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card"><Search size={24} /></span>
              <h2 className="mt-4 font-display text-xl font-extrabold text-navy-950">No guide matches your search.</h2>
              <p className="mx-auto mt-1.5 max-w-sm text-sm text-navy-600">Try a shorter word, or ask us on WhatsApp and we will help you directly.</p>
              <button onClick={() => { setQuery(""); setCategory("All"); }} className="btn-blue mt-5">Show all guides</button>
            </div>
          )}

          {featured && (
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2.25rem] border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="relative min-h-[10rem] overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900 sm:min-h-[15rem]">
                {featured.image ? (
                  <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" decoding="async" />
                ) : (
                  <div className="flex h-full items-center justify-center p-10 text-white"><BookOpen size={64} className="opacity-80" /></div>
                )}
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-700 shadow-sm">
                  {featured.category}
                </span>
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-navy-500">
                  <span>{formatDate(featured.date)}</span>
                  <span className="h-1 w-1 rounded-full bg-navy-300" />
                  <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {featured.readTime}</span>
                </div>
                <h2 className="mt-2 font-display text-xl font-extrabold leading-tight tracking-tight text-navy-950 transition group-hover:text-brand-700 sm:mt-3 sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-navy-600 sm:mt-3 sm:text-base">{featured.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-600 sm:mt-6">
                  Read the guide <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-4">
            {rest.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.85rem] border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.accent}`}>
                  {p.image ? (
                    <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" decoding="async" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-white/90"><BookOpen size={40} /></div>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-brand-700 shadow-sm">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-navy-500">
                    <span>{formatDate(p.date)}</span>
                    <span className="h-1 w-1 rounded-full bg-navy-300" />
                    <span>{p.readTime}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-[13px] font-extrabold leading-snug text-navy-950 transition group-hover:text-brand-700 sm:mt-2 sm:text-base">{p.title}</h3>
                  <p className="mt-2 hidden flex-1 text-xs leading-relaxed text-navy-600 sm:line-clamp-3 sm:block">{p.excerpt}</p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-brand-600 sm:mt-4 sm:text-xs">
                    Read guide <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Guide pages" className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 rounded-full border border-navy-100 bg-white px-3 py-1.5 text-[11px] font-extrabold text-navy-700 transition hover:border-brand-200 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:py-2 sm:text-xs"
              >
                <ChevronLeft size={14} /> Prev
              </button>
              {pageList(currentPage, totalPages).map((item, idx) =>
                typeof item === "number" ? (
                  <button
                    key={item}
                    onClick={() => goToPage(item)}
                    aria-current={item === currentPage ? "page" : undefined}
                    className={`h-8 min-w-8 rounded-full px-2 text-[11px] font-extrabold transition sm:h-9 sm:min-w-9 sm:px-3 sm:text-xs ${
                      item === currentPage ? "bg-navy-950 text-white" : "border border-navy-100 bg-white text-navy-600 hover:border-brand-200 hover:text-brand-700"
                    }`}
                  >
                    {item}
                  </button>
                ) : (
                  <span key={`${item}-${idx}`} className="px-1 text-xs font-bold text-navy-400">…</span>
                )
              )}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 rounded-full border border-navy-100 bg-white px-3 py-1.5 text-[11px] font-extrabold text-navy-700 transition hover:border-brand-200 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:py-2 sm:text-xs"
              >
                Next <ChevronRight size={14} />
              </button>
            </nav>
          )}
        </div>
      </section>

      <CtaBanner
        title="Need Help With Something in These Guides?"
        text="We handle KRA, eCitizen, TSC, NTSA, websites and more every day. Send us a message and we will take it from there."
        primaryLabel="Ask Us on WhatsApp"
      />
    </>
  );
}
