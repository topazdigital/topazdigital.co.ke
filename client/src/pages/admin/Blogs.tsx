import { useEffect, useState } from "react";
import { Trash2, Plus, Download, Globe } from "lucide-react";
import { blogApi, api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminBlogs() {
  const [items, setItems] = useState<any[]>([]);
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ slug: "", title: "", excerpt: "", category: "General", author: "Topaz Digital", image_url: "", content: "", source_url: "", status: "published", published_at: "" });
  const [scrapeUrl, setScrapeUrl] = useState("");
  const [rssUrl, setRssUrl] = useState("");
  const [msg, setMsg] = useState("");

  const load = () => blogApi.list({ status: "all", limit: 500 }).then((d: any) => setItems(Array.isArray(d) ? d : [])).catch(() => {});
  useEffect(() => { load(); }, []);

  const reset = () => setForm({ slug: "", title: "", excerpt: "", category: "General", author: "Topaz Digital", image_url: "", content: "", source_url: "", status: "published", published_at: "" });

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await blogApi.update(editing.id, form);
    } else {
      await blogApi.create(form);
    }
    setShow(false);
    setEditing(null);
    reset();
    load();
  };

  const del = async (id: number) => {
    if (!confirm("Delete this blog post?")) return;
    await blogApi.delete(id);
    load();
  };

  const edit = (b: any) => {
    setEditing(b);
    setForm({
      slug: b.slug || "",
      title: b.title || "",
      excerpt: b.excerpt || "",
      category: b.category || "General",
      author: b.author || "Topaz Digital",
      image_url: b.image_url || "",
      content: b.content || "",
      source_url: b.source_url || "",
      status: b.status || "published",
      published_at: b.published_at ? String(b.published_at).slice(0, 10) : "",
    });
    setShow(true);
  };

  const doScrape = async () => {
    if (!scrapeUrl.trim()) return;
    setMsg("Scraping...");
    try {
      const r = await blogApi.scrape(scrapeUrl.trim());
      setMsg(`Imported as draft: ${r.title}`);
      setScrapeUrl("");
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || e.message || "Scrape failed");
    }
  };

  const doImportRss = async () => {
    if (!rssUrl.trim()) return;
    setMsg("Importing feed...");
    try {
      const r = await blogApi.importRss(rssUrl.trim());
      setMsg(`Imported ${r.imported} of ${r.total} posts as drafts.`);
      setRssUrl("");
      load();
    } catch (e: any) {
      setMsg(e?.response?.data?.error || e.message || "Import failed");
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="heading text-2xl text-navy-900">Blog / Guides</h1>
        <button onClick={() => { setEditing(null); reset(); setShow(!show); }} className="btn-primary text-sm"><Plus size={16} /> Add Post</button>
      </div>

      <div className="card p-5 mb-6">
        <h2 className="font-display text-base font-extrabold text-navy-900 mb-3">Import from the web</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-navy-600">Scrape a single URL</label>
            <div className="flex gap-2 mt-1">
              <input value={scrapeUrl} onChange={(e) => setScrapeUrl(e.target.value)} placeholder="https://example.com/article" className="flex-1 px-3 py-2 rounded-lg border" />
              <button onClick={doScrape} className="btn-primary text-xs"><Globe size={14} /> Scrape</button>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-navy-600">Import an RSS / Atom feed</label>
            <div className="flex gap-2 mt-1">
              <input value={rssUrl} onChange={(e) => setRssUrl(e.target.value)} placeholder="https://example.com/feed.xml" className="flex-1 px-3 py-2 rounded-lg border" />
              <button onClick={doImportRss} className="btn-primary text-xs"><Download size={14} /> Import</button>
            </div>
          </div>
        </div>
        {msg && <p className="text-xs text-navy-600 mt-3">{msg}</p>}
        <p className="text-xs text-navy-500 mt-2">Imported posts are saved as drafts. Edit and publish them here. Scraping may not capture full content on every site; review before publishing.</p>
      </div>

      {show && (
        <form onSubmit={create} className="card p-6 mb-6 grid sm:grid-cols-2 gap-3">
          <input required placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <input placeholder="Image URL" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <input placeholder="Source URL" value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" />
          <input placeholder="Published date (YYYY-MM-DD)" value={form.published_at} onChange={(e) => setForm({ ...form, published_at: e.target.value })} className="px-3 py-2 rounded-lg border" />
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="px-3 py-2 rounded-lg border">
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <textarea placeholder="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" rows={2} />
          <textarea placeholder="Content (paragraphs separated by blank lines)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="px-3 py-2 rounded-lg border sm:col-span-2" rows={8} />
          <button className="btn-primary sm:col-span-2">{editing ? "Update" : "Create"}</button>
        </form>
      )}

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-navy-50">
            <tr>
              <th className="text-left p-3">Title</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Published</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b.id} className="border-t border-navy-100">
                <td className="p-3 font-medium">{b.title}</td>
                <td className="p-3">{b.category}</td>
                <td className="p-3">{b.status}</td>
                <td className="p-3">{b.published_at ? String(b.published_at).slice(0, 10) : "-"}</td>
                <td className="p-3 text-right space-x-2">
                  <button onClick={() => edit(b)} className="text-brand-600 hover:text-brand-800 text-xs font-bold">Edit</button>
                  <button onClick={() => del(b.id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-navy-500 mt-3">{items.length} posts</p>
    </AdminLayout>
  );
}
