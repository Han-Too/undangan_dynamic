/**
 * Bingkai foto profil: bentuk × border × hiasan. Ketiganya bebas dikombinasikan dan
 * warnanya selalu dari CSS variable tema, jadi serasi di tema apa pun.
 * 'theme' = ikuti bawaan tema (`theme.photo`, lihat themes.js).
 *
 *  photoShapes   radius  → bentuk lewat border-radius (paling tajam)
 *                mask    → path SVG 100×100 yang direntangkan ke kotak foto
 *                ratio   lebar / tinggi · width  lebar maksimum (% kolom)
 *  photoBorders  layers  maks. 3 lapis cincin dari luar ke dalam { pad px, bg CSS }
 *                shadow / glow / offset → efek tambahan
 *  photoDecors   items   [bentuk partikel (fx/shapes.js), x%, y%, ukuran px, rotasi]
 *                special → hiasan CSS khusus (orbit, blob, siku, sinar, lembaran)
 */

const svgMask = (d) =>
  `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='${d}'/></svg>`)}")`;

const f = (n) => +n.toFixed(2);

/** Lingkaran bergerigi (bentuk bunga). */
function scallop(n = 14, R = 41) {
  const pt = (i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return `${f(50 + R * Math.cos(a))} ${f(50 + R * Math.sin(a))}`;
  };
  const r = f(R * Math.sin(Math.PI / n) * 1.04);
  let d = `M${pt(0)}`;
  for (let i = 1; i <= n; i++) d += `A${r} ${r} 0 0 1 ${pt(i % n)}`;
  return `${d}Z`;
}

/** Persegi dengan tepi bergerigi seperti perangko. */
function stamp(n = 8, m = 3) {
  const L = (100 - 2 * m) / n;
  const r = f(L * 0.3);
  const corners = [[m, m], [100 - m, m], [100 - m, 100 - m], [m, 100 - m]];
  let d = `M${m} ${m}`;
  corners.forEach(([x0, y0], k) => {
    const [x1, y1] = corners[(k + 1) % 4];
    const dx = (x1 - x0) / n;
    const dy = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const sx = x0 + dx * i;
      const sy = y0 + dy * i;
      // Takik setengah lingkaran (r = 0.3 L) di tengah tiap segmen, melengkung ke dalam.
      d += `L${f(sx + dx * 0.2)} ${f(sy + dy * 0.2)}A${r} ${r} 0 0 0 ${f(sx + dx * 0.8)} ${f(sy + dy * 0.8)}`;
    }
    d += `L${x1} ${y1}`;
  });
  return `${d}Z`;
}

/** Bintang n sudut. */
function star(n = 5, outer = 50, inner = 30) {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    return `${f(50 + r * Math.cos(a))} ${f(52 + r * Math.sin(a))}`;
  });
  return `M${pts.join('L')}Z`;
}

