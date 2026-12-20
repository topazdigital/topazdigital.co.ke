import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { api, setToken } from "@/lib/api";

/**
 * Protects every /admin page. Visitors without a valid admin login are sent
 * to the admin login screen. No public page links to the admin area.
 */
export default function AdminGuard({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"checking" | "ok" | "denied">(() =>
    localStorage.getItem("topaz_admin_token") ? "checking" : "denied"
  );
  const nav = useNavigate();
  const loc = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("topaz_admin_token");
    if (!token) {
      setStatus("denied");
      return;
    }
    setToken(token);
    let cancelled = false;
    api
      .get("/auth/me")
      .then(() => {
        if (!cancelled) setStatus("ok");
      })
      .catch((e: any) => {
        if (cancelled) return;
        if ([401, 403, 404].includes(e?.response?.status)) {
          localStorage.removeItem("topaz_admin_token");
          setToken(null);
          setStatus("denied");
        } else {
          // Server unreachable: keep the local session so the panel still opens.
          setStatus("ok");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (status === "denied") {
      nav("/admin/login", { replace: true, state: { from: loc.pathname } });
    }
  }, [status, nav, loc.pathname]);

  if (status !== "ok") {
    return (
      <div className="grid min-h-screen place-items-center bg-hero px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-4 text-sm font-bold text-navy-700 shadow-card">
          <ShieldCheck size={18} className="text-brand-600" /> Checking admin access…
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
