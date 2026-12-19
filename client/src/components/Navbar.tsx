import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowRight, Search, ShoppingCart, Moon, Sun, MessageCircle } from "lucide-react";
import Brand from "./Brand";
import SearchOverlay from "./SearchOverlay";
import { useCart } from "@/lib/cart";
import { SITE, waLink } from "@/lib/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/cyber", label: "Cyber" },
  { to: "/shop", label: "Shop" },
  { to: "/hosting", label: "Hosting" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const extraLinks = [
  { to: "/downloads", label: "Downloads" },
  { to: "/domains", label: "Domains" },
  { to: "/quote", label: "Instant Estimate" },
  { to: "/track", label: "Track Application" },
  { to: "/blog", label: "Guides" },
  { to: "/reviews", label: "Reviews" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
  const location = useLocation();
  const { count } = useCart();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

  return (
    <header className="sticky top-0 z-50">
      <div className="h-1 bg-gradient-to-r from-brand-700 via-brand-500 to-topaz-500" aria-hidden="true" />
      <div className="relative border-b border-navy-100/80 bg-white/95 shadow-[0_6px_24px_-18px_rgba(7,20,46,0.45)] backdrop-blur-xl">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-3">
          <Brand compact />

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-2.5 py-2 text-[13px] font-bold transition-all duration-200 xl:px-3.5 xl:text-sm ${
                    isActive
                      ? "bg-brand-600 text-white shadow-blue"
                      : "text-navy-700 hover:bg-brand-50 hover:text-brand-700"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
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

        {open && (
          <div className="absolute inset-x-0 top-full border-t border-navy-100 bg-white shadow-soft lg:hidden">
            <div className="container-x flex max-h-[calc(100vh-5.5rem)] flex-col gap-1 overflow-y-auto py-4">
              {links.map((l) => (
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
