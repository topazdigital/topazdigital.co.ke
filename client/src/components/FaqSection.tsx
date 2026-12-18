import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import type { Faq } from "@/lib/content";

export default function FaqSection({
  items,
  eyebrow = "FAQs",
  title = "Questions? We have answers.",
  description = "Still unsure about something? Send us a message and we will give you a straight answer.",
}: {
  items: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const [showAll, setShowAll] = useState(false);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="section bg-white">
      <div className="container-x grid gap-6 sm:gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title mt-3">{title}</h2>
          <p className="lead mt-4">{description}</p>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
            <a href={`tel:${SITE.phone}`} className="btn-primary">
              Call {SITE.phoneDisplay} <ArrowRight size={16} />
            </a>
            <Link to="/contact" className="btn-secondary">Send a Message</Link>
          </div>
          <a
            href={waLink("Hi Topaz Digital, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-5 !px-0"
          >
            <MessageCircle size={15} /> Or ask on WhatsApp
          </a>
        </div>

        <div className="space-y-3">
          {items.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className={`group rounded-2xl border border-navy-100 bg-white p-4 shadow-card transition open:border-brand-200 sm:p-6 ${i >= 4 && !showAll ? "hidden sm:block" : ""}`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-sm font-extrabold text-navy-950 sm:text-base">
                {f.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45 group-open:bg-topaz-500 group-open:text-white">
                  <span className="text-lg leading-none">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">{f.a}</p>
            </details>
          ))}
          {items.length > 4 && (
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-secondary mt-3 w-full sm:hidden">
              {showAll ? "Show fewer questions" : `Show all ${items.length} questions`}
            </button>
          )}
        </div>
      </div>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>
    </section>
  );
}