export const photoShapes = [
  { id: 'theme', name: 'Ikuti tema' },
  { id: 'arch', name: 'Lengkung', radius: '999px 999px 18px 18px', ratio: 4 / 5 },
  { id: 'oval', name: 'Oval', radius: '50%', ratio: 4 / 5, width: 66 },
  { id: 'circle', name: 'Bundar', radius: '50%', ratio: 1, width: 66 },
  { id: 'square', name: 'Kotak', radius: '3px', ratio: 1, width: 66 },
  { id: 'rounded', name: 'Kotak tumpul', radius: '22%', ratio: 1, width: 66 },
  { id: 'rect', name: 'Portrait', radius: 'calc(var(--radius) * .8)', ratio: 4 / 5 },
  { id: 'heart', name: 'Love', mask: svgMask('M50 95C22 76 2 58 2 33 2 15 15 4 29 4c9 0 16 4 21 12C55 8 62 4 71 4c14 0 27 11 27 29 0 25-20 43-48 62z'), ratio: 1.06, width: 74 },
  { id: 'scallop', name: 'Bunga', mask: svgMask(scallop()), ratio: 1, width: 70 },
  { id: 'star', name: 'Bintang', mask: svgMask(star()), ratio: 1, width: 76 },
  { id: 'hexagon', name: 'Heksagon', mask: svgMask('M25 2h50l24 48-24 48H25L1 50z'), ratio: 1.08, width: 70 },
  { id: 'octagon', name: 'Oktagon', mask: svgMask('M30 0H70L100 30V70L70 100H30L0 70V30Z') },
  { id: 'diamond', name: 'Belah ketupat', mask: svgMask('M50 0L100 50 50 100 0 50z'), ratio: 1, width: 76 },
  { id: 'dome', name: 'Kubah', mask: svgMask('M2 100V44Q2 24 26 14Q44 7 50 0Q56 7 74 14Q98 24 98 44V100Z'), ratio: 4 / 5 },
  { id: 'leaf', name: 'Daun', radius: '0 50%', ratio: 1, width: 66 },
  { id: 'blob', name: 'Organik', mask: svgMask('M53 2c21 1 39 13 44 33 6 22-4 44-22 56-17 10-40 11-56-1C4 79-2 58 3 39 8 17 31 1 53 2z'), ratio: 1, width: 70 },
  { id: 'stamp', name: 'Perangko', mask: svgMask(stamp()), ratio: 4 / 5 },
  { id: 'ticket', name: 'Tiket', mask: svgMask('M9 0H91A9 9 0 0 0 100 9V41A9 9 0 0 0 100 59V91A9 9 0 0 0 91 100H9A9 9 0 0 0 0 91V59A9 9 0 0 0 0 41V9A9 9 0 0 0 9 0Z'), ratio: 4 / 5 },
  { id: 'landscape', name: 'Lanskap', radius: 'calc(var(--radius) * .8)', ratio: 4 / 3, width: 88 },
  { id: 'pill', name: 'Kapsul', radius: '999px', ratio: 3 / 5, width: 54 },
  { id: 'archDown', name: 'Lengkung bawah', radius: '18px 18px 999px 999px', ratio: 4 / 5 },
  { id: 'egg', name: 'Telur', radius: '50% 50% 50% 50% / 60% 60% 40% 40%', ratio: 4 / 5, width: 66 },
  { id: 'leafLeft', name: 'Daun kiri', radius: '50% 0', ratio: 1, width: 66 },
  { id: 'drop', name: 'Tetes', radius: '50% 0 50% 50%', ratio: 1, width: 66 },
  { id: 'clover', name: 'Semanggi', mask: svgMask('M50 13A27 27 0 1 1 87 50A27 27 0 1 1 50 87A27 27 0 1 1 13 50A27 27 0 1 1 50 13Z'), ratio: 1, width: 72 },
  { id: 'mihrab', name: 'Mihrab', mask: svgMask('M2 100V48C2 36 10 34 12 28 14 20 24 20 30 14 38 8 46 8 50 0 54 8 62 8 70 14 76 20 86 20 88 28 90 34 98 36 98 48V100Z'), ratio: 3 / 4, width: 68 },
  { id: 'gunungan', name: 'Gunungan', mask: svgMask('M50 0C56 16 96 42 96 74 96 86 88 92 78 92V100H22V92C12 92 4 86 4 74 4 42 44 16 50 0Z'), ratio: 3 / 4, width: 72 },
  { id: 'fan', name: 'Kipas', mask: svgMask('M0 34C28 2 72 2 100 34L72 96C60 86 40 86 28 96Z'), ratio: 1.2, width: 84 },
  { id: 'shield', name: 'Perisai', mask: svgMask('M50 0C62 8 80 10 98 8V52C98 76 76 92 50 100 24 92 2 76 2 52V8C20 10 38 8 50 0Z'), ratio: 5 / 6, width: 68 },
  { id: 'plaque', name: 'Plakat', mask: svgMask('M14 0H86A14 14 0 0 0 100 14V86A14 14 0 0 0 86 100H14A14 14 0 0 0 0 86V14A14 14 0 0 0 14 0Z'), ratio: 4 / 5 },
  { id: 'sunburst', name: 'Matahari', mask: svgMask(star(20, 48, 42)), ratio: 1, width: 74 },
  { id: 'cloud', name: 'Awan', mask: svgMask('M24 92C8 92 0 80 0 68 0 54 10 46 20 45 20 22 36 8 54 8 72 8 84 20 86 38 96 42 100 52 100 64 100 80 90 92 76 92Z'), ratio: 1.2, width: 84 },
  { id: 'slant', name: 'Jajar genjang', mask: svgMask('M18 0H100L82 100H0Z'), ratio: 1, width: 76 },
];

