import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, ArrowRight } from "lucide-react";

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
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-navy-100">
      <div className="container-x flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-topaz-400 to-topaz-600 flex items-center justify-center text-white font-display font-bold shadow-glow">T</div>
          <span className="font-display font-bold text-xl text-navy-900">Topaz<span className="text-topaz-500">Digital</span></span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `px-3 py-2 rounded-lg text-sm font-medium transition ${isActive ? "text-topaz-600 bg-topaz-50" : "text-navy-700 hover:text-topaz-600 hover:bg-navy-50"}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+254723744915" className="flex items-center gap-2 text-sm font-medium text-navy-700 hover:text-topaz-600">
            <Phone size={16} /> +254 723 744 915
          </a>
          <Link to="/contact" className="btn-primary text-sm !px-4 !py-2">Get Started <ArrowRight size={14} /></Link>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-navy-100 bg-white">
          <div className="container-x py-4 flex flex-col gap-1">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => `px-3 py-2 rounded-lg text-sm font-medium ${isActive ? "text-topaz-600 bg-topaz-50" : "text-navy-700"}`}>
                {l.label}
              </NavLink>
            ))}
            <a href="tel:+254723744915" className="px-3 py-2 text-sm font-medium text-navy-700 flex items-center gap-2"><Phone size={16} /> +254 723 744 915</a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary text-sm mt-2">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  );
}