/* ===== SVG art: toys, customers, decorations ===== */
const OL = '#3b2a4a';
const S3 = `stroke="${OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const S2 = `stroke="${OL}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

function starPts(cx, cy, R, r, n = 5) {
  const p = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r : R;
    p.push((cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1));
  }
  return p.join(' ');
}
const shadow = (cx = 50, cy = 93, rx = 30) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4" fill="#000" opacity=".13"/>`;
const bowShape = (x, y, c, s = 1) => `<path d="M${x} ${y} L${x - 6 * s} ${y - 4 * s} L${x - 6 * s} ${y + 4 * s} Z M${x} ${y} L${x + 6 * s} ${y - 4 * s} L${x + 6 * s} ${y + 4 * s} Z" fill="${c}" ${S2}/><circle cx="${x}" cy="${y}" r="${2 * s}" fill="${c}" ${S2}/>`;
const thick = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w + 3.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const bubbleC = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e0f2fe" fill-opacity=".55" stroke="#38bdf8" stroke-width="2"/><path d="M${cx - r * .55} ${cy - r * .1} Q${cx - r * .5} ${cy - r * .5} ${cx - r * .1} ${cy - r * .6}" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`;

const ART = {
  ball: () => `${shadow(50, 92, 28)}
    <circle cx="50" cy="52" r="35" fill="#ef4444"/>
    <path d="M15.5 46 Q50 66 84.5 46 L84.8 57 Q50 77 15.2 57 Z" fill="#fff"/>
    <polygon points="${starPts(50, 30, 9, 4)}" fill="#fde047" ${S2}/>
    <ellipse cx="70" cy="30" rx="6" ry="3.5" fill="#fff" opacity=".6" transform="rotate(35 70 30)"/>
    <circle cx="50" cy="52" r="35" fill="none" ${S3}/>`,

  teddy: () => `${shadow(50, 95, 28)}
    <circle cx="30" cy="22" r="10" fill="#b7793f" ${S3}/><circle cx="30" cy="22" r="5" fill="#f3cfa4"/>
    <circle cx="70" cy="22" r="10" fill="#b7793f" ${S3}/><circle cx="70" cy="22" r="5" fill="#f3cfa4"/>
    <ellipse cx="25" cy="64" rx="8" ry="12" fill="#b7793f" ${S3} transform="rotate(25 25 64)"/>
    <ellipse cx="75" cy="64" rx="8" ry="12" fill="#b7793f" ${S3} transform="rotate(-25 75 64)"/>
    <ellipse cx="35" cy="87" rx="11" ry="8" fill="#b7793f" ${S3}/><ellipse cx="65" cy="87" rx="11" ry="8" fill="#b7793f" ${S3}/>
    <ellipse cx="35" cy="88" rx="5" ry="4" fill="#f3cfa4"/><ellipse cx="65" cy="88" rx="5" ry="4" fill="#f3cfa4"/>
    <ellipse cx="50" cy="70" rx="22" ry="20" fill="#b7793f" ${S3}/>
    <ellipse cx="50" cy="73" rx="12" ry="11" fill="#f3cfa4"/>
    <circle cx="50" cy="38" r="22" fill="#b7793f" ${S3}/>
    <ellipse cx="50" cy="46" rx="10" ry="7.5" fill="#f3cfa4"/>
    <ellipse cx="50" cy="43" rx="4" ry="3" fill="${OL}"/>
    <path d="M50 46 L50 49 M45 49 Q50 53 55 49" fill="none" ${S2}/>
    <circle cx="41" cy="34" r="3" fill="${OL}"/><circle cx="59" cy="34" r="3" fill="${OL}"/>
    <circle cx="42" cy="33" r="1" fill="#fff"/><circle cx="60" cy="33" r="1" fill="#fff"/>
    ${bowShape(50, 60, '#ef4444', 1.4)}`,

  car: () => `${shadow(50, 88, 40)}
    <path d="M8 70 L8 58 Q9 51 18 50 L30 49 L39 33 Q41 29 47 29 L66 29 Q72 29 75 34 L83 49 Q92 50 93 58 L93 70 Q93 73 90 73 L11 73 Q8 73 8 70 Z" fill="#3b82f6" ${S3}/>
    <path d="M41 47 L47 34 L56 34 L56 47 Z" fill="#bfdbfe" ${S2}/>
    <path d="M60 34 L67 34 Q70 34 72 38 L76 47 L60 47 Z" fill="#bfdbfe" ${S2}/>
    <rect x="10" y="57" width="81" height="5" fill="#fff" opacity=".85"/>
    <circle cx="89" cy="55" r="3" fill="#fde047" ${S2}/>
    <rect x="9" y="54" width="5" height="4" rx="1" fill="#f87171"/>
    <circle cx="28" cy="73" r="11" fill="#1f2937" ${S3}/><circle cx="28" cy="73" r="4.5" fill="#d1d5db"/>
    <circle cx="73" cy="73" r="11" fill="#1f2937" ${S3}/><circle cx="73" cy="73" r="4.5" fill="#d1d5db"/>`,

  kite: () => `
    <path d="M50 78 Q70 84 94 97" fill="none" stroke="${OL}" stroke-width="1.5" stroke-dasharray="3 3"/>
    <path d="M50 78 Q36 84 42 90 Q48 96 32 99" fill="none" stroke="${OL}" stroke-width="2"/>
    ${bowShape(41, 86, '#ef4444')}${bowShape(41, 96, '#3b82f6')}
    <polygon points="50,5 80,38 50,78 20,38" fill="#facc15"/>
    <polygon points="50,5 80,38 50,38" fill="#f59e0b"/><polygon points="20,38 50,38 50,78" fill="#f59e0b"/>
    <path d="M50 5 L50 78 M20 38 L80 38" ${S2}/>
    <polygon points="50,5 80,38 50,78 20,38" fill="none" ${S3}/>`,

  doll: () => `${shadow(50, 96, 20)}
    <ellipse cx="50" cy="40" rx="21" ry="24" fill="#facc15" ${S3}/>
    <circle cx="27" cy="46" r="8" fill="#facc15" ${S3}/><circle cx="73" cy="46" r="8" fill="#facc15" ${S3}/>
    ${thick('M44 80 L44 91 M56 80 L56 91', '#fcd9b6', 4)}
    <ellipse cx="43" cy="93" rx="5" ry="3" fill="#7c3aed" ${S2}/><ellipse cx="57" cy="93" rx="5" ry="3" fill="#7c3aed" ${S2}/>
    ${thick('M40 58 L30 72 M60 58 L70 72', '#fcd9b6', 4)}
    <path d="M42 52 L58 52 L74 84 Q50 90 26 84 Z" fill="#ec4899" ${S3}/>
    <circle cx="44" cy="70" r="2" fill="#fff"/><circle cx="56" cy="74" r="2" fill="#fff"/><circle cx="50" cy="64" r="2" fill="#fff"/><circle cx="38" cy="78" r="2" fill="#fff"/><circle cx="62" cy="80" r="2" fill="#fff"/>
    <circle cx="50" cy="36" r="15" fill="#fcd9b6" ${S3}/>
    <path d="M35 34 Q36 20 50 20 Q64 20 65 34 Q58 27 50 29 Q42 27 35 34 Z" fill="#facc15" ${S2}/>
    <circle cx="44" cy="38" r="2.2" fill="${OL}"/><circle cx="56" cy="38" r="2.2" fill="${OL}"/>
    <ellipse cx="41" cy="43" rx="3" ry="2" fill="#f9a8d4"/><ellipse cx="59" cy="43" rx="3" ry="2" fill="#f9a8d4"/>
    <path d="M46 44 Q50 47 54 44" fill="none" ${S2}/>
    ${bowShape(64, 22, '#ec4899')}`,

  robot: () => `${shadow(50, 96, 24)}
    <line x1="50" y1="9" x2="50" y2="18" ${S3}/><circle cx="50" cy="8" r="4.5" fill="#ef4444" ${S2}/>
    <rect x="24" y="26" width="6" height="12" rx="2" fill="#64748b" ${S2}/><rect x="70" y="26" width="6" height="12" rx="2" fill="#64748b" ${S2}/>
    <rect x="29" y="18" width="42" height="28" rx="7" fill="#cbd5e1" ${S3}/>
    <circle cx="41" cy="30" r="5.5" fill="#22d3ee" ${S2}/><circle cx="59" cy="30" r="5.5" fill="#22d3ee" ${S2}/>
    <circle cx="42.5" cy="28.5" r="1.6" fill="#fff"/><circle cx="60.5" cy="28.5" r="1.6" fill="#fff"/>
    <rect x="40" y="38" width="20" height="4" rx="1" fill="${OL}"/>
    <rect x="45" y="46" width="10" height="6" fill="#64748b"/>
    <rect x="13" y="55" width="11" height="24" rx="5" fill="#94a3b8" ${S3}/><rect x="76" y="55" width="11" height="24" rx="5" fill="#94a3b8" ${S3}/>
    <rect x="34" y="80" width="11" height="13" rx="3" fill="#64748b" ${S3}/><rect x="55" y="80" width="11" height="13" rx="3" fill="#64748b" ${S3}/>
    <rect x="25" y="51" width="50" height="31" rx="7" fill="#9ca3af" ${S3}/>
    <rect x="36" y="57" width="28" height="15" rx="3" fill="#e5e7eb" ${S2}/>
    <circle cx="43" cy="64.5" r="3" fill="#ef4444"/><circle cx="50" cy="64.5" r="3" fill="#facc15"/><circle cx="57" cy="64.5" r="3" fill="#22c55e"/>`,

  duck: () => `
    <path d="M0 84 Q12 78 24 84 T48 84 T72 84 T96 84 L100 84 L100 100 L0 100 Z" fill="#7dd3fc" opacity=".7"/>
    <path d="M22 62 L10 49 L27 56 Z" fill="#facc15" ${S3}/>
    <path d="M18 62 Q16 86 48 87 Q82 88 84 68 Q85 56 72 57 L52 60 Q30 56 18 62 Z" fill="#facc15" ${S3}/>
    <path d="M34 68 Q46 60 58 70 Q46 78 34 68 Z" fill="#fde047" ${S2}/>
    <circle cx="64" cy="38" r="18" fill="#facc15" ${S3}/>
    <path d="M78 40 Q94 38 93 45 Q88 51 77 47 Z" fill="#fb923c" ${S3}/>
    <circle cx="68" cy="33" r="3.5" fill="${OL}"/><circle cx="69" cy="32" r="1.2" fill="#fff"/>
    <ellipse cx="61" cy="44" rx="4" ry="2.5" fill="#fb923c" opacity=".5"/>`,

  blocks: () => {
    const b = (x, y, c, l) => `<rect x="${x}" y="${y}" width="32" height="32" rx="4" fill="${c}" ${S3}/><rect x="${x + 5}" y="${y + 5}" width="22" height="22" rx="3" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><text x="${x + 16}" y="${y + 24}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="20" fill="#fff" stroke="${OL}" stroke-width="1">${l}</text>`;
    return `${shadow(50, 92, 40)}${b(14, 57, '#ef4444', 'A')}${b(50, 57, '#3b82f6', 'B')}${b(32, 23, '#22c55e', 'C')}`;
  },

  drum: () => `${shadow(50, 93, 32)}
    ${thick('M24 8 L44 40', '#d6a36b', 3.5)}${thick('M76 8 L56 40', '#d6a36b', 3.5)}
    <circle cx="24" cy="8" r="5" fill="#f5deb3" ${S2}/><circle cx="76" cy="8" r="5" fill="#f5deb3" ${S2}/>
    <path d="M20 46 L20 80 A30 9 0 0 0 80 80 L80 46 Z" fill="#ef4444" ${S3}/>
    <polyline points="21,52 30,76 40,52 50,76 60,52 70,76 79,52" fill="none" stroke="#fde047" stroke-width="3" stroke-linejoin="round"/>
    <path d="M20 78 A30 9 0 0 0 80 78" fill="none" stroke="#fde047" stroke-width="4"/>
    <ellipse cx="50" cy="46" rx="30" ry="9" fill="#fef3c7" ${S3}/>`,

  dino: () => `${shadow(46, 94, 34)}
    <path d="M30 64 Q14 66 5 54 Q12 78 34 79 Z" fill="#22c55e" ${S3}/>
    <polygon points="22,58 25,45 33,55" fill="#fb923c" ${S2}/><polygon points="31,51 35,38 42,49" fill="#fb923c" ${S2}/><polygon points="41,47 46,34 51,46" fill="#fb923c" ${S2}/>
    <rect x="32" y="76" width="11" height="15" rx="4" fill="#16a34a" ${S3}/><rect x="52" y="76" width="11" height="15" rx="4" fill="#16a34a" ${S3}/>
    <ellipse cx="45" cy="65" rx="22" ry="18" fill="#22c55e" ${S3}/>
    <ellipse cx="50" cy="69" rx="12" ry="11" fill="#bbf7d0"/>
    ${thick('M60 62 Q68 61 68 67', '#22c55e', 3)}
    <rect x="48" y="22" width="44" height="31" rx="13" fill="#22c55e" ${S3}/>
    <circle cx="74" cy="34" r="5.5" fill="#fff" ${S2}/><circle cx="75.5" cy="34" r="2.6" fill="${OL}"/>
    <circle cx="87" cy="31" r="1.4" fill="${OL}"/>
    <path d="M64 47 Q77 51 89 45" fill="none" ${S2}/>
    <path d="M69 48.5 L71 52.5 L73 49.4 M78 49.5 L80 53 L82 48.5" fill="#fff" stroke="${OL}" stroke-width="1.2" stroke-linejoin="round"/>`,

  rope: () => `
    ${thick('M22 32 Q50 125 78 32', '#c084fc', 4)}
    <rect x="15" y="8" width="14" height="27" rx="6" fill="#7c3aed" ${S3}/><rect x="16.5" y="17" width="11" height="4" fill="#fde047"/>
    <rect x="71" y="8" width="14" height="27" rx="6" fill="#7c3aed" ${S3}/><rect x="72.5" y="17" width="11" height="4" fill="#fde047"/>`,

  crayons: () => {
    const c = (x, col) => `<path d="M${x} 22 L${x + 6} 7 L${x + 12} 22 Z" fill="${col}" ${S2}/><rect x="${x}" y="22" width="12" height="40" fill="${col}" ${S2}/><rect x="${x}" y="28" width="12" height="4" fill="#fff" opacity=".6"/>`;
    return `${shadow(50, 93, 36)}${c(22, '#ef4444')}${c(36, '#3b82f6')}${c(50, '#22c55e')}${c(64, '#a855f7')}
    <rect x="16" y="48" width="68" height="42" rx="5" fill="#fbbf24" ${S3}/>
    <path d="M16 62 Q33 54 50 62 T84 62" fill="none" stroke="#16a34a" stroke-width="4"/>
    <text x="50" y="82" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="11" fill="#7c2d12">CRAYONS</text>`;
  },

  train: () => `${shadow(50, 84, 42)}
    <circle cx="22" cy="14" r="5" fill="#e5e7eb" ${S2}/><circle cx="31" cy="8" r="6" fill="#f3f4f6" ${S2}/><circle cx="13" cy="7" r="4" fill="#f3f4f6" ${S2}/>
    <path d="M18 22 L28 22 L26 39 L20 39 Z" fill="#374151" ${S3}/>
    <rect x="10" y="38" width="42" height="26" rx="6" fill="#22c55e" ${S3}/>
    <rect x="30" y="39.5" width="5" height="23" fill="#fde047"/>
    <rect x="50" y="28" width="38" height="36" rx="4" fill="#16a34a" ${S3}/>
    <rect x="58" y="34" width="22" height="14" rx="3" fill="#bfdbfe" ${S2}/>
    <rect x="46" y="21" width="46" height="9" rx="3" fill="#ef4444" ${S3}/>
    <path d="M10 60 L3 71 L12 71 Z" fill="#ef4444" ${S2}/>
    <rect x="8" y="62" width="82" height="6" rx="2" fill="#374151"/>
    <circle cx="24" cy="72" r="9" fill="#374151" ${S3}/><circle cx="24" cy="72" r="3" fill="#ef4444"/>
    <circle cx="46" cy="72" r="9" fill="#374151" ${S3}/><circle cx="46" cy="72" r="3" fill="#ef4444"/>
    <circle cx="72" cy="71" r="10" fill="#374151" ${S3}/><circle cx="72" cy="71" r="3.5" fill="#ef4444"/>
    <path d="M24 72 L72 71" stroke="#9ca3af" stroke-width="2.5"/>`,

  plane: () => `${shadow(50, 94, 36)}
    <path d="M48 44 L38 16 L50 16 L62 44 Z" fill="#c2410c" ${S3}/>
    <path d="M16 46 L8 24 L20 24 L30 44 Z" fill="#ea580c" ${S3}/>
    <path d="M10 52 Q10 41 26 40 L76 41 Q92 43 93 52 Q92 60 76 62 L26 63 Q10 63 10 52 Z" fill="#fb923c" ${S3}/>
    <path d="M13 56 L90 55" stroke="#fff" stroke-width="3"/>
    <circle cx="40" cy="49" r="3.5" fill="#e0f2fe" ${S2}/><circle cx="51" cy="49" r="3.5" fill="#e0f2fe" ${S2}/><circle cx="62" cy="49" r="3.5" fill="#e0f2fe" ${S2}/>
    <path d="M76 44 Q87 45 90 50 L76 50 Z" fill="#bfdbfe" ${S2}/>
    <path d="M44 56 L30 84 L46 84 L62 57 Z" fill="#ea580c" ${S3}/>`,

  top: () => `${shadow(50, 94, 18)}
    <path d="M8 46 Q5 58 12 68 M92 46 Q95 58 88 68" fill="none" stroke="#9ca3af" stroke-width="3" stroke-linecap="round"/>
    <path d="M16 40 Q50 26 84 40 Q80 58 50 92 Q20 58 16 40 Z" fill="#f97316" ${S3}/>
    <path d="M26 52 Q50 45 74 52" fill="none" stroke="#fde047" stroke-width="5"/>
    <path d="M35 66 Q50 61 65 66" fill="none" stroke="#ef4444" stroke-width="5"/>
    <ellipse cx="50" cy="38" rx="34" ry="9" fill="#fdba74" ${S3}/>
    <rect x="45" y="10" width="10" height="26" rx="4" fill="#7c2d12" ${S3}/>`,

  bubbles: () => `${shadow(60, 93, 30)}
    ${bubbleC(70, 16, 9)}${bubbleC(86, 34, 6)}${bubbleC(22, 22, 8)}${bubbleC(14, 46, 5)}${bubbleC(60, 34, 5)}
    <rect x="58" y="56" width="28" height="36" rx="7" fill="#60a5fa" ${S3}/>
    <rect x="62" y="47" width="20" height="11" rx="3" fill="#1d4ed8" ${S3}/>
    <circle cx="72" cy="74" r="7" fill="#fff" opacity=".85"/><circle cx="72" cy="74" r="3.5" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
    ${thick('M26 92 L40 47', '#93c5fd', 3.5)}
    <circle cx="43" cy="37" r="10" fill="#e0f2fe" fill-opacity=".7" stroke="${OL}" stroke-width="7"/>
    <circle cx="43" cy="37" r="10" fill="none" stroke="#3b82f6" stroke-width="3.5"/>`,

  skate: () => `${shadow(50, 84, 40)}
    <g transform="rotate(-18 50 52)">
      <circle cx="24" cy="36" r="6" fill="#fde047" ${S2}/><circle cx="24" cy="68" r="6" fill="#fde047" ${S2}/>
      <circle cx="76" cy="36" r="6" fill="#fde047" ${S2}/><circle cx="76" cy="68" r="6" fill="#fde047" ${S2}/>
      <rect x="6" y="39" width="88" height="26" rx="13" fill="#1f2937" ${S3}/>
      <path d="M20 52 Q30 42 38 48 Q44 40 52 46 Q60 38 68 52 Q60 60 52 56 Q44 64 38 56 Q30 62 20 52 Z" fill="#f97316"/>
      <path d="M30 52 Q38 47 44 51 Q50 46 58 52 Q50 57 44 54 Q38 58 30 52 Z" fill="#fde047"/>
    </g>`,

  guitar: () => `${shadow(50, 95, 24)}
    <circle cx="50" cy="73" r="21" fill="#d97706" ${S3}/>
    <circle cx="50" cy="49" r="15" fill="#d97706" ${S3}/>
    <circle cx="50" cy="73" r="19.5" fill="#d97706"/><circle cx="50" cy="49" r="13.5" fill="#d97706"/>
    <ellipse cx="44" cy="70" rx="7" ry="10" fill="#fbbf24" opacity=".35"/>
    <circle cx="50" cy="62" r="6.5" fill="#451a03"/>
    <rect x="46" y="9" width="8" height="51" fill="#78350f" ${S2}/>
    <path d="M46 18 H54 M46 26 H54 M46 34 H54 M46 42 H54" stroke="#fcd34d" stroke-width="1"/>
    <rect x="42" y="2" width="16" height="11" rx="3" fill="#451a03" ${S2}/>
    <circle cx="40" cy="5" r="1.8" fill="#e5e7eb"/><circle cx="40" cy="10" r="1.8" fill="#e5e7eb"/><circle cx="60" cy="5" r="1.8" fill="#e5e7eb"/><circle cx="60" cy="10" r="1.8" fill="#e5e7eb"/>
    <rect x="41" y="79" width="18" height="4" rx="1" fill="#451a03"/>
    <path d="M48.5 11 V80 M50 11 V80 M51.5 11 V80" stroke="#fef3c7" stroke-width=".7"/>`,

  rocket: () => `
    <path d="M40 76 Q50 104 60 76 Z" fill="#fb923c" ${S2}/><path d="M45 76 Q50 94 55 76 Z" fill="#fde047"/>
    <path d="M35 54 L18 80 L37 74 Z" fill="#ef4444" ${S3}/><path d="M65 54 L82 80 L63 74 Z" fill="#ef4444" ${S3}/>
    <path d="M34 28 L66 28 Q68 52 64 76 L36 76 Q32 52 34 28 Z" fill="#f8fafc" ${S3}/>
    <path d="M50 4 Q64 14 66 28 L34 28 Q36 14 50 4 Z" fill="#ef4444" ${S3}/>
    <rect x="36" y="69" width="28" height="7" fill="#94a3b8" ${S2}/>
    <circle cx="50" cy="45" r="9" fill="#7dd3fc" ${S3}/><circle cx="47" cy="42" r="2.5" fill="#fff"/>`,

  unicorn: () => `${shadow(52, 96, 24)}
    <circle cx="37" cy="24" r="8" fill="#f472b6" ${S2}/><circle cx="30" cy="36" r="8" fill="#a78bfa" ${S2}/>
    <circle cx="28" cy="50" r="8" fill="#60a5fa" ${S2}/><circle cx="29" cy="64" r="7" fill="#34d399" ${S2}/><circle cx="32" cy="77" r="6" fill="#fbbf24" ${S2}/>
    <path d="M32 95 Q28 64 40 50 L62 52 Q72 72 72 95 Z" fill="#fff" ${S3}/>
    <path d="M40 27 L40 10 L51 22 Z" fill="#fff" ${S3}/><path d="M42 23 L42 15 L47 21 Z" fill="#f9a8d4"/>
    <ellipse cx="52" cy="38" rx="19" ry="16" fill="#fff" ${S3}/>
    <ellipse cx="70" cy="48" rx="13" ry="10" fill="#fce7f3" ${S3}/>
    <ellipse cx="55" cy="40" rx="15" ry="12" fill="#fff"/>
    <polygon points="50,24 58,1 63,24" fill="#fcd34d" ${S3}/>
    <path d="M52 18 L61 16 M54 11 L60 9" stroke="${OL}" stroke-width="1.5"/>
    <path d="M44 22 Q50 13 55 24 Q48 20 44 22 Z" fill="#f472b6" ${S2}/>
    <path d="M50 38 Q55 33 60 38" fill="none" ${S3}/><path d="M51 36 L48 33 M55 34 L55 31" ${S2}/>
    <ellipse cx="58" cy="46" rx="4" ry="2.5" fill="#f9a8d4"/>
    <circle cx="76" cy="46" r="1.5" fill="${OL}"/>
    <path d="M66 53 Q71 56 76 53" fill="none" ${S2}/>
    ${bowShape(50, 58, '#a78bfa', 1.1)}`,
};

