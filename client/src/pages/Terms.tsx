import { CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { LegalArt } from "@/components/Graphics";
import { termsSections } from "@/lib/content";

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service | Topaz Digital"
        description="The terms that apply when you use the Topaz Digital website, buy from our shop or order web design, hosting and cyber services."
        keywords="Topaz Digital terms of service, website terms Kenya"
      />
      <PageHero
        eyebrow="Legal"
        crumbs={[{ label: "Terms of Service" }]}
        title="Terms of Service"
        description="Clear, fair rules for working with Topaz Digital. Please read them before you order a service or buy a product."
        visual={<LegalArt />}
      />
      <section className="section bg-white !pt-12">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-400">Last updated: December 2026</p>
            {termsSections.map((s) => (
              <div key={s.heading} className="mt-8">
                <h2 className="font-display text-xl font-extrabold tracking-tight text-navy-950 sm:text-2xl">{s.heading}</h2>
                {s.paragraphs?.map((p, i) => (
                  <p key={i} className="mt-3 text-base leading-relaxed text-navy-700">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2.5">
                    {s.list.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-base leading-relaxed text-navy-700">
                        <CheckCircle2 size={18} className="mt-1 shrink-0 text-topaz-500" /> {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <div className="mt-10 rounded-2xl border border-navy-100 bg-[#f8faff] p-5 text-sm leading-relaxed text-navy-700">
              Need to clarify something? Email <a href="mailto:info@topazdigital.co.ke" className="font-bold text-brand-600 underline">info@topazdigital.co.ke</a> or call +254 723 744 915 before you order.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