const GOLD = 'linear-gradient(135deg, var(--c-primary), color-mix(in srgb, var(--c-primary) 45%, var(--c-bg)), var(--c-primary))';
const P = 'var(--c-primary)';
const BG = 'var(--c-bg)';
const WASH = `color-mix(in srgb, ${P} 50%, transparent)`;
/** Motif batik kawung: empat kelopak di tiap ubin 14px. */
const KAWUNG = [['3px 5px', '50% 0'], ['3px 5px', '50% 100%'], ['5px 3px', '0 50%'], ['5px 3px', '100% 50%']]
  .map(([size, at]) => `radial-gradient(ellipse ${size} at ${at}, ${P} 95%, transparent) 0 0 / 14px 14px`)
  .join(', ');

export const photoBorders = [
  { id: 'theme', name: 'Ikuti tema' },
  { id: 'none', name: 'Tanpa border', layers: [] },
  { id: 'thin', name: 'Garis tipis', layers: [{ pad: 2, bg: P }] },
  { id: 'ring', name: 'Gradasi emas', layers: [{ pad: 4, bg: GOLD }], shadow: true },
  { id: 'thick', name: 'Tebal', layers: [{ pad: 9, bg: GOLD }], shadow: true },
  { id: 'double', name: 'Ganda', layers: [{ pad: 2, bg: P }, { pad: 5, bg: BG }] },
  { id: 'tiered', name: 'Bertingkat', layers: [{ pad: 5, bg: GOLD }, { pad: 4, bg: BG }, { pad: 2, bg: P }], shadow: true },
  { id: 'duo', name: 'Dua warna', layers: [{ pad: 5, bg: 'linear-gradient(135deg, var(--c-primary), var(--c-secondary))' }], shadow: true },
  { id: 'rainbow', name: 'Pelangi', layers: [{ pad: 5, bg: 'conic-gradient(from 30deg, #ff8fa3, #ffc76e, #9be27d, #6fc8ff, #b99bff, #ff8fa3)' }, { pad: 3, bg: '#fff' }] },
  { id: 'dashed', name: 'Putus-putus', layers: [{ pad: 3, bg: `repeating-conic-gradient(${P} 0 5deg, transparent 5deg 11deg)` }, { pad: 4, bg: BG }] },
  { id: 'white', name: 'Foto cetak', layers: [{ pad: 10, bg: '#fff' }], shadow: true },
  { id: 'mat', name: 'Passe-partout', layers: [{ pad: 2, bg: P }, { pad: 10, bg: 'var(--c-surface)' }, { pad: 1, bg: P }], shadow: true },
  { id: 'glow', name: 'Bercahaya', layers: [{ pad: 3, bg: P }], glow: 'var(--c-primary)' },
  { id: 'neon', name: 'Neon', layers: [{ pad: 2, bg: 'var(--c-secondary)' }, { pad: 4, bg: BG }, { pad: 1, bg: 'var(--c-secondary)' }], glow: 'var(--c-secondary)' },
  { id: 'offset', name: 'Bayangan geser', layers: [{ pad: 2, bg: P }], offset: true },
  { id: 'shadow', name: 'Bayangan saja', layers: [], shadow: true },
  { id: 'silver', name: 'Perak', layers: [{ pad: 6, bg: 'linear-gradient(135deg, #8f959c, #f4f6f8 35%, #a3a9b0 60%, #eef0f2)' }, { pad: 2, bg: '#fff' }], shadow: true },
  { id: 'roseGold', name: 'Rose gold', layers: [{ pad: 6, bg: 'linear-gradient(135deg, #b76e79, #f7d9d0 40%, #c4818a 65%, #f3cdc4)' }, { pad: 2, bg: '#fff' }], shadow: true },
  { id: 'antique', name: 'Emas antik', layers: [{ pad: 8, bg: 'conic-gradient(from 45deg, #8a6420, #f3dc9b, #a87a2a, #fff0c2, #8a6420, #f3dc9b, #a87a2a, #fff0c2, #8a6420)' }, { pad: 3, bg: '#6b4c16' }, { pad: 2, bg: '#f3dc9b' }], shadow: true },
  { id: 'wood', name: 'Kayu', layers: [{ pad: 11, bg: 'repeating-linear-gradient(92deg, #7a5233 0 5px, #8c613e 5px 9px, #6d482c 9px 12px)' }, { pad: 2, bg: '#4d3220' }], shadow: true },
  { id: 'black', name: 'Hitam galeri', layers: [{ pad: 7, bg: '#1b1a19' }, { pad: 12, bg: '#fbfaf7' }], shadow: true },
  { id: 'kawung', name: 'Batik kawung', layers: [{ pad: 2, bg: P }, { pad: 13, bg: `${KAWUNG}, var(--c-surface)` }, { pad: 2, bg: P }], shadow: true },
  { id: 'pastel', name: 'Pastel lembut', layers: [{ pad: 6, bg: `color-mix(in srgb, ${P} 22%, transparent)` }, { pad: 6, bg: `color-mix(in srgb, ${P} 45%, ${BG})` }] },
  { id: 'candy', name: 'Garis permen', layers: [{ pad: 8, bg: `repeating-linear-gradient(45deg, ${P} 0 8px, #fff 8px 16px)` }, { pad: 3, bg: '#fff' }], shadow: true },
  { id: 'polka', name: 'Polkadot', layers: [{ pad: 11, bg: `radial-gradient(circle, #fff 2.4px, transparent 2.8px) 0 0 / 10px 10px, ${P}` }, { pad: 2, bg: '#fff' }], shadow: true },
  { id: 'gingham', name: 'Kotak piknik', layers: [{ pad: 12, bg: `linear-gradient(90deg, ${WASH} 50%, transparent 50%) 0 0 / 12px 12px, linear-gradient(${WASH} 50%, transparent 50%) 0 0 / 12px 12px, #fff` }, { pad: 2, bg: P }] },
  { id: 'airmail', name: 'Amplop pos', layers: [{ pad: 8, bg: 'repeating-linear-gradient(-45deg, #c8443c 0 10px, #fff 10px 20px, #2f5f9e 20px 30px, #fff 30px 40px)' }, { pad: 4, bg: '#fff' }], shadow: true },
];

