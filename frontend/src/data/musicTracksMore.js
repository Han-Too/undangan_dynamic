import { BEAT, CHROMATIC, DEGUNG, HIJAZ, MAJOR, MINOR, PENTA, SELISIR, SLENDRO, arp, bass, chords, offbeat, oompah } from './musicTheory';

/** Koleksi tambahan untuk pemilih lagu. Format track sama dengan musicTracks.js. */

// ── Alat gubah ──────────────────────────────────────────────────
/** Bawa akor V/vi ke bawah nada dasar supaya melodi tidak melompat jauh. */
const near = (r) => (r > 3 ? r - 7 : r);
const shift = (motif, by) =>
  motif
    .split(' ')
    .map((token) => {
      const [pitch, len = '1'] = token.split(':');
      return pitch === '-' ? token : `${Number(pitch) + by}:${len}`;
    })
    .join(' ');
const beatsOf = (motif) => motif.split(' ').reduce((sum, token) => sum + Number(token.split(':')[1] ?? 1), 0);
/** Melodi dari motif yang mengikuti akor (derajat relatif terhadap akar akor), ditutup di nada dasar. */
const tune = (roots, motifs) =>
  roots.map((r, i) => (i === roots.length - 1 ? `2 1 0:${beatsOf(motifs[0]) - 2}` : shift(motifs[i % motifs.length], near(r)))).join(' ');

/** Gaya iringan: menerima akar akor per birama. Semua 4/4 kecuali `waltz`. */
const STYLES = {
  piano: (r) => [['piano', 0.18, 0, arp(r, [-7, -3, 0, 2, 4, 2, 0, -3], 0.5)], ['pad', 0.07, 0, chords(r, 4)]],
  waltz: (r) => [['piano', 0.22, 0, oompah(r, 2)], ['pad', 0.05, 0, chords(r, 3)]],
  gitar: (r) => [['gitar', 0.24, 0, arp(r, [-7, 0, 2, 4, 2, 4, 2, 0], 0.5)], ['pad', 0.04, 0, chords(r, 4)]],
  folk: (r) => [['gitar', 0.22, 0, arp(r, [-7, 2, 0, 4, 2, 4, 0, 2], 0.5)], ['bass', 0.28, -24, arp(r, [0, 4], 2)], ['kick', 0.3, 0, 'x:2'], ['tak', 0.14, 0, '-:1 x:1']],
  ukulele: (r) => [['gitar', 0.22, 12, offbeat(r, 4)], ['bass', 0.28, -24, arp(r, [0, 4], 2)], ['tak', 0.14, 0, '-:1 x:1']],
  pop: (r) => [['piano', 0.16, 0, chords(r.flatMap((x) => [x, x]), 2)], ['bass', 0.34, -24, arp(r, [0, 0, 4, 0], 1)], ...BEAT],
  edm: (r) => [['synth', 0.06, 0, offbeat(r, 4)], ['bass', 0.36, -24, arp(r, [0, 0, 0, 0, 0, 0, 0, 0], 0.5)], ['kick', 0.5, 0, 'x:1'], ['snare', 0.18, 0, '-:1 x:1'], ['hat', 0.12, 0, '-:.5 x:.5']],
  lofi: (r) => [['gender', 0.2, 0, r.map((x) => `${x}+${x + 2}+${x + 4}+${x + 6}:2.5 ${x + 2}+${x + 4}:1.5`).join(' ')], ['bass', 0.34, -24, r.map((x) => `${x}:1.5 ${x}:.5 ${x + 4}:2`).join(' ')], ['kick', 0.4, 0, 'x:1.5 x:.5 -:1 x:1'], ['snare', 0.1, 0, '-:1 x:1'], ['hat', 0.06, 0, 'x:.67 x:.33']],
  bossa: (r) => [['gitar', 0.2, 0, r.map((x) => `${x + 2}+${x + 4}+${x + 6}:1.5 ${x + 2}+${x + 4}+${x + 6}:1.5 ${x + 2}+${x + 4}:1`).join(' ')], ['bass', 0.34, -24, r.map((x) => `${x}:1.5 ${x + 4}:.5 ${x + 4}:1.5 ${x}:.5`).join(' ')], ['tak', 0.14, 0, 'x:1.5 x:1.5 x:1'], ['hat', 0.06, 0, 'x:.5']],
  reggae: (r) => [['gitar', 0.22, 0, r.map((x) => `-:1 ${x}+${x + 2}+${x + 4}:1 `.repeat(2).trim()).join(' ')], ['bass', 0.4, -24, r.map((x) => `${x}:1.5 ${x + 2}:.5 ${x + 4}:1 ${x}:1`).join(' ')], ['kick', 0.4, 0, '-:2 x:2'], ['hat', 0.09, 0, 'x:.5']],
  orkestra: (r) => [['gesek', 0.06, 0, chords(r, 4)], ['pad', 0.1, -12, chords(r, 4)], ['bass', 0.28, -24, arp(r, [0, 4], 2)], ['bedug', 0.22, 0, 'x:4']],
  mars: (r) => [['brass', 0.07, 0, offbeat(r, 4)], ['bass', 0.34, -24, arp(r, [0, 4, 0, 4], 1)], ['snare', 0.17, 0, 'x:.5 x:.25 x:.25 x:.5 x:.5'], ['kick', 0.4, 0, 'x:1']],
  hening: (r) => [['pad', 0.13, 0, chords(r, 4)], ['musicbox', 0.08, 12, arp(r, [0, 4, 2, 4], 1)]],
  latin: (r) => [['gitar', 0.22, 0, r.map((x) => `${x}+${x + 2}+${x + 4}:1.5 ${x}+${x + 2}+${x + 4}:1 ${x}+${x + 2}+${x + 4}:.5 ${x}+${x + 2}+${x + 4}:1`).join(' ')], ['bass', 0.34, -24, arp(r, [0, 4], 2)], ['kendang', 0.3, 5, 'x:.5 7:.5 -:.5 7:.5 x:.5 x:.5 7:1'], ['tak', 0.16, 0, 'x:1.5 x:1.5 x:1']],
  keroncong: (r) => [['gitar', 0.2, 12, arp(r, [0, 4, 2, 4, 0, 4, 2, 4], 0.5)], ['kacapi', 0.2, 0, offbeat(r, 4)], ['bass', 0.34, -24, r.map((x) => `${x}:1 ${x + 2}:1 ${x + 4}:1 ${x + 2}:1`).join(' ')]],
  dangdut: (r) => [['gitar', 0.16, 0, offbeat(r, 4)], ['bass', 0.36, -24, r.map((x) => `${x}:1.5 ${x + 4}:.5 ${x}:1 ${x + 4}:1`).join(' ')], ['kendang', 0.45, 0, 'x:.5 7:.5 7:.5 x:.5 -:.5 7:.5 x:.25 x:.25 9:.5'], ['tak', 0.12, 0, 'x:.5']],
};

