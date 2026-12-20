import { NavLink, Outlet } from "react-router-dom";
import React from "react";
import { Helmet } from "react-helmet-async";
import {
  LayoutDashboard,
  Package,
  Briefcase,
  Landmark,
  Mail,
  Search,
  Settings,
  LogOut,
  ShieldCheck,
  ExternalLink,
  ShoppingCart,
  ClipboardList,
  BookOpen,
  Globe2,
} from "lucide-react";
import Brand from "./Brand";
import { api, setToken } from "@/lib/api";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/service-orders", label: "Domains & Hosting", icon: Globe2 },
  { to: "/admin/applications", label: "Applications", icon: ClipboardList },
  { to: "/admin/blogs", label: "Blogs", icon: BookOpen },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/cyber", label: "Cyber", icon: Landmark },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/seo", label: "SEO", icon: Search },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children?: React.ReactNode }) {
  const logout = () => {
    localStorage.removeItem("topaz_admin_token");
    setToken(null);
    api
      .post("/auth/logout")
      .catch(() => {})
      .finally(() => window.location.assign("/"));
  };

  return (
    <div className="flex min-h-screen bg-[#f4f7fc]">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Admin Panel | Topaz Digital</title>
      </Helmet>

      <aside className="relative hidden w-64 shrink-0 flex-col overflow-hidden bg-navy-950 p-5 text-white md:flex">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-600/35 blur-3xl" />
          <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-topaz-500/20 blur-3xl" />
          <div className="absolute right-5 top-28 h-24 w-24 rounded-full border-[12px] border-white/[0.04]" />
        </div>

        <div className="relative mb-8">
          <Brand light compact />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-topaz-300">
            <ShieldCheck size={12} /> Admin Panel
          </span>
        </div>

        <nav className="relative flex-1 space-y-1" aria-label="Admin navigation">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                  isActive ? "bg-brand-600 text-white shadow-blue" : "text-navy-200 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <i.icon size={18} /> {i.label}
            </NavLink>
          ))}
        </nav>

        <div className="relative mt-6 space-y-2 border-t border-white/10 pt-4">
          <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-navy-200 transition hover:bg-white/10 hover:text-white">
            <ExternalLink size={17} /> View Website
          </a>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-navy-200 transition hover:bg-white/10 hover:text-white">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-navy-100 bg-white/95 px-4 py-3 shadow-sm backdrop-blur md:hidden">
          <div className="flex items-center justify-between gap-3">
            <Brand compact />
            <div className="flex items-center gap-2">
              <a href="/" target="_blank" rel="noopener noreferrer" aria-label="View website" className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-100 text-navy-700"><ExternalLink size={16} /></a>
              <button onClick={logout} aria-label="Logout" className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-navy-100 text-navy-700"><LogOut size={16} /></button>
            </div>
          </div>
          <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {items.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                end={i.to === "/admin"}
                className={({ isActive }) =>
                  `shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    isActive ? "bg-brand-600 text-white" : "bg-[#f4f7fc] text-navy-700"
                  }`
                }
              >
                {i.label}
              </NavLink>
            ))}
          </div>
        </header>

        <main className="flex-1 overflow-auto p-5 sm:p-6 lg:p-8">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
}
