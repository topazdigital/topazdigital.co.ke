import type { ReactNode } from "react";

/** Subtle graph-paper style lines for hero backgrounds. */
export function GridPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 220" aria-hidden="true">
      <defs>
        <pattern id="topaz-grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0V22" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="220" height="220" fill="url(#topaz-grid)" />
    </svg>
  );
}

/** Small four-point sparkle. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.7 6.3 5 10.6 12 12-7 1.4-11.3 5.7-12 12-.7-6.3-5-10.6-12-12 7-1.4 11.3-5.7 12-12Z" />
    </svg>
  );
}

/** Curved hand-drawn arrow used as a graphic accent. */
export function DoodleArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 60" fill="none" aria-hidden="true">
      <path d="M4 8c26 2 44 16 52 40m0 0-12-9m12 9 8-13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Shared framed wrapper for page illustrations. */
export function ArtCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-[27rem] ${className}`}>
      <div className="absolute -inset-3 rotate-2 rounded-[2.5rem] bg-gradient-to-br from-brand-200 via-white to-topaz-200" aria-hidden="true" />
      <div className="absolute -inset-3 -rotate-2 rounded-[2.5rem] border border-brand-200/70" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[2.25rem] border-[5px] border-white bg-gradient-to-br from-brand-50 via-white to-topaz-50 p-4 shadow-soft">
        {children}
      </div>
    </div>
  );
}

/** Compact analytics browser graphic shown on the home hero. */
export function BrowserChartArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 340 220" role="img" aria-label="Website growth chart graphic">
      <defs>
        <linearGradient id="bc-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a70f7" />
          <stop offset="1" stopColor="#17316f" />
        </linearGradient>
        <linearGradient id="bc-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a12" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff8a12" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="338" height="218" rx="20" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
      <rect x="1" y="1" width="338" height="34" rx="20" fill="#f8faff" />
      <circle cx="24" cy="18" r="4" fill="#fb7185" />
      <circle cx="38" cy="18" r="4" fill="#fbbf24" />
      <circle cx="52" cy="18" r="4" fill="#34d399" />
      <rect x="76" y="11" width="140" height="14" rx="7" fill="#e6edfb" />
      <text x="24" y="66" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" fill="#64748b">MONTHLY VISITORS</text>
      <text x="24" y="96" fontFamily="Arial, sans-serif" fontSize="27" fontWeight="800" fill="#0c1f43">12,480</text>
      <rect x="214" y="74" width="102" height="26" rx="13" fill="#fff1e0" />
      <text x="265" y="91" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="800" fill="#ff8a12" textAnchor="middle">+64% growth</text>
      <rect x="24" y="116" width="292" height="1" fill="#eef2fa" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={34 + i * 46} y={196 - [26, 38, 34, 52, 62, 76][i]} width="24" height={[26, 38, 34, 52, 62, 76][i]} rx="7" fill="url(#bc-bar)" opacity={0.55 + i * 0.07} />
      ))}
      <path d="M40 168 C 92 150 124 150 172 128 S 246 112 292 96" fill="none" stroke="#ff8a12" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M40 168 C 92 150 124 150 172 128 S 246 112 292 96 V206 H40Z" fill="url(#bc-area)" />
      <circle cx="292" cy="96" r="7" fill="#ffffff" stroke="#ff8a12" strokeWidth="3.5" />
    </svg>
  );
}

export function BlogArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Helpful guides illustration">
        <rect x="30" y="40" width="300" height="310" rx="24" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="50" y="60" width="260" height="130" rx="16" fill="#2457e6" />
        <circle cx="280" cy="96" r="34" fill="#ff8a12" opacity="0.9" />
        <path d="M70 168l52-48 38 32 34-28 60 44z" fill="#ffffff" opacity="0.35" />
        <rect x="50" y="210" width="150" height="12" rx="6" fill="#dbe4f5" />
        <rect x="50" y="234" width="240" height="10" rx="5" fill="#eef2fa" />
        <rect x="50" y="254" width="220" height="10" rx="5" fill="#eef2fa" />
        <rect x="50" y="286" width="96" height="28" rx="14" fill="#0c1f43" />
        <text x="98" y="305" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700" fill="#ffffff" textAnchor="middle">Read guide</text>
        {/* side cards */}
        <rect x="356" y="58" width="170" height="110" rx="20" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="374" y="76" width="62" height="52" rx="12" fill="#ff8a12" />
        <rect x="448" y="80" width="62" height="10" rx="5" fill="#dbe4f5" />
        <rect x="448" y="98" width="48" height="8" rx="4" fill="#eef2fa" />
        <rect x="374" y="142" width="136" height="8" rx="4" fill="#eef2fa" />
        <rect x="356" y="188" width="170" height="110" rx="20" fill="#0c1f43" />
        <rect x="374" y="206" width="62" height="52" rx="12" fill="#3a70f7" />
        <rect x="448" y="210" width="62" height="10" rx="5" fill="#ffffff" opacity="0.7" />
        <rect x="448" y="228" width="48" height="8" rx="4" fill="#ffffff" opacity="0.35" />
        <rect x="374" y="272" width="136" height="8" rx="4" fill="#ffffff" opacity="0.25" />
        {/* pencil + sparkles */}
        <g transform="rotate(38 420 330)">
          <rect x="348" y="316" width="130" height="26" rx="13" fill="#ff8a12" />
          <path d="M478 316l30 13-30 13z" fill="#0c1f43" />
          <rect x="362" y="321" width="86" height="16" rx="8" fill="#ffffff" opacity="0.5" />
        </g>
        <path d="M312 342c14 8 30 8 44 0" stroke="#2457e6" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
    </ArtCard>
  );
}

export function ContactArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Contact and messaging illustration">
        <rect x="36" y="54" width="300" height="170" rx="28" fill="#2457e6" />
        <path d="M84 224l-8 44 54-44z" fill="#2457e6" />
        <circle cx="84" cy="108" r="22" fill="#ffffff" opacity="0.25" />
        <rect x="122" y="82" width="160" height="14" rx="7" fill="#ffffff" opacity="0.85" />
        <rect x="122" y="110" width="180" height="12" rx="6" fill="#ffffff" opacity="0.45" />
        <rect x="122" y="136" width="140" height="12" rx="6" fill="#ffffff" opacity="0.45" />
        <rect x="66" y="166" width="88" height="30" rx="15" fill="#ff8a12" />
        {/* reply bubble */}
        <rect x="260" y="214" width="230" height="110" rx="26" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <path d="M424 324l20 30-6-30z" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <circle cx="296" cy="256" r="20" fill="#fff1e0" />
        <path d="M287 256l7 7 12-14" stroke="#ff8a12" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="330" y="244" width="120" height="12" rx="6" fill="#0c1f43" opacity="0.85" />
        <rect x="330" y="268" width="90" height="10" rx="5" fill="#dbe4f5" />
        <rect x="286" y="292" width="160" height="10" rx="5" fill="#eef2fa" />
        {/* phone / pin card */}
        <rect x="52" y="250" width="160" height="120" rx="24" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="76" y="272" width="112" height="76" rx="14" fill="#fff5ea" />
        <path d="M132 322c-14-16-22-26-22-36a22 22 0 1 1 44 0c0 10-8 20-22 36z" fill="#ff8a12" />
        <circle cx="132" cy="286" r="8" fill="#ffffff" />
        {/* plane */}
        <path d="M498 58l-74 28 30 14 8 32z" fill="#ff8a12" />
        <path d="M424 86l32 14" stroke="#ffffff" strokeWidth="3" />
      </svg>
    </ArtCard>
  );
}

export function QuoteArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Instant cost estimate illustration">
        <rect x="70" y="34" width="330" height="332" rx="28" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="70" y="34" width="330" height="66" rx="28" fill="#0c1f43" />
        <rect x="92" y="60" width="120" height="14" rx="7" fill="#ffffff" opacity="0.9" />
        <circle cx="368" cy="67" r="14" fill="#ff8a12" />
        <text x="368" y="72" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">KES</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${118 + i * 70})`}>
            <rect x="96" y="0" width="150" height="12" rx="6" fill="#dbe4f5" />
            <rect x="96" y="26" width="278" height="10" rx="5" fill="#eef2fa" />
            <rect x="96" y="26" width={[210, 150, 250][i]} height="10" rx="5" fill={["#2457e6", "#ff8a12", "#3a70f7"][i]} />
            <circle cx="96" cy="31" r="11" fill="#ffffff" stroke={["#2457e6", "#ff8a12", "#3a70f7"][i]} strokeWidth="4" />
          </g>
        ))}
        <rect x="96" y="314" width="278" height="34" rx="17" fill="#2457e6" />
        <text x="235" y="337" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" fill="#ffffff" textAnchor="middle">Calculate my estimate</text>
        {/* price tag */}
        <g transform="rotate(8 452 250)">
          <rect x="380" y="206" width="150" height="92" rx="22" fill="#ff8a12" />
          <text x="402" y="240" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" fill="#ffffff" opacity="0.85">ESTIMATE</text>
          <text x="402" y="274" fontFamily="Arial, sans-serif" fontSize="24" fontWeight="800" fill="#ffffff">KES 60K</text>
          <circle cx="510" cy="224" r="6" fill="#ffffff" />
        </g>
      </svg>
    </ArtCard>
  );
}

