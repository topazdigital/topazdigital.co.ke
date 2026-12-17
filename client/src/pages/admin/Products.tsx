import { useEffect, useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { productsApi, api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminProducts() {
  const [items, setItems] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ slug: "", title: "", category: "wordpress", subcategory: "", description: "", price: 0, original_price: 0, image_url: "", source_url: "", featured: false });
  const load = () => productsApi.list({ limit: 100 }).then((d: any) => setItems(d?.items || [])).catch(() => {});
  useEffect(() => { load(); }, []);
  const del = async (id: number) => { if (!confirm("Delete?")) return; await api.delete(`/products/${id}`); load(); };
  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/products", form);
    setShow(false);
    setForm({ slug: "", title: "", category: "wordpress", subcategory: "", description: "", price: 0, original_price: 0, image_url: "", source_url: "", featured: false });
    load();
  };
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="heading text-2xl text-navy-900">Products</h1>
        <button onClick={() => setShow(!show)} className="btn-primary text-sm"><Plus size={16} /> Add Product</button>
      </div>
      {show && (
        <form onSubmit={create} className="card p-6 mb-6 grid sm:grid-cols-2 gap-3">
          <input required placeholder="Slug" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input required placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Subcategory" value={form.subcategory} onChange={e => setForm({ ...form, subcategory: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input type="number" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} className="px-3 py-2 rounded-lg border" />
          <input type="number" placeholder="Original price" value={form.original_price} onChange={e => setForm({ ...form, original_price: Number(e.target.value) })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Image URL" value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <input placeholder="Source URL" value={form.source_url} onChange={e => setForm({ ...form, source_url: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <button className="btn-primary sm:col-span-2">Create</button>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-navy-50">
            <tr>
              <th className="text-left p-3">Title</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Price</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map(p => (
              <tr key={p.id} className="border-t border-navy-100">
                <td className="p-3 font-medium">{p.title}</td>
                <td className="p-3">{p.category}{p.subcategory ? `/${p.subcategory}` : ""}</td>
                <td className="p-3">${p.price}</td>
                <td className="p-3 text-right"><button onClick={() => del(p.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-navy-500 mt-3">{items.length} products</p>
    </AdminLayout>
  );
}