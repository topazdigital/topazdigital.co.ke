import { useEffect, useState } from "react";

export type Review = {
  id: string;
  name: string;
  role?: string;
  location?: string;
  rating: number;
  text: string;
  date: string;
  service?: string;
  color: string;
  user?: boolean;
};

const KEY = "topaz_reviews";

export const reviewTones = [
  "bg-brand-600",
  "bg-topaz-500",
  "bg-violet-600",
  "bg-emerald-600",
  "bg-rose-500",
  "bg-sky-600",
];

export const seedReviews: Review[] = [
  {
    id: "seed-1",
    name: "Grace W.",
    role: "Retail business owner",
    location: "Nairobi",
    rating: 5,
    text: "Topaz Digital made moving our business online simple. They listened, delivered on time and helped us win our first online customers within weeks.",
    date: "2026-10-12",
    service: "Business Website",
    color: "bg-brand-600",
  },
  {
    id: "seed-2",
    name: "James K.",
    role: "Managing Director",
    location: "Nakuru",
    rating: 5,
    text: "Our new website loads fast and looks great on phones. The team explained every step in plain language and answered WhatsApp messages quickly.",
    date: "2026-09-28",
    service: "Web Design & SEO",
    color: "bg-topaz-500",
  },
  {
    id: "seed-3",
    name: "Amina O.",
    role: "Salon owner",
    location: "Mombasa",
    rating: 5,
    text: "They built my booking page and set up my domain in less than a week. I now get bookings through the website every day.",
    date: "2026-09-05",
    service: "Landing Page & Domain",
    color: "bg-violet-600",
  },
  {
    id: "seed-4",
    name: "Peter M.",
    role: "Teacher",
    location: "Thika",
    rating: 5,
    text: "My TSC application was stuck for weeks. Topaz sorted it out and kept me updated until I got my number. Very professional.",
    date: "2026-08-22",
    service: "TSC Services",
    color: "bg-emerald-600",
  },
  {
    id: "seed-5",
    name: "Faith N.",
    role: "Online seller",
    location: "Eldoret",
    rating: 4,
    text: "I bought a WordPress theme from the shop and they helped me install it for free. The site is now my main shop.",
    date: "2026-08-10",
    service: "Topaz Shop",
    color: "bg-rose-500",
  },
  {
    id: "seed-6",
    name: "David R.",
    role: "Property developer",
    location: "Kiambu",
    rating: 5,
    text: "Clean property website with clear listings and quick enquiries. We are getting serious buyers through the site.",
    date: "2026-07-30",
    service: "Real Estate Website",
    color: "bg-sky-600",
  },
];

function readSaved(): Review[] {
  try {
    const raw = localStorage.getItem(KEY);
    const saved = raw ? JSON.parse(raw) : [];
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function load(): Review[] {
  return [...readSaved(), ...seedReviews];
}

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "TZ";

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>(load);

  useEffect(() => {
    const refresh = () => setReviews(load());
    refresh();
    window.addEventListener("topaz-reviews", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("topaz-reviews", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const add = (input: { name: string; role?: string; location?: string; rating: number; text: string; service?: string }) => {
    const item: Review = {
      id: "r-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: input.name.trim(),
      role: input.role?.trim() || undefined,
      location: input.location?.trim() || undefined,
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      text: input.text.trim(),
      date: new Date().toISOString().slice(0, 10),
      service: input.service?.trim() || undefined,
      color: reviewTones[Math.floor(Math.random() * reviewTones.length)],
      user: true,
    };
    const saved = readSaved();
    saved.unshift(item);
    try {
      localStorage.setItem(KEY, JSON.stringify(saved.slice(0, 50)));
    } catch {
      // storage may be unavailable; still show in this session
    }
    window.dispatchEvent(new Event("topaz-reviews"));
    return item;
  };

  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 5;

  return { reviews, add, average };
}

export function formatReviewDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });
}
