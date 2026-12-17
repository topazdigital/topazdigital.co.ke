import {
  Globe,
  ShoppingCart,
  Smartphone,
  Code2,
  Search,
  Share2,
  Target,
  PenTool,
  Video,
  Server,
  Landmark,
  ShieldCheck,
  FileText,
  Mail,
  LayoutTemplate,
  Sparkles,
  Briefcase,
  GraduationCap,
  Car,
  HeartPulse,
  Building2,
  Wallet,
  Signal,
  Wifi,
  Palette,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  globe: Globe,
  "shopping-cart": ShoppingCart,
  smartphone: Smartphone,
  code: Code2,
  search: Search,
  "share-2": Share2,
  target: Target,
  "pen-tool": PenTool,
  video: Video,
  server: Server,
  landmark: Landmark,
  shield: ShieldCheck,
  "edit-3": FileText,
  mail: Mail,
  layout: LayoutTemplate,
  palette: Palette,
  business: Briefcase,
  education: GraduationCap,
  car: Car,
  health: HeartPulse,
  county: Building2,
  finance: Wallet,
  telecom: Signal,
  it: Wifi,
  other: Sparkles,
};

export const tones = [
  "bg-brand-50 text-brand-600",
  "bg-topaz-50 text-topaz-600",
  "bg-violet-50 text-violet-600",
  "bg-emerald-50 text-emerald-600",
  "bg-rose-50 text-rose-600",
  "bg-sky-50 text-sky-600",
];

export const cyberCategoryIcons: Record<string, string> = {
  KRA: "finance",
  eCitizen: "globe",
  TSC: "education",
  NTSA: "car",
  Health: "health",
  Education: "education",
  County: "county",
  Finance: "finance",
  Telecom: "telecom",
  IT: "it",
  Other: "other",
};

export function ServiceIcon({ name, className = "", size = 22 }: { name?: string; className?: string; size?: number }) {
  const Icon = (name && iconMap[name]) || Sparkles;
  return <Icon size={size} className={className} aria-hidden="true" />;
}

export default ServiceIcon;
