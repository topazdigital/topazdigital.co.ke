import { useEffect, useState } from "react";
import { api, authApi } from "@/lib/api";
import AdminLayout from "@/components/AdminLayout";

export default function AdminSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const [pwErr, setPwErr] = useState("");
  const [pwBusy, setPwBusy] = useState(false);
  const load = () => api.get("/settings").then(r => setSettings(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/settings", { key, value });
    setKey(""); setValue("");
    load();
  };
  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwErr("");
    setPwMsg("");
    if (newPw !== confirmPw) {
      setPwErr("The new passwords do not match");
      return;
    }
    setPwBusy(true);
    try {
      await authApi.changePassword(currentPw, newPw);
      setCurrentPw(""); setNewPw(""); setConfirmPw("");
      setPwMsg("Password updated. Use the new password next time you sign in.");
    } catch (e: any) {
      setPwErr(e?.response?.data?.error || "Could not update the password. Try again.");
    } finally {
      setPwBusy(false);
    }
  };
  return (
    <AdminLayout>
      <h1 className="heading text-2xl text-navy-900 mb-6">Settings</h1>
      <div className="card p-6 mb-6">
        <h2 className="font-display font-semibold mb-1">Change password</h2>
        <p className="text-sm text-navy-500 mb-4">Use a password you do not use on other sites. At least 8 characters.</p>
        <form onSubmit={changePassword} className="grid sm:grid-cols-2 gap-3">
          <input
            required
            type="password"
            placeholder="Current password"
            value={currentPw}
            onChange={e => setCurrentPw(e.target.value)}
            autoComplete="current-password"
            className="px-3 py-2 rounded-lg border"
          />
          <input
            required
            type="password"
            placeholder="New password (min 8 characters)"
            value={newPw}
            onChange={e => setNewPw(e.target.value)}
            autoComplete="new-password"
            className="px-3 py-2 rounded-lg border"
          />
          <input
            required
            type="password"
            placeholder="Repeat new password"
            value={confirmPw}
            onChange={e => setConfirmPw(e.target.value)}
            autoComplete="new-password"
            className="px-3 py-2 rounded-lg border"
          />
          <button disabled={pwBusy} className="btn-primary sm:col-span-2">
            {pwBusy ? "Saving…" : "Update password"}
          </button>
          {pwErr && <p className="sm:col-span-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{pwErr}</p>}
          {pwMsg && <p className="sm:col-span-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{pwMsg}</p>}
        </form>
      </div>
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
