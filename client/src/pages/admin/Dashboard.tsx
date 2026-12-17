import { useEffect, useState } from "react";
import { Package, Briefcase, Landmark, Mail, ShoppingCart } from "lucide-react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  useEffect(() => { api.get("/admin/dashboard").then(r => setStats(r.data)).catch(() => {}); }, []);
  const cards = stats ? [
    { label: "Products", value: stats.products, icon: Package },
    { label: "Services", value: stats.services, icon: Briefcase },
    { label: "Cyber Services", value: stats.cyberServices, icon: Landmark },
    { label: "Messages", value: stats.messages, icon: Mail },
    { label: "Unread", value: stats.unreadMessages, icon: Mail },
    { label: "Orders", value: stats.orders, icon: ShoppingCart },
  ] : [];
  return (
    <AdminLayout>
      <h1 className="heading text-2xl text-navy-900 mb-6">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(c => (
          <div key={c.label} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-navy-500">{c.label}</div>
                <div className="text-3xl font-display font-bold text-navy-900 mt-1">{c.value}</div>
              </div>
              <c.icon className="text-topaz-500" size={28} />
            </div>
          </div>
        ))}
      </div>
      {!stats && <div className="text-navy-500 mt-6">Loading…</div>}
    </AdminLayout>
  );
}