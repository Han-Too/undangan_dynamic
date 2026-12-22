/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PEMBUKA BUDAYA (Cultural Opening) & DEKORASI TRANSISI SECTION
 *
 *  Setiap budaya punya:
 *    greeting   salam pembuka yang tampil di atas nama
 *    group      kelompok di pemilih: nusantara | asia | islami | modern | romantic
 *    mech       mekanisme pembuka (lihat `introMechs`): slide | swing | drift | sway | splitV | diagonal | quad |
 *               lift | iris | scroll | envelope | blinds | mosaic | fan | tunnel | countdown
 *    layout     tata letak panggung (lihat `introLayouts`): center | frame | banners | title | seal | monogram
 *    frame      bentuk bingkai untuk layout 'frame': arch | rect | circle | octagon
 *    theme      tema contoh untuk demo (landing page)
 *    pattern    id pola latar daun (data/patterns.js)
 *    palette    warna daun: { leaf, deep, accent, ink }; 'primary' / 'secondary' = warna tema
 *    emblem()   SVG lambang di tengah (viewBox 0 0 200 200), digambar dengan garis (class ci-draw)
 *    art()      SVG ornamen panel kiri (viewBox 0 0 200 600); panel kanan adalah cerminannya.
 *               Tidak dipakai mekanisme berbahan kain/potongan (blinds, mosaic, fan, tunnel, countdown).
 *    glyph      ikon kecil pembatas section (viewBox 0 0 24 24, currentColor)
 *    particles  bentuk partikel yang melayang (components/invitation/fx/shapes.js)
 *
 *  Komponen: components/invitation/CulturalIntro.vue & SectionSeam.vue · gaya: styles/cultural.css
 *  Dekorasi bersifat interpretasi visual; detail adat dapat berbeda menurut daerah.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { moreIntros } from './culturalIntrosMore';

/* Garis emas bertepi (dipakai banyak daun): pita lurus di tepi dalam daun. */
const innerTrim = (gap = 10) => `
  <rect x="${200 - gap}" y="0" width="${gap}" height="600" class="ci-f-accent" opacity=".9"/>
  <rect x="${200 - gap - 6}" y="0" width="1.5" height="600" class="ci-f-accent" opacity=".7"/>`;

/* Deret segitiga tumpal vertikal di tepi dalam. */
const tumpalEdge = (x = 176, w = 18, n = 20) =>
  Array.from({ length: n }, (_, i) => {
    const y = i * (600 / n);
    const h = 600 / n;
    return `<path d="M${x + w} ${y} L${x} ${y + h / 2} L${x + w} ${y + h} Z" class="ci-f-accent" opacity=".85"/>`;
  }).join('');

