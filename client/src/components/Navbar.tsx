import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import Brand from "./Brand";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/cyber", label: "Cyber" },
  { to: "/shop", label: "Shop" },
  { to: "/hosting", label: "Hosting" },
  { to: "/domains", label: "Domains" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="h-1 bg-gradient-to-r from-brand-700 via-brand-500 to-topaz-500" aria-hidden="true" />
      <div className="relative border-b border-navy-100/80 bg-white/95 shadow-[0_6px_24px_-18px_rgba(7,20,46,0.45)] backdrop-blur-xl">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Brand compact />

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[13px] font-bold transition-all duration-200 xl:px-4 xl:text-sm ${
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

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/contact" className="btn-primary !px-5 !py-2.5 !text-[13px]">
              Get a Quote <ArrowRight size={15} />
            </Link>
          </div>

          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-navy-100 bg-white text-navy-900 transition hover:bg-brand-50 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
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
              <div className="mt-3 grid gap-2 border-t border-navy-100 pt-4">
                <a href="tel:+254723744915" className="btn-secondary w-full">
                  <Phone size={16} /> +254 723 744 915
                </a>
                <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Get a Quote <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