export function ReviewsArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Client reviews illustration">
        <rect x="52" y="62" width="360" height="230" rx="28" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <path d="M92 86h44v30h-24l-20 20V86z" fill="#ff8a12" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} transform={`translate(${168 + i * 38} 88) scale(1.15)`} d="M12 2l3 7 7 .8-5.2 4.8 1.4 7-6.2-3.6L5.8 21.6 7.2 14.6 2 9.8l7-.8z" fill="#ff8a12" />
        ))}
        <rect x="92" y="142" width="280" height="14" rx="7" fill="#0c1f43" opacity="0.85" />
        <rect x="92" y="170" width="240" height="12" rx="6" fill="#dbe4f5" />
        <rect x="92" y="196" width="266" height="12" rx="6" fill="#dbe4f5" />
        <circle cx="112" cy="252" r="24" fill="#2457e6" />
        <text x="112" y="258" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">GW</text>
        <rect x="148" y="240" width="120" height="12" rx="6" fill="#0c1f43" />
        <rect x="148" y="260" width="84" height="9" rx="4" fill="#dbe4f5" />
        {/* rating badge */}
        <g transform="rotate(6 440 150)">
          <rect x="352" y="88" width="176" height="132" rx="26" fill="#0c1f43" />
          <text x="440" y="158" fontFamily="Arial, sans-serif" fontSize="46" fontWeight="800" fill="#ff8a12" textAnchor="middle">4.9</text>
          <text x="440" y="192" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" fill="#ffffff" textAnchor="middle">150+ happy clients</text>
        </g>
        <circle cx="470" cy="318" r="36" fill="#eef4ff" />
        <path d="M456 318l10 10 18-22" stroke="#2457e6" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </ArtCard>
  );
}