/* ── Jawa: gunungan / kayon wayang ── */
const GUNUNGAN = 'M110 70 C152 140 194 250 194 345 C194 420 160 468 110 482 C60 468 26 420 26 345 C26 250 68 140 110 70 Z';
const jawa = {
  id: 'jawa',
  name: 'Jawa',
  desc: 'Gunungan wayang menyibak, gamelan & prada',
  greeting: 'Sugeng Rawuh',
  sub: 'Pawiwahan Ageng',
  group: 'nusantara',
  mech: 'slide',
  layout: 'center',
  theme: 'jawa',
  pattern: 'kawung',
  palette: { leaf: '#2b1a10', deep: '#160d07', accent: 'primary', ink: '#f3e7cf' },
  particles: ['jasmine', 'sparkle'],
  glyph: '<path d="M12 2c3 4 6 8 6 12a6 6 0 0 1-12 0c0-4 3-8 6-12Zm0 4c-1.6 2.4-3 4.9-3 7.5a3 3 0 0 0 6 0C15 10.9 13.6 8.4 12 6Z"/><circle cx="12" cy="20.5" r="1.2"/>',
  emblem: () => `
    <path class="ci-draw" d="M100 18 C132 66 164 118 164 160 C164 182 140 192 100 194 C60 192 36 182 36 160 C36 118 68 66 100 18 Z"/>
    <path class="ci-draw" d="M100 40 C124 78 148 120 148 156 C148 172 128 180 100 181 C72 180 52 172 52 156 C52 120 76 78 100 40 Z"/>
    <path class="ci-draw" d="M100 182 V70 M100 120 C86 108 76 96 72 82 M100 120 C114 108 124 96 128 82 M100 145 C82 136 68 126 62 112 M100 145 C118 136 132 126 138 112"/>
    <path class="ci-draw" d="M84 182 V162 H116 V182 M90 162 V152 H110 V162"/>`,
  art: () => `
    <path d="${GUNUNGAN}" class="ci-f-deep" />
    <path d="${GUNUNGAN}" class="ci-s-accent" stroke-width="3" fill="none"/>
    <path d="M110 100 C140 156 176 250 176 340 C176 404 148 446 110 458 C72 446 44 404 44 340 C44 250 80 156 110 100 Z" class="ci-s-accent" stroke-width="1.2" fill="none" opacity=".7"/>
    <path d="M110 458 V160 M110 250 C90 232 74 212 66 186 M110 250 C130 232 146 212 154 186 M110 300 C84 286 64 266 54 240 M110 300 C136 286 156 266 166 240 M110 350 C88 340 70 326 58 306 M110 350 C132 340 150 326 162 306" class="ci-s-accent" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M84 482 V430 H136 V482 M92 430 V414 H128 V430" class="ci-s-accent" stroke-width="2.5" fill="none"/>
    <path d="M60 482 H160 L170 500 H50 Z" class="ci-f-accent" opacity=".9"/>
    ${innerTrim(6)}`,
};

