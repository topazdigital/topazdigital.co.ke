import { useEffect, useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import { domainsApi } from "@/lib/api";
import SEO from "@/components/SEO";

export default function Domains() {
  const [tlds, setTlds] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [tld, setTld] = useState(".co.ke");
  const [result, setResult] = useState<any>(null);
  const [checking, setChecking] = useState(false);
  useEffect(() => { domainsApi.list().then((d: any) => setTlds(Array.isArray(d) ? d : [])).catch(() => {}); }, []);

  const check = async () => {
    if (!name) return;
    setChecking(true);
    try { setResult(await domainsApi.check(name, tld)); } catch { setResult(null); }
    setChecking(false);
  };

  return (
    <>
      <SEO title="Domain Registration Kenya | Topaz Digital" description="Register .co.ke, .com, .org and 100+ TLDs with free DNS and email forwarding." />
      <section className="section bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="container-x relative text-center">
          <p className="text-topaz-400 font-semibold text-sm uppercase tracking-wider mb-3">Domains</p>
          <h1 className="heading text-4xl sm:text-5xl mb-4">Find your perfect domain.</h1>
          <p className="text-navy-200 max-w-2xl mx-auto">Search, register and manage your domains with free DNS and email forwarding.</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x max-w-3xl">
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" size={18} />
              <input value={name} onChange={e => setName(e.target.value)} placeholder="yourbrand" className="w-full pl-10 pr-4 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none" />
            </div>
            <select value={tld} onChange={e => setTld(e.target.value)} className="px-3 py-3 rounded-xl border border-navy-200 focus:border-topaz-400 focus:outline-none">
              {tlds.map(t => <option key={t.id} value={t.tld}>{t.tld}</option>)}
            </select>
            <button onClick={check} disabled={checking} className="btn-primary">{checking ? "Checking…" : "Check"}</button>
          </div>
          {result && (
            <div className={`card p-5 mb-8 ${result.available ? "border-green-300" : "border-red-300"}`}>
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold">{result.domain}</span>
                {result.available ? (
                  <span className="text-green-600 font-bold">Available · KES {result.price}</span>
                ) : (
                  <span className="text-red-600 font-bold">Taken</span>
                )}
              </div>
            </div>
          )}
          <h3 className="font-display font-semibold text-navy-900 mb-4">Popular TLDs</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {tlds.map(t => (
              <div key={t.id} className="card p-4 flex items-center justify-between">
                <span className="font-display font-bold text-navy-900">{t.tld}</span>
                <span className="text-topaz-600 font-semibold text-sm">KES {t.price}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href="tel:+254723744915" className="btn-primary">Register via phone: +254 723 744 915</a>
          </div>
        </div>
      </section>
    </>
  );
}