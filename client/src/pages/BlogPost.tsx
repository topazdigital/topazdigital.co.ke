import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock3, MessageCircle, Phone, Share2 } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import { BlogArt } from "@/components/Graphics";
import RichText from "@/components/RichText";
import { blogPosts, getBlogPost } from "@/lib/content";
import { officialResources, siteResources } from "@/lib/resources";
import { autoLink } from "@/lib/autolink";
import { guideImage, imageCredit } from "@/lib/blogImages";
import { blogApi } from "@/lib/api";
import { SITE, waLink } from "@/lib/site";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPost() {
  const { slug } = useParams();
  const staticPost = getBlogPost(slug);
  const [post, setPost] = useState<any>(staticPost);
  const [loading, setLoading] = useState(!staticPost);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    blogApi.get(slug).then((d: any) => {
      if (d) {
        const date = d.published_at || d.created_at || new Date().toISOString();
        const words = String(d.content || "").split(/\s+/).filter(Boolean).length;
        const mins = Math.max(1, Math.round(words / 200));
        const sections = d.content
          ? [{ paragraphs: String(d.content).split(/\n\n+/).filter(Boolean) }]
          : [];
        setPost({
          slug: d.slug,
          title: d.title,
          excerpt: d.excerpt || "",
          category: d.category || "General",
          date: String(date).slice(0, 10),
          readTime: `${mins} min read`,
          image: d.image_url || undefined,
          accent: "from-brand-600 to-brand-800",
          sections: sections.length ? sections : staticPost?.sections || [],
        });
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return null;

  if (!post) {
    return (
      <section className="section bg-hero">
        <div className="container-x text-center">
          <span className="eyebrow-pill">Guide not found</span>
          <h1 className="page-title mt-5">We couldn’t find that guide.</h1>
          <p className="lead mx-auto mt-4 max-w-xl">It may have been moved. Browse our other helpful guides.</p>
          <Link to="/blog" className="btn-blue mt-8"><ArrowLeft size={16} /> Back to Guides</Link>
        </div>
      </section>
    );
  }

  const sameCategory = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  const related = [...sameCategory, ...otherPosts].slice(0, 4);
  const officialLinks = officialResources[post.category] || [];
  const shareText = `Check out this guide from Topaz Digital: ${post.title}`;
  const postImage = guideImage(post.image, post.category);
  const credit = imageCredit(postImage);

  // Add a few contextual internal links inside the text of every guide.
  const usedLinks = new Set<string>([`/blog/${post.slug}`]);
  const linkBudget = { n: 5 };
  const linkedSections = (post.sections || []).map((s: any) => ({
    ...s,
    paragraphs: s.paragraphs?.map((p: any) => autoLink(String(p), usedLinks, linkBudget)),
    list: s.list?.map((l: any) => autoLink(String(l), usedLinks, linkBudget)),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    image: [`${SITE.baseUrl}${postImage}`],
    author: { "@type": "Organization", name: "Topaz Digital", url: SITE.baseUrl },
    publisher: { "@type": "Organization", name: "Topaz Digital", logo: { "@type": "ImageObject", url: `${SITE.baseUrl}/favicon.svg` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.baseUrl}/blog/${post.slug}` },
  };

  return (
    <>
      <SEO title={`${post.title} | Topaz Digital`} description={post.excerpt} keywords={`${post.category}, Kenya, guide, Topaz Digital`} image={postImage} jsonLd={jsonLd} />

      <PageHero
        eyebrow={post.category}
        crumbs={[{ label: "Guides", to: "/blog" }, { label: post.category, to: "/blog" }, { label: post.title.length > 44 ? post.title.slice(0, 44) + "…" : post.title }]}
        title={post.title}
        description={post.excerpt}
        align="center"
        visual={<BlogArt />}
      >
        <span className="inline-flex items-center gap-2 text-xs font-bold text-navy-500"><Clock3 size={14} /> {post.readTime}</span>
        <span className="h-1 w-1 rounded-full bg-navy-300" />
        <span className="text-xs font-bold text-navy-500">{formatDate(post.date)}</span>
      </PageHero>

      <section className="pb-4">
        <div className="container-x">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border-[6px] border-white bg-brand-50 shadow-soft">
            <img src={postImage} alt={post.title} className="aspect-[16/8] w-full object-cover" width={1184} height={592} decoding="async" />
          </div>
          {credit && <p className="mx-auto mt-2 max-w-4xl text-right text-[10px] font-semibold text-navy-400">{credit}</p>}
        </div>
      </section>

      <section className="section bg-white !pt-12">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_19rem] lg:gap-14">
          <article className="mx-auto w-full max-w-3xl">
            {linkedSections.map((s: any, i: number) => (
              <div key={i} className={i === 0 ? "" : "mt-9"}>
                {s.heading && (
                  <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950 sm:text-2xl">
                    {s.heading}
                  </h2>
                )}
                {s.paragraphs?.map((p: any, j: number) => (
                  <p key={j} className="mt-3 text-base leading-relaxed text-navy-700"><RichText text={p} /></p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2.5">
                    {s.list.map((item: any) => (
                      <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-navy-700">
                        <CheckCircle2 size={18} className="mt-1 shrink-0 text-topaz-500" /> <span><RichText text={item} /></span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="mt-10 rounded-2xl border border-navy-100 bg-brand-50/60 p-5">
              <h2 className="font-display text-lg font-extrabold text-navy-950">Useful links</h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-navy-500">Related guides</p>
                  <ul className="mt-2.5 space-y-2">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link to={`/blog/${r.slug}`} className="text-sm font-semibold leading-snug text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900">
                          {r.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-navy-500">Official websites and tools</p>
                  <ul className="mt-2.5 space-y-2">
                    {officialLinks.map((l) => (
                      <li key={l.url}>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold leading-snug text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900">
                          {l.label}
                        </a>
                      </li>
                    ))}
                    {siteResources.map((l) => (
                      <li key={l.url}>
                        <Link to={l.url} className="text-sm font-semibold leading-snug text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border-l-4 border-topaz-500 bg-topaz-50/70 p-5 text-sm leading-relaxed text-navy-700">
              <strong className="font-extrabold text-navy-950">Good to know:</strong> Government fees, requirements and portal steps can change. Confirm the current details before you pay, or ask us on WhatsApp and we will check for you.
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy-100 pt-6">
              <Link to="/blog" className="btn-ghost !px-0"><ArrowLeft size={15} /> All guides</Link>
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-navy-500"><Share2 size={14} /> Share:</span>
                <a href={waLink(`${shareText} ${SITE.baseUrl}/blog/${post.slug}`)} target="_blank" rel="noopener noreferrer" className="chip !border-emerald-200 !text-emerald-700"><MessageCircle size={14} /> WhatsApp</a>
                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(`${SITE.baseUrl}/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="chip">X</a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE.baseUrl}/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="chip">Facebook</a>
              </div>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-[1.75rem] bg-navy-950 p-6 text-white">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-topaz-500 text-white"><MessageCircle size={21} /></span>
              <h3 className="mt-4 font-display text-lg font-extrabold">Need help with this?</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-200">
                Don’t want to do it yourself? Topaz Digital handles cyber services, websites and everything digital. Just send us a message.
              </p>
              <a href={waLink(`Hi Topaz Digital! I read your guide "${post.title}" and I need help.`)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full !py-3 !text-xs">
                Chat on WhatsApp <ArrowRight size={15} />
              </a>
              <a href={`tel:${SITE.phone}`} className="btn-glass mt-2.5 w-full !py-3 !text-xs"><Phone size={14} /> {SITE.phoneDisplay}</a>
            </div>

            <div className="card p-5">
              <h3 className="font-display text-base font-extrabold text-navy-950">More guides</h3>
              <ul className="mt-3 space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/blog/${r.slug}`} className="group flex items-start justify-between gap-2 text-sm font-bold leading-snug text-navy-800 transition hover:text-brand-700">
                      {r.title}
                      <ArrowUpRight size={14} className="mt-1 shrink-0 text-navy-300 group-hover:text-brand-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner
        title="Let’s Handle the Hard Part for You?"
        text="From KRA returns to complete websites, our team is ready to help. Get a clear answer today."
        primaryLabel="Get Help Now"
      />
    </>
  );
}