/* ── Sunda: mega mendung & siger ── */
const CLOUD = 'M-80 20 C-82 -4 -62 -16 -46 -10 C-40 -36 -10 -42 0 -22 C12 -44 46 -38 48 -12 C66 -18 84 -4 78 18 C77 32 -79 33 -80 20 Z';
const cloud = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="${CLOUD}" class="ci-f-deep"/>
    <path d="${CLOUD}" class="ci-s-accent" stroke-width="2.4" fill="none"/>
    <path d="${CLOUD}" transform="scale(.76)" class="ci-s-ink" stroke-width="2" fill="none" opacity=".75"/>
    <path d="${CLOUD}" transform="scale(.52)" class="ci-s-accent" stroke-width="2" fill="none" opacity=".8"/>
    <path d="${CLOUD}" transform="scale(.28)" class="ci-s-ink" stroke-width="2" fill="none" opacity=".6"/>
  </g>`;
const sunda = {
  id: 'sunda',
  name: 'Sunda',
  desc: 'Awan mega mendung tersibak, siger emas',
  greeting: 'Wilujeng Sumping',
  sub: 'Nikah Adat Sunda',
  group: 'nusantara',
  mech: 'drift',
  layout: 'center',
  theme: 'sunda',
  pattern: 'megamendung',
  palette: { leaf: '#1f4a43', deep: '#163a35', accent: 'primary', ink: '#cfe6de' },
  particles: ['flower', 'petal'],
  glyph: '<path d="M2 15c0-2.6 2-4 3.9-3.4C6.6 8.4 10 7.6 11.4 10c1.3-2.6 5.4-2 5.6 1 2-.6 4.4.8 4 3.4 0 1.4-19 1.4-19 .6Zm4 0c1.6-.2 2-1.4 1.4-2.3M12 14.6c1.2-.5 1.6-1.6 1-2.4"/>',
  emblem: () => `
    <path class="ci-draw" d="M28 150 L60 82 L80 110 L100 46 L120 110 L140 82 L172 150 Z"/>
    <path class="ci-draw" d="M44 150 L64 108 L80 128 L100 80 L120 128 L136 108 L156 150"/>
    <path class="ci-draw" d="M24 150 H176 M30 162 H170 M40 174 H160"/>
    <circle class="ci-draw" cx="100" cy="32" r="8"/><circle class="ci-draw" cx="60" cy="72" r="5"/><circle class="ci-draw" cx="140" cy="72" r="5"/>`,
  art: () => `
    ${cloud(150, 70, 0.9)}${cloud(120, 190, 1.15)}${cloud(160, 320, 0.8)}${cloud(110, 440, 1.25)}${cloud(165, 560, 0.85)}
    ${innerTrim(5)}`,
};

/* ── Tionghoa: pintu kisi merah & 囍 ── */
const lattice = () => {
  let d = '';
  for (let y = 60; y <= 540; y += 30) d += `M24 ${y} H176 `;
  for (let x = 24; x <= 176; x += 30) d += `M${x} 60 V540 `;
  // pola kunci (fret) di tiap sel bergantian
  let fret = '';
  for (let y = 60; y < 540; y += 60) for (let x = 24; x < 176; x += 60) fret += `M${x + 8} ${y + 8} h14 v14 h-8 v-6 `;
  return `<path d="${d}" class="ci-s-accent" stroke-width="2" fill="none" opacity=".85"/><path d="${fret}" class="ci-s-accent" stroke-width="1.6" fill="none" opacity=".7"/>`;
};
const tionghoa = {
  id: 'tionghoa',
  name: 'Tionghoa',
  desc: 'Pintu kisi merah terbuka, lampion & 囍',
  greeting: '喜结良缘',
  sub: 'Double Happiness · Shuāng Xǐ',
  group: 'asia',
  mech: 'swing',
  layout: 'center',
  theme: 'tionghoa',
  pattern: 'lattice',
  palette: { leaf: '#9e1620', deep: '#6d0c13', accent: '#e2b65a', ink: '#ffe9c2' },
  particles: ['peony', 'plum', 'sparkle'],
  glyph: '<path d="M12 3a4 4 0 0 1 3.9 3.1A4 4 0 0 1 20 10a4 4 0 0 1-3 3.9A4 4 0 0 1 12 21a4 4 0 0 1-5-7.1A4 4 0 0 1 4 10a4 4 0 0 1 4.1-3.9A4 4 0 0 1 12 3Zm0 6.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z"/>',
  emblem: () => `
    <circle class="ci-draw" cx="100" cy="100" r="88"/>
    <circle class="ci-draw" cx="100" cy="100" r="78"/>
    <path class="ci-draw" d="M100 12 C112 40 140 44 160 40 C156 60 160 88 188 100 C160 112 156 140 160 160 C140 156 112 160 100 188 C88 160 60 156 40 160 C44 140 40 112 12 100 C40 88 44 60 40 40 C60 44 88 40 100 12 Z" opacity=".55"/>
    <text x="100" y="128" text-anchor="middle" class="ci-glyph-text">囍</text>`,
  art: () => `
    <rect x="12" y="20" width="176" height="560" class="ci-f-deep"/>
    <rect x="12" y="20" width="176" height="560" class="ci-s-accent" stroke-width="4" fill="none"/>
    <rect x="22" y="48" width="156" height="504" class="ci-s-accent" stroke-width="1.5" fill="none" opacity=".8"/>
    ${lattice()}
    <circle cx="170" cy="300" r="16" class="ci-f-accent"/>
    <circle cx="170" cy="322" r="14" class="ci-s-accent" stroke-width="3.5" fill="none"/>
    <circle cx="170" cy="300" r="7" class="ci-f-deep"/>
    <g transform="translate(100 30)"><path d="M-14 0 h28 v6 h-28 Z M-10 6 C-22 14 -22 40 -10 48 H10 C22 40 22 14 10 6 Z" class="ci-f-accent" opacity=".95"/><path d="M0 48 v16" class="ci-s-accent" stroke-width="2"/></g>`,
};

/* ── Bali: candi bentar & bunga jepun ── */
const CANDI = 'M200 600 V40 H180 V62 H166 V100 H150 V140 H138 V190 H122 V250 H112 V320 H96 V400 H76 V470 H52 V540 H24 V600 Z';
const bali = {
  id: 'bali',
  name: 'Bali',
  desc: 'Candi bentar terbelah, bunga jepun',
  greeting: 'Om Swastyastu',
  sub: 'Upacara Pawiwahan',
  group: 'nusantara',
  mech: 'slide',
  layout: 'frame', frame: 'arch',
  theme: 'bali',
  pattern: 'patra',
  palette: { leaf: '#f3dfc2', deep: '#8f3a26', accent: 'primary', ink: '#fff1dc' },
  particles: ['frangipani', 'petal'],
  glyph: '<path d="M12 12c-1-3.4-.6-7.6 2.6-9 1.8 2.4.8 6.4-2.6 9Zm0 0c3.4-1 7.6-.6 9 2.6-2.4 1.8-6.4.8-9-2.6Zm0 0c1 3.4.6 7.6-2.6 9-1.8-2.4-.8-6.4 2.6-9Zm0 0c-3.4 1-7.6.6-9-2.6 2.4-1.8 6.4-.8 9 2.6Z"/><circle cx="12" cy="12" r="1.6"/>',
  emblem: () => `
    ${[0, 72, 144, 216, 288].map((r) => `<path class="ci-draw" transform="rotate(${r} 100 100)" d="M100 100 C80 76 82 34 104 22 C124 36 120 78 100 100 Z"/>`).join('')}
    <circle class="ci-draw" cx="100" cy="100" r="12"/>
    <circle class="ci-draw" cx="100" cy="100" r="92" opacity=".5"/>`,
  art: () => `
    <path d="${CANDI}" class="ci-f-deep"/>
    <path d="${CANDI}" class="ci-s-accent" stroke-width="2.5" fill="none"/>
    ${[62, 100, 140, 190, 250, 320, 400, 470, 540].map((y) => `<path d="M24 ${y + 4} H200" class="ci-s-ink" stroke-width="1" opacity=".35"/>`).join('')}
    ${[90, 170, 290, 380, 510].map((y, i) => `<g transform="translate(${178 - i * 14} ${y})"><path d="M0 0 c-5-6-4-14 2-16 c5 4 3 12-2 16Zm0 0 c6-5 14-4 16 2 c-4 5-12 3-16-2Z" class="ci-f-accent"/></g>`).join('')}
    <path d="M200 30 V40 H180" class="ci-s-accent" stroke-width="3" fill="none"/>`,
};

/* ── Minang: gonjong rumah gadang & songket ── */
const minang = {
  id: 'minang',
  name: 'Minang',
  desc: 'Atap gonjong, tirai songket emas',
  greeting: 'Baralek Gadang',
  sub: 'Adat Basandi Syarak',
  group: 'nusantara',
  mech: 'slide',
  layout: 'banners',
  theme: 'minang',
  pattern: 'songket',
  palette: { leaf: '#5a1114', deep: '#33090b', accent: 'primary', ink: '#f6e6c8' },
  particles: ['goldLeaf', 'jasmine'],
  glyph: '<path d="M1 9c3 4 5 5 7 5 2 0 3-3 4-9 1 6 2 9 4 9s4-1 7-5l-2 8H3L1 9Z"/><path d="M5 18h14v3H5z"/>',
  emblem: () => `
    <path class="ci-draw" d="M6 54 Q28 108 56 102 Q80 98 100 34 Q120 98 144 102 Q172 108 194 54 L178 122 H22 Z"/>
    <path class="ci-draw" d="M30 122 V168 H170 V122 M30 140 H170 M52 122 V168 M78 122 V168 M100 122 V168 M122 122 V168 M148 122 V168"/>
    <path class="ci-draw" d="M38 168 V190 M70 168 V190 M100 168 V190 M130 168 V190 M162 168 V190 M20 190 H180"/>`,
  art: () => `
    <rect x="0" y="0" width="200" height="600" class="ci-f-deep" opacity=".35"/>
    ${[110, 270, 430].map((y) => `<g transform="translate(0 ${y})">
      <path d="M0 0 H200 M0 70 H200" class="ci-s-accent" stroke-width="2"/>
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 30 + 2} 6 l13 29 l13 -29 M${i * 30 + 2} 64 l13 -29 l13 29" class="ci-s-accent" stroke-width="1.6" fill="none"/><path d="M${i * 30 + 15} 27 l5 8 -5 8 -5 -8Z" class="ci-f-accent"/>`).join('')}
    </g>`).join('')}
    ${tumpalEdge(178, 22, 18)}
    <path d="M200 0 Q150 26 132 0" class="ci-f-accent"/>`,
};

