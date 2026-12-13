// Hand-drawn inline SVG art for Kitebound: every figure and card scene is
// original vector shapes (no emoji, no images, no network). Figures are
// chunky storybook silhouettes with ink outlines so they read at judge size.
const INK = "#12283d";
function svg(viewBox, body, cls = "") {
  return `<svg class="fig ${cls}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}
const shadow = `<ellipse cx="100" cy="188" rx="62" ry="10" fill="rgba(10,35,55,.35)"/>`;

/* ---------------- hero: Pip, storm courier ---------------- */
export function heroArt() {
  return svg("0 0 200 200", `
  ${shadow}
  <path d="M138 18 L168 52 L138 92 L112 52 Z" fill="#ff6b4a" stroke="${INK}" stroke-width="4"/>
  <path d="M138 18 L168 52 L138 52 Z" fill="#ffb703"/>
  <path d="M138 92 q-6 26 -34 44" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="5 4"/>
  <path d="M62 196 L74 118 L126 118 L140 196 Z" fill="#0e7c86" stroke="${INK}" stroke-width="4"/>
  <path d="M74 118 L100 150 L126 118 L118 108 L82 108 Z" fill="#0b4f63"/>
  <rect x="118" y="132" width="42" height="34" rx="6" fill="#b5762f" stroke="${INK}" stroke-width="4" transform="rotate(8 139 149)"/>
  <path d="M120 140 L160 132" stroke="#fff6e3" stroke-width="5"/>
  <circle cx="100" cy="78" r="34" fill="#f2b880" stroke="${INK}" stroke-width="4"/>
  <path d="M64 74 a36 30 0 0 1 72 0 l6 0 a8 8 0 0 1 -8 10 L66 84 a8 8 0 0 1 -8 -10 Z" fill="#17324a"/>
  <rect x="88" y="42" width="24" height="12" rx="4" fill="#ffb703" stroke="${INK}" stroke-width="3"/>
  <path d="M78 96 q22 14 44 0 l-4 18 q-18 10 -36 0 Z" fill="#ff6b4a" stroke="${INK}" stroke-width="3.5"/>
  <circle cx="88" cy="78" r="4" fill="${INK}"/><circle cx="112" cy="78" r="4" fill="${INK}"/>
  <path d="M90 92 q10 7 20 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M70 128 q-26 10 -30 34" fill="none" stroke="#0e7c86" stroke-width="15" stroke-linecap="round"/>
  <path d="M132 126 q20 -16 12 -38" fill="none" stroke="#0e7c86" stroke-width="15" stroke-linecap="round"/>
  <rect x="30" y="150" width="34" height="24" rx="3" fill="#fff6e3" stroke="${INK}" stroke-width="3.5" transform="rotate(-12 47 162)"/>
  <path d="M32 152 L47 166 L62 150" fill="none" stroke="#d64541" stroke-width="3"/>`);
}

/* ---------------- foes ---------------- */
const FOE_ART = {
  captainSquall: () => svg("0 0 200 200", `
    ${shadow}
    <path d="M58 196 q-4 -70 22 -104 l40 0 q26 34 22 104 Z" fill="#2a9d5c" stroke="${INK}" stroke-width="4"/>
    <path d="M80 196 q4 -52 20 -78 q16 26 20 78 Z" fill="#ffd166"/>
    <path d="M60 120 q-34 6 -40 44 q26 10 44 -12 Z" fill="#1d7a8c" stroke="${INK}" stroke-width="4"/>
    <path d="M140 118 q30 -22 44 -14 q-6 30 -34 38 Z" fill="#1d7a8c" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="66" r="36" fill="#35b36b" stroke="${INK}" stroke-width="4"/>
    <path d="M66 52 a38 30 0 0 1 68 0 l14 6 q-48 12 -96 0 Z" fill="#17324a" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="100" cy="34" r="9" fill="#fff6e3" stroke="${INK}" stroke-width="3"/>
    <path d="M92 66 q26 4 24 22 q-14 12 -26 -2 Z" fill="#ffb703" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="84" cy="62" r="5" fill="${INK}"/><circle cx="86" cy="60" r="1.8" fill="#fff"/>
    <path d="M70 44 q-14 -22 -30 -24 q6 20 22 30 Z" fill="#ff6b4a" stroke="${INK}" stroke-width="3"/>
    <path d="M150 96 L188 60 l6 8 L160 112 Z" fill="#cfd8dc" stroke="${INK}" stroke-width="3"/>
    <rect x="82" y="150" width="36" height="14" fill="#5b3a1e" stroke="${INK}" stroke-width="3"/>`),
  inkImp: () => svg("0 0 200 200", `
    ${shadow}
    <path d="M52 150 q-16 34 6 40 q14 -18 10 -38 M84 158 q-8 32 12 34 q10 -20 2 -36
             M118 158 q2 32 20 30 q6 -22 -6 -36 M146 148 q16 28 34 20 q-4 -24 -22 -32"
      fill="none" stroke="#7b5ea7" stroke-width="15" stroke-linecap="round"/>
    <path d="M46 150 q-6 -84 54 -104 q60 20 54 104 q-54 20 -108 0Z" fill="#9b7ed9" stroke="${INK}" stroke-width="4"/>
    <path d="M62 96 q38 -30 76 0 q-10 44 -38 44 q-28 0 -38 -44Z" fill="#c9b8f2"/>
    <circle cx="80" cy="94" r="9" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="120" cy="94" r="9" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="82" cy="96" r="4" fill="${INK}"/><circle cx="118" cy="96" r="4" fill="${INK}"/>
    <path d="M84 124 q16 10 32 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="66" cy="116" r="7" fill="#ff9db0"/><circle cx="134" cy="116" r="7" fill="#ff9db0"/>
    <path d="M100 30 l10 22 h-20 Z" fill="#17324a"/>
    <circle cx="100" cy="26" r="7" fill="#ffb703" stroke="${INK}" stroke-width="3"/>`),
  postmaster: () => svg("0 0 220 210", `
    <ellipse cx="110" cy="200" rx="76" ry="10" fill="rgba(10,35,55,.4)"/>
    <path d="M52 206 L66 116 L154 116 L168 206 Z" fill="#3d2b52" stroke="${INK}" stroke-width="4.5"/>
    <path d="M86 206 L110 140 L134 206 Z" fill="#241a36"/>
    <rect x="140" y="138" width="52" height="40" rx="6" fill="#8a5a24" stroke="${INK}" stroke-width="4" transform="rotate(10 166 158)"/>
    <path d="M64 44 q-34 -34 -52 -30 q4 34 34 50 Z" fill="#e8dcc0" stroke="${INK}" stroke-width="4"/>
    <path d="M156 44 q34 -34 52 -30 q-4 34 -34 50 Z" fill="#e8dcc0" stroke="${INK}" stroke-width="4"/>
    <circle cx="110" cy="84" r="52" fill="#d64541" stroke="${INK}" stroke-width="4.5"/>
    <path d="M76 66 l26 10 M144 66 l-26 10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="88" cy="86" r="6" fill="#fff3b0"/><circle cx="132" cy="86" r="6" fill="#fff3b0"/>
    <path d="M78 116 q32 20 64 0 l-6 18 q-26 12 -52 0 Z" fill="#7a1f1f" stroke="${INK}" stroke-width="3.5"/>
    <path d="M88 120 l6 14 l7 -12 M120 122 l7 12 l6 -14" fill="#fff6e3"/>
    <path d="M62 84 q-16 8 -12 24 M158 84 q16 8 12 24" fill="none" stroke="#d64541" stroke-width="10" stroke-linecap="round"/>
    <g transform="rotate(24 186 70)"><rect x="178" y="34" width="16" height="52" fill="#8a5a24" stroke="${INK}" stroke-width="3.5"/>
    <rect x="158" y="14" width="56" height="26" rx="5" fill="#17324a" stroke="${INK}" stroke-width="3.5"/>
    <text x="186" y="33" font-size="15" font-weight="900" fill="#ffb703" text-anchor="middle">VOID</text></g>`),
  puffSprite: () => svg("0 0 200 200", `${shadow}
    <g fill="#ffffff" stroke="${INK}" stroke-width="4">
      <circle cx="70" cy="118" r="36"/><circle cx="104" cy="96" r="44"/><circle cx="138" cy="120" r="34"/>
      <rect x="58" y="112" width="92" height="44" rx="20"/></g>
    <circle cx="88" cy="108" r="5" fill="${INK}"/><circle cx="122" cy="108" r="5" fill="${INK}"/>
    <path d="M94 128 q11 8 22 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M104 44 l-12 26 h14 l-10 24 l30 -34 h-16 l12 -16 Z" fill="#ffb703" stroke="${INK}" stroke-width="3"/>`),
  parcelPirate: () => svg("0 0 200 200", `${shadow}
    <rect x="48" y="86" width="104" height="96" rx="8" fill="#b5762f" stroke="${INK}" stroke-width="4"/>
    <path d="M48 116 h104 M100 86 v96" stroke="#8a5a24" stroke-width="8"/>
    <path d="M52 88 a52 34 0 0 1 96 0 Z" fill="#17324a" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="62" r="13" fill="#fff6e3"/><circle cx="95" cy="60" r="3" fill="${INK}"/><circle cx="105" cy="60" r="3" fill="${INK}"/>
    <circle cx="78" cy="136" r="6" fill="${INK}"/><path d="M104 128 h26" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M82 162 q18 10 36 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M150 120 L186 84 l7 8 L162 136 Z" fill="#cfd8dc" stroke="${INK}" stroke-width="3"/>`),
  hailHound: () => svg("0 0 200 200", `${shadow}
    <path d="M44 168 q-8 -64 34 -84 l44 0 q34 20 30 84 Z" fill="#7fb3c8" stroke="${INK}" stroke-width="4"/>
    <path d="M64 66 L50 24 l34 22 M132 66 L148 24 L114 46" fill="#5b93ad" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="88" r="42" fill="#a8d4e6" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="100" cy="112" rx="24" ry="17" fill="#eaf7ff" stroke="${INK}" stroke-width="3.5"/>
    <ellipse cx="100" cy="104" rx="9" ry="7" fill="${INK}"/>
    <circle cx="80" cy="80" r="5.5" fill="${INK}"/><circle cx="120" cy="80" r="5.5" fill="${INK}"/>
    <path d="M86 122 l5 12 l6 -11 M104 123 l6 11 l5 -12" fill="#fff"/>
    <path d="M52 44 l6 14 M148 40 l-4 15 M100 26 v16" stroke="#bdeef7" stroke-width="6" stroke-linecap="round"/>`),
  fogWitch: () => svg("0 0 200 200", `${shadow}
    <path d="M56 196 L76 104 L124 104 L146 196 Z" fill="#4a3a6b" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="82" r="30" fill="#c9a7d8" stroke="${INK}" stroke-width="4"/>
    <path d="M100 6 L142 66 L58 66 Z" fill="#2e2150" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="100" cy="70" rx="58" ry="11" fill="#2e2150" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="100" cy="44" r="8" fill="#ffb703" stroke="${INK}" stroke-width="3"/>
    <circle cx="89" cy="80" r="4.5" fill="${INK}"/><circle cx="111" cy="80" r="4.5" fill="${INK}"/>
    <path d="M90 98 q10 -6 20 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M140 196 L162 92" stroke="#8a5a24" stroke-width="8" stroke-linecap="round"/>
    <circle cx="164" cy="82" r="15" fill="#7fe3f0" stroke="${INK}" stroke-width="3.5" opacity=".92"/>`),
  galeGolem: () => svg("0 0 200 200", `${shadow}
    <path d="M42 196 L52 92 L148 92 L160 196 Z" fill="#6b7f8c" stroke="${INK}" stroke-width="4.5"/>
    <rect x="62" y="34" width="76" height="64" rx="14" fill="#8aa2b0" stroke="${INK}" stroke-width="4.5"/>
    <circle cx="84" cy="64" r="7" fill="#ffb703"/><circle cx="116" cy="64" r="7" fill="#ffb703"/>
    <path d="M78 86 h44" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M52 104 q-30 18 -24 58 l26 4 q0 -34 12 -50 Z M148 104 q30 18 24 58 l-26 4 q0 -34 -12 -50 Z"
      fill="#5b7180" stroke="${INK}" stroke-width="4"/>
    <path d="M74 196 q26 -44 52 0" fill="none" stroke="#bdeef7" stroke-width="7"/>
    <path d="M84 128 q16 -14 32 0 q-16 12 -32 0Z" fill="#7fe3f0" stroke="${INK}" stroke-width="3"/>`),
  stampCollector: () => svg("0 0 200 200", `${shadow}
    <path d="M58 196 L70 112 L130 112 L144 196 Z" fill="#5b2b4a" stroke="${INK}" stroke-width="4"/>
    <circle cx="100" cy="84" r="32" fill="#e8c39a" stroke="${INK}" stroke-width="4"/>
    <rect x="70" y="14" width="60" height="52" fill="#241a2e" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="100" cy="68" rx="52" ry="10" fill="#241a2e" stroke="${INK}" stroke-width="3.5"/>
    <rect x="70" y="52" width="60" height="10" fill="#ffb703"/>
    <circle cx="118" cy="82" r="13" fill="none" stroke="#ffb703" stroke-width="4"/>
    <circle cx="86" cy="82" r="4.5" fill="${INK}"/><circle cx="118" cy="82" r="4.5" fill="${INK}"/>
    <path d="M84 104 q16 -8 32 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <rect x="128" y="128" width="46" height="34" rx="4" fill="#fff6e3" stroke="${INK}" stroke-width="3.5" transform="rotate(-8 151 145)"/>
    <circle cx="151" cy="145" r="10" fill="none" stroke="#d64541" stroke-width="3.5"/>`),
  stormEel: () => svg("0 0 200 200", `${shadow}
    <path d="M40 168 q40 -70 84 -64 q44 6 36 -44" fill="none" stroke="#1d7a8c" stroke-width="34" stroke-linecap="round"/>
    <path d="M40 168 q40 -70 84 -64 q44 6 36 -44" fill="none" stroke="#35b3c9" stroke-width="20" stroke-linecap="round"/>
    <circle cx="162" cy="56" r="24" fill="#35b3c9" stroke="${INK}" stroke-width="4"/>
    <circle cx="170" cy="50" r="5" fill="${INK}"/>
    <path d="M176 66 q10 4 14 -4 M150 36 l-8 -18 M166 34 l2 -20" stroke="#ffb703" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M70 128 l-16 -22 M104 104 l-8 -26" stroke="#ffb703" stroke-width="6" stroke-linecap="round"/>`),
  mailMimic: () => svg("0 0 200 200", `${shadow}
    <rect x="38" y="84" width="124" height="94" rx="10" fill="#8a5a24" stroke="${INK}" stroke-width="4.5"/>
    <path d="M38 96 q62 -58 124 0 l0 22 q-62 -30 -124 0Z" fill="#b5762f" stroke="${INK}" stroke-width="4"/>
    <path d="M48 132 q52 26 104 0 l-8 22 q-44 16 -88 0Z" fill="#5b1f1f"/>
    <path d="M62 140 l8 16 l8 -14 M92 146 l8 15 l8 -15 M122 140 l8 14 l8 -16" fill="#fff6e3"/>
    <circle cx="72" cy="108" r="8" fill="#ffb703" stroke="${INK}" stroke-width="3"/>
    <circle cx="128" cy="108" r="8" fill="#ffb703" stroke="${INK}" stroke-width="3"/>
    <rect x="86" y="52" width="28" height="20" fill="#fff6e3" stroke="${INK}" stroke-width="3" transform="rotate(-10 100 62)"/>`),
  thunderRoc: () => svg("0 0 220 200", `
    <ellipse cx="110" cy="192" rx="70" ry="10" fill="rgba(10,35,55,.35)"/>
    <path d="M96 110 q-70 -58 -92 -52 q14 56 74 76 Z" fill="#3d5a80" stroke="${INK}" stroke-width="4"/>
    <path d="M124 110 q70 -58 92 -52 q-14 56 -74 76 Z" fill="#3d5a80" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="110" cy="124" rx="40" ry="52" fill="#5b7fa8" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="110" cy="140" rx="24" ry="34" fill="#dbeafe"/>
    <circle cx="110" cy="66" r="30" fill="#5b7fa8" stroke="${INK}" stroke-width="4"/>
    <path d="M96 74 q14 22 28 0 l-14 26 Z" fill="#ffb703" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="98" cy="60" r="5" fill="${INK}"/><circle cx="122" cy="60" r="5" fill="${INK}"/>
    <path d="M110 36 l-8 -24 M96 40 l-20 -16 M124 40 l20 -16" stroke="#ffb703" stroke-width="6" stroke-linecap="round"/>
    <path d="M92 182 l-6 14 M128 182 l6 14" stroke="#ffb703" stroke-width="7" stroke-linecap="round"/>`),
};
export function foeArt(id) {
  return (FOE_ART[id] || FOE_ART.puffSprite)();
}

