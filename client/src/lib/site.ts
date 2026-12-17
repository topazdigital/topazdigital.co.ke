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
};

/** Real client projects. Shown on the homepage work grid. */
export const works: Work[] = [
  {
    title: "Linkups Adventures",
    domain: "linkupsadventures.com",
    href: "https://linkupsadventures.com",
    tag: "Travel & Tours",
    desc: "A bright travel website for safaris, beach getaways and group adventures.",
    image: "/images/work-travel.jpg",
    accent: "from-brand-600 to-brand-800",
    icon: "compass",
    initials: "LA",
  },
  {
    title: "Linkups Adventures Kenya",
    domain: "linkupsadventures.co.ke",
    href: "https://linkupsadventures.co.ke",
    tag: "Safaris & Holidays",
    desc: "The local home for curated Kenyan safaris, holiday packages and bookings.",
    accent: "from-emerald-600 to-brand-800",
    icon: "map",
    initials: "LK",
  },
  {
    title: "Wild Bosses Adventures",
    domain: "wildbossesadventures.com",
    href: "https://wildbossesadventures.com",
    tag: "Adventure Travel",
    desc: "An outdoor adventures brand for hikes, road trips and group escapes.",
    accent: "from-amber-500 to-orange-600",
    icon: "mountain",
    initials: "WB",
  },
  {
    title: "ChatModz",
    domain: "chatmodz.com",
    href: "https://chatmodz.com",
    tag: "Tech & Digital",
    desc: "A modern tech brand for messaging tools, digital services and online growth.",
    accent: "from-navy-950 to-brand-700",
    icon: "message",
    initials: "CM",
  },
  {
    title: "Property 254",
    domain: "property254.co.ke",
    href: "https://property254.co.ke",
    tag: "Real Estate",
    desc: "A property listing website that helps buyers and tenants find homes across Kenya.",
    accent: "from-teal-600 to-brand-800",
    icon: "building",
    initials: "P2",
  },
  {
    title: "Tulia Real Estate",
    domain: "tuliarealestate.co.ke",
    href: "https://tuliarealestate.co.ke",
    tag: "Real Estate",
    desc: "A calm, elegant website for homes, land and rentals with clear listings.",
    accent: "from-topaz-500 to-brand-700",
    icon: "home",
    initials: "TR",
  },
  {
    title: "Betcheza",
    domain: "betcheza.co.ke",
    href: "https://betcheza.co.ke",
    tag: "Sports Platform",
    desc: "A bold football community platform built for fans, predictions and match-day excitement.",
    image: "/images/work-betcheza.jpg",
    accent: "from-emerald-600 to-brand-800",
    icon: "trophy",
    initials: "BZ",
  },
  {
    title: "Lynnie Travis Adventures",
    domain: "lynnietravisadventures.com",
    href: "https://lynnietravisadventures.com",
    tag: "Travel & Lifestyle",
    desc: "A lively travel blog and adventure brand with stories, tips and trips.",
    accent: "from-rose-500 to-topaz-500",
    icon: "plane",
    initials: "LT",
  },
  {
    title: "Premier Agent",
    domain: "premieragent.co.ke",
    href: "https://premieragent.co.ke",
    tag: "Real Estate",
    desc: "A personal brand website for a top property agent, with listings and enquiries.",
    accent: "from-navy-900 to-topaz-600",
    icon: "key",
    initials: "PA",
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