function toySVG(id, cls = '') {
  return `<svg class="toy-svg ${cls}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${ART[id]()}</svg>`;
}

/* ===== Customers ===== */
function customerSVG(L, mood = 'neutral') {
  const sk = L.skin, hr = L.hair;
  let back = '', front = '';
  switch (L.hairStyle) {
    case 'long':
      back = `<path d="M28 74 Q24 28 70 26 Q116 28 112 74 L114 134 Q100 144 90 124 L50 124 Q40 144 26 134 Z" fill="${hr}" ${S3}/>`;
      front = `<path d="M32 70 Q34 30 70 30 Q106 30 108 70 Q100 50 84 46 Q70 56 50 48 Q38 54 32 70 Z" fill="${hr}" ${S2}/>`; break;
    case 'pigtails':
      back = `<circle cx="24" cy="84" r="14" fill="${hr}" ${S3}/><circle cx="116" cy="84" r="14" fill="${hr}" ${S3}/>`;
      front = `<path d="M32 70 Q32 30 70 30 Q108 30 108 70 Q96 48 70 50 Q44 48 32 70 Z" fill="${hr}" ${S2}/>`; break;
    case 'bun':
      back = `<circle cx="70" cy="26" r="16" fill="${hr}" ${S3}/>`;
      front = `<path d="M31 70 Q30 32 70 32 Q110 32 109 70 Q100 48 70 48 Q40 48 31 70 Z" fill="${hr}" ${S2}/>`; break;
    case 'curly':
      front = [[40, 46, 13], [56, 35, 14], [74, 33, 14], [90, 39, 13], [103, 54, 11], [36, 60, 10]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hr}" ${S2}/>`).join(''); break;
    case 'cap':
      front = `<path d="M33 74 Q30 84 36 88 M107 74 Q110 84 104 88" fill="none" stroke="${hr}" stroke-width="7" stroke-linecap="round"/>
        <path d="M31 66 Q33 30 70 30 Q107 30 109 66 Z" fill="${L.cap}" ${S3}/>
        <path d="M98 62 Q122 58 130 68 L104 68 Z" fill="${L.cap}" ${S3}/><circle cx="70" cy="31" r="4" fill="${L.cap}" ${S2}/>`; break;
    case 'bald':
      front = `<path d="M33 86 Q28 58 41 50 Q42 68 45 86 Z" fill="${hr}" ${S2}/><path d="M107 86 Q112 58 99 50 Q98 68 95 86 Z" fill="${hr}" ${S2}/>`; break;
    default:
      front = `<path d="M31 72 Q26 28 70 26 Q114 28 109 72 Q106 52 94 46 Q76 54 54 46 Q36 52 31 72 Z" fill="${hr}" ${S3}/>`;
  }
  const eyes = mood === 'happy'
    ? `<path d="M50 77 Q56 68 62 77 M78 77 Q84 68 90 77" fill="none" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`
    : `<circle cx="56" cy="75" r="5" fill="${OL}"/><circle cx="84" cy="75" r="5" fill="${OL}"/><circle cx="57.5" cy="73.5" r="1.7" fill="#fff"/><circle cx="85.5" cy="73.5" r="1.7" fill="#fff"/>`;
  const brows = (mood === 'sad' || mood === 'worried')
    ? `<path d="M47 65 L61 60 M93 65 L79 60" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`
    : mood === 'happy'
      ? `<path d="M48 63 Q55 58 62 62 M78 62 Q85 58 92 63" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`
      : `<path d="M48 64 L62 63 M78 63 L92 64" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`;
  const mouth = {
    happy: `<path d="M56 92 Q70 108 84 92 Z" fill="#b91c1c" ${S2}/><path d="M63 99 Q70 104 77 99 Q70 102 63 99 Z" fill="#fb7185"/>`,
    sad: `<path d="M58 102 Q70 91 82 102" fill="none" ${S3}/>`,
    worried: `<path d="M58 98 Q64 93 70 98 T82 98" fill="none" ${S3}/>`,
    neutral: `<path d="M60 95 Q70 102 80 95" fill="none" ${S3}/>`,
  }[mood] || '';
  const glasses = L.glasses ? `<circle cx="56" cy="75" r="10" fill="#fff" fill-opacity=".25" ${S2}/><circle cx="84" cy="75" r="10" fill="#fff" fill-opacity=".25" ${S2}/><path d="M66 75 L74 75 M46 74 L38 72 M94 74 L102 72" ${S2}/>` : '';
  const bow = L.bow ? `<g transform="translate(94 38) rotate(20)">${bowShape(0, 0, '#f472b6', 1.7)}</g>` : '';
  const tear = mood === 'sad' ? `<path d="M92 82 Q96 89 92 92 Q88 89 92 82 Z" fill="#7dd3fc" ${S2}/>` : '';
  const sweat = mood === 'worried' ? `<path d="M104 52 Q108 59 104 62 Q100 59 104 52 Z" fill="#7dd3fc" ${S2}/>` : '';
  const body = `<path d="M18 212 L20 162 Q24 132 54 126 L86 126 Q116 132 120 162 L122 212 Z" fill="${L.shirt}" ${S3}/>
    <path d="M56 128 L70 144 L84 128" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    ${L.pattern ? `<circle cx="46" cy="170" r="5" fill="#fff" opacity=".5"/><circle cx="94" cy="182" r="5" fill="#fff" opacity=".5"/><circle cx="72" cy="196" r="5" fill="#fff" opacity=".5"/>` : ''}`;
  const inner = `${back}${body}
    <rect x="60" y="104" width="20" height="26" fill="${sk}" ${S3}/>
    <circle cx="32" cy="78" r="8" fill="${sk}" ${S3}/><circle cx="108" cy="78" r="8" fill="${sk}" ${S3}/>
    <ellipse cx="70" cy="72" rx="38" ry="40" fill="${sk}" ${S3}/>
    ${front}${brows}${eyes}${glasses}
    <ellipse cx="46" cy="90" rx="6" ry="3.5" fill="#fb7185" opacity=".45"/><ellipse cx="94" cy="90" rx="6" ry="3.5" fill="#fb7185" opacity=".45"/>
    ${mouth}${tear}${sweat}${bow}`;
  const g = L.type === 'kid' ? `<g transform="translate(14 44) scale(.8)">${inner}</g>` : inner;
  return `<svg viewBox="0 0 140 210" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" class="cust-svg">${g}</svg>`;
}

