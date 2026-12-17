import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, X, ArrowUpRight, Briefcase, Landmark, ShoppingBag, BookOpen, Compass } from "lucide-react";
import { fallbackServices, fallbackCyber, fallbackProducts } from "@/lib/fallback";
import { blogPosts } from "@/lib/content";

type Hit = { title: string; sub: string; to: string; group: string; icon: any };

const pages: Hit[] = [
  { title: "Instant Estimate", sub: "Estimate your project cost in seconds", to: "/quote", group: "Pages", icon: Compass },
  { title: "Our Work", sub: "Websites we have built for real clients", to: "/#our-work", group: "Pages", icon: Briefcase },
  { title: "Reviews", sub: "What clients say about Topaz Digital", to: "/reviews", group: "Pages", icon: Compass },
  { title: "Hosting", sub: "Fast, secure hosting plans in Kenya", to: "/hosting", group: "Pages", icon: Compass },
  { title: "Domains", sub: "Find and register your domain name", to: "/domains", group: "Pages", icon: Compass },
  { title: "Track an Order or Application", sub: "Check status with your reference", to: "/track", group: "Pages", icon: Compass },
  { title: "About Us", sub: "Who we are and how we work", to: "/about", group: "Pages", icon: Compass },
  { title: "Contact", sub: "Call, WhatsApp, email or send a message", to: "/contact", group: "Pages", icon: Compass },
];

const groupOrder = ["Services", "Cyber Services", "Shop", "Guides", "Pages"];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQ("");
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const index = useMemo<Hit[]>(
    () => [
      ...fallbackServices.map((s) => ({
        title: s.title,
        sub: `${s.category} service${s.price_from > 0 ? ` · from KES ${Number(s.price_from).toLocaleString()}` : ""}`,
        to: `/services/${s.slug}`,
        group: "Services",
        icon: Briefcase,
      })),
      ...fallbackCyber.map((c) => ({
        title: c.title,
        sub: `${c.category} · KES ${Number(c.price).toLocaleString()} · ${c.turnaround || "fast"}`,
        to: `/cyber/${c.slug}`,
        group: "Cyber Services",
        icon: Landmark,
      })),
      ...fallbackProducts.map((p) => ({
        title: p.title,
        sub: `${String(p.category || "product").replace("-", " ")} · $${p.price}`,
        to: `/shop/${p.slug}`,
        group: "Shop",
        icon: ShoppingBag,
      })),
      ...blogPosts.map((b) => ({
        title: b.title,
        sub: `${b.category} · ${b.readTime}`,
        to: `/blog/${b.slug}`,
        group: "Guides",
        icon: BookOpen,
      })),
      ...pages,
    ],
    []
  );

  const needle = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!needle) return [];
    const scored = index
      .map((h) => {
        const title = h.title.toLowerCase();
        const sub = h.sub.toLowerCase();
        let score = 0;
        if (title === needle) score = 100;
        else if (title.startsWith(needle)) score = 80;
        else if (title.includes(needle)) score = 60;
        else if (sub.includes(needle)) score = 30;
        return { h, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 18)
      .map((x) => x.h);

    const groups: Record<string, Hit[]> = {};
    for (const h of scored) {
      (groups[h.group] ||= []).push(h);
    }
    return groupOrder.filter((g) => groups[g]?.length).map((g) => ({ group: g, hits: groups[g].slice(0, 4) }));
  }, [needle, index]);

  if (!open) return null;

  const popular = [
    { label: "KRA", query: "KRA" },
    { label: "Passport", query: "passport" },
    { label: "Website", query: "website" },
    { label: "WordPress", query: "wordpress" },
    { label: "Hosting", query: "hosting" },
    { label: "TSC", query: "TSC" },
  ];

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-20 sm:pt-28" role="dialog" aria-modal="true" aria-label="Search the website">
      <button aria-label="Close search" onClick={onClose} className="absolute inset-0 cursor-default bg-navy-950/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-navy-100 bg-white shadow-soft">
        <div className="flex items-center gap-3 border-b border-navy-100 px-5 py-4">
          <Search size={20} className="shrink-0 text-brand-600" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search services, cyber services, products, guides…"
            aria-label="Search"
            className="w-full bg-transparent text-base font-semibold text-navy-950 outline-none placeholder:font-medium placeholder:text-navy-400"
          />
          {q ? (
            <button onClick={() => setQ("")} aria-label="Clear search" className="rounded-full p-1.5 text-navy-400 hover:bg-navy-100 hover:text-navy-700"><X size={17} /></button>
          ) : (
            <kbd className="hidden rounded-lg border border-navy-100 bg-[#f8faff] px-2 py-1 text-[10px] font-bold text-navy-500 sm:block">Esc</kbd>
          )}
          <button onClick={onClose} aria-label="Close search" className="rounded-full p-1.5 text-navy-400 hover:bg-navy-100 hover:text-navy-700 sm:hidden"><X size={18} /></button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-4 sm:p-5">
          {!needle ? (
            <>
              <p className="px-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy-400">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {popular.map((p) => (
                  <button key={p.label} onClick={() => setQ(p.query)} className="chip">{p.label}</button>
                ))}
              </div>
              <p className="mt-6 px-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy-400">Quick links</p>
              <div className="mt-2 grid gap-1 sm:grid-cols-2">
                {pages.slice(0, 6).map((p) => (
                  <Link key={p.to} to={p.to} onClick={onClose} className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold text-navy-800 transition hover:bg-brand-50 hover:text-brand-700">
                    {p.title} <ArrowUpRight size={14} className="shrink-0 text-navy-300" />
                  </Link>
                ))}
              </div>
            </>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Search size={22} /></span>
              <p className="mt-3 font-display text-lg font-extrabold text-navy-950">No results for “{q}”.</p>
              <p className="mt-1 text-sm text-navy-600">Try words like “KRA”, “website”, “hosting” or “logo”.</p>
              <Link to="/contact" onClick={onClose} className="btn-blue mt-5 !px-5 !py-2.5 !text-xs">Ask us directly</Link>
            </div>
          ) : (
            <div className="space-y-5">
              {results.map(({ group, hits }) => (
                <div key={group}>
                  <p className="px-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-navy-400">{group}</p>
                  <div className="mt-2 space-y-1">
                    {hits.map((h) => (
                      <Link key={h.group + h.to} to={h.to} onClick={onClose} className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-brand-50">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                          <h.icon size={17} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-extrabold text-navy-950 group-hover:text-brand-700">{h.title}</span>
                          <span className="block truncate text-[11px] font-medium text-navy-500">{h.sub}</span>
                        </span>
                        <ArrowUpRight size={15} className="shrink-0 text-navy-300 group-hover:text-brand-600" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
