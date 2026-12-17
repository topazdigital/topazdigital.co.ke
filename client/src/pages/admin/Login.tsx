import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "@/lib/api";
import { authApi } from "@/lib/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr("");
    try {
      const r = await authApi.login(email, password);
      localStorage.setItem("topaz_admin_token", r.data.token);
      setToken(r.data.token);
      nav("/admin");
    } catch (e: any) {
      setErr(e?.response?.data?.error || "Login failed");
    } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-950 px-4">
      <form onSubmit={submit} className="w-full max-w-md card p-8 space-y-4">
        <div className="text-center mb-4">
          <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-topaz-400 to-topaz-600 flex items-center justify-center text-white font-display font-bold text-xl mb-3">T</div>
          <h1 className="heading text-2xl text-navy-900">Admin Login</h1>
        </div>
        <input required type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
        <input required type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button disabled={loading} className="btn-primary w-full">{loading ? "Signing in…" : "Sign In"}</button>
        <p className="text-xs text-navy-500 text-center">Default: admin@topazdigital.co.ke / Topaz@2026</p>
      </form>
    </div>
  );
}