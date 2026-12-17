import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";
import { statusLabel } from "@/lib/applications";

const statuses = ["pending", "paid", "processing", "delivered", "cancelled", "payment_failed"];

const badge: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-emerald-50 text-emerald-700",
  processing: "bg-brand-50 text-brand-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-rose-50 text-rose-700",
  payment_failed: "bg-rose-50 text-rose-700",
};

export default function AdminOrders() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<number | null>(null);

  const load = () => {
    setLoading(true);
    setError("");
    api
      .get("/admin/orders")
      .then((r) => setItems(Array.isArray(r.data) ? r.data : []))
      .catch(() => setError("Could not load orders. Check that the API server and MySQL are running."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (id: number, status: string) => {
    setBusy(id);
    try {
      await api.patch(`/admin/orders/${id}/status`, { status });
      setItems((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));
    } catch {
      setError("Could not update the order status. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="heading text-2xl text-navy-900">Orders</h1>
          <p className="mt-1 text-sm text-navy-500">Shop orders from customers, including M-Pesa payments.</p>
        </div>
        <button onClick={load} className="btn-secondary !px-4 !py-2.5 !text-xs"><RefreshCw size={14} /> Refresh</button>
      </div>

      {error && <div className="mb-5 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-sm font-semibold text-navy-800">{error}</div>}

      {loading ? (
        <div className="text-navy-500">Loading…</div>
      ) : items.length === 0 ? (
        <div className="card p-8 text-center">
          <h2 className="font-display text-lg font-extrabold text-navy-950">No orders yet.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">When a customer checks out from the shop, the order will appear here with its reference number and items.</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="bg-navy-50">
              <tr>
                <th className="p-3 text-left">Reference</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Payment</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {items.map((o) => (
                <tr key={o.id} className="border-t border-navy-100 align-top">
                  <td className="p-3 font-extrabold text-navy-950">{o.ref || `#${o.id}`}</td>
                  <td className="p-3">
                    <div className="font-semibold text-navy-900">{o.customer_name || "—"}</div>
                    <div className="text-xs text-navy-500">{o.customer_email}</div>
                    {o.customer_phone && <div className="text-xs text-navy-500">{o.customer_phone}</div>}
                  </td>
                  <td className="p-3 text-xs text-navy-700">
                    {(o.items || []).length > 0
                      ? (o.items || []).map((it: any, i: number) => (
                          <div key={i} className="mb-1">
                            <span className="font-semibold">{it.qty}×</span> {it.title}
                          </div>
                        ))
                      : "—"}
                    {o.notes && <div className="mt-1 italic text-navy-500">Note: {o.notes}</div>}
                  </td>
                  <td className="p-3 font-bold text-navy-950">KES {Number(o.amount || 0).toLocaleString()}</td>
                  <td className="p-3 text-xs font-semibold capitalize text-navy-600">{o.payment_method || "mpesa"}</td>
                  <td className="p-3">
                    <select
                      value={o.status}
                      disabled={busy === o.id}
                      onChange={(e) => update(o.id, e.target.value)}
                      aria-label={`Order status for ${o.ref}`}
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-extrabold outline-none ring-1 ring-inset ring-navy-100 ${badge[o.status] || "bg-navy-50 text-navy-700"}`}
                    >
                      {[...new Set([...statuses, o.status])].map((s) => (
                        <option key={s} value={s}>{statusLabel(s)}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3 text-xs text-navy-500">{o.created_at ? new Date(o.created_at).toLocaleString() : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
