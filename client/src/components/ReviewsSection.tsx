import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, Quote, Send, CheckCircle2, ArrowRight, PenLine } from "lucide-react";
import { useReviews, initials, formatReviewDate, type Review } from "@/lib/reviews";
import { contactApi } from "@/lib/api";

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-topaz-500" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill={i < Math.round(rating) ? "currentColor" : "none"} className={i < Math.round(rating) ? "" : "text-navy-200"} />
      ))}
    </span>
  );
}

export function RatingSummary({ average, count }: { average: number; count: number }) {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-3xl border border-navy-100 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center gap-4">
        <div className="text-center">
          <p className="font-display text-4xl font-extrabold leading-none text-navy-950">{average.toFixed(1)}</p>
          <div className="mt-1.5"><Stars rating={average} size={13} /></div>
        </div>
        <div className="h-12 w-px bg-navy-100" aria-hidden="true" />
        <div>
          <p className="text-sm font-extrabold text-navy-950">{count} client review{count === 1 ? "" : "s"}</p>
          <p className="mt-0.5 text-xs font-medium text-navy-500">From businesses and individuals across Kenya</p>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex h-full w-[86%] shrink-0 snap-center flex-col rounded-3xl border border-navy-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:w-auto sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} size={14} />
        {review.user ? (
          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-extrabold text-brand-700">Your review</span>
        ) : (
          <Quote size={18} className="text-navy-200" />
        )}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">“{review.text}”</p>
      <div className="mt-5 flex items-center gap-3 border-t border-dashed border-navy-100 pt-4">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${review.color || "bg-brand-600"}`}>
          {initials(review.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold text-navy-950">{review.name}</p>
          <p className="truncate text-[11px] font-medium text-navy-500">
            {[review.role, review.location].filter(Boolean).join(" · ") || "Client"}
          </p>
        </div>
        <span className="ml-auto shrink-0 text-[10px] font-semibold text-navy-400">{formatReviewDate(review.date)}</span>
      </div>
      {review.service && (
        <span className="mt-3 inline-flex w-fit rounded-full bg-[#f8faff] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-navy-500">
          {review.service}
        </span>
      )}
    </article>
  );
}

export function ReviewForm({ onDone }: { onDone?: () => void }) {
  const { add } = useReviews();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (text.trim().length < 10) return setErr("Please write at least 10 characters.");
    setErr("");
    add({ name, role, location, service, rating, text });
    // Also send the review to the team so it appears in the admin Messages.
    contactApi
      .send({
        name: name.trim(),
        email: "website-review@topazdigital.co.ke",
        phone: "",
        subject: `Website review (${rating}/5)${service ? ` · ${service}` : ""}`,
        message: `${text.trim()}\n\n— ${name.trim()}${role ? `, ${role}` : ""}${location ? `, ${location}` : ""}`,
      })
      .catch(() => {});
    setSent(true);
    onDone?.();
  };

  if (sent) {
    return (
      <div className="rounded-[2rem] border border-emerald-200 bg-emerald-50 p-7 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white"><CheckCircle2 size={24} /></span>
        <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950">Thank you for your review!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy-600">
          Your review is now shown on this device and has been sent to our team. We read every one.
        </p>
        <button
          onClick={() => { setSent(false); setName(""); setRole(""); setLocation(""); setService(""); setRating(5); setText(""); }}
          className="btn-secondary mt-5"
        >
          Write another review
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-navy-100 bg-white p-6 shadow-soft sm:p-8" id="write-review">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="eyebrow">Share your experience</span>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-950">Write a review</h3>
          <p className="mt-1.5 text-sm text-navy-600">Worked with us? Tell others how it went.</p>
        </div>
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-topaz-50 text-topaz-600 sm:flex"><PenLine size={21} /></span>
      </div>

      <div className="mt-6">
        <span className="mb-2 block text-xs font-extrabold text-navy-800">Your rating *</span>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              aria-label={`${n} star${n === 1 ? "" : "s"}`}
              aria-pressed={rating === n}
              className="rounded-lg p-1 transition hover:scale-110"
            >
              <Star size={26} fill={n <= rating ? "currentColor" : "none"} className={n <= rating ? "text-topaz-500" : "text-navy-200"} />
            </button>
          ))}
          <span className="ml-2 text-xs font-bold text-navy-500">{rating}/5</span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="review-name" className="mb-1.5 block text-xs font-extrabold text-navy-800">Your name *</label>
          <input id="review-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Grace W." className="input-base" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="review-role" className="mb-1.5 block text-xs font-extrabold text-navy-800">Role or business</label>
          <input id="review-role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Salon owner" className="input-base" />
        </div>
        <div>
          <label htmlFor="review-location" className="mb-1.5 block text-xs font-extrabold text-navy-800">Town or city</label>
          <input id="review-location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Nairobi" className="input-base" />
        </div>
        <div>
          <label htmlFor="review-service" className="mb-1.5 block text-xs font-extrabold text-navy-800">Service you used</label>
          <input id="review-service" value={service} onChange={(e) => setService(e.target.value)} placeholder="e.g. Business website" className="input-base" />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="review-text" className="mb-1.5 block text-xs font-extrabold text-navy-800">Your review *</label>
        <textarea id="review-text" required rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="What did we help you with? How did it go?" className="input-base resize-y" />
      </div>

      {err && <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{err}</p>}

      <button type="submit" className="btn-primary mt-5 w-full !py-3.5">Submit Review <Send size={16} /></button>
      <p className="mt-3 text-center text-[11px] font-medium text-navy-500">
        Your name and review appear on this device right away and are sent to our team. We never show your email.
      </p>
    </form>
  );
}

export default function ReviewsSection({ compact = false }: { compact?: boolean }) {
  const { reviews, average } = useReviews();
  const shown = compact ? reviews.slice(0, 3) : reviews;

  return (
    <section className={`section relative overflow-hidden ${compact ? "bg-white" : "bg-brand-50/70"}`} id="reviews">
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">{compact ? "Client Reviews" : "Reviews"}</span>
            <h2 className="section-title mt-3">
              Clients Love Working{" "}
              <span className="text-topaz-500">With Us.</span>
            </h2>
            <p className="lead mt-2 sm:mt-4">
              Real words from businesses and individuals we have helped to grow online and get things done.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <RatingSummary average={average} count={reviews.length} />
          </div>
        </div>

        {!compact && (
          <div className="mt-6 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <ReviewForm />
            <div className="rounded-[2rem] bg-navy-950 p-7 text-white sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-topaz-500 text-white shadow-orange"><Star size={22} fill="currentColor" /></span>
              <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight">Why reviews matter to us</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-200">
                Most of our new clients come from people who were referred by someone we helped before. Your honest feedback helps other Kenyan businesses trust us with their work.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-navy-100">
                {["We read every review", "We follow up on any problem", "We never edit or hide a review"].map((t) => (
                  <li key={t} className="flex items-start gap-2.5"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-topaz-400" /> {t}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">Work With Us <ArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        )}

        <div className={`${compact ? "mt-6 sm:mt-10" : "mt-6 sm:mt-8"} flex snap-x gap-4 overflow-x-auto px-1 pb-3 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-3`}>
          {shown.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>

        {compact && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
            <Link to="/reviews" className="btn-blue">Read All Reviews <ArrowRight size={16} /></Link>
            <Link to="/reviews#write-review" className="btn-secondary"><PenLine size={16} /> Write a Review</Link>
          </div>
        )}
      </div>
    </section>
  );
}
