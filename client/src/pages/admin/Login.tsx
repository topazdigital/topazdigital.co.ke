import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { setToken, authApi } from "@/lib/api";
import { BrandMark, Squiggle } from "@/components/Brand";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("topaz_admin_token")) nav("/admin", { replace: true });
  }, [nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const r = await authApi.login(email, password);
      localStorage.setItem("topaz_admin_token", r.data.token);
      setToken(r.data.token);
      nav("/admin", { replace: true });
    } catch (e: any) {
      setErr(e?.response?.data?.error || "Login failed. Check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-hero px-4 py-10">
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
        <title>Admin Login | Topaz Digital</title>
      </Helmet>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-topaz-400/15 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="bg-dots absolute left-10 top-10 h-28 w-40 opacity-50" />
      </div>

      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-[2.25rem] border border-navy-100 bg-white shadow-soft lg:grid-cols-[1.02fr_0.98fr]">
        <div className="relative hidden flex-col overflow-hidden bg-navy-950 p-9 text-white lg:flex">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand-600/45 blur-3xl" />
            <div className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-topaz-500/25 blur-3xl" />
            <div className="absolute right-8 top-20 h-32 w-32 rounded-full border-[18px] border-white/[0.05]" />
          </div>

          <Link to="/" className="relative inline-flex items-center gap-2.5">
            <BrandMark className="h-10 w-10" />
            <span className="font-display text-xl font-extrabold tracking-tight text-white">Topaz<span className="text-topaz-400">Digital</span></span>
          </Link>

          <div className="relative mt-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-topaz-300">
              <ShieldCheck size={13} /> Admin Panel
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight">
              Welcome back.<br />
              Let’s keep things{" "}
              <span className="relative inline-block text-topaz-400">
                growing.
                <Squiggle className="absolute -bottom-1 left-0 text-topaz-500" />
              </span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">
              Sign in to manage your services, cyber listings, shop products, messages, SEO and site settings.
            </p>
            <ul className="mt-7 space-y-3">
              {["Update content in seconds", "Read and reply to client messages", "Control SEO for every page"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-navy-100">
                  <CheckCircle2 size={16} className="text-topaz-400" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <p className="relative mt-auto pt-10 text-xs font-medium text-navy-300">topazdigital.co.ke · Secure admin access</p>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-9">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-lg font-extrabold tracking-tight text-navy-950">Topaz<span className="text-brand-600">Digital</span></span>
            </Link>
            <span className="rounded-full bg-topaz-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-topaz-700">Admin</span>
          </div>

          <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy-950">Admin Login</h2>
          <p className="mt-1.5 text-sm text-navy-600">Enter your admin details to continue.</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-xs font-extrabold text-navy-800">Email address</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={17} />
                <input
                  id="admin-email"
                  required
                  type="email"
                  placeholder="admin@topazdigital.co.ke"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-base !pl-11"
                  autoComplete="username"
                />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-xs font-extrabold text-navy-800">Password</label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" size={17} />
                <input
                  id="admin-password"
                  required
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-base !pl-11"
                  autoComplete="current-password"
                />
              </div>
            </div>

            {err && <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{err}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full !py-4">
              {loading ? "Signing in…" : "Sign In"} <ArrowRight size={17} />
            </button>
          </form>

          <div className="mt-5 rounded-2xl border border-navy-100 bg-[#f8faff] px-4 py-3 text-xs leading-relaxed text-navy-600">
            <span className="font-extrabold text-navy-900">First time here?</span> Use the default login from your setup guide, then change it in Settings.
          </div>

          <Link to="/" className="mt-6 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-navy-500 transition hover:text-brand-700">
            <ArrowLeft size={14} /> Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
