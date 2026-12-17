import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, MessageCircle, Clock3 } from "lucide-react";
import Brand from "./Brand";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/cyber", label: "Cyber Services" },
  { to: "/contact", label: "Contact" },
];

const serviceLinks = [
  { to: "/services/web-design-development", label: "Web Design" },
  { to: "/services/seo-services", label: "SEO & Marketing" },
  { to: "/shop", label: "Themes & Plugins" },
  { to: "/hosting", label: "Web Hosting" },
  { to: "/domains", label: "Domain Names" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-topaz-500/15 blur-3xl" />
        <div className="absolute right-10 top-10 h-44 w-44 rounded-full border-[20px] border-white/[0.04]" />
        <div className="bg-dots absolute left-1/3 top-8 h-24 w-24 opacity-20" />
      </div>

      <div className="container-x relative grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <Brand light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">
            We build digital success together. Web design, marketing, hosting, domains, premium digital products and every Kenyan cyber service — under one roof.
          </p>
          <div className="mt-6 flex gap-2.5">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Instagram, label: "Instagram" },
              { icon: Twitter, label: "X (Twitter)" },
              { icon: Linkedin, label: "LinkedIn" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-navy-200 transition hover:border-topaz-400 hover:bg-topaz-500 hover:text-white"
              >
                <Icon size={15} />
              </a>
            ))}
            <a
              href="https://wa.me/254723744915"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-navy-200 transition hover:border-emerald-400 hover:bg-emerald-500 hover:text-white"
            >
              <MessageCircle size={15} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-navy-200 transition hover:text-topaz-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">What We Do</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-navy-200 transition hover:text-topaz-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">Talk to Us</h4>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li>
              <a href="tel:+254723744915" className="flex items-start gap-3 text-navy-200 transition hover:text-topaz-400">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-topaz-400"><Phone size={14} /></span>
                <span>+254 723 744 915</span>
              </a>
            </li>
            <li>
              <a href="mailto:info@topazdigital.co.ke" className="flex items-start gap-3 text-navy-200 transition hover:text-topaz-400">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-topaz-400"><Mail size={14} /></span>
                <span>info@topazdigital.co.ke</span>
              </a>
            </li>
            <li className="flex items-start gap-3 text-navy-200">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-topaz-400"><MapPin size={14} /></span>
              <span>Nairobi, Kenya</span>
            </li>
            <li className="flex items-start gap-3 text-navy-200">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-topaz-400"><Clock3 size={14} /></span>
              <span>Mon – Sat: 8:00am – 8:00pm</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-navy-300 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Topaz Digital. All rights reserved. topazdigital.co.ke</p>
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-topaz-400" /> Innovating Africa Digitally.
          </p>
        </div>
      </div>
    </footer>
  );
}
