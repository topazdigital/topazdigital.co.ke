export const SITE = {
  name: "Topaz Digital",
  domain: "topazdigital.co.ke",
  baseUrl: "https://topazdigital.co.ke",
  phone: "+254723744915",
  phoneDisplay: "+254 723 744 915",
  whatsapp: "254723744915",
  email: "info@topazdigital.co.ke",
};

/** Build a WhatsApp chat link with an optional pre-filled message. */
export const waLink = (message?: string) =>
  `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/** Indicative exchange rate used to show KES estimates for USD shop prices. */
export const KES_RATE = 130;
export const usdToKes = (usd: number) => Math.round(usd * KES_RATE);

export type Work = {
  title: string;
  domain: string;
  href: string;
  tag: string;
  desc: string;
  image?: string;
  accent: string;
  icon: string;
  initials: string;
  role?: string;
  year?: string;
  results?: string[];
};

/** Real client projects. Shown on the homepage work grid. */
export const works: Work[] = [
  {
    title: "Linkups Adventures",
    domain: "linkupsadventures.com",
    href: "https://linkupsadventures.com",
    tag: "Travel & Tours",
    desc: "A bright travel website for safaris, beach getaways and group adventures.",
    image: "/images/work-linkups-com.webp",
    accent: "from-brand-600 to-brand-800",
    icon: "compass",
    initials: "LA",
    role: "Web Design & Development",
    year: "2025",
    results: ["Mobile-first safari listings", "Fast quote and booking flow", "Clean, search-friendly pages"],
  },
  {
    title: "Linkups Adventures Kenya",
    domain: "linkupsadventures.co.ke",
    href: "https://linkupsadventures.co.ke",
    tag: "Safaris & Holidays",
    desc: "The local home for curated Kenyan safaris, holiday packages and bookings.",
    image: "/images/work-linkups-ke.webp",
    accent: "from-emerald-600 to-brand-800",
    icon: "map",
    initials: "LK",
    role: "Website & Local SEO",
    year: "2025",
    results: ["Local safari packages in one place", "Clear trip enquiry buttons", "Built for Kenyan search traffic"],
  },
  {
    title: "Wild Bosses Adventures",
    domain: "wildbossesadventures.com",
    href: "https://wildbossesadventures.com",
    tag: "Adventure Travel",
    desc: "An outdoor adventures brand for hikes, road trips and group escapes.",
    image: "/images/work-wild-bosses.svg",
    accent: "from-amber-500 to-orange-600",
    icon: "mountain",
    initials: "WB",
    role: "Brand Identity & Website",
    year: "2025",
    results: ["Bold adventure brand look", "Upcoming trips and group sign-up", "Works well on phones outdoors"],
  },
  {
    title: "ChatModz",
    domain: "chatmodz.com",
    href: "https://chatmodz.com",
    tag: "Tech & Digital",
    desc: "A modern tech brand for messaging tools, digital services and online growth.",
    image: "/images/work-chatmodz.webp",
    accent: "from-navy-950 to-brand-700",
    icon: "message",
    initials: "CM",
    role: "Brand & Web App Design",
    year: "2025",
    results: ["Simple tool and pricing pages", "Clear product story", "Fast sign-up calls to action"],
  },
  {
    title: "Property 254",
    domain: "property254.co.ke",
    href: "https://property254.co.ke",
    tag: "Real Estate",
    desc: "A property listing website that helps buyers and tenants find homes across Kenya.",
    image: "/images/work-property254.webp",
    accent: "from-teal-600 to-brand-800",
    icon: "building",
    initials: "P2",
    role: "Property Portal Development",
    year: "2024",
    results: ["Search across towns and estates", "Structured listing cards", "Easy enquiries for agents"],
  },
  {
    title: "Tulia Real Estate",
    domain: "tuliarealestate.co.ke",
    href: "https://tuliarealestate.co.ke",
    tag: "Real Estate",
    desc: "A calm, elegant website for homes, land and rentals with clear listings.",
    image: "/images/work-tulia.webp",
    accent: "from-topaz-500 to-brand-700",
    icon: "home",
    initials: "TR",
    role: "Website & Branding",
    year: "2024",
    results: ["Warm, trustworthy look", "Clear sale and rental listings", "Viewing request flow"],
  },
  {
    title: "Betcheza",
    domain: "betcheza.co.ke",
    href: "https://betcheza.co.ke",
    tag: "Sports Platform",
    desc: "A bold football community platform built for fans, predictions and match-day excitement.",
    image: "/images/work-betcheza.webp",
    accent: "from-emerald-600 to-brand-800",
    icon: "trophy",
    initials: "BZ",
    role: "Sports Platform & Community",
    year: "2025",
    results: ["Live match-day content", "Fan community features", "Fast, mobile-first design"],
  },
  {
    title: "Lynnie Travis Adventures",
    domain: "lynnietravisadventures.com",
    href: "https://lynnietravisadventures.com",
    tag: "Travel & Lifestyle",
    desc: "A lively travel blog and adventure brand with stories, tips and trips.",
    image: "/images/work-lynnie.svg",
    accent: "from-rose-500 to-topaz-500",
    icon: "plane",
    initials: "LT",
    role: "Travel Blog & Content SEO",
    year: "2024",
    results: ["Readable story layouts", "Organised destination guides", "Share-ready article pages"],
  },
  {
    title: "Premier Agent",
    domain: "premieragent.co.ke",
    href: "https://premieragent.co.ke",
    tag: "Real Estate",
    desc: "A personal brand website for a top property agent, with listings and enquiries.",
    image: "/images/work-premier.webp",
    accent: "from-navy-900 to-topaz-600",
    icon: "key",
    initials: "PA",
    role: "Personal Brand & Listings",
    year: "2024",
    results: ["Trust-building agent profile", "Featured property listings", "Direct call and enquiry buttons"],
  },
];

export type TeamMember = {
  role: string;
  tag: string;
  desc: string;
  avatar: "dev" | "design" | "marketing" | "cyber";
  tone: string;
};

export const team: TeamMember[] = [
  {
    role: "Web Development",
    tag: "Code & build",
    desc: "Developers who turn ideas into fast, secure websites and web apps that are easy to manage.",
    avatar: "dev",
    tone: "bg-brand-50 text-brand-600",
  },
  {
    role: "Design & Branding",
    tag: "Look & feel",
    desc: "Designers who shape logos, layouts and brand kits so your business looks sharp everywhere.",
    avatar: "design",
    tone: "bg-topaz-50 text-topaz-600",
  },
  {
    role: "Digital Marketing",
    tag: "SEO & growth",
    desc: "Marketers who help people find you on Google, Facebook, Instagram and TikTok.",
    avatar: "marketing",
    tone: "bg-violet-50 text-violet-600",
  },
  {
    role: "Cyber Services",
    tag: "Government help",
    desc: "Specialists who handle KRA, eCitizen, TSC, NTSA and other applications with care.",
    avatar: "cyber",
    tone: "bg-emerald-50 text-emerald-600",
  },
];