/* ===== Shop background ===== */
function shopBG() {
  let stripes = '';
  for (let x = 0; x < 1000; x += 50) stripes += `<rect x="${x}" y="0" width="25" height="400" fill="#ffe6b8"/>`;
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="#0002" stroke-width="2"/>`;
  let shelves = '';
  const cols = ['#ffa8a8', '#a5d8ff', '#b2f2bb', '#ffec99', '#d0bfff', '#ffc078'];
  [120, 200].forEach((y, i) => {
    shelves += `<rect x="560" y="${y}" width="420" height="10" fill="#b97a46"/>`;
    for (let k = 0; k < 7; k++) {
      const w = 34 + ((k * 7 + i * 3) % 4) * 6, h = 30 + ((k + i) % 3) * 10;
      shelves += box(572 + k * 58, y - h, w, h, cols[(k + i * 2) % cols.length]);
    }
  });
  return `<svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <rect width="1000" height="400" fill="#fff1d6"/>${stripes}
    <rect y="300" width="1000" height="100" fill="#e3a869"/>
    <rect x="22" y="100" width="130" height="210" rx="6" fill="#8b5a2b" stroke="#5c3a1c" stroke-width="5"/>
    <rect x="42" y="122" width="90" height="80" rx="6" fill="#bde0fe" stroke="#5c3a1c" stroke-width="4"/>
    <path d="M42 162 H132 M87 122 V202" stroke="#5c3a1c" stroke-width="3"/>
    <circle cx="136" cy="220" r="6" fill="#fcc419" stroke="#5c3a1c" stroke-width="2"/>
    <path d="M62 222 L87 210 L112 222" fill="none" stroke="#5c3a1c" stroke-width="2"/>
    <rect x="57" y="222" width="60" height="28" rx="5" fill="#40c057" stroke="#2b8a3e" stroke-width="3"/>
    <text x="87" y="242" font-family="Arial Black, Arial" font-weight="900" font-size="15" text-anchor="middle" fill="#fff">OPEN</text>
    ${shelves}
    <rect x="560" y="210" width="420" height="10" fill="#b97a46"/>
  </svg>`;
}

/* ===== Decorations (visible in the shop) ===== */
const DECOR_ART = {
  balloons: `<svg viewBox="0 0 100 150"><path d="M30 60 Q36 100 50 148 M70 55 Q62 100 50 148 M50 42 Q52 100 50 148" fill="none" stroke="#868e96" stroke-width="2"/>
    <ellipse cx="30" cy="38" rx="20" ry="24" fill="#ff6b6b" ${S3}/><ellipse cx="70" cy="34" rx="20" ry="24" fill="#4dabf7" ${S3}/><ellipse cx="50" cy="24" rx="20" ry="24" fill="#ffd43b" ${S3}/>
    <ellipse cx="44" cy="14" rx="5" ry="8" fill="#fff" opacity=".6"/><ellipse cx="24" cy="30" rx="4" ry="7" fill="#fff" opacity=".5"/><ellipse cx="64" cy="26" rx="4" ry="7" fill="#fff" opacity=".5"/></svg>`,
  lights: (() => {
    let s = `<svg viewBox="0 0 1000 40" preserveAspectRatio="xMidYMin slice"><path d="M0 6 Q62 30 125 6 T250 6 T375 6 T500 6 T625 6 T750 6 T875 6 T1000 6" fill="none" stroke="#495057" stroke-width="2"/>`;
    const c = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#da77f2'];
    for (let i = 0; i < 32; i++) { const x = 15 + i * 31.5, y = 6 + 12 * Math.abs(Math.sin((x / 125) * Math.PI)); s += `<ellipse class="bulb" cx="${x}" cy="${y + 7}" rx="5" ry="7" fill="${c[i % 5]}" style="animation-delay:${(i % 5) * .3}s"/>`; }
    return s + '</svg>';
  })(),
  lamp: `<svg viewBox="0 0 60 120"><path d="M30 0 V50" stroke="#495057" stroke-width="3"/><circle cx="30" cy="84" r="20" fill="#fff3bf" opacity=".7"/>
    <path d="M12 72 L22 48 L38 48 L48 72 Z" fill="#f783ac" ${S3}/><circle cx="30" cy="76" r="7" fill="#ffe066" ${S2}/></svg>`,
  poster: `<svg viewBox="0 0 100 130"><rect x="4" y="4" width="92" height="122" rx="6" fill="#fff" ${S3}/><rect x="12" y="12" width="76" height="106" rx="4" fill="#d0ebff"/>
    <polygon points="${starPts(50, 52, 30, 13)}" fill="#ffd43b" ${S3}/><circle cx="43" cy="50" r="3" fill="${OL}"/><circle cx="57" cy="50" r="3" fill="${OL}"/><path d="M43 59 Q50 65 57 59" fill="none" ${S2}/>
    <text x="50" y="106" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="15" fill="#e64980">PLAY!</text></svg>`,
  plant: `<svg viewBox="0 0 80 110"><path d="M40 70 Q20 50 10 20 Q34 34 40 66 M40 70 Q60 46 72 16 Q48 34 40 66 M40 70 Q38 40 40 8 Q46 40 40 66" fill="#51cf66" ${S3}/>
    <path d="M20 68 L60 68 L54 106 L26 106 Z" fill="#e8590c" ${S3}/><rect x="16" y="62" width="48" height="10" rx="3" fill="#fd7e14" ${S3}/></svg>`,
  fishtank: `<svg viewBox="0 0 100 80"><rect x="4" y="8" width="92" height="68" rx="8" fill="#a5d8ff" fill-opacity=".8" ${S3}/><rect x="4" y="62" width="92" height="14" rx="4" fill="#ffe066"/>
    <g class="fish"><ellipse cx="40" cy="36" rx="12" ry="8" fill="#ff922b" ${S2}/><path d="M28 36 L18 28 L18 44 Z" fill="#ff922b" ${S2}/><circle cx="46" cy="34" r="2" fill="${OL}"/></g>
    <g class="fish f2"><ellipse cx="70" cy="50" rx="8" ry="5" fill="#f06595" ${S2}/><path d="M78 50 L85 45 L85 55 Z" fill="#f06595" ${S2}/><circle cx="66" cy="49" r="1.5" fill="${OL}"/></g>
    <path d="M20 62 Q18 46 24 36 M30 62 Q34 50 30 42" fill="none" stroke="#2f9e44" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="24" r="3" fill="#fff" opacity=".8"/><circle cx="64" cy="16" r="2" fill="#fff" opacity=".8"/><rect x="4" y="8" width="92" height="68" rx="8" fill="none" ${S3}/></svg>`,
  sign: `<svg viewBox="0 0 300 70"><rect x="4" y="6" width="292" height="58" rx="14" fill="#845ef7" ${S3}/><rect x="12" y="13" width="276" height="44" rx="10" fill="none" stroke="#ffd43b" stroke-width="3" stroke-dasharray="6 5"/>
    <text x="150" y="47" text-anchor="middle" font-family="Fredoka, Arial Black, Arial" font-weight="700" font-size="28" fill="#fff">★ TOY SHOP ★</text></svg>`,
  cat: `<svg viewBox="0 0 90 90"><path class="tail" d="M66 76 Q90 70 84 44" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path class="tail" d="M66 76 Q90 70 84 44" fill="none" stroke="#ff922b" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="46" cy="70" rx="24" ry="18" fill="#ff922b" ${S3}/>
    <path d="M24 30 L22 10 L38 22 Z M68 30 L70 10 L54 22 Z" fill="#ff922b" ${S3}/>
    <circle cx="46" cy="38" r="22" fill="#ff922b" ${S3}/>
    <path d="M38 22 Q46 28 54 22" fill="none" stroke="#e8590c" stroke-width="3"/>
    <g class="blink"><circle cx="38" cy="38" r="3.5" fill="${OL}"/><circle cx="54" cy="38" r="3.5" fill="${OL}"/></g>
    <path d="M46 44 L43 41 L49 41 Z" fill="#f06595"/><path d="M40 48 Q46 52 46 46 Q46 52 52 48" fill="none" ${S2}/>
    <path d="M24 44 L12 42 M24 48 L12 50 M68 44 L80 42 M68 48 L80 50" stroke="${OL}" stroke-width="1.5"/></svg>`,
};