/* ── Batak: gorga merah-hitam-putih ── */
const batak = {
  id: 'batak',
  name: 'Batak',
  desc: 'Ukiran gorga & ulos, merah-hitam-putih',
  greeting: 'Horas!',
  sub: 'Pesta Unjuk · Dalihan Na Tolu',
  group: 'nusantara',
  mech: 'slide',
  layout: 'title',
  theme: 'batak',
  pattern: 'gorga',
  palette: { leaf: '#141111', deep: '#b3261e', accent: '#efe6d6', ink: '#f2ece4' },
  particles: ['diamond', 'dot'],
  glyph: '<path d="M2 12 7 7l5 5 5-5 5 5-5 5-5-5-5 5-5-5Z"/><circle cx="12" cy="12" r="1.7"/>',
  emblem: () => `
    <path class="ci-draw" d="M8 20 L44 92 H156 L192 20 Q100 70 8 20 Z"/>
    <path class="ci-draw" d="M44 92 L100 150 L156 92 M64 92 L100 130 L136 92"/>
    <path class="ci-draw" d="M56 150 H144 V188 H56 Z M76 150 V188 M100 150 V188 M124 150 V188"/>
    <path class="ci-draw" d="M100 104 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0"/>`,
  art: () => {
    const spiral = (x, y) => `<path d="M${x} ${y} m0 -3 a3 3 0 1 1 -3 3 a6 6 0 1 1 6 6 a9 9 0 1 1 -12 -9 a13 13 0 1 1 13 16" class="ci-s-ink" stroke-width="2.2" fill="none"/>`;
    return `
    <rect x="120" y="0" width="80" height="600" class="ci-f-deep"/>
    ${Array.from({ length: 15 }, (_, i) => `<path d="M120 ${i * 40} L160 ${i * 40 + 20} L120 ${i * 40 + 40} Z" class="ci-f-leaf"/><path d="M200 ${i * 40} L168 ${i * 40 + 20} L200 ${i * 40 + 40} Z" class="ci-f-accent" opacity=".9"/>`).join('')}
    <path d="M114 0 V600 M108 0 V600" class="ci-s-accent" stroke-width="2"/>
    ${[70, 190, 310, 430, 550].map((y, i) => spiral(60 + (i % 2) * 14, y)).join('')}
    ${[130, 250, 370, 490].map((y) => `<path d="M30 ${y} l30 -16 l30 16 l-30 16 Z" class="ci-s-deep" stroke-width="3" fill="none"/>`).join('')}`;
  },
};

