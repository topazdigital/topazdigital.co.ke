import { NavLink, Outlet, useNavigate } from "react-router-dom";
import React from "react";
import { LayoutDashboard, Package, Briefcase, Landmark, Mail, Search, Settings, LogOut } from "lucide-react";

const items = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/cyber", label: "Cyber", icon: Landmark },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/seo", label: "SEO", icon: Search },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children?: React.ReactNode }) {
  const nav = useNavigate();
  const logout = () => { localStorage.removeItem("topaz_admin_token"); nav("/admin/login"); };
  return (
    <div className="min-h-screen flex bg-navy-50">
      <aside className="w-64 bg-navy-950 text-white p-5 hidden md:flex flex-col">
        <div className="font-display font-bold text-xl mb-8">Topaz <span className="text-topaz-400">Admin</span></div>
        <nav className="flex-1 space-y-1">
          {items.map(i => (
            <NavLink key={i.to} to={i.to} end={i.to === "/admin"} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${isActive ? "bg-topaz-500 text-white" : "text-navy-200 hover:bg-white/10"}`}>
              <i.icon size={18} /> {i.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-navy-200 hover:bg-white/10">
          <LogOut size={18} /> Logout
        </button>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <div className="md:hidden mb-4 flex gap-2 overflow-x-auto">
          {items.map(i => <NavLink key={i.to} to={i.to} end={i.to === "/admin"} className="px-3 py-1.5 rounded-lg text-xs bg-white border">{i.label}</NavLink>)}
        </div>
        {children ?? <Outlet />}
      </main>
    </div>
  );
}