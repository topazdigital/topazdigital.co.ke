import { CheckCircle2 } from "lucide-react";
import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import { LegalArt } from "@/components/Graphics";
import { returnSections } from "@/lib/content";

export default function ReturnPolicy() {
  return (
    <>
      <SEO
        title="Return & Refund Policy | Topaz Digital"
        description="How returns, fixes and refunds work for digital products bought from the Topaz Digital Shop: themes, plugins, scripts, apps and templates."
        keywords="Topaz Digital return policy, refund policy Kenya, digital products refund"
      />
      <PageHero
        eyebrow="Legal"
        crumbs={[{ label: "Return & Refund Policy" }]}
        title="Return & Refund Policy"
        description="Clear rules for returns, fixes and refunds on digital products from our shop. Please read them before you buy."
        visual={<LegalArt />}
      />
      <section className="section bg-white !pt-12">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-400">Last updated: January 2027</p>
            {returnSections.map((s) => (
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
              Need help with an order? Email <a href="mailto:info@topazdigital.co.ke" className="font-bold text-brand-600 underline">info@topazdigital.co.ke</a> or call +254 723 744 915.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
