/**
 * Bahan gambar pembuka budaya (data/culturalIntros.js):
 *   ART     generator ornamen panel kiri (viewBox 0 0 200 600, tepi dalam di x = 200; panel kanan = cerminan)
 *   EMBLEM  lambang tengah (viewBox 0 0 200 200), garis ber-class `ci-draw` agar tergambar perlahan
 *   GLYPH   ikon kecil pembatas section (viewBox 0 0 24 24, currentColor)
 * Class warna: ci-f-* (isi) / ci-s-* (garis) untuk leaf | deep | mid | accent | ink.
 */

/* ── util ── */
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
/** Pseudo-acak deterministik agar ornamen sama setiap kali dirender. */
const rnd = (i, salt = 1) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const innerTrim = (gap = 10) => `
  <rect x="${200 - gap}" y="0" width="${gap}" height="600" class="ci-f-accent" opacity=".9"/>
  <rect x="${200 - gap - 6}" y="0" width="1.5" height="600" class="ci-f-accent" opacity=".7"/>`;

export const tumpalEdge = (x = 176, w = 18, n = 20) =>
  range(n, (i) => {
    const h = 600 / n;
    const y = i * h;
    return `<path d="M${x + w} ${y} L${x} ${y + h / 2} L${x + w} ${y + h} Z" class="ci-f-accent" opacity=".85"/>`;
  });

const swirl = (x, cy, w = 120) =>
  `<path d="M${x} ${cy} C${x + w * 0.17} ${cy - 34} ${x + w * 0.42} ${cy - 34} ${x + w * 0.5} ${cy} C${x + w * 0.58} ${cy + 34} ${x + w * 0.83} ${cy + 34} ${x + w} ${cy}" class="ci-s-accent" stroke-width="2" fill="none"/>` +
  `<circle cx="${x + w * 0.25}" cy="${cy - 12}" r="5" class="ci-s-accent" stroke-width="1.6" fill="none"/><circle cx="${x + w * 0.75}" cy="${cy + 12}" r="5" class="ci-s-accent" stroke-width="1.6" fill="none"/>`;

const star8 = (cx, cy, r) =>
  `<path d="M${cx - r} ${cy - r} H${cx + r} V${cy + r} H${cx - r} Z" class="ci-s-accent" stroke-width="1.6" fill="none"/>` +
  `<path d="M${cx} ${cy - r * 1.41} L${cx + r * 1.41} ${cy} L${cx} ${cy + r * 1.41} L${cx - r * 1.41} ${cy} Z" class="ci-s-accent" stroke-width="1.6" fill="none"/>`;

