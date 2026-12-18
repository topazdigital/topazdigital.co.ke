import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";
import { APP_STATUSES, statusLabel } from "@/lib/applications";

const badge: Record<string, string> = {
  received: "bg-amber-50 text-amber-700",
  in_progress: "bg-brand-50 text-brand-700",
  ready: "bg-emerald-50 text-emerald-700",
  collected: "bg-navy-100 text-navy-700",
};

export default function AdminApplications() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<number | null>(null);

  const load = () => {
    setLoading(true);
    setError("");
    api
      .get("/admin/applications")
      .then((r) => setItems(Array.isArray(r.data) ? r.data : []))
      .catch(() => setError("Could not load applications. Check that the API server and MySQL are running."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (id: number, status: string) => {
    setBusy(id);
    try {
      await api.patch(`/admin/applications/${id}/status`, { status });
      setItems((list) => list.map((a) => (a.id === id ? { ...a, status } : a)));
    } catch {
      setError("Could not update the application status. Please try again.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="heading text-2xl text-navy-900">Cyber Applications</h1>
          <p className="mt-1 text-sm text-navy-500">Update the status customers see when they track their reference.</p>
        </div>
        <button onClick={load} className="btn-secondary !px-4 !py-2.5 !text-xs"><RefreshCw size={14} /> Refresh</button>
      </div>

      {error && <div className="mb-5 rounded-2xl border border-topaz-200 bg-topaz-50 p-4 text-sm font-semibold text-navy-800">{error}</div>}

      {loading ? (
        <div className="text-navy-500">Loading…</div>
      ) : items.length === 0 ? (
        <div className="card p-8 text-center">
          <h2 className="font-display text-lg font-extrabold text-navy-950">No applications yet.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-navy-600">When a customer starts a cyber application on the Track page, their reference and details will show up here.</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-navy-50">
              <tr>
                <th className="p-3 text-left">Reference</th>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Service</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Started</th>
              </tr>
            </thead>
            <tbody>
              {items.map((a) => {
                let details: any = null;
                let files: any[] = [];
                try { details = a.details ? (typeof a.details === "string" ? JSON.parse(a.details) : a.details) : null; } catch {}
                try { files = a.files ? (typeof a.files === "string" ? JSON.parse(a.files) : a.files) : []; } catch {}
                return (
                  <>
                    <tr key={a.id} className="border-t border-navy-100 align-top">
                      <td className="p-3 font-extrabold text-navy-950">{a.ref}</td>
                      <td className="p-3">
                        <div className="font-semibold text-navy-900">{a.customer_name}</div>
                        <div className="text-xs text-navy-500">{a.customer_phone}</div>
                        {a.customer_email && <div className="text-xs text-navy-500">{a.customer_email}</div>}
                      </td>
                      <td className="p-3 font-medium text-navy-800">{a.service_title}</td>
                      <td className="p-3">
                        <select
                          value={a.status}
                          disabled={busy === a.id}
                          onChange={(e) => update(a.id, e.target.value)}
                          aria-label={`Status for ${a.ref}`}
                          className={`rounded-full border-0 px-3 py-1.5 text-xs font-extrabold outline-none ring-1 ring-inset ring-navy-100 ${badge[a.status] || "bg-navy-50 text-navy-700"}`}
                        >
                          {[...new Set([...APP_STATUSES, a.status])].map((s) => (
                            <option key={s} value={s}>{statusLabel(s)}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-3 text-xs text-navy-500">{a.created_at ? new Date(a.created_at).toLocaleString() : "—"}</td>
                    </tr>
                    <tr key={`${a.id}-details`} className="border-t border-navy-100">
                      <td colSpan={5} className="bg-navy-50/50 p-3">
                        <details>
                          <summary className="cursor-pointer text-xs font-extrabold text-brand-700">View submitted details & files</summary>
                          <div className="mt-3 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl bg-white p-3 text-xs">
                              <p className="mb-2 font-extrabold text-navy-900">Details</p>
                              {details ? (
                                <ul className="space-y-1 text-navy-700">
                                  {Object.entries(details).map(([k, v]) => (
                                    <li key={k}><span className="font-semibold text-navy-900">{k}:</span> {String(v)}</li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="text-navy-500">No details.</p>
                              )}
                            </div>
                            <div className="rounded-xl bg-white p-3 text-xs">
                              <p className="mb-2 font-extrabold text-navy-900">Files</p>
                              {Array.isArray(files) && files.length ? (
                                <ul className="space-y-1">
                                  {files.map((f: any, i: number) => (
                                    <li key={i}><a href={f.path} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">{f.name || f.path}</a></li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="text-navy-500">No files uploaded.</p>
                              )}
                            </div>
                          </div>
                        </details>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