/* ---------------- card scenes ---------------- */
// One bold motif per card on a two-tone sky; readable at thumbnail size.
const MOTIFS = {
  bolt: `<path d="M62 8 L30 62 h22 L40 96 L82 40 H58 L76 8 Z" fill="#ffb703" stroke="${INK}" stroke-width="4"/>`,
  cyclone: `<path d="M28 26 q34 -18 58 2 q-30 12 -52 2 M22 50 q40 -18 68 4 q-36 12 -60 0 M34 74 q26 -12 46 2 q-24 10 -40 0"
     fill="none" stroke="#0e7c86" stroke-width="9" stroke-linecap="round"/>`,
  seal: `<circle cx="56" cy="52" r="34" fill="#d64541" stroke="${INK}" stroke-width="4"/>
     <path d="M56 30 l7 15 l16 2 l-12 11 l3 16 l-14 -8 l-14 8 l3 -16 l-12 -11 l16 -2Z" fill="#ffb3a7"/>`,
  swords: `<path d="M28 84 L78 22 l8 8 L38 92 Z M84 84 L34 22 l-8 8 L74 92Z" fill="#cfd8dc" stroke="${INK}" stroke-width="3.5"/>
     <circle cx="30" cy="90" r="7" fill="#ffb703" stroke="${INK}" stroke-width="3"/><circle cx="82" cy="90" r="7" fill="#ffb703" stroke="${INK}" stroke-width="3"/>`,
  wind: `<path d="M14 36 q44 -16 62 4 q10 14 -8 20 q-14 4 -16 -8 M10 66 q38 -12 66 2"
     fill="none" stroke="#0e7c86" stroke-width="9" stroke-linecap="round"/>`,
  wave: `<path d="M8 74 q18 -44 48 -40 q26 4 20 28 q-4 16 -20 12 q14 -18 -6 -24 q-24 -6 -30 30Z"
     fill="#1d7a8c" stroke="${INK}" stroke-width="4"/><path d="M8 88 q24 -12 48 0 q24 12 48 0" fill="none" stroke="#35b3c9" stroke-width="7"/>`,
  sail: `<path d="M56 10 L56 76 L92 76 Z" fill="#ff6b4a" stroke="${INK}" stroke-width="4"/>
     <path d="M50 22 L50 76 L22 76 Z" fill="#fff6e3" stroke="${INK}" stroke-width="4"/>
     <path d="M18 82 h76 l-12 14 H32 Z" fill="#8a5a24" stroke="${INK}" stroke-width="3.5"/>`,
  gem: `<path d="M56 12 L88 40 L56 94 L24 40 Z" fill="#7fe3f0" stroke="${INK}" stroke-width="4"/>
     <path d="M24 40 h64 M56 12 L42 40 L56 94 L70 40 Z" fill="none" stroke="#0e7c86" stroke-width="3"/>`,
  letter: `<rect x="16" y="26" width="80" height="54" rx="6" fill="#fff6e3" stroke="${INK}" stroke-width="4"/>
     <path d="M18 30 L56 60 L94 30" fill="none" stroke="#d64541" stroke-width="5"/>
     <circle cx="84" cy="70" r="10" fill="#d64541" stroke="${INK}" stroke-width="3"/>`,
  kite: `<path d="M56 6 L88 44 L56 92 L24 44 Z" fill="#ff6b4a" stroke="${INK}" stroke-width="4"/>
     <path d="M56 6 L88 44 L56 44 Z" fill="#ffb703"/><path d="M56 92 q-4 8 -14 8" fill="none" stroke="${INK}" stroke-width="3"/>`,
  shield: `<path d="M56 8 L92 20 V52 q0 34 -36 46 q-36 -12 -36 -46 V20 Z" fill="#0e7c86" stroke="${INK}" stroke-width="4"/>
     <path d="M56 22 L78 30 V52 q0 24 -22 32 q-22 -8 -22 -32 V30Z" fill="#7fe3f0"/>`,
  parcel: `<rect x="22" y="30" width="68" height="56" rx="6" fill="#b5762f" stroke="${INK}" stroke-width="4"/>
     <path d="M22 52 h68 M56 30 v56" stroke="#8a5a24" stroke-width="7"/>
     <rect x="44" y="14" width="24" height="18" fill="#fff6e3" stroke="${INK}" stroke-width="3"/>`,
  horse: `<path d="M30 88 L40 52 L24 40 L44 22 L58 34 L84 30 L92 48 L70 56 L74 88 L60 88 L56 64 L44 88Z"
     fill="#c97b3f" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="34" r="4" fill="${INK}"/>
     <path d="M44 22 q-14 16 -8 34" fill="none" stroke="#5b3a1e" stroke-width="8"/>`,
  needle: `<path d="M26 88 L78 18" stroke="#7b5ea7" stroke-width="9" stroke-linecap="round"/>
     <circle cx="82" cy="14" r="9" fill="none" stroke="#7b5ea7" stroke-width="5"/>
     <path d="M20 96 q20 -10 34 0" fill="none" stroke="#2a9d5c" stroke-width="6"/>`,
  horn: `<path d="M18 44 h34 l40 -26 v66 l-40 -26 H18Z" fill="#ffb703" stroke="${INK}" stroke-width="4"/>
     <path d="M98 34 q14 18 0 36" fill="none" stroke="#ff6b4a" stroke-width="7" stroke-linecap="round"/>`,
  anchor: `<circle cx="56" cy="18" r="10" fill="none" stroke="${INK}" stroke-width="6"/>
     <path d="M56 28 V86 M26 56 q2 34 30 34 q28 0 30 -34 M26 56 l-8 14 M26 56 l14 8 M86 56 l8 14 M86 56 l-14 8"
     fill="none" stroke="#3d5a80" stroke-width="9" stroke-linecap="round"/>`,
  compass: `<circle cx="56" cy="52" r="40" fill="#fff6e3" stroke="${INK}" stroke-width="4"/>
     <path d="M56 20 L66 52 L56 84 L46 52Z" fill="#d64541"/><path d="M24 52 h64" stroke="#0e7c86" stroke-width="6"/>`,
  bell: `<path d="M56 14 a30 30 0 0 1 30 30 q0 22 10 30 H16 q10 -8 10 -30 a30 30 0 0 1 30 -30Z"
     fill="#ffb703" stroke="${INK}" stroke-width="4"/><circle cx="56" cy="86" r="9" fill="#ff6b4a" stroke="${INK}" stroke-width="3"/>`,
  aurora: `<path d="M8 70 q24 -52 48 -30 q24 20 48 -18 l0 44 q-24 30 -48 12 q-24 -16 -48 12Z"
     fill="#2a9d5c" opacity=".75"/><path d="M8 84 q24 -40 48 -22 q24 16 48 -14 l0 30 q-24 24 -48 8 q-24 -14 -48 14Z" fill="#7b5ea7" opacity=".7"/>`,
  rocket: `<path d="M56 6 q24 26 16 58 l-32 0 q-8 -32 16 -58Z" fill="#ff6b4a" stroke="${INK}" stroke-width="4"/>
     <circle cx="56" cy="38" r="10" fill="#bdeef7" stroke="${INK}" stroke-width="3.5"/>
     <path d="M40 64 q-16 10 -16 26 l18 -8 M72 64 q16 10 16 26 l-18 -8" fill="#ffb703" stroke="${INK}" stroke-width="3.5"/>`,
  cloud: `<g fill="#ffffff" stroke="${INK}" stroke-width="4"><circle cx="40" cy="62" r="22"/>
     <circle cx="64" cy="48" r="28"/><circle cx="86" cy="64" r="20"/><rect x="30" y="58" width="66" height="26" rx="13"/></g>`,
  scissors: `<circle cx="34" cy="80" r="12" fill="none" stroke="${INK}" stroke-width="6"/>
     <circle cx="78" cy="80" r="12" fill="none" stroke="${INK}" stroke-width="6"/>
     <path d="M40 70 L84 16 M72 70 L28 16" stroke="#cfd8dc" stroke-width="8" stroke-linecap="round"/>`,
  tape: `<rect x="18" y="38" width="76" height="30" rx="8" fill="#ffd166" stroke="${INK}" stroke-width="4" transform="rotate(-10 56 53)"/>
     <path d="M44 40 v26 M68 36 v26" stroke="#fff6e3" stroke-width="6"/>`,
  balloon: `<ellipse cx="56" cy="40" rx="30" ry="36" fill="#ff6b4a" stroke="${INK}" stroke-width="4"/>
     <path d="M42 70 L48 88 h16 l6 -18 M48 88 v10 h16 v-10" fill="none" stroke="${INK}" stroke-width="3.5"/>`,
  bomb: `<circle cx="52" cy="62" r="32" fill="#241a2e" stroke="${INK}" stroke-width="4"/>
     <path d="M66 36 q14 -18 30 -14" fill="none" stroke="#ffb703" stroke-width="5"/>
     <path d="M96 10 l4 12 l12 -4 l-10 10 l10 8 l-14 0 l-2 12 l-8 -10 l-12 4 l8 -10 l-10 -8 l14 0Z" fill="#ffb703"/>`,
  hook: `<path d="M66 10 v48 a20 20 0 1 1 -40 0" fill="none" stroke="#3d5a80" stroke-width="10" stroke-linecap="round"/>
     <path d="M66 10 l14 16 l-20 4Z" fill="#cfd8dc" stroke="${INK}" stroke-width="3"/>`,
  ink: `<path d="M78 8 L44 66 l-14 28 l24 -12 L92 24Z" fill="#241a2e" stroke="${INK}" stroke-width="3.5"/>
     <path d="M78 8 L56 52" stroke="#ffb703" stroke-width="5"/><circle cx="30" cy="88" r="7" fill="#241a2e"/>`,
  sun: `<circle cx="56" cy="52" r="26" fill="#ffb703" stroke="${INK}" stroke-width="4"/>
     <path d="M56 8 v14 M56 82 v14 M12 52 h14 M86 52 h14 M24 20 l10 10 M78 74 l10 10 M88 20 L78 30 M34 74 L24 84"
     stroke="#ff6b4a" stroke-width="7" stroke-linecap="round"/>`,
  moon: `<path d="M76 12 a42 42 0 1 0 24 66 a34 34 0 0 1 -24 -66Z" fill="#ffd166" stroke="${INK}" stroke-width="4"/>`,
  feather: `<path d="M84 8 q-52 8 -62 62 l-6 26 l24 -10 q50 -16 44 -78Z" fill="#7fe3f0" stroke="${INK}" stroke-width="4"/>
     <path d="M22 88 Q50 48 80 16" fill="none" stroke="#0e7c86" stroke-width="4"/>`,
  crown: `<path d="M16 78 L10 34 l28 20 L56 20 l18 34 l28 -20 l-6 44Z" fill="#ffb703" stroke="${INK}" stroke-width="4"/>
     <circle cx="56" cy="64" r="8" fill="#d64541"/>`,
  key: `<circle cx="36" cy="36" r="20" fill="none" stroke="#ffb703" stroke-width="10"/>
     <path d="M50 50 L90 90 M76 76 l14 -6 M86 86 l12 -4" stroke="#ffb703" stroke-width="10" stroke-linecap="round"/>`,
};
const CARD_MOTIF = {
  gustSlash:"kite", paperGuard:"letter", tailwind:"wind", stampede:"horse",
  inkSplash:"ink", waxSeal:"seal", parcelToss:"parcel", kiteShield:"shield",
  secondStamp:"seal", ribbonCut:"scissors", cloudCover:"cloud", cycloneMail:"cyclone",
  stormNeedle:"needle", updraft:"balloon", expressLine:"rocket", anchorDrop:"anchor",
  mendingTape:"tape", kiteDuel:"swords", posthorn:"horn", skyhook:"hook",
  thunderSeal:"bolt", monsoon:"wave", goldenRoute:"compass", stormSail:"sail",
  finalDelivery:"letter", glassKite:"gem", auroraPost:"aurora", letterBomb:"bomb",
  harborBell:"bell", staticPost:"bolt", voltParcel:"parcel", lightningRod:"bolt",
  thunderclap:"cyclone", stormCell:"cyclone", featherPost:"feather", jetstream:"wind",
  paperFlurry:"letter", heldLetter:"letter", waxWall:"shield", sealSlam:"seal",
  ironEnvelope:"shield", fortressPost:"crown", moonStamp:"moon", sunPost:"sun",
  skeletonKey:"key",
};
const SKIES = {
  attack: ["#ffd9c9", "#fff3e2"], skill: ["#bdeef7", "#eafcff"], power: ["#e2d4ff", "#f6efff"],
};
export function cardArt(cardId, type) {
  const motif = MOTIFS[CARD_MOTIF[cardId] || "kite"];
  const [a, b] = SKIES[type] || SKIES.skill;
  const gid = `g-${cardId}`;
  return svg("0 0 112 104", `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="112" height="104" fill="url(#${gid})"/>
    <circle cx="94" cy="16" r="12" fill="#ffb703" opacity=".8"/>
    <ellipse cx="20" cy="92" rx="26" ry="10" fill="#ffffff" opacity=".85"/>
    <ellipse cx="94" cy="96" rx="24" ry="9" fill="#ffffff" opacity=".8"/>${motif}`, "card-scene");
}
export function motifArt(name) {
  return svg("0 0 112 104", MOTIFS[name] || MOTIFS.kite, "card-scene");
}
