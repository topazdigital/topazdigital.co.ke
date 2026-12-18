import { useEffect, useState } from "react";
import { Trash2, Plus, Download, Globe } from "lucide-react";
import { cyberApi, api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminCyber() {
  const [items, setItems] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [importUrl, setImportUrl] = useState("https://support.ecitizen.go.ke/services");
  const [msg, setMsg] = useState("");
  const doImport = async () => {
    setMsg("Importing...");
    try {
      const r = await cyberApi.importEcitizen(importUrl.trim());
      setMsg(`Imported ${r.imported} of ${r.total} services (${r.skipped} already existed).`);
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || e.message || "Import failed");
    }
  };
  const [form, setForm] = useState({ slug: "", title: "", category: "KRA", short_desc: "", description: "", requirements: "", price: 0, turnaround: "", featured: false, sort_order: 0 });
  const load = () => cyberApi.list().then((d: any) => setItems(Array.isArray(d) ? d : [])).catch(() => {});
  useEffect(() => { load(); }, []);
  const del = async (id: number) => { if (!confirm("Delete?")) return; await api.delete(`/cyber/${id}`); load(); };
  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/cyber", form);
    setShow(false);
    setForm({ slug: "", title: "", category: "KRA", short_desc: "", description: "", requirements: "", price: 0, turnaround: "", featured: false, sort_order: 0 });
    load();
  };
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="heading text-2xl text-navy-900">Cyber Services</h1>
        <button onClick={() => setShow(!show)} className="btn-primary text-sm"><Plus size={16} /> Add Cyber Service</button>
      </div>

      <div className="card p-5 mb-6">
        <h2 className="font-display text-base font-extrabold text-navy-900 mb-3">Import from eCitizen</h2>
        <div className="flex gap-2">
          <input value={importUrl} onChange={(e) => setImportUrl(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border" />
          <button onClick={doImport} className="btn-primary text-xs"><Globe size={14} /> Import</button>
        </div>
        {msg && <p className="text-xs text-navy-600 mt-3">{msg}</p>}
        <p className="text-xs text-navy-500 mt-2">Pulls service names from the eCitizen support centre and adds any that are not already in the list (saved at KES 200). Run again later to pick up new services.</p>
      </div>
      {show && (
        <form onSubmit={create} className="card p-6 mb-6 grid sm:grid-cols-2 gap-3">
          {["slug","title","category","short_desc","turnaround"].map(k => (
            <input key={k} required={k==="slug"||k==="title"} placeholder={k} value={(form as any)[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} className="px-3 py-2 rounded-lg border" />
          ))}
          <input type="number" placeholder="price" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} className="px-3 py-2 rounded-lg border" />
          <input type="number" placeholder="sort_order" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: Number(e.target.value) })} className="px-3 py-2 rounded-lg border" />
          <textarea placeholder="description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <textarea placeholder="requirements" value={form.requirements} onChange={e => setForm({ ...form, requirements: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
          <button className="btn-primary sm:col-span-2">Create</button>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-navy-50"><tr><th className="text-left p-3">Title</th><th className="text-left p-3">Category</th><th className="text-left p-3">Price</th><th className="p-3"></th></tr></thead>
          <tbody>
            {items.map(c => (
              <tr key={c.id} className="border-t border-navy-100">
                <td className="p-3 font-medium">{c.title}</td>
                <td className="p-3">{c.category}</td>
                <td className="p-3">KES {c.price}</td>
                <td className="p-3 text-right"><button onClick={() => del(c.id)} className="text-red-600"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}