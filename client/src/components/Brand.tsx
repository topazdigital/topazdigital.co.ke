import { useId } from "react";
import { Link } from "react-router-dom";

export function BrandMark({ className = "h-10 w-10" }: { className?: string }) {
  const gradId = `topaz-grad-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a70f7" />
            <stop offset="100%" stopColor="#17316f" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="15" fill={`url(#${gradId})`} />
        <path d="M12 13.5h18v6h-6.2V36h-5.6V19.5H12z" fill="#fff" />
        <path d="M35.5 24.5 42 31l-6.5 6.5L29 31z" fill="#ff8a12" />
      </svg>
    </span>
  );
}

export default function Brand({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Topaz Digital home">
      <BrandMark className={compact ? "h-9 w-9" : "h-10 w-10"} />
      <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-navy-950"}`}>
        Topaz<span className={light ? "text-topaz-400" : "text-brand-600"}>Digital</span>
      </span>
    </Link>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 230 14"
      preserveAspectRatio="none"
      className={`block h-[0.42em] w-full ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 10 C 38 2, 62 12, 94 7 S 150 2, 184 8 S 214 10, 226 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
