import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const load = () => api.get("/settings").then(r => setSettings(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/settings", { key, value });
    setKey(""); setValue("");
    load();
  };
  return (
    <AdminLayout>
      <h1 className="heading text-2xl text-navy-900 mb-6">Settings</h1>
      <div className="card p-6 mb-6">
        <h2 className="font-display font-semibold mb-4">Current settings</h2>
        <div className="space-y-2 text-sm">
          {Object.entries(settings).map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-navy-100 pb-2">
              <span className="text-navy-500">{k}</span>
              <span className="font-medium text-navy-900">{v}</span>
            </div>
          ))}
        </div>
      </div>
      <form onSubmit={save} className="card p-6 grid sm:grid-cols-2 gap-3">
        <input required placeholder="Key" value={key} onChange={e => setKey(e.target.value)} className="px-3 py-2 rounded-lg border" />
        <input required placeholder="Value" value={value} onChange={e => setValue(e.target.value)} className="px-3 py-2 rounded-lg border" />
        <button className="btn-primary sm:col-span-2">Save Setting</button>
      </form>
    </AdminLayout>
  );
}