const blossom = (x, y, r = 6, cls = 'ci-f-accent') =>
  `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle r="${r * 0.62}" transform="rotate(${a}) translate(0 -${r * 0.7})" class="${cls}"/>`).join('')}<circle r="${r * 0.35}" class="ci-f-deep"/></g>`;

/* ───────────────────────────── ART (panel kiri) ───────────────────────────── */
export const ART = {
  /** Pintu kayu berukir (gebyok / pintu Aceh). */
  gebyok: () => `
    <rect x="14" y="16" width="172" height="568" class="ci-f-deep"/>
    <rect x="14" y="16" width="172" height="568" class="ci-s-accent" stroke-width="4" fill="none"/>
    ${[[40, 150], [210, 180], [410, 150]].map(([y, h]) => `<rect x="30" y="${y}" width="140" height="${h}" class="ci-s-accent" stroke-width="2" fill="none"/><rect x="38" y="${y + 8}" width="124" height="${h - 16}" class="ci-s-accent" stroke-width=".8" fill="none" opacity=".6"/>${swirl(40, y + h / 2)}`).join('')}
    <circle cx="172" cy="300" r="13" class="ci-s-accent" stroke-width="3.5" fill="none"/><circle cx="172" cy="286" r="6" class="ci-f-accent"/>
    ${innerTrim(4)}`,

  /** Tirai beludru berlipit dengan juntai & rumbai. */
  curtain: () => `
    ${range(8, (i) => {
      const x = i * 25;
      return `<path d="M${x} 0 C${x + 7} 200 ${x - 6} 400 ${x + 2} 600 L${x + 13} 600 C${x + 6} 400 ${x + 19} 200 ${x + 12} 0 Z" class="ci-f-deep" opacity=".32"/>`;
    })}
    <path d="M0 0 H200 V36 C150 96 52 96 0 40 Z" class="ci-f-accent" opacity=".92"/>
    <path d="M0 50 C52 104 150 104 200 46" class="ci-s-accent" stroke-width="2" fill="none"/>
    <path d="M14 70 v34 M14 104 l-6 22 h12 Z" class="ci-s-accent" stroke-width="2" fill="none"/>
    ${range(25, (i) => `<path d="M${i * 8 + 2} 584 v14" class="ci-s-accent" stroke-width="2.4"/>`)}
    <rect x="0" y="578" width="200" height="6" class="ci-f-accent"/>`,

  /** Batang bambu (angklung / Sunda). */
  bamboo: () => `
    ${[24, 72, 120, 164].map((x, k) => `
      <rect x="${x}" y="0" width="24" height="600" class="ci-f-mid" opacity=".9"/>
      <rect x="${x}" y="0" width="24" height="600" class="ci-s-accent" stroke-width="1.2" fill="none" opacity=".6"/>
      ${range(9, (j) => `<path d="M${x - 2} ${j * 70 + k * 18} h28" class="ci-s-deep" stroke-width="3"/>`)}
      <path d="M${x + 24} ${120 + k * 90} c22 -10 34 -30 40 -50 c-18 8 -34 24 -40 50Z" class="ci-f-accent" opacity=".7"/>`).join('')}`,

  /** Gigi balang Betawi: deret segitiga tajam + pita. */
  gigiBalang: () => `
    ${range(10, (i) => `<rect x="0" y="${i * 60 + 22}" width="200" height="8" class="ci-f-accent" opacity=".25"/>`)}
    ${range(24, (i) => `<path d="M200 ${i * 25} L168 ${i * 25 + 12.5} L200 ${i * 25 + 25} Z" class="ci-f-accent"/><path d="M160 ${i * 25} L140 ${i * 25 + 12.5} L160 ${i * 25 + 25} Z" class="ci-f-deep" opacity=".8"/>`)}
    ${range(5, (i) => blossom(60, 70 + i * 120, 14))}`,

  /** Relief batu bertingkat (pura). */
  relief: () => `
    ${range(10, (i) => {
      const y = i * 60;
      return `<rect x="0" y="${y + 4}" width="200" height="52" class="ci-f-deep" opacity="${i % 2 ? 0.25 : 0.45}"/>
        ${range(6, (k) => `<path d="M${k * 34 + 4} ${y + 44} a14 14 0 0 1 28 0" class="ci-s-accent" stroke-width="1.6" fill="none" opacity=".75"/>`)}
        <path d="M0 ${y + 4} H200" class="ci-s-accent" stroke-width="1"/>`;
    })}
    ${innerTrim(6)}`,

  /** Rantai belah ketupat tenun ikat. */
  ikat: () => `
    ${[16, 28, 186].map((x) => `<rect x="${x}" y="0" width="5" height="600" class="ci-f-accent" opacity=".55"/>`).join('')}
    ${range(5, (i) => {
      const y = 60 + i * 120;
      return `<path d="M110 ${y - 56} L160 ${y} L110 ${y + 56} L60 ${y} Z" class="ci-f-deep" opacity=".8"/>
        <path d="M110 ${y - 56} L160 ${y} L110 ${y + 56} L60 ${y} Z M110 ${y - 34} L138 ${y} L110 ${y + 34} L82 ${y} Z" class="ci-s-accent" stroke-width="2" fill="none"/>
        <path d="M60 ${y} h-18 l-8 -10 M160 ${y} h18 l8 10 M110 ${y - 12} v24 M98 ${y} h24" class="ci-s-accent" stroke-width="2" fill="none"/>`;
    })}`,

  /** Ukiran spiral & lengkung (Karo / Dayak / Toraja). */
  carving: () => `
    ${range(8, (i) => {
      const y = 40 + i * 74;
      const x = i % 2 ? 130 : 70;
      return `<path d="M${x} ${y} m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a12 12 0 1 1 -16 -12 a17 17 0 1 1 17 21" class="ci-s-accent" stroke-width="2.4" fill="none"/>
        <path d="M${x + 22} ${y + 18} C${x + 50} ${y + 30} ${x + 40} ${y + 60} ${200 - x} ${y + 70}" class="ci-s-ink" stroke-width="1.6" fill="none" opacity=".55"/>`;
    })}
    ${range(30, (i) => `<path d="M200 ${i * 20} L186 ${i * 20 + 10} L200 ${i * 20 + 20}" class="ci-s-accent" stroke-width="2" fill="none"/>`)}`,

  /** Ombak seigaiha / laut. */
  waves: () => {
    let out = '';
    for (let row = 0; row < 18; row++) {
      const cy = 620 - row * 36;
      for (let col = -1; col < 4; col++) {
        const cx = col * 72 + (row % 2) * 36;
        out += `<path d="M${cx - 36} ${cy} a36 36 0 0 1 72 0 Z" class="${row % 3 === 0 ? 'ci-f-deep' : 'ci-f-leaf'}"/>`;
        out += `<path d="M${cx - 36} ${cy} a36 36 0 0 1 72 0 M${cx - 26} ${cy} a26 26 0 0 1 52 0 M${cx - 16} ${cy} a16 16 0 0 1 32 0" class="ci-s-accent" stroke-width="1.6" fill="none" opacity=".75"/>`;
      }
    }
    return out;
  },

  /** Pita songket emas berbelah ketupat. */
  songket: () => `
    ${[50, 190, 330, 470].map((y) => `
      <rect x="0" y="${y}" width="200" height="64" class="ci-f-accent" opacity=".16"/>
      <path d="M0 ${y} H200 M0 ${y + 64} H200" class="ci-s-accent" stroke-width="2"/>
      <path d="${range(9, (k) => `${k ? 'L' : 'M'}${k * 25} ${y + (k % 2 ? 10 : 54)} `)}" class="ci-s-accent" stroke-width="1.6" fill="none"/>
      ${range(8, (k) => `<path d="M${k * 25 + 12.5} ${y + 24} l6 8 -6 8 -6 -8Z" class="ci-f-accent"/>`)}`).join('')}
    ${tumpalEdge(182, 18, 24)}`,

  /** Tapis Lampung: lajur emas berperahu. */
  tapis: () => `
    ${range(12, (i) => `<rect x="0" y="${i * 50}" width="200" height="${i % 3 === 0 ? 14 : 3}" class="ci-f-accent" opacity="${i % 3 === 0 ? 0.8 : 0.5}"/>`)}
    ${range(4, (i) => {
      const y = 95 + i * 150;
      return `<path d="M30 ${y} Q100 ${y + 30} 170 ${y} L160 ${y + 12} Q100 ${y + 36} 40 ${y + 12} Z" class="ci-f-accent" opacity=".85"/><path d="M100 ${y - 4} v-40 M100 ${y - 44} l-26 34 h26 M100 ${y - 40} l22 30 h-22" class="ci-s-accent" stroke-width="1.8" fill="none"/>`;
    })}`,

  /** Ranting plum, mekar, dan awan ruyi. */
  plum: () => `
    <path d="M0 520 C60 470 80 400 140 380 C170 370 190 330 200 300 M80 430 C70 380 90 330 70 280 M140 380 C130 330 150 290 140 240" class="ci-s-deep" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${[[140, 380], [70, 282], [140, 242], [190, 318], [96, 410], [112, 340], [60, 470]].map(([x, y]) => blossom(x, y, 11)).join('')}
    ${[[40, 90], [130, 150]].map(([x, y]) => `<path d="M${x} ${y} c0 -16 22 -16 22 0 c10 -10 26 0 18 12 h-44 c-8 -10 2 -20 4 -12Z" class="ci-s-accent" stroke-width="1.8" fill="none"/>`).join('')}`,

  /** Gunung tinta & matahari merah (shan shui). */
  inkMountains: () => `
    <circle cx="200" cy="150" r="54" class="ci-f-accent" opacity=".9"/>
    ${[[330, 0.35], [400, 0.55], [470, 0.8]].map(([y, op]) => `<path d="M0 ${y} C40 ${y - 70} 70 ${y - 90} 110 ${y - 40} C140 ${y - 90} 180 ${y - 110} 200 ${y - 60} V600 H0 Z" class="ci-f-deep" opacity="${op}"/>`).join('')}
    ${range(5, (i) => `<path d="M${10 + i * 20} ${250 + i * 46} h${60 + i * 10}" class="ci-s-ink" stroke-width="1.2" opacity=".35"/>`)}`,

  /** Noren Jepang: lambang kamon di tengah (setengah lingkaran di tiap panel). */
  noren: () => `
    <rect x="0" y="0" width="200" height="40" class="ci-f-deep"/>
    <path d="M0 40 H200" class="ci-s-accent" stroke-width="2"/>
    <circle cx="200" cy="300" r="70" class="ci-s-ink" stroke-width="4" fill="none"/>
    <circle cx="200" cy="300" r="56" class="ci-s-ink" stroke-width="1.4" fill="none"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M200 300 L${200 + Math.cos((a * Math.PI) / 180) * 50} ${300 + Math.sin((a * Math.PI) / 180) * 50}" class="ci-s-ink" stroke-width="2"/>`).join('')}
    ${range(6, (i) => `<path d="M${20 + i * 26} 520 v60" class="ci-s-ink" stroke-width="1" opacity=".3"/>`)}`,

  /** Dancheong Korea: pita warna-warni & medali bunga. */
  dancheong: () => `
    ${[['ci-f-accent', 0], ['ci-f-ink', 14], ['ci-f-deep', 24], ['ci-f-accent', 586], ['ci-f-ink', 572], ['ci-f-deep', 560]].map(([c, y]) => `<rect x="0" y="${y}" width="200" height="12" class="${c}"/>`).join('')}
    ${[150, 300, 450].map((y) => `<circle cx="110" cy="${y}" r="40" class="ci-s-accent" stroke-width="3" fill="none"/>${blossom(110, y, 30, 'ci-f-ink')}<circle cx="110" cy="${y}" r="10" class="ci-f-accent"/>`).join('')}
    ${innerTrim(5)}`,

  /** Bintang delapan saling terhubung (geometri Islam). */
  geo: () => `
    ${range(6, (i) => star8(60, 50 + i * 100, 24) + star8(150, 100 + i * 100, 24))}
    ${range(6, (i) => `<path d="M60 ${84 + i * 100} L150 ${66 + i * 100}" class="ci-s-accent" stroke-width="1" opacity=".5"/>`)}
    ${innerTrim(5)}`,

  /** Lentera bergantung. */
  lanterns: () => `
    ${[[40, 180], [100, 300], [160, 140], [70, 420], [150, 480]].map(([x, y]) => `
      <path d="M${x} 0 V${y - 40}" class="ci-s-accent" stroke-width="1.2" opacity=".7"/>
      <path d="M${x - 8} ${y - 40} h16 l10 18 v36 l-10 18 h-16 l-10 -18 v-36 Z" class="ci-f-deep"/>
      <path d="M${x - 8} ${y - 40} h16 l10 18 v36 l-10 18 h-16 l-10 -18 v-36 Z M${x} ${y - 40} v72 M${x - 18} ${y - 4} h36" class="ci-s-accent" stroke-width="1.6" fill="none"/>
      <circle cx="${x}" cy="${y - 4}" r="6" class="ci-f-accent" opacity=".9"/>`).join('')}
    <path d="M178 40 a26 26 0 1 0 22 40 a20 20 0 1 1 -22 -40Z" class="ci-f-accent"/>`,

  /** Urat marmer & garis emas. */
  marble: () =>
    range(9, (i) => {
      const y = rnd(i) * 600;
      const gold = i % 4 === 0;
      return `<path d="M0 ${y} C${50 + rnd(i, 2) * 40} ${y - 60 + rnd(i, 3) * 120} ${110 + rnd(i, 4) * 40} ${y - 40 + rnd(i, 5) * 160} 200 ${y + 30 - rnd(i, 6) * 80}" class="${gold ? 'ci-s-accent' : 'ci-s-deep'}" stroke-width="${gold ? 1.8 : 0.6 + rnd(i, 7) * 1.6}" fill="none" opacity="${gold ? 0.9 : 0.22}"/>`;
    }) + innerTrim(3),

  /** Mawar berlapis di tepi dalam. */
  roses: () => {
    let out = '';
    for (let i = 0; i < 26; i++) {
      const x = 90 + rnd(i) * 110;
      const y = rnd(i, 2) * 600;
      out += `<path d="M0 0 C10 -12 30 -14 44 0 C30 14 10 12 0 0Z" transform="translate(${x - 30} ${y}) rotate(${rnd(i, 3) * 360})" class="${i % 2 ? 'ci-f-mid' : 'ci-f-deep'}"/>`;
    }
    for (let i = 0; i < 8; i++) {
      const x = 150 + (i % 2) * 30;
      const y = 40 + i * 74;
      const r = 20 + (i % 3) * 5;
      out += `<circle cx="${x}" cy="${y}" r="${r}" class="ci-f-accent"/><path d="M${x} ${y} m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a12 12 0 1 1 -16 -12 a${r - 4} ${r - 4} 0 1 1 ${r - 4} ${r - 2}" class="ci-s-deep" stroke-width="2" fill="none"/>`;
    }
    return out;
  },

  /** Langit berbintang & bulan sabit. */
  stars: () => `
    ${range(70, (i) => `<circle cx="${rnd(i) * 200}" cy="${rnd(i, 2) * 600}" r="${0.6 + rnd(i, 3) * 1.8}" class="ci-f-ink" opacity="${0.35 + rnd(i, 4) * 0.6}"/>`)}
    ${range(6, (i) => {
      const x = 20 + rnd(i, 5) * 170;
      const y = 40 + rnd(i, 6) * 520;
      return `<path d="M${x} ${y - 8} L${x + 2} ${y - 2} L${x + 8} ${y} L${x + 2} ${y + 2} L${x} ${y + 8} L${x - 2} ${y + 2} L${x - 8} ${y} L${x - 2} ${y - 2}Z" class="ci-f-accent"/>`;
    })}
    <path d="M150 70 a40 40 0 1 0 40 56 a32 32 0 1 1 -40 -56Z" class="ci-f-accent"/>
    <path d="M30 520 L80 470 L120 500 L170 440" class="ci-s-accent" stroke-width=".8" fill="none" opacity=".6"/>`,

  /** Lipatan amplop. */
  envelope: () => `
    <path d="M0 600 L200 330 M0 330 L0 600" class="ci-s-deep" stroke-width="2" opacity=".35" fill="none"/>
    <path d="M0 600 L200 330" class="ci-s-accent" stroke-width="1.2" opacity=".6" fill="none"/>
    ${range(14, (i) => `<circle cx="${14 + i * 14}" cy="590" r="2" class="ci-f-accent" opacity=".6"/>`)}`,
};

/* ───────────────────────────── EMBLEM ───────────────────────────── */
const d = (path, extra = '') => `<path class="ci-draw" d="${path}" ${extra}/>`;
const circle = (cx, cy, r, extra = '') => `<circle class="ci-draw" cx="${cx}" cy="${cy}" r="${r}" ${extra}/>`;
const glyphText = (ch, y = 128, size = 84) => `<text x="100" y="${y}" text-anchor="middle" class="ci-glyph-text" style="font-size:${size}px">${ch}</text>`;

export const EMBLEM = {
  keris: () =>
    d('M100 18 C112 34 96 50 108 66 C118 82 98 98 106 114 L104 146 H96 L94 114 C102 98 82 82 92 66 C104 50 88 34 100 18 Z') +
    d('M78 148 C90 138 110 138 122 148 Z') +
    d('M92 150 C84 164 90 178 100 188 C110 178 116 164 108 150'),
  kawung: () => [0, 90, 180, 270].map((a) => `<ellipse class="ci-draw" cx="100" cy="58" rx="22" ry="38" transform="rotate(${a} 100 100)"/>`).join('') + circle(100, 100, 8) + circle(100, 100, 92, 'opacity=".5"'),
  gong: () =>
    circle(100, 108, 72) + circle(100, 108, 56) + circle(100, 108, 22) + circle(100, 108, 10) + d('M40 18 L70 44 M160 18 L130 44 M30 18 H170'),
  kujang: () =>
    d('M100 188 V150 M84 150 H116') +
    d('M100 150 C70 120 64 80 84 40 C90 28 100 20 114 14 C104 34 108 48 122 56 C112 62 110 74 118 84 C104 92 104 112 112 128 C108 136 104 144 100 150 Z') +
    circle(92, 62, 4) + circle(88, 82, 4) + circle(90, 102, 4),
  angklung: () =>
    d('M40 36 V176 M160 36 V176 M30 60 H170 M30 150 H170 M50 176 H150') +
    d('M66 70 h20 v80 h-20 Z M66 70 l10 -16 l10 16') +
    d('M114 48 h20 v102 h-20 Z M114 48 l10 -16 l10 16'),
  gigiBalang: () =>
    d('M24 96 Q100 24 176 96') +
    d('M20 120 H180 M20 146 H180') +
    d(range(8, (i) => `M${20 + i * 20} 120 l10 -18 l10 18 `)) +
    d(range(8, (i) => `M${20 + i * 20} 146 l10 18 l10 -18 `)) +
    circle(100, 74, 10),
  meru: () =>
    range(5, (k) => {
      const y = 36 + k * 24;
      const w = 44 + k * 26;
      return d(`M${100 - w / 2} ${y + 18} L${100 - w / 2 + 10} ${y} H${100 + w / 2 - 10} L${100 + w / 2} ${y + 18} Z`);
    }) + d('M100 36 V14 M56 168 H144 V186 H56 Z M78 156 V168 M122 156 V168'),
  canang: () =>
    d('M100 24 L176 100 L100 176 L24 100 Z') + d('M100 46 L154 100 L100 154 L46 100 Z') +
    [[100, 62], [138, 100], [100, 138], [62, 100]].map(([x, y]) => range(5, (i) => `<ellipse class="ci-draw" cx="${x}" cy="${y - 9}" rx="5" ry="9" transform="rotate(${i * 72} ${x} ${y})"/>`)).join('') +
    circle(100, 100, 12),
  lumbung: () =>
    d('M36 112 C36 52 78 22 100 22 C122 22 164 52 164 112 Z') + d('M54 96 C60 60 84 40 100 40') +
    d('M44 122 H156 M52 112 V122 M148 112 V122') + d('M62 122 V184 M100 122 V184 M138 122 V184 M40 150 H160 M30 184 H170'),
  suntiang: () =>
    range(11, (i) => {
      const a = ((-150 + i * 12) * Math.PI) / 180;
      const x = 100 + Math.cos(a) * 82;
      const y = 150 + Math.sin(a) * 82;
      return d(`M100 150 L${x.toFixed(1)} ${y.toFixed(1)}`) + circle(x.toFixed(1), y.toFixed(1), 6);
    }) + d('M30 150 Q100 172 170 150 M36 166 Q100 188 164 166'),
  taganing: () =>
    range(5, (i) => {
      const x = 32 + i * 34;
      return `<ellipse class="ci-draw" cx="${x}" cy="${70 + (i % 2) * 14}" rx="15" ry="6"/>` + d(`M${x - 15} ${70 + (i % 2) * 14} V${130} M${x + 15} ${70 + (i % 2) * 14} V130`);
    }) + d('M14 130 H186 M24 130 L34 170 M176 130 L166 170 M28 170 H172') + d('M60 30 L84 56 M140 30 L116 56'),
  karo: () =>
    d('M86 52 C70 52 40 40 26 14 C46 30 66 34 84 34') + d('M114 52 C130 52 160 40 174 14 C154 30 134 34 116 34') +
    d('M84 34 Q100 26 116 34 L112 84 Q100 100 88 84 Z') + circle(94, 56, 3) + circle(106, 56, 3) +
    d('M24 136 L100 106 L176 136 M36 164 L100 134 L164 164 M50 186 H150'),
  phinisi: () =>
    d('M28 142 Q100 172 172 142 L160 128 H40 Z') + d('M78 128 V24 M122 128 V34') +
    d('M78 30 L46 110 H78 M122 40 L154 110 H122 M78 34 L118 100') + d('M18 172 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0'),
  tongkonan: () =>
    d('M8 64 Q100 112 192 64 L172 94 Q100 126 28 94 Z') + d('M52 104 V150 H148 V104') +
    d('M88 116 h24 v16 h-24 Z M82 116 c-6 -8 -6 -14 0 -18 M118 116 c6 -8 6 -14 0 -18') + d('M62 150 V186 M100 150 V186 M138 150 V186 M40 186 H160'),
  enggang: () =>
    d('M34 112 C54 72 108 60 150 78 C170 88 182 102 192 120 C160 112 130 110 110 116 C90 122 68 130 48 128 Z') +
    d('M68 90 C88 62 130 58 150 78') + circle(76, 110, 6) +
    d('M48 128 C36 150 38 170 46 188 M62 130 C56 152 58 170 66 186 M78 128 C76 150 80 168 88 182'),
  rencong: () =>
    d('M96 78 H112 L109 120 C107 150 103 170 100 190 C98 168 96 140 96 78 Z') +
    d('M96 78 C92 58 76 44 54 44 C48 48 50 58 58 60 C76 60 86 70 90 78') + d('M92 78 H118'),
  tepakSirih: () =>
    d('M40 104 H160 V164 H40 Z M30 104 L50 76 H150 L170 104') +
    d('M54 116 h28 v36 h-28 Z M86 116 h28 v36 h-28 Z M118 116 h28 v36 h-28 Z') +
    d('M100 72 C78 52 84 26 100 38 C116 26 122 52 100 72 Z M100 72 V44'),
  limas: () =>
    d('M100 24 L180 84 H20 Z') + d('M40 84 V106 H160 V84') + d('M30 106 H170 L160 128 H40 Z') +
    d('M52 128 V180 M148 128 V180 M100 128 V180 M28 180 H172') + d('M100 24 V10 M60 54 l-8 -10 M140 54 l8 -10'),
  sigerLampung: () =>
    d('M20 140 L30 70 L45 120 L60 50 L75 115 L88 36 L100 110 L112 36 L125 115 L140 50 L155 120 L170 70 L180 140 Z') +
    d('M20 140 H180 M26 158 H174') + [[30, 70], [60, 50], [88, 36], [112, 36], [140, 50], [170, 70]].map(([x, y]) => circle(x, y - 6, 5)).join(''),
  tifa: () =>
    d('M70 28 H130 L116 92 L132 172 H68 L84 92 Z') + `<ellipse class="ci-draw" cx="100" cy="28" rx="30" ry="7"/>` +
    d('M84 120 L116 150 M116 120 L84 150 M88 56 L112 56 M90 72 L110 72') + d('M118 92 C152 80 152 124 124 120'),
  cengkih: () =>
    d('M100 154 V80 M100 80 L82 52 L100 36 L118 52 Z') + d('M86 66 L64 62 M114 66 L136 62 M100 110 L78 96 M100 126 L124 110') +
    circle(100, 30, 6) + d('M24 176 q19 -14 38 0 t38 0 t38 0 t38 0'),
  sasando: () =>
    d('M100 34 V184') + d('M28 120 Q100 4 172 120 Q100 150 28 120 Z') +
    d('M56 118 L100 174 M78 104 L100 174 M122 104 L100 174 M144 118 L100 174') + circle(100, 184, 6),
  fan: () =>
    d('M100 172 L22 94 A110 110 0 0 1 178 94 Z') + d('M58 130 A52 52 0 0 1 142 130') +
    range(9, (i) => {
      const a = ((-135 + i * 11.25) * Math.PI) / 180;
      return d(`M100 172 L${(100 + Math.cos(a) * 110).toFixed(1)} ${(172 + Math.sin(a) * 110).toFixed(1)}`);
    }) + circle(100, 172, 7),
  moonGate: () =>
    circle(100, 100, 84) + circle(100, 100, 72) + d('M16 168 H184') +
    d('M30 66 C60 76 86 52 116 62 C138 70 150 58 166 44') + [[60, 70], [100, 58], [140, 64], [164, 46]].map(([x, y]) => circle(x, y, 6)).join(''),
  charSeal: (ch) => () => d('M30 30 H170 V170 H30 Z') + d('M40 40 H160 V160 H40 Z') + glyphText(ch, 132, 92),
  charRound: (ch) => () => circle(100, 100, 86) + circle(100, 100, 74) + glyphText(ch, 130, 88),
  ruyiRing: () =>
    circle(100, 100, 82) + circle(100, 100, 60) +
    [0, 90, 180, 270].map((a) => `<path class="ci-draw" transform="rotate(${a} 100 100)" d="M88 18 c0 -14 24 -14 24 0 c10 -8 22 2 14 12 h-52 c-8 -10 4 -20 14 -12"/>`).join('') +
    d('M70 100 C70 80 90 76 100 90 C110 76 130 80 130 100 C130 118 100 134 100 134 C100 134 70 118 70 100 Z'),
  ducks: () =>
    d('M24 128 C30 98 66 94 84 112 C86 92 98 82 110 86 C102 92 102 102 106 106 L88 132 C64 142 34 142 24 128 Z') +
    `<g transform="translate(200 0) scale(-1 1)">${d('M24 140 C30 112 62 108 78 124 C80 106 90 98 100 100 C94 106 94 114 96 118 L82 142 C60 152 34 152 24 140 Z')}</g>` +
    d('M40 168 H160') + circle(100, 56, 10),
  sakura: () =>
    range(5, (i) => `<path class="ci-draw" transform="rotate(${i * 72} 100 100)" d="M100 100 C78 80 80 42 94 30 L100 40 L106 30 C120 42 122 80 100 100 Z"/>`) +
    circle(100, 100, 10) + range(5, (i) => `<path class="ci-draw" transform="rotate(${i * 72 + 36} 100 100)" d="M100 90 V70"/>`),
  star8: () =>
    d('M40 40 H160 V160 H40 Z') + d('M100 15 L185 100 L100 185 L15 100 Z') + circle(100, 100, 40) + circle(100, 100, 24) + d('M100 60 V140 M60 100 H140'),
  lantern: () =>
    d('M100 6 V28') + d('M86 28 h28 l14 22 v74 l-14 22 h-28 l-14 -22 v-74 Z') +
    d('M86 28 l-14 22 h56 l-14 -22 M72 124 h56') + d('M100 50 v74 M86 50 v74 M114 50 v74') +
    d('M90 146 h20 l-4 18 h-12 Z M100 164 v22') + d('M128 40 a16 16 0 1 0 14 22 a12 12 0 1 1 -14 -22 Z'),
  rubElHizb: () =>
    d('M45 45 H155 V155 H45 Z') + d('M100 22 L178 100 L100 178 L22 100 Z') +
    d('M64 64 H136 V136 H64 Z') + d('M100 49 L151 100 L100 151 L49 100 Z') + circle(100, 100, 18),
  crescent: () =>
    d('M128 22 A80 80 0 1 0 178 150 A64 64 0 1 1 128 22 Z') +
    d('M150 60 L154 70 L164 72 L156 78 L158 88 L150 82 L142 88 L144 78 L136 72 L146 70 Z') + circle(170, 112, 3),
  waxSeal: () =>
    d(range(24, (i) => {
      const a = (i / 24) * Math.PI * 2;
      const r = i % 2 ? 84 : 92;
      return `${i ? 'L' : 'M'}${(100 + Math.cos(a) * r).toFixed(1)} ${(100 + Math.sin(a) * r).toFixed(1)} `;
    }) + 'Z') + circle(100, 100, 64) + circle(100, 100, 56, 'opacity=".6"'),
  sunburst: () =>
    d('M20 170 A80 80 0 0 1 180 170 Z') + d('M50 170 A50 50 0 0 1 150 170') + d('M76 170 A24 24 0 0 1 124 170') +
    range(9, (i) => {
      const a = ((-180 + 22.5 * i) * Math.PI) / 180;
      return d(`M${(100 + Math.cos(a) * 50).toFixed(1)} ${(170 + Math.sin(a) * 50).toFixed(1)} L${(100 + Math.cos(a) * 80).toFixed(1)} ${(170 + Math.sin(a) * 80).toFixed(1)}`);
    }) + d('M100 18 V60 M90 30 L100 18 L110 30'),
  glasses: () =>
    d('M58 40 L78 40 L84 96 C84 108 78 114 70 116 V166 M54 168 H88') + d('M58 40 C54 70 56 100 70 116') +
    d('M142 40 L122 40 L116 96 C116 108 122 114 130 116 V166 M146 168 H112') + d('M142 40 C146 70 144 100 130 116') +
    d('M100 26 V10 M88 30 L78 18 M112 30 L122 18') + circle(66, 70, 3) + circle(134, 84, 3),
  rings: () => circle(76, 116, 44) + circle(124, 116, 44) + d('M124 72 L112 56 L124 40 L136 56 Z M112 56 H136'),
  heartLine: () =>
    d('M100 166 C42 120 20 92 38 62 C56 36 88 44 100 68 C112 44 144 36 162 62 C180 92 158 120 100 166 Z') + d('M10 120 H60 M140 120 H190', 'opacity=".6"'),
  rose: () =>
    d('M100 100 m0 -6 a6 6 0 1 1 -6 6 a12 12 0 1 1 12 12 a18 18 0 1 1 -24 -18 a26 26 0 1 1 26 32 a34 34 0 1 1 -42 -30') +
    d('M100 150 V188 M100 166 C80 160 66 170 60 184 C80 186 92 178 100 166 M100 174 C118 166 132 172 140 184 C122 188 108 184 100 174'),
  constellation: () =>
    d('M30 150 L64 96 L108 120 L140 60 L178 84') +
    [[30, 150], [64, 96], [108, 120], [140, 60], [178, 84]].map(([x, y]) => circle(x, y, 5)).join('') +
    d('M70 40 a24 24 0 1 0 26 32 a18 18 0 1 1 -26 -32 Z'),
  shell: () =>
    d('M100 178 L26 82 C40 40 74 20 100 20 C126 20 160 40 174 82 Z') +
    range(7, (i) => d(`M100 178 L${38 + i * 20.6} ${i === 0 || i === 6 ? 82 : 40 - Math.sin((i / 6) * Math.PI) * 14}`)) +
    d('M84 178 H116 L108 190 H92 Z'),
  filmReel: () => circle(100, 100, 84) + circle(100, 100, 16) + [0, 72, 144, 216, 288].map((a) => `<circle class="ci-draw" cx="100" cy="48" r="20" transform="rotate(${a} 100 100)"/>`).join(''),
};

/* ───────────────────────────── GLYPH ───────────────────────────── */
export const GLYPH = {
  kawung: '<path d="M12 2c3 4 6 8 6 12a6 6 0 0 1-12 0c0-4 3-8 6-12Zm0 4c-1.6 2.4-3 4.9-3 7.5a3 3 0 0 0 6 0C15 10.9 13.6 8.4 12 6Z"/><circle cx="12" cy="20.5" r="1.2"/>',
  four: '<ellipse cx="12" cy="6.5" rx="2.6" ry="4.5"/><ellipse cx="12" cy="17.5" rx="2.6" ry="4.5"/><ellipse cx="6.5" cy="12" rx="4.5" ry="2.6"/><ellipse cx="17.5" cy="12" rx="4.5" ry="2.6"/>',
  cloud: '<path d="M2 15c0-2.6 2-4 3.9-3.4C6.6 8.4 10 7.6 11.4 10c1.3-2.6 5.4-2 5.6 1 2-.6 4.4.8 4 3.4 0 1.4-19 1.4-19 .6Z"/>',
  flower: '<path d="M12 12c-1-3.4-.6-7.6 2.6-9 1.8 2.4.8 6.4-2.6 9Zm0 0c3.4-1 7.6-.6 9 2.6-2.4 1.8-6.4.8-9-2.6Zm0 0c1 3.4.6 7.6-2.6 9-1.8-2.4-.8-6.4 2.6-9Zm0 0c-3.4 1-7.6.6-9-2.6 2.4-1.8 6.4-.8 9 2.6Z"/><circle cx="12" cy="12" r="1.6"/>',
  gonjong: '<path d="M1 9c3 4 5 5 7 5 2 0 3-3 4-9 1 6 2 9 4 9s4-1 7-5l-2 8H3L1 9Z"/><path d="M5 18h14v3H5z"/>',
  diamond: '<path d="M2 12 7 7l5 5 5-5 5 5-5 5-5-5-5 5-5-5Z"/><circle cx="12" cy="12" r="1.7"/>',
  walasuji: '<path d="M12 2 22 12 12 22 2 12 12 2Zm0 4.2L6.2 12 12 17.8 17.8 12 12 6.2Z"/><path d="M12 9.5 14.5 12 12 14.5 9.5 12Z"/>',
  star4: '<path d="M12 4 14 10 20 12 14 14 12 20 10 14 4 12 10 10Z"/>',
  leaf: '<path d="M12 21c0-6 1-11 7-16-1 6-3 9-7 11Zm0 0c0-5-1-8-6-12 .6 5 2.4 8 6 9Z"/>',
  ruyi: '<path d="M12 3a4 4 0 0 1 3.9 3.1A4 4 0 0 1 20 10a4 4 0 0 1-3 3.9A4 4 0 0 1 12 21a4 4 0 0 1-5-7.1A4 4 0 0 1 4 10a4 4 0 0 1 4.1-3.9A4 4 0 0 1 12 3Zm0 6.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z"/>',
  star8: '<path d="M12 2l2.6 4.2L19 4.9l-1.3 4.5L22 12l-4.3 2.6L19 19.1l-4.4-1.3L12 22l-2.6-4.2L5 19.1l1.3-4.5L2 12l4.3-2.6L5 4.9l4.4 1.3Z"/>',
  crescent: '<path d="M15 3a9 9 0 1 0 6 13A7.5 7.5 0 1 1 15 3Z"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  wave: '<path d="M2 15c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3v2c-2.5 0-2.5-3-5-3s-2.5 3-5 3-2.5-3-5-3-2.5 3-5 3Z"/><path d="M6 9a6 6 0 0 1 12 0h-2a4 4 0 0 0-8 0Z"/>',
  sakura: '<path d="M12 11c-2-2-2.4-5.4-.6-7.6l.6 1 .6-1C14.4 5.6 14 9 12 11Zm1 .7c2.6-1.1 6-.5 7.4 1.8l-1.1.2.7.9c-2.5 1.2-5.6.1-7-2.9Zm-.3 1.3c.6 2.8-.7 6-3.3 7l.1-1.2-1 .4c-.6-2.7 1.3-5.4 4.2-6.2Zm-1.6-.2c-2.9.4-5.8-1.2-6.4-4l1.1.3-.4-1c2.6-.8 5.3.9 5.7 4.7Z"/>',
  tumpal: '<path d="M3 20 12 4l9 16Zm9-10-4 7h8Z"/>',
  spiral: '<path d="M12 12m0-1.5a1.5 1.5 0 1 1-1.5 1.5 3 3 0 1 1 3 3 4.5 4.5 0 1 1-6-4.2 6.5 6.5 0 1 1 6.5 8.7" fill="none" stroke="currentColor" stroke-width="2"/>',
  ring: '<circle cx="9" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="15" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 2l2 2.5L15 7l-2-2.5Z"/>',
};