export function TrackArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Application tracking illustration">
        <rect x="60" y="40" width="440" height="90" rx="45" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <circle cx="108" cy="85" r="12" fill="none" stroke="#2457e6" strokeWidth="4" />
        <path d="M118 95l12 12" stroke="#2457e6" strokeWidth="4" strokeLinecap="round" />
        <rect x="144" y="78" width="220" height="14" rx="7" fill="#dbe4f5" />
        <rect x="404" y="64" width="76" height="42" rx="21" fill="#2457e6" />
        <text x="442" y="91" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" fill="#ffffff" textAnchor="middle">Track</text>
        <rect x="60" y="164" width="440" height="184" rx="28" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx="130" cy={216 + i * 48} r="16" fill={i === 0 ? "#10b981" : i === 1 ? "#ff8a12" : "#eef2fa"} />
            <path d={i < 2 ? "M122 216l6 6 11-12" : ""} stroke={i === 0 ? "#ffffff" : "#ffffff"} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${i * 48})`} />
            {i < 2 && <rect x="130" y={234 + i * 48} width="4" height="28" rx="2" fill="#dbe4f5" />}
            <rect x="166" y={208 + i * 48} width="130" height="12" rx="6" fill={i === 0 ? "#0c1f43" : "#cbd5e1"} />
            <rect x="166" y={226 + i * 48} width="90" height="9" rx="4" fill="#eef2fa" />
            <rect x="394" y={202 + i * 48} width="82" height="28" rx="14" fill={i === 0 ? "#e7f8f0" : i === 1 ? "#fff1e0" : "#f1f5f9"} />
          </g>
        ))}
      </svg>
    </ArtCard>
  );
}

export function ServiceArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Digital service illustration">
        <rect x="48" y="52" width="360" height="250" rx="26" fill="#0c1f43" />
        <rect x="48" y="52" width="360" height="42" rx="26" fill="#17316f" />
        <circle cx="76" cy="73" r="5" fill="#fb7185" />
        <circle cx="94" cy="73" r="5" fill="#fbbf24" />
        <circle cx="112" cy="73" r="5" fill="#34d399" />
        <text x="82" y="136" fontFamily="monospace" fontSize="18" fill="#93c5fd">{"<section className=\"growth\">"}</text>
        <text x="104" y="168" fontFamily="monospace" fontSize="18" fill="#ffb057">{"<Design />"}</text>
        <text x="104" y="200" fontFamily="monospace" fontSize="18" fill="#a7f3d0">{"<Develop />"}</text>
        <text x="104" y="232" fontFamily="monospace" fontSize="18" fill="#c4b5fd">{"<Grow />"}</text>
        <text x="82" y="264" fontFamily="monospace" fontSize="18" fill="#93c5fd">{"</section>"}</text>
        {/* gear badge */}
        <circle cx="446" cy="286" r="78" fill="#ff8a12" />
        <circle cx="446" cy="286" r="34" fill="none" stroke="#ffffff" strokeWidth="12" strokeDasharray="18 12" />
        <circle cx="446" cy="286" r="13" fill="#ffffff" />
        {/* floating layers chip */}
        <rect x="360" y="34" width="150" height="60" rx="20" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="380" y="52" width="44" height="24" rx="8" fill="#2457e6" />
        <rect x="432" y="52" width="58" height="10" rx="5" fill="#dbe4f5" />
        <rect x="432" y="70" width="40" height="8" rx="4" fill="#eef2fa" />
      </svg>
    </ArtCard>
  );
}

export function CyberArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Cyber service application illustration">
        <rect x="56" y="58" width="360" height="250" rx="26" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="56" y="58" width="360" height="76" rx="26" fill="#2457e6" />
        <circle cx="112" cy="96" r="26" fill="#ffffff" opacity="0.9" />
        <circle cx="112" cy="88" r="9" fill="#2457e6" />
        <path d="M96 114c4-12 10-16 16-16s12 4 16 16z" fill="#2457e6" />
        <rect x="156" y="82" width="140" height="14" rx="7" fill="#ffffff" opacity="0.9" />
        <rect x="156" y="106" width="100" height="10" rx="5" fill="#ffffff" opacity="0.5" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="86" y={164 + i * 42} width="120" height="11" rx="5" fill="#dbe4f5" />
            <rect x="256" y={164 + i * 42} width="130" height="11" rx="5" fill="#0c1f43" opacity="0.8" />
            <rect x="86" y={180 + i * 42} width="300" height="1" fill="#eef2fa" />
          </g>
        ))}
        <rect x="86" y="282" width="92" height="12" rx="6" fill="#eef2fa" />
        {/* shield badge */}
        <g transform="translate(392 214)">
          <path d="M60 0l60 22v58c0 44-28 76-60 92-32-16-60-48-60-92V22z" fill="#0c1f43" />
          <path d="M36 82l16 16 34-38" stroke="#ff8a12" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="86" y="34" width="140" height="46" rx="16" fill="#ff8a12" />
        <text x="156" y="63" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">Government ready</text>
      </svg>
    </ArtCard>
  );
}

export function CartArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Shopping cart illustration">
        <rect x="70" y="60" width="250" height="270" rx="26" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="94" y="88" width="202" height="118" rx="18" fill="#2457e6" />
        <circle cx="250" cy="122" r="26" fill="#ff8a12" />
        <path d="M110 190l48-46 34 28 30-24 56 42z" fill="#ffffff" opacity="0.35" />
        <rect x="94" y="226" width="130" height="12" rx="6" fill="#0c1f43" opacity="0.85" />
        <rect x="94" y="250" width="90" height="10" rx="5" fill="#dbe4f5" />
        <rect x="94" y="286" width="110" height="30" rx="15" fill="#fff1e0" />
        <text x="149" y="306" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="800" fill="#ff8a12" textAnchor="middle">$49.00</text>
        {/* bag */}
        <path d="M330 180h170l-14 150a18 18 0 0 1-18 16H362a18 18 0 0 1-18-16z" fill="#0c1f43" />
        <path d="M382 186v-18a33 33 0 0 1 66 0v18" fill="none" stroke="#0c1f43" strokeWidth="12" strokeLinecap="round" />
        <circle cx="398" cy="268" r="10" fill="#ff8a12" />
        <circle cx="434" cy="268" r="10" fill="#3a70f7" />
        <path d="M356 150c14-10 30-10 44 0" stroke="#ff8a12" strokeWidth="5" fill="none" strokeLinecap="round" />
      </svg>
    </ArtCard>
  );
}

export function LegalArt() {
  return (
    <ArtCard>
      <svg viewBox="0 0 560 400" className="w-full" role="img" aria-label="Policy document illustration">
        <rect x="150" y="40" width="260" height="320" rx="24" fill="#ffffff" stroke="#dbe4f5" strokeWidth="2" />
        <rect x="184" y="78" width="130" height="16" rx="8" fill="#0c1f43" opacity="0.85" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="184" y={116 + i * 28} width={[192, 170, 192, 140, 192, 160][i]} height="10" rx="5" fill="#e6edfb" />
        ))}
        <circle cx="400" cy="268" r="62" fill="#2457e6" />
        <rect x="382" y="262" width="36" height="30" rx="8" fill="#ffffff" />
        <path d="M388 262v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="400" cy="278" r="5" fill="#2457e6" />
      </svg>
    </ArtCard>
  );
}