/* ── Bugis: walasuji & lipa sabbe ── */
const bugis = {
  id: 'bugis',
  name: 'Bugis',
  desc: 'Walasuji anyaman, sarung sabbe sutra',
  greeting: 'Mappabotting',
  sub: 'Sipakatau · Sipakainge · Sipakalebbi',
  group: 'nusantara',
  mech: 'slide',
  layout: 'seal',
  theme: 'bugis',
  pattern: 'sabbe',
  palette: { leaf: '#7a2350', deep: '#561437', accent: 'primary', ink: '#fbe7f0' },
  particles: ['sparkle', 'petal'],
  glyph: '<path d="M12 2 22 12 12 22 2 12 12 2Zm0 4.2L6.2 12 12 17.8 17.8 12 12 6.2Z"/><path d="M12 9.5 14.5 12 12 14.5 9.5 12Z"/>',
  emblem: () => `
    <path class="ci-draw" d="M100 12 L188 100 L100 188 L12 100 Z"/>
    <path class="ci-draw" d="M100 40 L160 100 L100 160 L40 100 Z"/>
    <path class="ci-draw" d="M56 56 L144 144 M144 56 L56 144 M78 34 L166 122 M34 78 L122 166 M122 34 L34 122 M166 78 L78 166"/>
    <path class="ci-draw" d="M100 82 L118 100 L100 118 L82 100 Z"/>`,
  art: () => `
    ${Array.from({ length: 12 }, (_, i) => `<rect x="0" y="${i * 50}" width="200" height="22" class="ci-f-deep" opacity=".55"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 36}" y="0" width="12" height="600" class="ci-f-deep" opacity=".4"/>`).join('')}
    ${[100, 300, 500].map((y) => `<g transform="translate(150 ${y})"><path d="M0 -42 L42 0 L0 42 L-42 0 Z M0 -26 L26 0 L0 26 L-26 0 Z" class="ci-s-accent" stroke-width="2.5" fill="none"/><path d="M0 -8 L8 0 L0 8 L-8 0 Z" class="ci-f-accent"/></g>`).join('')}
    ${innerTrim(8)}`,
};

/* ── Modern Elegance: hitam, emas, garis art deco ── */
const elegance = {
  id: 'elegance',
  name: 'Modern Elegance',
  desc: 'Tirai hitam-emas, monogram, sinematik',
  greeting: 'The Wedding Of',
  sub: '',
  group: 'modern',
  mech: 'slide',
  layout: 'monogram',
  theme: 'modernElegance',
  pattern: 'damask',
  palette: { leaf: '#141312', deep: '#0b0a09', accent: 'primary', ink: '#efe6d6' },
  particles: ['sparkle', 'dot'],
  monogram: true,
  glyph: '<path d="M12 4 14 10 20 12 14 14 12 20 10 14 4 12 10 10Z"/>',
  emblem: () => `
    <circle class="ci-draw" cx="100" cy="100" r="90"/>
    <circle class="ci-draw" cx="100" cy="100" r="82" opacity=".6"/>
    <path class="ci-draw" d="M100 4 V24 M100 176 V196 M4 100 H24 M176 100 H196"/>`,
  art: () => `
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${30 + i * 18} 0 V600" class="ci-s-accent" stroke-width=".8" opacity="${0.1 + i * 0.05}"/>`).join('')}
    <path d="M200 90 A110 110 0 0 0 90 200 V600" class="ci-s-accent" stroke-width="2" fill="none"/>
    <path d="M200 120 A80 80 0 0 0 120 200 V600" class="ci-s-accent" stroke-width="1.2" fill="none" opacity=".7"/>
    <path d="M200 150 A50 50 0 0 0 150 200 V600" class="ci-s-accent" stroke-width=".8" fill="none" opacity=".5"/>
    ${innerTrim(3)}`,
};

/* ── Enchanted Garden: pepohonan cat air yang tersibak ── */
const leafPath = 'M0 0 C10 -12 30 -14 44 0 C30 14 10 12 0 0 Z';
const garden = {
  id: 'garden',
  name: 'Enchanted Garden',
  desc: 'Rimbun dedaunan tersibak, kunang-kunang',
  greeting: 'Welcome to Our Garden',
  sub: '',
  group: 'romantic',
  mech: 'sway',
  layout: 'center',
  theme: 'enchantedGarden',
  pattern: 'leaves',
  palette: { leaf: '#2f4a34', deep: '#1f3523', accent: '#e8d9a8', ink: '#f4f3e6' },
  particles: ['firefly', 'petal', 'butterfly'],
  monogram: true,
  glyph: '<path d="M12 21c0-6 1-11 7-16-1 6-3 9-7 11Zm0 0c0-5-1-8-6-12 .6 5 2.4 8 6 9Z"/>',
  emblem: () => {
    const ring = Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * 360;
      return `<path class="ci-draw" transform="rotate(${a} 100 100) translate(100 14) rotate(${i % 2 ? 30 : -30})" d="M0 0 C6 -8 18 -8 26 0 C18 8 6 8 0 0 Z"/>`;
    }).join('');
    return `<circle class="ci-draw" cx="100" cy="100" r="78" opacity=".6"/>${ring}`;
  },
  art: () => {
    // gugus daun dibangkitkan deterministik: rimbun di tepi dalam, menipis ke luar
    let out = '<path d="M30 600 C40 470 22 360 46 240 C60 170 52 90 70 0" class="ci-s-deep" stroke-width="16" fill="none" stroke-linecap="round"/>';
    for (let i = 0; i < 70; i++) {
      const y = (i * 53) % 600;
      const x = 70 + ((i * 37) % 130);
      const r = (i * 47) % 360;
      const s = 0.8 + ((i * 13) % 10) / 9;
      const cls = i % 3 === 0 ? 'ci-f-deep' : i % 3 === 1 ? 'ci-f-leaf' : 'ci-f-mid';
      out += `<path d="${leafPath}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" class="${cls}"/>`;
    }
    for (let i = 0; i < 9; i++) {
      const y = 40 + i * 64;
      const x = 150 + (i % 3) * 16;
      out += `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((r) => `<ellipse rx="4" ry="8" transform="rotate(${r}) translate(0 -7)" class="ci-f-accent"/>`).join('')}<circle r="3" class="ci-f-ink"/></g>`;
    }
    return out;
  },
};

const baseIntros = [jawa, sunda, tionghoa, bali, minang, batak, bugis, elegance, garden];

/** Urutan tampil: dikelompokkan per `group`, mengikuti urutan `introGroups`. */
export const introGroups = [
  { id: 'nusantara', name: 'Adat Nusantara' },
  { id: 'asia', name: 'Tionghoa & Asia' },
  { id: 'islami', name: 'Islami' },
  { id: 'modern', name: 'Modern & Elegan' },
  { id: 'romantic', name: 'Garden & Romantis' },
];
const all = [...baseIntros, ...moreIntros];
export const culturalIntros = introGroups.flatMap((g) => all.filter((c) => c.group === g.id));

/** Nama mekanisme & tata letak (ditampilkan di pemilih builder). */
export const introMechs = {
  slide: 'Daun tersibak', swing: 'Pintu 3D', drift: 'Awan berarak', sway: 'Rimbun tersibak',
  splitV: 'Belah atas-bawah', diagonal: 'Belah diagonal', quad: 'Empat penjuru', lift: 'Tirai naik',
  iris: 'Lingkaran terbuka', scroll: 'Gulungan', envelope: 'Amplop', blinds: 'Kerai berputar',
  mosaic: 'Mozaik', fan: 'Kipas', tunnel: 'Lorong cincin', countdown: 'Pita film',
};
export const introLayouts = {
  center: 'Lambang tengah', frame: 'Bingkai', banners: 'Spanduk tegak', title: 'Judul film', seal: 'Stempel', monogram: 'Monogram',
};
/** Kecepatan adegan (ms). */
export const introSpeeds = [
  { id: 'fast', name: 'Cepat', ms: 3400 },
  { id: 'normal', name: 'Normal', ms: 4600 },
  { id: 'slow', name: 'Lambat', ms: 6200 },
];
export const getCulturalIntro = (id) => culturalIntros.find((c) => c.id === id) ?? null;

/** Tema adat bawaan → budaya. Tema katalog bisa menentukan sendiri lewat `culture`. */
const BY_THEME = {
  jawa: 'jawa', sunda: 'sunda', tionghoa: 'tionghoa', bali: 'bali', minang: 'minang', batak: 'batak', bugis: 'bugis', garden: 'garden', betawi: 'betawi',
  islamiSyari: 'islamiArabesque',
};
/** Keluarga tema katalog (themesCatalog.js) → budaya. */
const BY_FAMILY = { chinese: 'tionghoa', jawa: 'jawa', garden: 'garden', elegant: 'elegance', asian: 'jepang', islami: 'islamiMihrab', modern: 'minimalLine' };

/**
 * Budaya bawaan sebuah tema: `theme.culture` → id tema adat → keluarga katalog →
 * tema pernikahan lain memakai Modern Elegance; tema non-pernikahan tanpa pembuka budaya.
 */
export function themeCulture(theme) {
  if (theme.culture) return theme.culture;
  if (BY_THEME[theme.id]) return BY_THEME[theme.id];
  // Tema contoh sebuah pembuka (field `theme`) otomatis memakai pembuka tersebut.
  const byDemo = culturalIntros.find((c) => c.theme === theme.id);
  if (byDemo) return byDemo.id;
  if (theme.family && BY_FAMILY[theme.family]) return BY_FAMILY[theme.family];
  if (theme.kind === 'greeting') return 'none';
  return theme.category === 'pernikahan' ? 'elegance' : 'none';
}
