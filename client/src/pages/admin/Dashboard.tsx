import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, Briefcase, Landmark, Mail, ShoppingCart, Eye, TrendingUp, ClipboardList, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [visits, setVisits] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((r) => setStats(r.data))
      .catch(() => setError("Could not load dashboard data. Check that the API server and MySQL are running."));
    api
      .get("/admin/stats")
      .then((r) => setVisits(r.data))
      .catch(() => {});
  }, []);

  const cards = stats
    ? [
        { label: "Products", value: stats.products, icon: Package, to: "/admin/products" },
        { label: "Services", value: stats.services, icon: Briefcase, to: "/admin/services" },
        { label: "Cyber Services", value: stats.cyberServices, icon: Landmark, to: "/admin/cyber" },
        { label: "Messages", value: stats.messages, icon: Mail, to: "/admin/messages" },
        { label: "Unread", value: stats.unreadMessages, icon: Mail, to: "/admin/messages" },
        { label: "Orders", value: stats.orders, icon: ShoppingCart, to: "/admin/orders" },
        { label: "Pending Orders", value: stats.pendingOrders ?? 0, icon: ClipboardList, to: "/admin/orders" },
      ]
    : [];

  const maxVisits = visits?.topPages?.length ? Math.max(...visits.topPages.map((p: any) => p.visits), 1) : 1;

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="heading text-2xl text-navy-900">Dashboard</h1>
          <p className="mt-1 text-sm text-navy-500">A quick look at your website activity.</p>
        </div>
        <Link to="/admin/orders" className="btn-primary !px-4 !py-2.5 !text-xs">View Orders <ArrowRight size={14} /></Link>
      </div>

      {cards.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map((c) => (
            <Link key={c.label} to={c.to} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-navy-500">{c.label}</div>
                  <div className="mt-1 font-display text-3xl font-bold text-navy-900">{c.value}</div>
                </div>
                <c.icon className="text-topaz-500" size={28} />
              </div>
            </Link>
          ))}
        </div>
      )}
      {!stats && !error && <div className="mt-6 text-navy-500">Loading…</div>}
      {error && <div className="mt-6 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-sm font-semibold text-navy-800">{error}</div>}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-extrabold text-navy-950">Website visits</h2>
              <p className="mt-0.5 text-xs text-navy-500">Pages opened on the public website.</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Eye size={19} /></span>
          </div>

          {visits ? (
            <>
              <div className="mt-5 flex items-end gap-3">
                <p className="font-display text-4xl font-extrabold tracking-tight text-navy-950">{Number(visits.totalVisits || 0).toLocaleString()}</p>
                <p className="pb-1 text-xs font-semibold text-navy-500">total page views</p>
              </div>
              <div className="mt-5 space-y-2.5">
                {(visits.topPages || []).map((p: any) => (
                  <div key={p.path}>
                    <div className="flex items-center justify-between gap-3 text-xs font-bold">
                      <span className="truncate text-navy-800">{p.path}</span>
                      <span className="text-navy-500">{p.visits}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-brand-50">
                      <div className="h-full rounded-full bg-gradient-to-r from-brand-600 to-topaz-500" style={{ width: `${Math.max(6, Math.round((p.visits / maxVisits) * 100))}%` }} />
                    </div>
                  </div>
                ))}
                {(!visits.topPages || visits.topPages.length === 0) && (
                  <p className="text-sm text-navy-500">No visits recorded yet. Open the public website to start tracking.</p>
                )}
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-navy-500">Visit stats appear here once the website is connected to its database. Make sure the updated schema is installed.</p>
          )}
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600"><TrendingUp size={19} /></span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-navy-950">Quick actions</h2>
              <p className="mt-0.5 text-xs text-navy-500">Jump to the pages you use most.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {[
              { to: "/admin/orders", label: "Manage orders" },
              { to: "/admin/applications", label: "Update applications" },
              { to: "/admin/messages", label: "Read messages" },
              { to: "/admin/products", label: "Add a product" },
              { to: "/admin/seo", label: "Edit page SEO" },
              { to: "/admin/settings", label: "Site settings" },
            ].map((a) => (
              <Link key={a.to} to={a.to} className="flex items-center justify-between gap-2 rounded-2xl border border-navy-100 bg-[#f8faff] px-4 py-3 text-sm font-bold text-navy-800 transition hover:border-brand-300 hover:text-brand-700">
                {a.label} <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