/** Gubahan asli: melodi motif + gaya iringan. */
const song = (name, desc, bpm, root, scale, roots, motifs, [lead, amp, octave = 12], style) => ({
  name, desc, bpm, root, scale,
  voices: [[lead, amp, octave, tune(roots, motifs)], ...STYLES[style](roots)],
});

/** Musik daerah/dunia: melodi motif di atas nada bertahan dan tabuhan, tanpa akor Barat. */
const folk = (name, desc, bpm, root, scale, roots, motifs, [lead, amp, octave = 12], ...voices) => ({
  name, desc, bpm, root, scale,
  voices: [[lead, amp, octave, tune(roots, motifs)], ...voices],
});

// Kromatik: arpeggio triad [akar, terts] dalam semitone
const triads = (list, pattern, beat) => list.map(([r, third]) => pattern.map((p) => `${r + [0, third, 7, 12][p]}:${beat}`).join(' ')).join(' ');
const AM = [-12, 3];
const G = [-14, 4];
const E = [-17, 4];

const TWINKLE = '0 0 4 4 5 5 4:2 3 3 2 2 1 1 0:2 4 4 3 3 2 2 1:2 4 4 3 3 2 2 1:2 0 0 4 4 5 5 4:2 3 3 2 2 1 1 0:2';
const TWINKLE_A = [0, 0, 3, 0, 3, 0, 4, 0];
const JESU = [
  '-', 0, 1, 2, 4, 3, 3, 5, 4, 4, 7, 6, 7, 4, 2, 0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 0, -1, 0, 1, -3, -1, 1, 3, 2, 1,
  2, 0, 1, 2, 4, 3, 3, 5, 4, 4, 7, 6, 7, 4, 2, 0, 1, 2, -2, 3, 2, 1, 0, -1, -3, 0, -1,
].map((n) => `${n}:.5`).join(' ');

