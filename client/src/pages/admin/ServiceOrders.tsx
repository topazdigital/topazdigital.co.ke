import { Fragment, useEffect, useState } from "react";
import { Globe2, RefreshCw, Server } from "lucide-react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

const statuses = ["pending", "paid", "provisioning_failed", "active", "cancelled", "payment_failed"];

const labels: Record<string, string> = {
  pending: "Pending payment",
  paid: "Paid — waiting for setup",
  provisioning: "Setting up",
  provisioning_failed: "Setup needs retry",
  active: "Active",
  cancelled: "Cancelled",
  payment_failed: "Payment failed",
};

const badge: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-emerald-50 text-emerald-700",
  provisioning: "bg-brand-50 text-brand-700",
  provisioning_failed: "bg-rose-50 text-rose-700",
  active: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-rose-50 text-rose-700",
  payment_failed: "bg-rose-50 text-rose-700",
};

const emptyDraft = { provision_ref: "", cpanel_user: "", cpanel_pass: "", cpanel_server: "", expires_at: "", admin_notes: "" };

export default function AdminServiceOrders() {
  const [items, setItems] = useState<any[]>([]);
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<number | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [draft, setDraft] = useState<any>(emptyDraft);

  const load = () => {
    setLoading(true);
    setError("");
    api
      .get("/admin/service-orders")
      .then((r) => {
        setItems(Array.isArray(r.data?.items) ? r.data.items : []);
        setConfig(r.data?.config || null);
      })
      .catch(() => setError("Could not load domain and hosting orders. Check that the API server and MySQL are running, and that migration 004 is applied."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const replace = (order: any) => {
    if (order) setItems((list) => list.map((o) => (o.id === order.id ? order : o)));
  };

  const updateStatus = async (o: any, status: string) => {
    setBusy(o.id);
    setError("");
    try {
      const r = await api.patch(`/admin/service-orders/${o.id}`, { status });
      replace(r.data?.order);
    } catch {
      setError("Could not update the order status. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  const provision = async (o: any) => {
    setBusy(o.id);
    setError("");
    try {
      const r = await api.post(`/admin/service-orders/${o.id}/provision`);
      replace(r.data?.order);
    } catch (e: any) {
      setError(e?.response?.data?.error || "Could not run automatic setup. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  const startEdit = (o: any) => {
    setEditId(o.id);
    setDraft({
      provision_ref: o.provision_ref || "",
      cpanel_user: o.secret?.username || "",
      cpanel_pass: o.secret?.password || "",
      cpanel_server: o.secret?.server || "",
      expires_at: o.expires_at ? String(o.expires_at).slice(0, 10) : "",
      admin_notes: o.admin_notes || "",
    });
  };

  const saveEdit = async (o: any) => {
    setBusy(o.id);
    setError("");
    try {
      const body: any = {
        provision_ref: draft.provision_ref,
        expires_at: draft.expires_at || null,
        admin_notes: draft.admin_notes,
      };
      if (draft.cpanel_user || draft.cpanel_pass || draft.cpanel_server) {
        body.provision_secret = {
          username: draft.cpanel_user,
          password: draft.cpanel_pass,
          server: draft.cpanel_server,
          domain: o.item?.domain || "",
        };
      }
      const r = await api.patch(`/admin/service-orders/${o.id}`, body);
      replace(r.data?.order);
      setEditId(null);
    } catch {
      setError("Could not save the changes. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  const itemLine = (o: any) =>
    o.kind === "domain"
      ? `${o.item?.domain || ""} · ${o.item?.years || 1} year`
      : `${o.item?.name || "Plan"} · ${Number(o.item?.months) === 12 ? "12 months" : "1 month"}${o.item?.domain ? ` · ${o.item.domain}` : ""}`;

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="heading text-2xl text-navy-900">Domains &amp; Hosting Orders</h1>
          <p className="mt-1 text-sm text-navy-500">Real domain and hosting sales paid by M-Pesa. Register domains and create hosting accounts here.</p>
        </div>
        <button onClick={load} className="btn-secondary !px-4 !py-2.5 !text-xs"><RefreshCw size={14} /> Refresh</button>
      </div>

      {error && <div className="mb-5 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-sm font-semibold text-navy-800">{error}</div>}

      {config && (
        <div className={`mb-5 rounded-2xl border p-4 text-xs leading-relaxed ${config.registrar && config.hosting && config.mpesa ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-topaz-200 bg-topaz-50 text-navy-800"}`}>
          <p className="font-extrabold">{config.registrar && config.hosting && config.mpesa ? "Automatic setup is connected." : "Setup status"}</p>
          {!(config.registrar && config.hosting && config.mpesa) && (
            <ul className="mt-2 space-y-1">
              {!config.mpesa && <li>M-Pesa: PayHero keys are missing in server/.env. Customers cannot pay until these are set.</li>}
              {!config.registrar && <li>Domains: add TRUEHOST_API_USER and TRUEHOST_API_KEY to server/.env. Paid domain orders wait here until you register them by hand or add the keys.</li>}
              {!config.hosting && <li>Hosting: add WHM_HOST, WHM_USER and WHM_TOKEN to server/.env to create cPanel accounts on payment. Until then, create accounts by hand and mark orders Active.</li>}
            </ul>
          )}
        </div>
      )}

      {loading ? (
        <div className="text-navy-500">Loading…</div>
      ) : items.length === 0 ? (
        <div className="card p-8 text-center">
          <h2 className="font-display text-lg font-extrabold text-navy-950">No domain or hosting orders yet.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">When a customer buys a domain or a hosting plan, the order will appear here with its reference, payment and setup status.</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead className="bg-navy-50">
              <tr>
                <th className="p-3 text-left">Reference</th>
                <th className="p-3 text-left">Order</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Setup &amp; actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((o) => (
                <Fragment key={o.id}>
                  <tr className="border-t border-navy-100 align-top">
                    <td className="p-3">
                      <div className="font-extrabold text-navy-950">{o.ref || `#${o.id}`}</div>
                      <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-navy-50 px-2 py-0.5 text-[10px] font-extrabold text-navy-700">
                        {o.kind === "domain" ? <Globe2 size={11} /> : <Server size={11} />} {o.kind === "domain" ? "Domain" : "Hosting"}
                      </div>
                      <div className="mt-1 text-[11px] text-navy-500">{o.created_at ? new Date(o.created_at).toLocaleString() : "—"}</div>
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-navy-900">{itemLine(o)}</div>
                      {o.item?.company && <div className="text-xs text-navy-500">{o.item.company}</div>}
                      {o.item?.city && <div className="text-xs text-navy-500">{o.item.city}</div>}
                      {o.item?.notes && <div className="mt-1 text-xs italic text-navy-500">Note: {o.item.notes}</div>}
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-navy-900">{o.customer_name || "—"}</div>
                      <div className="text-xs text-navy-500">{o.customer_email}</div>
                      <div className="text-xs text-navy-500">{o.customer_phone}</div>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-navy-950">KES {Number(o.amount || 0).toLocaleString()}</div>
                      <div className="mt-1 text-[11px] text-navy-500">{o.payment_ref ? `M-Pesa: ${o.payment_ref}` : "No payment yet"}</div>
                      {o.expires_at && <div className="mt-1 text-[11px] text-navy-500">Expires: {String(o.expires_at).slice(0, 10)}</div>}
                    </td>
                    <td className="p-3">
                      <select
                        value={o.status}
                        disabled={busy === o.id}
                        onChange={(e) => updateStatus(o, e.target.value)}
                        aria-label={`Order status for ${o.ref}`}
                        className={`rounded-full border-0 px-3 py-1.5 text-xs font-extrabold outline-none ring-1 ring-inset ring-navy-100 ${badge[o.status] || "bg-navy-50 text-navy-700"}`}
                      >
                        {[...new Set([...statuses, o.status])].map((s) => (
                          <option key={s} value={s}>{labels[s] || s.replace(/_/g, " ")}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-3">
                      {o.provision_message && <div className="mb-2 max-w-[280px] text-xs leading-relaxed text-navy-600">{o.provision_message}</div>}
                      {o.provision_ref && <div className="mb-1 text-[11px] font-semibold text-navy-500">Reference: {o.provision_ref}</div>}
                      {o.secret?.username && (
                        <div className="mb-2 max-w-[280px] rounded-xl bg-navy-950 px-3 py-2 font-mono text-[11px] leading-relaxed text-white">
                          cPanel user: {o.secret.username}
                          <br />Password: {o.secret.password}
                          {o.secret.server ? <><br />Server: {o.secret.server}</> : null}
                        </div>
                      )}
                      {o.admin_notes && <div className="mb-2 max-w-[280px] text-xs italic text-navy-500">Admin note: {o.admin_notes}</div>}
                      <div className="flex flex-wrap gap-2">
                        {(o.status === "paid" || o.status === "provisioning_failed") && (
                          <button
                            onClick={() => provision(o)}
                            disabled={busy === o.id}
                            className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1.5 text-[11px] font-extrabold text-white transition hover:bg-brand-700 disabled:opacity-60"
                          >
                            <RefreshCw size={12} /> Retry auto-setup
                          </button>
                        )}
                        <button
                          onClick={() => (editId === o.id ? setEditId(null) : startEdit(o))}
                          className="rounded-full border border-navy-100 bg-white px-3 py-1.5 text-[11px] font-extrabold text-navy-700 transition hover:bg-navy-50"
                        >
                          {editId === o.id ? "Close" : "Edit details"}
                        </button>
                      </div>
                    </td>
                  </tr>
                  {editId === o.id && (
                    <tr className="border-t border-navy-100 bg-[#f8faff]">
                      <td colSpan={6} className="p-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          <div>
                            <label className="mb-1 block text-[11px] font-extrabold text-navy-700">Setup reference</label>
                            <input value={draft.provision_ref} onChange={(e) => setDraft({ ...draft, provision_ref: e.target.value })} placeholder="Registrar order ID or cPanel username" className="input-base !py-2 !text-xs" />
                          </div>
                          <div>
                            <label className="mb-1 block text-[11px] font-extrabold text-navy-700">Expiry date</label>
                            <input type="date" value={draft.expires_at} onChange={(e) => setDraft({ ...draft, expires_at: e.target.value })} className="input-base !py-2 !text-xs" />
                          </div>
                          <div>
                            <label className="mb-1 block text-[11px] font-extrabold text-navy-700">Admin note</label>
                            <input value={draft.admin_notes} onChange={(e) => setDraft({ ...draft, admin_notes: e.target.value })} placeholder="Private note for you" className="input-base !py-2 !text-xs" />
                          </div>
                          {o.kind === "hosting" && (
                            <>
                              <div>
                                <label className="mb-1 block text-[11px] font-extrabold text-navy-700">cPanel username</label>
                                <input value={draft.cpanel_user} onChange={(e) => setDraft({ ...draft, cpanel_user: e.target.value })} placeholder="Created in WHM" className="input-base !py-2 !text-xs" autoComplete="off" />
                              </div>
                              <div>
                                <label className="mb-1 block text-[11px] font-extrabold text-navy-700">cPanel password</label>
                                <input value={draft.cpanel_pass} onChange={(e) => setDraft({ ...draft, cpanel_pass: e.target.value })} placeholder="Password you set" className="input-base !py-2 !text-xs" autoComplete="off" />
                              </div>
                              <div>
                                <label className="mb-1 block text-[11px] font-extrabold text-navy-700">Server</label>
                                <input value={draft.cpanel_server} onChange={(e) => setDraft({ ...draft, cpanel_server: e.target.value })} placeholder="e.g. server123.truehost.cloud" className="input-base !py-2 !text-xs" autoComplete="off" />
                              </div>
                            </>
                          )}
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <button
                            onClick={() => saveEdit(o)}
                            disabled={busy === o.id}
                            className="rounded-full bg-navy-950 px-4 py-2 text-[11px] font-extrabold text-white transition hover:bg-brand-700 disabled:opacity-60"
                          >
                            Save details
                          </button>
                          <span className="text-[11px] text-navy-500">Login details are shown only here in the admin panel. Send them to the customer on WhatsApp or email.</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
