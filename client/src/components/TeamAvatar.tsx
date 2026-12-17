const palettes = {
  dev: { bg1: "#dbe9ff", bg2: "#eef5ff", shirt: "#2457e6", skin: "#7a4a2b", shade: "#653a21", hair: "#160f0a", lips: "#5c2f25", glasses: true, long: false },
  design: { bg1: "#ffefd3", bg2: "#fff8ed", shirt: "#ff8a12", skin: "#8a5632", shade: "#74462a", hair: "#1d110b", lips: "#6b3529", glasses: false, long: true },
  marketing: { bg1: "#e4e0ff", bg2: "#f1efff", shirt: "#0c1f43", skin: "#6b3f24", shade: "#59311c", hair: "#120b07", lips: "#4f2920", glasses: false, long: true },
  cyber: { bg1: "#d9f5e8", bg2: "#eefaf3", shirt: "#0f766e", skin: "#7a4a2b", shade: "#653a21", hair: "#140d09", lips: "#5c2f25", glasses: true, long: false },
};

export default function TeamAvatar({
  variant,
  className = "",
}: {
  variant: keyof typeof palettes;
  className?: string;
}) {
  const p = palettes[variant];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Illustrated team member portrait" className={className}>
      <defs>
        <linearGradient id={`team-bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.bg1} />
          <stop offset="1" stopColor={p.bg2} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#team-bg-${variant})`} />
      <circle cx="164" cy="34" r="26" fill={p.shirt} opacity=".14" />
      <circle cx="26" cy="168" r="34" fill={p.shirt} opacity=".1" />
      {/* shoulders */}
      <path d="M22 200c0-37 30-57 58-64h40c28 7 58 27 58 64z" fill={p.shirt} />
      {/* neck */}
      <rect x="84" y="110" width="32" height="38" rx="14" fill={p.shade} />
      {/* collar */}
      <path d="M80 146l20 20 20-20 10 10-30 44-30-44z" fill="#ffffff" opacity=".92" />
      {p.long ? (
        <path
          d="M56 92c0-40 20-64 44-64s44 24 44 64c0 18 6 34 12 46-14 6-26-2-32-14l-4 14H64l-4-14c-6 12-18 20-32 14 6-12 12-28 12-46z"
          fill={p.hair}
        />
      ) : null}
      {/* head */}
      <ellipse cx="100" cy="88" rx="35" ry="41" fill={p.skin} />
      {p.long ? (
        <path d="M63 82c2-28 16-44 37-44s35 16 37 44c-12-12-24-16-37-16s-25 4-37 16z" fill={p.hair} />
      ) : (
        <path d="M64 78c0-26 16-42 36-42s36 16 36 42c-10-8-20-16-36-16s-26 8-36 16z" fill={p.hair} />
      )}
      {/* ears */}
      <circle cx="64" cy="92" r="6" fill={p.shade} />
      <circle cx="136" cy="92" r="6" fill={p.shade} />
      {/* brows */}
      <path d="M79 82c5-4 12-4 17-1M104 81c5-3 12-3 17 1" stroke={p.hair} strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* eyes */}
      <circle cx="88" cy="91" r="3" fill="#1a1410" />
      <circle cx="112" cy="91" r="3" fill="#1a1410" />
      {p.glasses ? (
        <g stroke="#0c1f43" strokeWidth="2.5" fill="none" opacity=".85">
          <rect x="76" y="82" width="22" height="17" rx="7" />
          <rect x="102" y="82" width="22" height="17" rx="7" />
          <path d="M98 90h4M76 88l-8 2M124 88l8 2" />
        </g>
      ) : null}
      {/* nose + smile */}
      <path d="M100 96c-2 5-2 8 2 9" stroke={p.shade} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M88 109c7 8 17 8 24 0" stroke={p.lips} strokeWidth="3.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
