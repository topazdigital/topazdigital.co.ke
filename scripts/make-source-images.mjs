// Draws clean product cover images (no brand names or URLs) for the source-code
// listings and saves them as WebP in client/public/images/products/.
// Run: node scripts/make-source-images.mjs
import sharp from "sharp";
import fs from "fs";

const W = 1200, H = 750;

const round = (x, y, w, h, r, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;

function browserFrame(x, y, w, h, body, dark = "#0f172a") {
  const bar = dark === "#ffffff" ? "#e2e8f0" : "#1e293b";
  return `
  <g>
    <rect x="${x + 10}" y="${y + 16}" width="${w}" height="${h}" rx="22" fill="#000" opacity="0.25"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${dark}"/>
    <path d="M ${x} ${y + 46} h ${w}" stroke="${bar}" stroke-width="1.5"/>
    <circle cx="${x + 28}" cy="${y + 24}" r="6" fill="#ef4444"/>
    <circle cx="${x + 50}" cy="${y + 24}" r="6" fill="#f59e0b"/>
    <circle cx="${x + 72}" cy="${y + 24}" r="6" fill="#22c55e"/>
    <rect x="${x + 100}" y="${y + 15}" width="${w * 0.42}" height="18" rx="9" fill="${bar}" opacity="0.9"/>
    <g transform="translate(${x}, ${y + 46})">${body}</g>
  </g>`;
}

function phone(x, y, w, h, body, dark = "#0f172a") {
  return `
  <g>
    <rect x="${x + 8}" y="${y + 14}" width="${w}" height="${h}" rx="34" fill="#000" opacity="0.3"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="${dark}"/>
    <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="26" fill="#0b1220"/>
    <rect x="${x + w / 2 - 32}" y="${y + 18}" width="64" height="12" rx="6" fill="#0b1220"/>
    <g transform="translate(${x + 10}, ${y + 40})">${body}</g>
  </g>`;
}

function glow(cx, cy, r, color, op = 0.5) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${op}" filter="url(#blur)"/>`;
}

// ---------- 1. Betting tips platform ----------
function betting() {
  let cards = "";
  const teams = ["#22c55e", "#f59e0b", "#38bdf8", "#f43f5e", "#a78bfa", "#facc15"];
  for (let i = 0; i < 6; i++) {
    const cx = 34 + (i % 3) * 214;
    const cy = 86 + Math.floor(i / 3) * 150;
    cards += round(cx, cy, 196, 132, 14, "#111c2e", 'stroke="#1f2f47"');
    cards += `<circle cx="${cx + 34}" cy="${cy + 34}" r="14" fill="${teams[i]}"/>`;
    cards += `<circle cx="${cx + 70}" cy="${cy + 34}" r="14" fill="${teams[(i + 3) % 6]}" opacity="0.85"/>`;
    cards += round(cx + 104, cy + 20, 72, 12, 6, "#334155");
    cards += round(cx + 104, cy + 38, 52, 10, 5, "#1e293b");
    cards += round(cx + 16, cy + 66, 164, 12, 6, "#1e293b");
    cards += round(cx + 16, cy + 86, 48, 28, 14, "#064e3b");
    cards += `<circle cx="${cx + 40}" cy="${cy + 100}" r="4" fill="#34d399"/>`;
    cards += round(cx + 74, cy + 86, 48, 28, 14, "#064e3b");
    cards += round(cx + 132, cy + 86, 48, 28, 14, "#7f1d1d");
  }
  let live = "";
  for (let i = 0; i < 4; i++) {
    live += round(22, 150 + i * 64, 316, 52, 12, "#111c2e", 'stroke="#1f2f47"');
    live += `<circle cx="46" cy="${176 + i * 64}" r="9" fill="#34d399"/>`;
    live += round(68, 170 + i * 64, 150, 12, 6, "#334155");
    live += round(68, 188 + i * 64, 96, 10, 5, "#1e293b");
    live += round(250, 166 + i * 64, 70, 22, 11, "#064e3b");
  }
  let chart = "";
  const bars = [42, 70, 54, 96, 62, 118, 84, 132];
  bars.forEach((b, i) => {
    chart += round(30 + i * 30, 228 - b, 18, b, 5, i === 5 || i === 7 ? "#34d399" : "#134e4a");
  });
  const body = `
    ${round(0, 0, 720, 46, 0, "#0d1728")}
    <circle cx="28" cy="24" r="14" fill="#22c55e"/>
    ${round(56, 16, 120, 14, 7, "#334155")}
    ${round(480, 13, 70, 22, 11, "#064e3b")}
    ${round(560, 13, 70, 22, 11, "#1e293b")}
    ${round(640, 13, 56, 22, 11, "#16a34a")}
    ${cards}
    ${round(700, 22, 330, 38, 12, "#111c2e", 'stroke="#1f2f47"')}
    ${round(922, 32, 90, 16, 8, "#334155")}
    ${live}
    ${round(700, 90, 330, 240, 16, "#111c2e", 'stroke="#1f2f47"')}
    ${round(726, 112, 120, 14, 7, "#334155")}
    ${chart}
    ${round(700, 352, 330, 70, 16, "#052e24")}
    ${round(726, 372, 150, 16, 8, "#10b981", 'opacity="0.8"')}
    ${round(726, 398, 230, 10, 5, "#065f46")}
    ${round(940, 376, 66, 24, 12, "#22c55e")}
  `;
  const phoneBody = `
    ${round(0, 0, 168, 46, 0, "#0d1728")}
    ${round(16, 16, 80, 12, 6, "#334155")}
    ${round(14, 58, 140, 92, 14, "#111c2e", 'stroke="#1f2f47"')}
    <circle cx="42" cy="88" r="12" fill="#34d399"/>
    ${round(64, 78, 70, 10, 5, "#334155")}
    ${round(64, 96, 46, 8, 4, "#1e293b")}
    ${round(26, 118, 116, 20, 10, "#064e3b")}
    ${round(14, 162, 140, 70, 14, "#111c2e", 'stroke="#1f2f47"')}
    <circle cx="40" cy="190" r="12" fill="#f59e0b"/>
    ${round(62, 180, 70, 10, 5, "#334155")}
    ${round(62, 198, 46, 8, 4, "#1e293b")}
    ${round(14, 244, 140, 70, 14, "#111c2e", 'stroke="#1f2f47"')}
    <circle cx="40" cy="272" r="12" fill="#38bdf8"/>
    ${round(62, 262, 70, 10, 5, "#334155")}
    ${round(62, 280, 46, 8, 4, "#1e293b")}
    ${round(14, 326, 140, 34, 17, "#22c55e")}
  `;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#052e24"/><stop offset="0.55" stop-color="#0b1220"/><stop offset="1" stop-color="#020617"/>
      </linearGradient>
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    ${glow(180, 120, 180, "#10b981", 0.35)}
    ${glow(1040, 640, 200, "#22c55e", 0.28)}
    ${browserFrame(70, 70, 720, 480, body, "#0d1728")}
    ${phone(860, 150, 190, 430, phoneBody, "#0d1728")}
    ${round(860, 600, 190, 42, 21, "#10b981")}
    ${round(895, 616, 120, 10, 5, "#052e24", 'opacity="0.6"')}
    ${round(70, 578, 300, 16, 8, "#34d399", 'opacity="0.7"')}
    ${round(70, 608, 190, 12, 6, "#1e293b")}
  </svg>`;
}

// ---------- 2. Dating network ----------
function dating() {
  const portraits = ["#f9a8d4", "#fda4af", "#fdba74", "#c4b5fd", "#fca5a5", "#fcd34d"];
  let prof = "";
  for (let i = 0; i < 6; i++) {
    const cx = 26 + (i % 3) * 222;
    const cy = 80 + Math.floor(i / 3) * 168;
    prof += round(cx, cy, 204, 150, 16, "#ffffff", 'stroke="#fecdd3"');
    prof += `<circle cx="${cx + 102}" cy="${cy + 54}" r="34" fill="${portraits[i]}"/>`;
    prof += `<circle cx="${cx + 102}" cy="${cy + 42}" r="13" fill="#fff" opacity="0.85"/>`;
    prof += `<path d="M ${cx + 76} ${cy + 78} a 26 26 0 0 1 52 0 z" fill="#fff" opacity="0.85"/>`;
    prof += round(cx + 54, cy + 100, 96, 12, 6, "#fda4af");
    prof += round(cx + 70, cy + 120, 64, 9, 4, "#fecdd3");
    prof += `<circle cx="${cx + 178}" cy="${cy + 26}" r="10" fill="#fb7185"/>`;
  }
  let chat = "";
  for (let i = 0; i < 4; i++) {
    const left = i % 2 === 0;
    const bx = left ? 22 : 96;
    chat += round(bx, 108 + i * 78, 172, 56, 18, left ? "#ffe4e6" : "#fb7185");
    chat += round(bx + 18, 124 + i * 78, 120, 10, 5, left ? "#fda4af" : "#fff", 'opacity="0.85"');
    chat += round(bx + 18, 142 + i * 78, 80, 8, 4, left ? "#fecdd3" : "#fff", 'opacity="0.6"');
  }
  const body = `
    ${round(0, 0, 720, 44, 0, "#ffffff")}
    <circle cx="30" cy="22" r="13" fill="#fb7185"/>
    ${round(56, 15, 110, 13, 6, "#fecdd3")}
    ${round(470, 12, 68, 22, 11, "#ffe4e6")}
    ${round(548, 12, 68, 22, 11, "#ffe4e6")}
    ${round(630, 12, 66, 22, 11, "#fb7185")}
    ${prof}
    ${round(704, 14, 330, 38, 12, "#fff5f5", 'stroke="#fecdd3"')}
    ${round(930, 25, 90, 15, 7, "#fecdd3")}
    ${round(704, 82, 330, 248, 16, "#ffffff", 'stroke="#fecdd3"')}
    ${round(722, 100, 110, 14, 7, "#fb7185")}
    ${chat}
    ${round(704, 352, 330, 76, 16, "#ffffff", 'stroke="#fecdd3"')}
    ${round(720, 370, 130, 12, 6, "#fda4af")}
    ${round(720, 392, 200, 9, 4, "#fecdd3")}
    ${round(946, 376, 68, 26, 13, "#fb7185")}
  `;
  const phoneBody = `
    ${round(0, 0, 168, 44, 0, "#ffffff")}
    ${round(16, 15, 74, 12, 6, "#fecdd3")}
    <circle cx="84" cy="104" r="40" fill="#f9a8d4"/>
    <circle cx="84" cy="90" r="15" fill="#fff" opacity="0.85"/>
    <path d="M 52 132 a 32 32 0 0 1 64 0 z" fill="#fff" opacity="0.85"/>
    ${round(34, 162, 100, 12, 6, "#fda4af")}
    ${round(48, 182, 72, 9, 4, "#fecdd3")}
    ${round(16, 212, 136, 52, 14, "#ffe4e6")}
    ${round(30, 228, 96, 9, 4, "#fda4af")}
    ${round(30, 244, 64, 8, 4, "#fecdd3")}
    ${round(44, 280, 112, 34, 17, "#fb7185")}
    ${round(44, 326, 112, 34, 17, "#ffe4e6")}
  `;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe4e6"/><stop offset="0.5" stop-color="#fff7ed"/><stop offset="1" stop-color="#fecdd3"/>
      </linearGradient>
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    ${glow(160, 140, 190, "#fb7185", 0.35)}
    ${glow(1050, 620, 190, "#fdba74", 0.45)}
    ${browserFrame(70, 70, 720, 480, body, "#ffffff")}
    ${phone(860, 150, 190, 430, phoneBody, "#ffffff")}
    ${round(860, 600, 190, 42, 21, "#fb7185")}
    ${round(895, 616, 120, 10, 5, "#fff", 'opacity="0.75"')}
    ${round(70, 578, 300, 16, 8, "#fb7185", 'opacity="0.8"')}
    ${round(70, 608, 190, 12, 6, "#fecdd3")}
  </svg>`;
}

// ---------- 3. Adult dating / flirty chat ----------
function flirty() {
  let cards = "";
  for (let i = 0; i < 4; i++) {
    const cx = 28 + (i % 2) * 222;
    const cy = 86 + Math.floor(i / 2) * 204;
    cards += round(cx, cy, 204, 184, 18, "#1a1033", 'stroke="#3b1d5e"');
    cards += `<rect x="${cx + 14}" y="${cy + 14}" width="176" height="108" rx="14" fill="url(#ph${i})"/>`;
    cards += `<circle cx="${cx + 100}" cy="${cy + 62}" r="30" fill="#f0abfc" opacity="0.55"/>`;
    cards += `<path d="M ${cx + 64} ${cy + 118} a 38 38 0 0 1 72 0 z" fill="#f0abfc" opacity="0.45"/>`;
    cards += `<circle cx="${cx + 30}" cy="${cy + 32}" r="11" fill="#ec4899"/>`;
    cards += round(cx + 18, cy + 134, 108, 12, 6, "#7e22ce");
    cards += round(cx + 18, cy + 156, 72, 9, 4, "#4c1d95");
    cards += `<circle cx="${cx + 172}" cy="${cy + 22}" r="8" fill="#22c55e"/>`;
  }
  let chat = "";
  for (let i = 0; i < 4; i++) {
    const left = i % 2 === 0;
    const bx = left ? 22 : 96;
    chat += round(bx, 110 + i * 76, 184, 54, 18, left ? "#2a1650" : "#a21caf");
    chat += round(bx + 18, 126 + i * 76, 128, 10, 5, left ? "#6b21a8" : "#fff", 'opacity="0.8"');
    chat += round(bx + 18, 144 + i * 76, 84, 8, 4, left ? "#4c1d95" : "#fff", 'opacity="0.55"');
  }
  const body = `
    ${round(0, 0, 720, 46, 0, "#12081f")}
    <circle cx="30" cy="23" r="13" fill="#d946ef"/>
    ${round(56, 16, 110, 13, 6, "#3b1d5e")}
    ${round(470, 13, 70, 22, 11, "#2a1650")}
    ${round(550, 13, 70, 22, 11, "#2a1650")}
    ${round(630, 13, 68, 22, 11, "#d946ef")}
    ${cards}
    ${round(704, 18, 330, 38, 12, "#1a1033", 'stroke="#3b1d5e"')}
    ${round(926, 30, 90, 15, 7, "#4c1d95")}
    ${round(704, 86, 330, 244, 16, "#1a1033", 'stroke="#3b1d5e"')}
    ${round(722, 104, 120, 14, 7, "#d946ef")}
    ${chat}
    ${round(704, 350, 330, 78, 16, "#1a1033", 'stroke="#3b1d5e"')}
    ${round(720, 368, 140, 12, 6, "#7e22ce")}
    ${round(720, 390, 200, 9, 4, "#3b1d5e")}
    ${round(946, 374, 68, 26, 13, "#d946ef")}
  `;
  const phoneBody = `
    ${round(0, 0, 168, 44, 0, "#12081f")}
    ${round(16, 15, 74, 12, 6, "#3b1d5e")}
    <rect x="16" y="56" width="136" height="150" rx="18" fill="url(#php)"/>
    <circle cx="84" cy="112" r="30" fill="#f0abfc" opacity="0.55"/>
    <circle cx="52" cy="80" r="10" fill="#ec4899"/>
    ${round(34, 222, 100, 12, 6, "#7e22ce")}
    ${round(48, 244, 72, 9, 4, "#4c1d95")}
    ${round(16, 274, 136, 34, 17, "#d946ef")}
    ${round(16, 318, 136, 34, 17, "#2a1650")}
  `;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2e1065"/><stop offset="0.55" stop-color="#1e1b4b"/><stop offset="1" stop-color="#0f0524"/>
      </linearGradient>
      <linearGradient id="ph0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7e22ce"/><stop offset="1" stop-color="#db2777"/></linearGradient>
      <linearGradient id="ph1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#be185d"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>
      <linearGradient id="ph2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a21caf"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
      <linearGradient id="ph3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d28d9"/><stop offset="1" stop-color="#ec4899"/></linearGradient>
      <linearGradient id="php" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a21caf"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    ${glow(170, 130, 190, "#d946ef", 0.4)}
    ${glow(1040, 640, 200, "#7c3aed", 0.4)}
    ${browserFrame(70, 70, 720, 480, body, "#12081f")}
    ${phone(860, 150, 190, 430, phoneBody, "#12081f")}
    ${round(860, 600, 190, 42, 21, "#d946ef")}
    ${round(895, 616, 120, 10, 5, "#fff", 'opacity="0.75"')}
    ${round(70, 578, 300, 16, 8, "#d946ef", 'opacity="0.8"')}
    ${round(70, 608, 190, 12, 6, "#3b1d5e")}
  </svg>`;
}

// ---------- 4. Directory / listings platform ----------
function directory() {
  const tones = ["#7f1d1d", "#991b1b", "#b91c1c", "#7c2d12", "#9f1239", "#991b1b"];
  let list = "";
  for (let i = 0; i < 6; i++) {
    const cx = 26 + (i % 3) * 222;
    const cy = 126 + Math.floor(i / 3) * 178;
    list += round(cx, cy, 204, 160, 16, "#fff5f5", 'stroke="#fecaca"');
    list += `<rect x="${cx + 12}" y="${cy + 12}" width="180" height="84" rx="12" fill="${tones[i]}"/>`;
    list += `<circle cx="${cx + 102}" cy="${cy + 58}" r="22" fill="#fecaca" opacity="0.5"/>`;
    list += `<path d="M ${cx + 78} ${cy + 96} a 24 24 0 0 1 48 0 z" fill="#fecaca" opacity="0.4"/>`;
    list += `<circle cx="${cx + 160}" cy="${cy + 30}" r="12" fill="#16a34a"/>`;
    list += `<path d="M ${cx + 154} ${cy + 30} l 4 5 l 8 -9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    list += round(cx + 16, cy + 110, 110, 12, 6, "#dc2626");
    list += round(cx + 16, cy + 132, 72, 9, 4, "#fca5a5");
    list += round(cx + 140, cy + 120, 48, 24, 12, "#b91c1c");
  }
  let chips = "";
  for (let i = 0; i < 4; i++) {
    chips += round(24 + i * 92, 78, 82, 30, 15, i === 0 ? "#b91c1c" : "#ffe4e6");
  }
  let map = "";
  for (let i = 0; i < 8; i++) {
    map += round(20 + (i % 4) * 78, 118 + Math.floor(i / 4) * 62, 64, 48, 8, "#fee2e2", 'stroke="#fecaca"');
  }
  map += round(20, 240, 300, 44, 12, "#7f1d1d");
  map += `<circle cx="170" cy="262" r="7" fill="#fca5a5"/>`;
  const body = `
    ${round(0, 0, 720, 48, 0, "#1c0a0a")}
    <circle cx="30" cy="24" r="13" fill="#dc2626"/>
    ${round(56, 17, 110, 13, 6, "#7f1d1d")}
    ${round(450, 13, 76, 22, 11, "#3b0d0d")}
    ${round(536, 13, 76, 22, 11, "#3b0d0d")}
    ${round(622, 13, 76, 22, 11, "#dc2626")}
    ${chips}
    ${list}
    ${round(702, 20, 332, 38, 12, "#fff5f5", 'stroke="#fecaca"')}
    ${round(925, 32, 90, 15, 7, "#fca5a5")}
    ${round(702, 94, 332, 250, 16, "#fff5f5", 'stroke="#fecaca"')}
    ${round(720, 110, 120, 14, 7, "#b91c1c")}
    ${map}
    ${round(702, 360, 332, 68, 16, "#fff5f5", 'stroke="#fecaca"')}
    ${round(720, 378, 140, 12, 6, "#dc2626")}
    ${round(720, 398, 200, 9, 4, "#fca5a5")}
    ${round(950, 380, 64, 26, 13, "#b91c1c")}
  `;
  const phoneBody = `
    ${round(0, 0, 168, 44, 0, "#1c0a0a")}
    ${round(16, 15, 74, 12, 6, "#7f1d1d")}
    ${round(14, 56, 140, 32, 16, "#fff5f5")}
    ${round(14, 100, 140, 110, 14, "#fff5f5", 'stroke="#fecaca"')}
    <rect x="24" y="110" width="120" height="56" rx="10" fill="#991b1b"/>
    <circle cx="50" cy="130" r="10" fill="#fecaca" opacity="0.5"/>
    ${round(28, 174, 78, 10, 5, "#dc2626")}
    ${round(28, 190, 50, 8, 4, "#fca5a5")}
    ${round(14, 222, 140, 110, 14, "#fff5f5", 'stroke="#fecaca"')}
    <rect x="24" y="232" width="120" height="56" rx="10" fill="#7f1d1d"/>
    <circle cx="50" cy="252" r="10" fill="#fecaca" opacity="0.5"/>
    ${round(28, 296, 78, 10, 5, "#dc2626")}
    ${round(28, 312, 50, 8, 4, "#fca5a5")}
    ${round(14, 346, 140, 34, 17, "#dc2626")}
  `;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#450a0a"/><stop offset="0.55" stop-color="#1c0a0a"/><stop offset="1" stop-color="#090202"/>
      </linearGradient>
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="70"/></filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    ${glow(170, 120, 190, "#dc2626", 0.35)}
    ${glow(1040, 640, 200, "#ef4444", 0.25)}
    ${browserFrame(70, 70, 720, 480, body, "#1c0a0a")}
    ${phone(860, 150, 190, 430, phoneBody, "#1c0a0a")}
    ${round(860, 600, 190, 42, 21, "#dc2626")}
    ${round(895, 616, 120, 10, 5, "#fff", 'opacity="0.75"')}
    ${round(70, 578, 300, 16, 8, "#ef4444", 'opacity="0.8"')}
    ${round(70, 608, 190, 12, 6, "#7f1d1d")}
  </svg>`;
}

const outDir = "client/public/images/products";
fs.mkdirSync(outDir, { recursive: true });
const jobs = [
  ["betting-platform-source-code.webp", betting()],
  ["dating-network-source-code.webp", dating()],
  ["adult-dating-chat-source-code.webp", flirty()],
  ["directory-listings-source-code.webp", directory()],
];
for (const [name, svg] of jobs) {
  const buf = await sharp(Buffer.from(svg)).resize(1200, 750, { fit: "cover" }).webp({ quality: 80 }).toBuffer();
  fs.writeFileSync(`${outDir}/${name}`, buf);
  console.log(name, Math.round(buf.length / 1024) + "KB");
}
