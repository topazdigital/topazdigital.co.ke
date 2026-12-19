import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowRight, ArrowUpRight, Search, ShoppingCart, Moon, Sun, MessageCircle, ChevronDown } from "lucide-react";
import Brand from "./Brand";
import SearchOverlay from "./SearchOverlay";
import { useCart } from "@/lib/cart";
import { SITE, waLink } from "@/lib/site";

type MenuLink = { to: string; label: string };
type MegaMenu = {
  key: string;
  label: string;
  to: string;
  eyebrow: string;
  blurb: string;
  match: string[];
  columns: { title: string; links: MenuLink[] }[];
  feature: { image: string; title: string; text: string; cta: string; to: string };
};

const menus: MegaMenu[] = [
  {
    key: "services",
    label: "Services",
    to: "/services",
    eyebrow: "All Services",
    blurb: "Get a full overview of our digital services in Kenya.",
    match: ["/services"],
    columns: [
      {
        title: "Build & Run",
        links: [
          { to: "/services/web-design-development", label: "Web Design & Development" },
          { to: "/services/ecommerce-development", label: "eCommerce Development" },
          { to: "/services/mobile-app-development", label: "Mobile App Development" },
          { to: "/services/software-development", label: "Custom Software Development" },
          { to: "/services/hosting-services", label: "Web Hosting" },
          { to: "/services/domain-registration", label: "Domain Registration" },
          { to: "/services/it-support", label: "IT Support & Maintenance" },
          { to: "/services/cyber-cafe-services", label: "Cyber Cafe Services" },
        ],
      },
      {
        title: "Grow & Design",
        links: [
          { to: "/services/seo-services", label: "SEO & Search Marketing" },
          { to: "/services/social-media-marketing", label: "Social Media Marketing" },
          { to: "/services/paid-advertising", label: "Paid Advertising (PPC)" },
          { to: "/services/content-writing", label: "Content Writing & Copywriting" },
          { to: "/services/email-marketing", label: "Email Marketing" },
          { to: "/services/graphic-design", label: "Graphic Design & Branding" },
          { to: "/services/ui-ux-design", label: "UI/UX Design" },
          { to: "/services/video-production", label: "Video Production" },
        ],
      },
    ],
    feature: {
      image: "/images/work-betcheza.webp",
      title: "Websites That Sell",
      text: "Fast, mobile-ready websites built for Kenyan businesses. See real projects we built.",
      cta: "See our work",
      to: "/work",
    },
  },
  {
    key: "cyber",
    label: "Cyber",
    to: "/cyber",
    eyebrow: "All Cyber Services",
    blurb: "Apply online with fast help for KRA, eCitizen, NTSA, TSC and more.",
    match: ["/cyber"],
    columns: [
      {
        title: "Popular Services",
        links: [
          { to: "/cyber/kra-pin-registration", label: "KRA PIN Registration" },
          { to: "/cyber/kra-nil-return", label: "KRA Nil Return Filing" },
          { to: "/cyber/kra-individual-return", label: "KRA Individual Tax Return" },
          { to: "/cyber/kra-tax-compliance", label: "KRA Tax Compliance Certificate" },
          { to: "/cyber/ecitizen-account", label: "eCitizen Account Creation" },
          { to: "/cyber/passport-application", label: "Passport Application" },
          { to: "/cyber/good-conduct", label: "Certificate of Good Conduct" },
          { to: "/cyber/driving-license-new", label: "Driving License Application" },
        ],
      },
      {
        title: "Categories",
        links: [
          { to: "/cyber?category=KRA", label: "KRA & Tax" },
          { to: "/cyber?category=eCitizen", label: "eCitizen" },
          { to: "/cyber?category=NTSA", label: "NTSA & Vehicles" },
          { to: "/cyber?category=TSC", label: "TSC & Teachers" },
          { to: "/cyber?category=Health", label: "Health & SHA" },
          { to: "/cyber?category=Education", label: "Education" },
          { to: "/cyber?category=County", label: "County Services" },
          { to: "/cyber?category=Finance", label: "Finance" },
        ],
      },
    ],
    feature: {
      image: "/images/hero-woman.webp",
      title: "Skip the Queue",
      text: "We handle KRA, eCitizen, NTSA and TSC applications for you. Send your details on WhatsApp.",
      cta: "Apply online",
      to: "/cyber",
    },
  },
  {
    key: "hosting",
    label: "Hosting",
    to: "/hosting",
    eyebrow: "Web Hosting in Kenya",
    blurb: "Shared hosting, VPS and cloud plans. Pay by M-Pesa, monthly or for 12 months.",
    match: ["/hosting", "/domains"],
    columns: [
      {
        title: "Hosting Plans",
        links: [
          { to: "/hosting#shared", label: "Shared Web Hosting" },
          { to: "/hosting#vps", label: "Linux VPS Hosting" },
          { to: "/hosting#managed", label: "Managed Cloud Hosting" },
          { to: "/hosting#kenya", label: "Kenya Cloud VPS" },
        ],
      },
      {
        title: "Also Useful",
        links: [
          { to: "/domains", label: "Domain Registration" },
          { to: "/hosting", label: "Compare All Plans" },
          { to: "/quote", label: "Instant Estimate" },
          { to: "/blog", label: "Hosting & Domains Guides" },
          { to: "/track", label: "Track Application" },
        ],
      },
    ],
    feature: {
      image: "/images/skyline.webp",
      title: "Local Hosting Support",
      text: "Hosting and domains in Kenya with real people to help you set up and grow.",
      cta: "See hosting plans",
      to: "/hosting",
    },
  },
  {
    key: "more",
    label: "More",
    to: "/about",
    eyebrow: "Explore Topaz Digital",
    blurb: "Pages, tools and free help to get more done online.",
    match: ["/about", "/contact", "/quote", "/reviews", "/downloads", "/track", "/domains", "/cart"],
    columns: [
      {
        title: "Company",
        links: [
          { to: "/about", label: "About Us" },
          { to: "/work", label: "Our Work" },
          { to: "/reviews", label: "Client Reviews" },
          { to: "/contact", label: "Contact" },
          { to: "/quote", label: "Instant Estimate" },
          { to: "/track", label: "Track Application" },
        ],
      },
      {
        title: "Tools & Help",
        links: [
          { to: "/blog", label: "Free Guides for Kenya" },
          { to: "/downloads", label: "Free Downloads" },
          { to: "/domains", label: "Domain Search" },
          { to: "/shop", label: "Shop Themes & Plugins" },
          { to: "/hosting", label: "Hosting Plans" },
          { to: "/reviews", label: "Leave a Review" },
        ],
      },
    ],
    feature: {
      image: "/images/work-travel.webp",
      title: "Free Guides for Kenya",
      text: "Simple steps for KRA, eCitizen, NTSA, SHA and more. Know what to do before you pay anyone.",
      cta: "Read guides",
      to: "/blog",
    },
  },
];

