import { useEffect, useState } from "react";
import { Trash2, MailOpen } from "lucide-react";
import { api } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminMessages() {
  const [items, setItems] = useState<any[]>([]);
  const load = () => api.get("/contact").then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);
  const mark = async (id: number) => { await api.put(`/contact/${id}/read`); load(); };
  const del = async (id: number) => { if (!confirm("Delete?")) return; await api.delete(`/contact/${id}`); load(); };
  return (
    <AdminLayout>
      <h1 className="heading text-2xl text-navy-900 mb-6">Messages</h1>
      <div className="space-y-3">
        {items.map(m => (
          <div key={m.id} className={`card p-5 ${m.read_flag ? "opacity-70" : ""}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold text-navy-900">{m.name} <span className="text-navy-400 font-normal text-sm">· {m.email}</span></div>
                {m.subject && <div className="text-sm text-topaz-600 mt-1">{m.subject}</div>}
                <p className="text-sm text-navy-600 mt-2 whitespace-pre-line">{m.message}</p>
                <div className="text-xs text-navy-400 mt-2">{new Date(m.created_at).toLocaleString()}</div>
              </div>
              <div className="flex gap-2">
                {!m.read_flag && <button onClick={() => mark(m.id)} className="text-navy-600 hover:text-topaz-600"><MailOpen size={16} /></button>}
                <button onClick={() => del(m.id)} className="text-red-600"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-navy-500">No messages.</div>}
      </div>
    </AdminLayout>
  );
}