export const photoDecors = [
  { id: 'theme', name: 'Ikuti tema' },
  { id: 'none', name: 'Tanpa hiasan', items: [] },
  { id: 'sparkle', name: 'Kilau', items: [['sparkle', 6, 8, 22], ['sparkle', 94, 20, 14], ['sparkle', 88, 92, 20], ['dot', 2, 68, 7], ['sparkle', 14, 96, 11]] },
  { id: 'hearts', name: 'Hati', items: [['heart', 4, 14, 22, -18], ['heart', 96, 8, 14, 16], ['heart', 94, 84, 20, 12], ['heart', 8, 90, 12, -10], ['heart', 100, 50, 9, 20]] },
  { id: 'flowers', name: 'Bunga', items: [['flower', 4, 6, 30], ['flower', 16, 0, 16], ['leaf', 0, 22, 18, 200], ['flower', 96, 94, 30], ['flower', 84, 100, 16], ['leaf', 100, 78, 18, 20]] },
  { id: 'leaves', name: 'Daun', items: [['leaf', 0, 10, 24, 190], ['leaf', 8, 0, 18, 240], ['leaf', 100, 88, 24, 10], ['leaf', 92, 100, 18, 60], ['dot', 96, 6, 6], ['dot', 4, 94, 6]] },
  { id: 'stars', name: 'Bintang', items: [['star5', 4, 10, 20], ['star5', 96, 16, 14], ['star8', 92, 90, 20], ['star5', 6, 88, 12], ['dot', 50, -4, 6]] },
  { id: 'butterfly', name: 'Kupu-kupu', items: [['butterfly', 2, 18, 26, -20], ['butterfly', 96, 76, 20, 18], ['dot', 90, 10, 5], ['dot', 10, 92, 5]] },
  { id: 'confetti', name: 'Konfeti', items: [['confetti', 2, 10, 16, 20], ['confetti', 96, 6, 14, -30], ['dot', 98, 40, 8], ['confetti', 92, 94, 16, 60], ['dot', 4, 70, 8], ['confetti', 10, 98, 12, -50]] },
  { id: 'balloons', name: 'Balon', items: [['balloon', 0, 12, 34, -10], ['balloon', 10, 2, 24, 6], ['balloon', 98, 70, 30, 10]] },
  { id: 'music', name: 'Not musik', items: [['note', 2, 14, 22, -12], ['note', 96, 24, 16, 10], ['note', 92, 88, 20, 8]] },
  { id: 'islamic', name: 'Bulan bintang', items: [['crescent', 4, 8, 24, -20], ['star8', 18, 0, 12], ['star8', 96, 92, 18], ['dot', 98, 70, 6]] },
  { id: 'orbit', name: 'Cincin orbit', special: 'orbit', items: [['dot', 50, -6, 10], ['sparkle', 104, 60, 12]] },
  { id: 'blob', name: 'Noda warna', special: 'blob', items: [] },
  { id: 'corners', name: 'Siku sudut', special: 'corners', items: [] },
  { id: 'rays', name: 'Sinar', special: 'rays', items: [] },
  { id: 'cards', name: 'Lembaran miring', special: 'cards', items: [] },
  { id: 'crown', name: 'Mahkota', items: [['crown', 50, -7, 40], ['sparkle', 6, 10, 14], ['sparkle', 94, 10, 14]] },
  { id: 'sakura', name: 'Sakura', items: [['sakura', 4, 8, 28], ['sakura', 18, -1, 15, 30], ['petal', -2, 40, 11, 40], ['sakura', 96, 92, 26, 20], ['petal', 84, 101, 12, 100], ['petal', 101, 60, 10, -30]] },
  { id: 'peony', name: 'Peony', items: [['peony', 5, 92, 36], ['leaf', 20, 101, 18, 40], ['peony', 96, 8, 30], ['leaf', 84, -1, 16, 220], ['leaf', -2, 76, 15, 180]] },
  { id: 'jasmine', name: 'Melati', items: [['jasmine', 4, 6, 26], ['jasmine', 16, -2, 17], ['jasmine', -3, 20, 15], ['jasmine', 96, 94, 26], ['jasmine', 84, 102, 17], ['jasmine', 103, 80, 15]] },
  { id: 'frangipani', name: 'Kamboja', items: [['frangipani', 4, 90, 32], ['frangipani', 18, 100, 20, 30], ['frangipani', 97, 10, 26, 15], ['leaf', 86, -1, 16, 230]] },
  { id: 'roses', name: 'Mawar', items: [['rose', 3, 8, 28], ['rose', 17, 0, 18], ['leaf', -2, 24, 16, 190], ['rose', 97, 92, 28], ['rose', 83, 100, 18], ['leaf', 102, 76, 16, 10]] },
  { id: 'goldLeaf', name: 'Daun emas', items: [['goldLeaf', 0, 88, 30, -30], ['goldLeaf', 12, 100, 24, 20], ['goldLeaf', 100, 12, 30, 150], ['goldLeaf', 88, 0, 24, 200]] },
  { id: 'lanterns', name: 'Lampion', items: [['lantern', 0, 14, 30], ['lantern', 13, 3, 20], ['lantern', 100, 14, 30], ['lantern', 87, 3, 20]] },
  { id: 'ketupat', name: 'Ketupat', items: [['ketupat', 1, 12, 28], ['ketupat', 99, 12, 28], ['crescent', 92, 92, 18, -20], ['star8', 6, 92, 13]] },
  { id: 'snow', name: 'Salju', items: [['snow', 3, 10, 26], ['snow', 96, 22, 17], ['snow', 92, 92, 24], ['dot', 0, 62, 6], ['snow', 14, 98, 14], ['dot', 70, -4, 5]] },
  { id: 'bubbles', name: 'Gelembung', items: [['bubble', 2, 84, 28], ['bubble', 14, 98, 17], ['bubble', 97, 14, 23], ['bubble', 88, 0, 13], ['bubble', 101, 34, 10]] },
  { id: 'fireworks', name: 'Kembang api', items: [['firework', 2, 10, 32], ['firework', 98, 18, 24], ['firework', 92, 94, 28], ['sparkle', 8, 92, 13]] },
  { id: 'kids', name: 'Dunia anak', items: [['rocket', 0, 14, 28, -20], ['star5', 15, 0, 14], ['cloud', 98, 12, 28], ['paw', 95, 90, 22, 15], ['candy', 4, 92, 22, -20]] },
  { id: 'graduation', name: 'Toga', items: [['mortarboard', 50, -6, 44, -6], ['star5', 4, 20, 14], ['star5', 96, 20, 14], ['sparkle', 93, 92, 15]] },
];

const byId = (list) => (id) => list.find((x) => x.id === id && id !== 'theme') ?? null;
export const getPhotoShape = byId(photoShapes);
export const getPhotoBorder = byId(photoBorders);
export const getPhotoDecor = byId(photoDecors);
