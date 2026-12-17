import { useEffect, useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { seoApi, api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminSeo() {
  const [items, setItems] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ path: "", title: "", description: "", keywords: "", og_image: "" });
  const load = () => api.get("/seo").then((r: any) => setItems(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  useEffect(() => { load(); }, []);
  const del = async (id: number) => { if (!confirm("Delete?")) return; await api.delete(`/seo/${id}`); load(); };
  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/seo", form);
    setShow(false);
    setForm({ path: "", title: "", description: "", keywords: "", og_image: "" });
    load();
  };
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="heading text-2xl text-navy-900">SEO Settings</h1>
        <button onClick={() => setShow(!show)} className="btn-primary text-sm"><Plus size={16} /> Add Page</button>
      </div>
      {show && (
        <form onSubmit={create} className="card p-6 mb-6 grid gap-3">
          <input required placeholder="Path (e.g. /about)" value={form.path} onChange={e => setForm({ ...form, path: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Keywords" value={form.keywords} onChange={e => setForm({ ...form, keywords: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="OG Image URL" value={form.og_image} onChange={e => setForm({ ...form, og_image: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <button className="btn-primary">Save</button>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-navy-50"><tr><th className="text-left p-3">Path</th><th className="text-left p-3">Title</th><th className="p-3"></th></tr></thead>
          <tbody>
            {items.map(s => (
              <tr key={s.id} className="border-t border-navy-100">
                <td className="p-3 font-medium">{s.path}</td>
                <td className="p-3">{s.title}</td>
                <td className="p-3 text-right"><button onClick={() => del(s.id)} className="text-red-600"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}