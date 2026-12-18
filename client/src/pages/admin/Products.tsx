import { useEffect, useState } from "react";
import { Trash2, Plus, Download, Globe } from "lucide-react";
import { productsApi, api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminProducts() {
  const [items, setItems] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [scrapeUrl, setScrapeUrl] = useState("");
  const [bulkJson, setBulkJson] = useState("");
  const [msg, setMsg] = useState("");
  const doScrape = async () => {
    if (!scrapeUrl.trim()) return;
    setMsg("Scraping...");
    try {
      const r = await productsApi.scrapeListing(scrapeUrl.trim(), 50);
      setMsg(`Imported ${r.imported} of ${r.total} products.`);
      setScrapeUrl("");
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || e.message || "Scrape failed");
    }
  };
  const doBulk = async () => {
    if (!bulkJson.trim()) return;
    setMsg("Importing...");
    try {
      const parsed = JSON.parse(bulkJson);
      const arr = Array.isArray(parsed) ? parsed : parsed.items || [];
      const r = await productsApi.bulk(arr);
      setMsg(`Imported ${r.inserted} products.`);
      setBulkJson("");
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || e.message || "Import failed");
    }
  };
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

      <div className="card p-5 mb-6">
        <h2 className="font-display text-base font-extrabold text-navy-900 mb-3">Import products in bulk</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-navy-600">Scrape a listing page (WooCommerce-style)</label>
            <div className="flex gap-2 mt-1">
              <input value={scrapeUrl} onChange={(e) => setScrapeUrl(e.target.value)} placeholder="https://example.com/shop" className="flex-1 px-3 py-2 rounded-lg border" />
              <button onClick={doScrape} className="btn-primary text-xs"><Globe size={14} /> Scrape</button>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-navy-600">Paste a JSON array of products</label>
            <div className="flex gap-2 mt-1">
              <textarea value={bulkJson} onChange={(e) => setBulkJson(e.target.value)} placeholder='[{"slug":"...","title":"...","category":"wordpress",...}]' className="flex-1 px-3 py-2 rounded-lg border" rows={3} />
            </div>
            <button onClick={doBulk} className="btn-primary text-xs mt-2"><Download size={14} /> Import JSON</button>
          </div>
        </div>
        {msg && <p className="text-xs text-navy-600 mt-3">{msg}</p>}
        <p className="text-xs text-navy-500 mt-2">Use bulk JSON to import thousands from your own files. Run the scrape again later to pick up new listings.</p>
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