export const moreTracks = {
  // ── Pernikahan & romantis ──
  cintaPertama: song('Cinta Pertama', 'Piano manis dan ringan', 80, 64, MAJOR, [0, 5, 3, 4, 0, 5, 4, 0], ['2:1.5 4:.5 7 4', '4 2:.5 0:.5 2:2'], ['piano', 0.38], 'piano'),
  selamanya: song('Selamanya', 'Biola di atas piano', 68, 62, MAJOR, [0, 2, 3, 0, 5, 3, 4, 0], ['4:2 2 4', '2:1.5 0:.5 4:2'], ['gesek', 0.15], 'piano'),
  altarPutih: song('Altar Putih', 'Orkestra megah untuk prosesi', 66, 60, MAJOR, [0, 4, 5, 3, 0, 3, 4, 0], ['0 2 4:2', '4:1.5 2:.5 7:2'], ['gesek', 0.2], 'orkestra'),
  bulanMadu: song('Bulan Madu', 'Bossa nova yang santai', 112, 62, MAJOR, [0, 5, 1, 4, 0, 5, 1, 0], ['4:1.5 2:.5 2 4', '-:.5 4:.5 4:.5 2:.5 0:2'], ['suling', 0.18], 'bossa'),
  dansaBerdua: song('Dansa Berdua', 'Waltz lembut dengan piano', 92, 65, MAJOR, [0, 5, 3, 4, 0, 5, 4, 0], ['2:2 4', '4 2 0', '4:3'], ['piano', 0.36], 'waltz'),
  suratCinta: song('Surat Cinta', 'Gitar akustik yang intim', 76, 60, MAJOR, [0, 4, 5, 3, 0, 4, 3, 0], ['4 2:.5 4:.5 2 0', '2:1.5 1:.5 0:2'], ['gitar', 0.38], 'gitar'),
  kitaSelalu: song('Kita Selalu', 'Pop romantis dengan beat ringan', 96, 60, MAJOR, [5, 3, 0, 4, 5, 3, 4, 0], ['2:.5 2:.5 4 2:.5 0:.5 2', '4:1.5 2:.5 2:2'], ['piano', 0.34], 'pop'),
  hujanSore: song('Hujan Sore', 'Lo-fi hangat', 78, 62, MAJOR, [3, 2, 1, 0, 3, 2, 4, 0], ['4:1.5 2:.5 0 2', '-:1 4:.5 2:.5 4:2'], ['piano', 0.3], 'lofi'),
  sinarRembulan: song('Sinar Rembulan', 'Piano minor yang syahdu', 62, 57, MINOR, [0, 5, 3, 4, 0, 5, 4, 0], ['4:2 2 0', '2:1.5 4:.5 2:2'], ['piano', 0.36], 'piano'),
  janjiSenja: song('Janji Senja', 'Folk hangat untuk pesta kebun', 104, 67, MAJOR, [0, 3, 0, 4, 5, 3, 4, 0], ['0 2:.5 4:.5 4 2', '4 5:.5 4:.5 2:2'], ['gitar', 0.36, 0], 'folk'),
  gaunSutra: song('Gaun Sutra', 'Harpa dan gesek yang anggun', 74, 65, MAJOR, [0, 2, 5, 3, 0, 1, 4, 0], ['0:.5 2:.5 4:.5 7:.5 4:2', '7:1.5 4:.5 2:2'], ['kacapi', 0.32], 'orkestra'),
  bintangJatuh: song('Bintang Jatuh', 'Kotak musik yang tenang', 70, 60, MAJOR, [0, 5, 3, 4, 2, 5, 4, 0], ['4 7 4 2', '2:1.5 4:.5 0:2'], ['musicbox', 0.32], 'hening'),

  // ── Klasik ──
  greensleeves: {
    name: 'Greensleeves', desc: 'Lagu rakyat Inggris, gitar klasik', bpm: 104, root: 69, scale: CHROMATIC,
    voices: [
      ['gitar', 0.42, 0, '0 3:2 5 7:1.5 8:.5 7 5:2 2 -2:1.5 0:.5 2 3:2 0 0:1.5 -1:.5 0 2:2 -1 -5:2 0 3:2 5 7:1.5 8:.5 7 5:2 2 -2:1.5 0:.5 2 3:1.5 2:.5 0 -1:1.5 -3:.5 -1 0:3 0:2'],
      ['gitar', 0.22, 0, `-:1 ${triads([AM, AM, G, G, AM, AM, E, E, AM, AM, G, G, AM, E, AM], [0, 1, 2], 1)} -12 -9`],
    ],
  },
  scarborough: {
    name: 'Scarborough Fair', desc: 'Lagu rakyat Inggris, seruling dan gitar', bpm: 108, root: 69, scale: CHROMATIC,
    voices: [
      ['suling', 0.22, 0, '0:2 0 7:2 7 2:1.5 3:.5 2 0:3 -:1 7 10 12:2 10 7 9 5 7:2 12 12:2 12 10:2 7 7 5 3 2 -2:2 0:2 7 5:2 3 2 0 -2 0:3'],
      ['gitar', 0.3, 0, triads([AM, AM, G, AM, AM, AM, G, AM, AM, G, AM, G, AM, G, G, AM], [0, 2, 1, 2, 3, 2], 0.5)],
    ],
  },
  furElise: {
    name: 'Für Elise', desc: 'Beethoven, piano solo', bpm: 66, root: 69, scale: CHROMATIC,
    voices: [
      ['piano', 0.4, 0, ['7 6', '7 6 7 2 5 3', '0 - - -9 -5 0', '2 - - -5 -1 2', '3 - - -5 7 6', '7 6 7 2 5 3', '0 - - -9 -5 0', '2 - - -5 3 2', '0 - - -'].join(' ').split(' ').map((n) => `${n}:.5`).join(' ')],
      ['piano', 0.26, 0, '-:1 -:3 -24:.5 -17:.5 -12:.5 -:1.5 -29:.5 -17:.5 -13:.5 -:1.5 -24:.5 -17:.5 -12:.5 -:1.5 -:3 -24:.5 -17:.5 -12:.5 -:1.5 -29:.5 -17:.5 -13:.5 -:1.5 -24:.5 -17:.5 -12:1'],
    ],
  },
  gymnopedie: {
    name: 'Gymnopédie', desc: 'Satie, piano yang melayang', bpm: 72, root: 62, scale: MAJOR,
    voices: [
      ['piano', 0.38, 12, '-:1 2 4 3 2 -1 -2 -1 0 -3:3 -5:6 -:6'],
      ['piano', 0.26, 0, '-11:1 -2+0+2:2 -14:1 -3+-1+2:2'],
    ],
  },
  minuet: {
    name: 'Minuet in G', desc: 'Petzold, dari buku musik Bach', bpm: 126, root: 67, scale: MAJOR,
    voices: [
      ['piano', 0.38, 0, '4 0:.5 1:.5 2:.5 3:.5 4 0 0 5 3:.5 4:.5 5:.5 6:.5 7 0 0 3 4:.5 3:.5 2:.5 1:.5 2 3:.5 2:.5 1:.5 0:.5 -1 0:.5 1:.5 2:.5 0:.5 1:3 ' +
        '4 0:.5 1:.5 2:.5 3:.5 4 0 0 5 3:.5 4:.5 5:.5 6:.5 7 0 0 3 4:.5 3:.5 2:.5 1:.5 2 3:.5 2:.5 1:.5 0:.5 1 2:.5 1:.5 0:.5 -1:.5 0:3'],
      ['piano', 0.2, -12, arp([0, 0, 3, 0, 3, 0, 4, 4, 0, 0, 3, 0, 3, 0, 4, 0], [0, 2, 4], 1)],
    ],
  },
  jesu: {
    name: 'Jesu, Joy of Man’s Desiring', desc: 'Bach, piano mengalir', bpm: 96, root: 67, scale: MAJOR,
    voices: [
      ['piano', 0.36, 0, `${JESU} 0:4.5`],
      ['pad', 0.12, -12, chords([0, 0, 3, 4, 0, 0, 4, 0], 4.5)],
      ['piano', 0.2, -12, arp([0, 0, 3, 4, 0, 0, 4, 0], [0, 4, 2], 1.5)],
    ],
  },
  danauAngsa: {
    name: 'Danau Angsa', desc: 'Tema Swan Lake, Tchaikovsky', bpm: 76, root: 57, scale: MINOR,
    voices: [
      ['gesek', 0.2, 12, '4:2 0:.5 1:.5 2:.5 3:.5 4:1.5 2:.5 4:1.5 2:.5 4:1.5 0:.5 2:.5 0:.5 -2:.5 2:.5 0:2.5 3:.5 2:.5 1:.5'],
      ['kacapi', 0.24, 0, arp([0, 0, 5, 0], [-7, 0, 2, 4, 2, 0, 2, 0], 0.5)],
      ['pad', 0.09, 0, chords([0, 0, 5, 0], 4)],
    ],
  },
  musimSemi: {
    name: 'Musim Semi', desc: 'Vivaldi, biola yang cerah', bpm: 104, root: 64, scale: MAJOR,
    voices: [
      ['gesek', 0.2, 12, '0 2 2 2 1:.5 0:.5 4:3 4:.5 3:.5 2 2 2 1:.5 0:.5 4:3 4:.5 3:.5 2 3:.5 4:.5 3 2 1:3'],
      ['piano', 0.22, 0, `-:1 ${arp([0, 0, 0, 0, 0], [-7, 0, 2, 4], 1)} 4 6 8`],
      ['pad', 0.08, 0, `-:1 ${chords([0, 0, 0, 0, 0], 4)} 4+6+8:3`],
    ],
  },
  serenade: {
    name: 'Serenade Malam', desc: 'Eine kleine Nachtmusik, Mozart', bpm: 120, root: 67, scale: MAJOR,
    voices: [
      ['gesek', 0.2, 12, '0 -:.5 -3:.5 0 -:.5 -3:.5 0:.5 -3:.5 0:.5 2:.5 4:2 3 -:.5 1:.5 3 -:.5 1:.5 3:.5 1:.5 -1:.5 1:.5 -3:2'],
      ['gesek', 0.1, -12, '0 -:.5 -3:.5 0 -:.5 -3:.5 0:2 4:2 4 -:.5 1:.5 4 -:.5 1:.5 4:2 -3:2'],
      ['piano', 0.16, 0, chords([0, 0, 4, 4], 4)],
    ],
  },
  amazingGrace: {
    name: 'Amazing Grace', desc: 'Himne klasik, piano dan pad', bpm: 84, root: 65, scale: MAJOR,
    voices: [
      ['piano', 0.38, 12, '-3 0:2 2:.5 0:.5 2:2 1 0:2 -2 -3:2 -3 0:2 2:.5 0:.5 2:2 1 4:3 4:2 2 4:2 2:.5 0:.5 2:2 1 0:2 -2 -3:2 -3 0:2 2:.5 0:.5 2:2 1 0:3 0:2'],
      ['pad', 0.13, 0, `-:1 ${chords([0, 0, 3, 0, 0, 0, 4, 4, 0, 0, 3, 0, 0, 4, 0], 3)} 0+2+4:2`],
      ['piano', 0.18, 0, `-:1 ${arp([0, 0, 3, 0, 0, 0, 4, 4, 0, 0, 3, 0, 0, 4, 0], [-7, 0, 2], 1)} -7 0`],
    ],
  },

  // ── Ceria, anak, pesta ──
  bintangKecil: {
    name: 'Twinkle Twinkle', desc: 'Kotak musik untuk si kecil', bpm: 100, root: 60, scale: MAJOR,
    voices: [
      ['musicbox', 0.42, 12, TWINKLE],
      ['piano', 0.18, 0, arp([...TWINKLE_A, 0, 3, 0, 4, 0, 3, 0, 4, ...TWINKLE_A], [-7, 0, 2, 0], 0.5)],
    ],
  },
  saints: {
    name: 'When the Saints', desc: 'Dixieland riang dengan brass', bpm: 168, root: 65, scale: MAJOR,
    voices: [
      ['brass', 0.2, 0, '-:1 0 2 3 4:4 -:1 0 2 3 4:4 -:1 0 2 3 4:2 2:2 0:2 2:2 1:4 -:1 2 2 1 0:3 0 2:2 4 4 4 3:3 -:2 2 3 4:2 2:2 0:2 1:2 0:4'],
      ['piano', 0.2, 0, oompah([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 4, 4, 0, 0])],
      ['hat', 0.1, 0, 'x:1 x:.67 x:.33'],
      ['kick', 0.35, 0, 'x:2'],
    ],
  },
  piknikPagi: song('Piknik Pagi', 'Siulan dan ukulele', 120, 67, MAJOR, [0, 5, 3, 4, 0, 5, 4, 0], ['4:.5 4:.5 2 4:.5 5:.5 4', '2:.5 4:.5 2:.5 0:.5 2:2'], ['siul', 0.18, 0], 'ukulele'),
  balonUdara: song('Balon Udara', 'Glockenspiel yang gembira', 126, 60, MAJOR, [0, 3, 4, 0, 5, 3, 4, 0], ['0:.5 2:.5 4 4 2', '4:.5 5:.5 4:.5 2:.5 0:2'], ['musicbox', 0.36], 'ukulele'),
  hoppla: song('Lompat Riang', 'Marimba dan tepukan', 132, 62, MAJOR, [0, 0, 3, 4, 0, 5, 4, 0], ['0:.5 0:.5 2:.5 4:.5 7 4', '4:.5 2:.5 4:.5 2:.5 0:2'], ['bambu', 0.42], 'folk'),
  istanaPermen: song('Istana Permen', '8-bit manis untuk pesta anak', 136, 60, MAJOR, [0, 5, 3, 4, 0, 5, 4, 0], ['0:.5 4:.5 2:.5 4:.5 7 4', '7:.5 4:.5 2:.5 4:.5 2:2'], ['chip', 0.16], 'edm'),
  lampuKota: song('Lampu Kota', 'Synth pop malam hari', 116, 57, MINOR, [0, 5, 2, 6, 0, 5, 6, 0], ['4:.5 4:.5 2:.5 4:.5 -:.5 2:.5 0', '2:.5 2:.5 4:1.5 2:.5 0'], ['synth', 0.17], 'edm'),
  lantaiDansa: song('Lantai Dansa', 'House yang energik', 126, 60, MINOR, [0, 3, 5, 4, 0, 3, 4, 0], ['0:.5 -:.5 2:.5 -:.5 4:.5 2:.5 0', '4 -:.5 4:.5 2:2'], ['synth', 0.17], 'edm'),
  akhirPekan: song('Akhir Pekan', 'Pop ceria untuk kumpul bareng', 118, 65, MAJOR, [0, 4, 5, 3, 0, 4, 3, 0], ['2 4:.5 2:.5 4 2:.5 0:.5', '4:1.5 2:.5 2 0'], ['synth', 0.15], 'pop'),
  pantaiReggae: song('Santai di Pantai', 'Reggae yang rileks', 84, 60, MAJOR, [0, 3, 0, 4, 0, 3, 4, 0], ['4 2:.5 4:.5 2 0', '-:1 2:.5 4:.5 2:2'], ['suling', 0.2], 'reggae'),
  fiesta: song('Fiesta', 'Latin panas dengan brass', 108, 57, MINOR, [0, 3, 4, 0, 5, 3, 4, 0], ['4:.5 4:.5 2:.5 4:.5 7 4', '2:.5 4:.5 2:.5 0:.5 0:2'], ['brass', 0.2], 'latin'),

  // ── Suasana & acara ──
  langitPagi: song('Langit Pagi', 'Pad dan lonceng yang menenangkan', 60, 62, MAJOR, [0, 3, 5, 4, 0, 3, 4, 0], ['4:2 2:2', '0:1.5 2:.5 4:2'], ['suling', 0.18], 'hening'),
  kopiSusu: song('Kopi Susu', 'Lo-fi untuk kafe dan workshop', 82, 60, MINOR, [0, 3, 6, 2, 5, 3, 4, 0], ['-:.5 4:.5 2 4:.5 2:.5 0', '2:1.5 0:.5 2:2'], ['gender', 0.3], 'lofi'),
  puncakGunung: song('Puncak Gunung', 'Orkestra epik dan inspiratif', 92, 62, MINOR, [0, 5, 2, 6, 0, 5, 6, 0], ['0 2 4:2', '7:1.5 4:.5 2:2'], ['brass', 0.2], 'orkestra'),
  karpetMerah: song('Karpet Merah', 'Fanfare untuk penghargaan', 104, 58, MAJOR, [0, 3, 0, 4, 0, 3, 4, 0], ['0:.75 0:.25 2 4:2', '4:.75 2:.25 0 2:2'], ['brass', 0.22], 'mars'),
  masaDepan: song('Masa Depan', 'Korporat modern dan optimis', 112, 60, MAJOR, [5, 3, 0, 4, 5, 3, 4, 0], ['0:.5 2:.5 4:.5 2:.5 4 2', '4:.5 4:.5 2:.5 4:.5 0:2'], ['piano', 0.32], 'pop'),
  terimaKasih: song('Terima Kasih', 'Gitar tulus dan sederhana', 86, 62, MAJOR, [0, 3, 0, 4, 5, 3, 4, 0], ['2 4 4:.5 2:.5 0', '2:1.5 4:.5 2:2'], ['gitar', 0.38], 'gitar'),
  sampaiJumpa: song('Sampai Jumpa', 'Piano sendu untuk perpisahan', 70, 60, MAJOR, [5, 3, 0, 4, 5, 3, 4, 0], ['4:1.5 2:.5 0 2', '2:2 0:2'], ['piano', 0.38], 'piano'),
  joyToTheWorld: {
    name: 'Joy to the World', desc: 'Lagu Natal klasik dengan brass', bpm: 96, root: 62, scale: MAJOR,
    voices: [
      ['brass', 0.2, 0, '7 6:.75 5:.25 4:1.5 3:.5 2 1 0:1.5 4:.5 5:1.5 5:.5 6:1.5 6:.5 7:1.5 7:.5 7:.5 6:.5 5:.5 4:.5 4:.75 3:.25 2:.5 7:.5 7:.5 6:.5 5:.5 4:.5 4:.75 3:.25 2:.5 2:.5 ' +
        '2:.5 2:.5 2:.5 2:.25 3:.25 4:1.5 3:.25 2:.25 1:.5 1:.5 1:.5 1:.25 2:.25 3:1.5 2:.25 1:.25 0:.5 7 5:.5 4:.75 3:.25 2:.5 3:.5 2 1 0:4'],
      ['pad', 0.14, 0, chords([0, 0, 4, 0, 3, 4, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 4, 0, 0], 2)],
      ['musicbox', 0.1, 12, '0 4'],
    ],
  },
  weWishYou: {
    name: 'We Wish You a Merry Christmas', desc: 'Lagu Natal riang', bpm: 144, root: 67, scale: MAJOR,
    voices: [
      ['musicbox', 0.4, 12, '-3 0 0:.5 1:.5 0:.5 -1:.5 -2 -2 -2 1 1:.5 2:.5 1:.5 0:.5 -1 -3 -3 2 2:.5 3:.5 2:.5 1:.5 0 -2 -3:.5 -3:.5 -2 1 -1 0:2'],
      ['piano', 0.22, 0, `-:1 ${oompah([0, 3, 1, 4, 0, 5, 4], 2)} -7 0+2+4`],
      ['simbal', 0.06, 12, 'x:1'],
    ],
  },

  // ── Nusantara ──
  jaipong: folk('Jaipong Sunda', 'Kendang rancak dan rebab', 112, 60, DEGUNG, [0, 0, 2, 1, 0, 2, 1, 0], ['3:.5 2:.5 3 2:.5 1:.5 0', '2:.5 3:.5 5 3:2'], ['gesek', 0.16],
    ['saron', 0.24, 0, '0:.5 3:.5 2:.5 3:.5 0:.5 3:.5 1:.5 3:.5'], ['kendang', 0.55, 0, 'x:.5 9:.25 9:.25 7:.5 x:.5 x:.25 9:.25 7:.5 x:1'], ['gong', 0.55, -24, '-:3 0:5']),
  pangrawit: folk('Senja di Keraton', 'Gender dan rebab yang agung', 54, 60, SLENDRO, [0, 1, 2, 0, 3, 2, 1, 0], ['2:1.5 3:.5 2:2', '1 2 0:2'], ['gesek', 0.15],
    ['gender', 0.32, 0, '0:.5 2:.5 3:.5 2:.5 1:.5 3:.5 4:.5 3:.5'], ['gong', 0.7, -24, '0:16'], ['kenong', 0.2, 0, '-:3 0:1']),
  sape: folk('Sape Dayak', 'Petikan sape Kalimantan', 92, 62, PENTA, [0, 0, 2, 1, 0, 2, 1, 0], ['3:.5 4:.5 3:.5 2:.5 0:.5 2:.5 3', '5:.5 4:.5 3 2:.5 1:.5 0'], ['kacapi', 0.42, 0],
    ['kacapi', 0.24, -12, '0:.5 0:.5 3:.5 0:.5'], ['kendang', 0.25, -3, 'x:2 7:1 7:1']),
  papua: folk('Tifa Papua', 'Tifa dan suling yang bersemangat', 116, 60, PENTA, [0, 0, 1, 0, 2, 1, 0, 0], ['3 3:.5 4:.5 3 2', '2:.5 3:.5 2:.5 1:.5 0:2'], ['suling', 0.28],
    ['taganing', 0.55, -3, 'x:.5 x:.5 7:.5 x:.5 x:.5 7:.5 7:1'], ['bambu', 0.22, 0, '0:.5 2:.5 3:.5 2:.5'], ['tak', 0.15, 0, 'x:.5']),
  maluku: folk('Totobuang Maluku', 'Totobuang dan tifa', 120, 62, MAJOR, [0, 3, 4, 0, 0, 3, 4, 0], ['4:.5 4:.5 2:.5 4:.5 5:.5 4:.5 2', '2:.5 4:.5 2:.5 1:.5 0:2'], ['bonang', 0.44, 0],
    ['bonang', 0.18, -12, '0 4'], ['taganing', 0.45, -3, 'x:.75 7:.25 x:.5 7:.5'], ['gong', 0.35, -12, '0:4']),
  sasando: folk('Sasando Timor', 'Dawai sasando yang jernih', 84, 64, MAJOR, [0, 5, 3, 4, 0, 5, 4, 0], ['0:.5 2:.5 4:.5 7:.5 4 2', '4:.5 2:.5 4:.5 5:.5 4:2'], ['kacapi', 0.38, 0],
    ['kacapi', 0.24, 0, arp([0, 5, 3, 4, 0, 5, 4, 0], [-7, 0, 2, 4], 1)], ['kendang', 0.14, 0, 'x:2 7:2']),
  sasak: folk('Gendang Beleq', 'Tabuhan megah dari Lombok', 108, 61, SELISIR, [0, 1, 2, 0, 2, 1, 0, 0], ['0 2:.5 3:.5 2:2', '3 2:.5 1:.5 0:2'], ['gangsa', 0.38, 0],
    ['bedug', 0.65, 0, 'x:1 x:.5 x:.5 x:1 -:1'], ['kendang', 0.35, 0, '-:.5 7:.5 7:.5 7:.5'], ['simbal', 0.14, 0, '-:1 x:1'], ['gong', 0.5, -24, '0:8']),
  banjar: folk('Panting Banjar', 'Petikan panting dan babun', 104, 62, MAJOR, [0, 3, 4, 0, 5, 3, 4, 0], ['4:.5 5:.5 4:.5 2:.5 2 4', '2:.5 4:.5 2:.5 1:.5 0:2'], ['gambus', 0.44],
    ['gambus', 0.24, -12, arp([0, 3, 4, 0, 5, 3, 4, 0], [0, 4], 2)], ['rebana', 0.4, 0, 'x:.5 7:.5 -:.5 7:.5'], ['gong', 0.3, -12, '0:4']),
  keroncong: song('Keroncong Kenanga', 'Cak-cuk, cello, dan biola', 88, 62, MAJOR, [0, 3, 4, 0, 5, 1, 4, 0], ['4:1.5 5:.5 4 2', '2 4:.5 2:.5 0:2'], ['gesek', 0.15], 'keroncong'),
  dangdut: song('Goyang Bahagia', 'Dangdut dengan suling dan kendang', 104, 57, MINOR, [0, 0, 3, 4, 5, 3, 4, 0], ['4:.5 4:.5 5:.5 4:.5 2 4', '2:.5 4:.5 2:.5 1:.5 0:2'], ['suling', 0.26], 'dangdut'),

  // ── Islami & Timur Tengah ──
  hadrah: folk('Hadrah Bersahutan', 'Rebana rancak dan suling', 112, 60, MINOR, [0, 0, 3, 4, 0, 3, 4, 0], ['4 4:.5 5:.5 4 2', '2:.5 4:.5 2:.5 1:.5 0:2'], ['suling', 0.24],
    ['rebana', 0.55, 0, 'x:.5 7:.5 7:.5 x:.5 -:.5 x:.5 7:1'], ['tak', 0.2, 0, '-:.5 x:.5'], ['bedug', 0.35, 0, 'x:4'], ['pad', 0.07, 0, chords([0, 0, 3, 4, 0, 3, 4, 0], 4)]),
  padangPasir: folk('Kafilah Senja', 'Gambus bernuansa gurun', 82, 62, HIJAZ, [0, 0, 1, 0, 3, 1, 0, 0], ['4:.5 3:.5 2 1:.5 2:.5 0', '2:1.5 3:.5 4 2'], ['gambus', 0.44, 0],
    ['suling', 0.12, 12, '0:4 4:4'], ['rebana', 0.42, 0, 'x:1 7:.5 7:.5 x:.5 x:.5 7:1'], ['gambus', 0.22, -12, '0:2 4:2']),
  subuh: folk('Embun Subuh', 'Ney dan pad untuk renungan', 54, 62, MINOR, [0, 3, 5, 4, 0, 3, 4, 0], ['4:2.5 5:.5 4', '2 1 0:2'], ['suling', 0.24],
    ['pad', 0.14, 0, chords([0, 3, 5, 4, 0, 3, 4, 0], 4)], ['kacapi', 0.16, 0, arp([0, 3, 5, 4, 0, 3, 4, 0], [0, 4, 7, 4], 1)]),

  // ── Dunia ──
  india: folk('Pesta Shaadi', 'Sitar dan tabla untuk pesta India', 108, 62, HIJAZ, [0, 0, 3, 1, 0, 3, 1, 0], ['4:.5 5:.5 4:.5 3:.5 2 4', '2:.5 3:.5 2:.5 1:.5 0:2'], ['guzheng', 0.4],
    ['guzheng', 0.16, -12, '0:.5 4:.5 7:.5 4:.5'], ['kendang', 0.5, 2, 'x:.5 9:.25 9:.25 7:.5 x:.5'], ['pad', 0.07, -12, '0+4:4']),
  celtic: folk('Bukit Hijau', 'Seruling dan gitar bernuansa Celtic', 116, 62, MAJOR, [0, 4, 5, 3, 0, 4, 3, 0], ['4:.5 5:.5 4:.5 2:.5 0:.5 2:.5 4', '2:.5 4:.5 2:.5 1:.5 0:2'], ['suling', 0.26],
    ['gitar', 0.26, 0, arp([0, 4, 5, 3, 0, 4, 3, 0], [-7, 0, 2, 4], 1)], ['rebana', 0.35, 0, 'x:1 7:.5 7:.5'], ['gesek', 0.07, -12, bass([0, 4, 5, 3, 0, 4, 3, 0], 4)]),
  hawaii: song('Aloha Senja', 'Ukulele dan marimba pulau', 96, 65, MAJOR, [0, 0, 3, 0, 4, 3, 4, 0], ['4:1.5 5:.5 4 2', '0:.5 2:.5 4 2:2'], ['bambu', 0.4], 'ukulele'),
  paris: song('Kafe di Paris', 'Akordeon dan waltz', 132, 57, MINOR, [0, 3, 0, 4, 5, 3, 4, 0], ['4:2 5', '4 2 0', '2:3'], ['akordeon', 0.17], 'waltz'),
  shanghai: folk('Malam Shanghai', 'Erhu dan guzheng yang syahdu', 70, 62, PENTA, [0, 1, 2, 0, 3, 2, 1, 0], ['3:1.5 4:.5 3:2', '2 3:.5 2:.5 0:2'], ['gesek', 0.17],
    ['guzheng', 0.32, 0, '0:.5 2:.5 3:.5 5:.5 7:.5 5:.5 3:.5 2:.5'], ['guzheng', 0.22, -12, '0:2 3:2']),
};