const navOrder: ({ to: string; label: string; end?: boolean } | { key: string })[] = [
  { to: "/", label: "Home", end: true },
  { key: "services" },
  { key: "cyber" },
  { key: "hosting" },
  { to: "/shop", label: "Shop" },
  { to: "/work", label: "Work" },
  { to: "/blog", label: "Guides" },
  { key: "more" },
];

const mobileLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/cyber", label: "Cyber Services" },
  { to: "/hosting", label: "Hosting" },
  { to: "/shop", label: "Shop" },
  { to: "/work", label: "Work" },
  { to: "/blog", label: "Guides" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const extraLinks = [
  { to: "/domains", label: "Domains" },
  { to: "/quote", label: "Instant Estimate" },
  { to: "/downloads", label: "Downloads" },
  { to: "/track", label: "Track Application" },
  { to: "/reviews", label: "Reviews" },
];

const mobileServiceLinks: MenuLink[] = menus[0].columns.flatMap((c) => c.links).slice(0, 6);
const mobileCyberCats: MenuLink[] = menus[1].columns[1].links.slice(0, 6);
const mobileHostingLinks: MenuLink[] = [
  ...menus[2].columns[0].links,
  { to: "/domains", label: "Domains" },
];

function MegaPanel({ menu, onClose }: { menu: MegaMenu; onClose: () => void }) {
  return (
    <div className="grid gap-6 py-6 lg:grid-cols-[16rem_1fr_16rem] xl:grid-cols-[20rem_1fr_18rem] xl:gap-8">
      <div className="lg:border-r lg:border-navy-100 lg:pr-6">
        <Link to={menu.to} onClick={onClose} className="font-display text-lg font-extrabold tracking-tight text-navy-950 transition hover:text-brand-700">
          {menu.eyebrow}
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-navy-500">{menu.blurb}</p>
        <Link to={menu.to} onClick={onClose} className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-600 transition hover:gap-2.5 hover:text-brand-800">
          View all <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {menu.columns.map((col) => (
          <div key={col.title}>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-navy-400">{col.title}</p>
            <ul className="space-y-0.5">
              {col.links.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} onClick={onClose} className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-navy-800 transition hover:bg-brand-50 hover:text-brand-700">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Link to={menu.feature.to} onClick={onClose} className="group relative self-start overflow-hidden rounded-2xl bg-navy-950 text-white">
        <img src={menu.feature.image} alt="" className="h-32 w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 xl:h-36" loading="lazy" decoding="async" />
        <div className="p-4">
          <p className="font-display text-base font-extrabold">{menu.feature.title}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-navy-200">{menu.feature.text}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-topaz-400 transition group-hover:text-white">
            {menu.feature.cta} <ArrowUpRight size={13} />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
  const location = useLocation();
  const { count } = useCart();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if (e.key === "Escape") setMenu(null);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("topaz_theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const cartIcon = (
    <span className="relative inline-flex">
      <ShoppingCart size={18} />
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-topaz-500 px-1 text-[9px] font-extrabold text-white shadow-orange">
          {count}
        </span>
      )}
    </span>
  );

  const activeMenu = menus.find((m) => m.key === menu) || null;

  return (
    <header className="sticky top-0 z-50">
      <div className="h-1 bg-gradient-to-r from-brand-700 via-brand-500 to-topaz-500" aria-hidden="true" />
      <div
        ref={barRef}
        className="relative border-b border-navy-100/80 bg-white/95 shadow-[0_6px_24px_-18px_rgba(7,20,46,0.45)] backdrop-blur-xl"
        onMouseLeave={() => setMenu(null)}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-3">
          <Brand compact />

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {navOrder.map((item) => {
              if ("key" in item) {
                const m = menus.find((x) => x.key === item.key)!;
                const isOpen = menu === m.key;
                const isActive = m.match.some((p) => location.pathname === p || location.pathname.startsWith(p + "/"));
                return (
                  <button
                    key={m.key}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onMouseEnter={() => setMenu(m.key)}
                    onClick={() => setMenu(isOpen ? null : m.key)}
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-2 text-[13px] font-bold transition-all duration-200 xl:px-3 xl:text-sm ${
                      isOpen || isActive
                        ? "bg-brand-600 text-white shadow-blue"
                        : "text-navy-700 hover:bg-brand-50 hover:text-brand-700"
                    }`}
                  >
                    {m.label}
                    <ChevronDown size={13} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                );
              }
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onMouseEnter={() => setMenu(null)}
                  className={({ isActive }) =>
                    `rounded-full px-2 py-2 text-[13px] font-bold transition-all duration-200 xl:px-3 xl:text-sm ${
                      isActive
                        ? "bg-brand-600 text-white shadow-blue"
                        : "text-navy-700 hover:bg-brand-50 hover:text-brand-700"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search the website"
              title="Search (Ctrl+K)"
              className="icon-btn hidden xl:inline-flex"
            >
              <Search size={18} />
            </button>
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="icon-btn hidden xl:inline-flex"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/cart" aria-label={`Shopping cart, ${count} item${count === 1 ? "" : "s"}`} title="Cart" className="icon-btn">
              {cartIcon}
            </Link>
            <Link to="/contact" className="btn-primary !px-5 !py-2.5 !text-[13px]">
              Get a Quote <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex items-center gap-1.5 lg:hidden">
            <button onClick={() => setSearchOpen(true)} aria-label="Search the website" className="icon-btn">
              <Search size={18} />
            </button>
            <Link to="/cart" aria-label={`Shopping cart, ${count} item${count === 1 ? "" : "s"}`} className="icon-btn">
              {cartIcon}
            </Link>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-navy-100 bg-white text-navy-900 transition hover:bg-brand-50"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop dropdown panels */}
        {activeMenu && (
          <div className="absolute inset-x-0 top-full hidden border-t border-navy-100 bg-white shadow-[0_30px_60px_-30px_rgba(7,20,46,0.4)] lg:block">
            <div className="container-x max-h-[calc(100vh-6rem)] overflow-y-auto">
              <MegaPanel menu={activeMenu} onClose={() => setMenu(null)} />
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {open && (
          <div className="absolute inset-x-0 top-full border-t border-navy-100 bg-white shadow-soft lg:hidden">
            <div className="container-x flex max-h-[calc(100vh-5.5rem)] flex-col gap-1 overflow-y-auto py-4">
              {mobileLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-bold transition ${
                      isActive ? "bg-brand-600 text-white" : "text-navy-800 hover:bg-brand-50"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}

              <p className="mt-2 px-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-navy-400">Popular services</p>
              <div className="grid grid-cols-2 gap-2">
                {mobileServiceLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-[#f8faff] px-3 py-2.5 text-xs font-extrabold leading-snug text-navy-700 transition hover:bg-brand-50 hover:text-brand-700"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link to="/services" onClick={() => setOpen(false)} className="rounded-xl bg-brand-50 px-3 py-2.5 text-xs font-extrabold text-brand-700">
                  All services →
                </Link>
              </div>

              <p className="mt-2 px-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-navy-400">Cyber services</p>
              <div className="flex flex-wrap gap-2">
                {mobileCyberCats.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-navy-100 bg-white px-3 py-1.5 text-xs font-bold text-navy-700 transition hover:border-brand-300 hover:text-brand-700"
                  >
                    {l.label}
                  </Link>
                ))}
                <Link to="/cyber" onClick={() => setOpen(false)} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-extrabold text-brand-700">
                  All cyber services →
                </Link>
              </div>

              <p className="mt-2 px-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-navy-400">Hosting &amp; domains</p>
              <div className="flex flex-wrap gap-2">
                {mobileHostingLinks.map((l) => (
                  <Link
                    key={l.to + l.label}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-navy-100 bg-white px-3 py-1.5 text-xs font-bold text-navy-700 transition hover:border-brand-300 hover:text-brand-700"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-navy-100 pt-3">
                {extraLinks.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-[#f8faff] px-3 py-2.5 text-xs font-extrabold text-navy-700 transition hover:bg-brand-50 hover:text-brand-700"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              <button
                onClick={toggleTheme}
                className="mt-2 flex items-center justify-between rounded-xl border border-navy-100 px-4 py-3 text-sm font-bold text-navy-800"
              >
                <span className="flex items-center gap-2">
                  {theme === "dark" ? <Sun size={17} className="text-topaz-500" /> : <Moon size={17} className="text-brand-600" />}
                  Dark mode
                </span>
                <span className={`relative h-6 w-11 rounded-full transition ${theme === "dark" ? "bg-brand-600" : "bg-navy-200"}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${theme === "dark" ? "left-[1.375rem]" : "left-0.5"}`} />
                </span>
              </button>

              <div className="mt-3 grid gap-2 border-t border-navy-100 pt-4">
                <a href={`tel:${SITE.phone}`} className="btn-secondary w-full">
                  <Phone size={16} /> {SITE.phoneDisplay}
                </a>
                <a href={waLink("Hi Topaz Digital, I'd like some help.")} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full !border-emerald-200 !text-emerald-700">
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
                <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Get a Quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
