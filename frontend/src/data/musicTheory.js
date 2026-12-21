/** Tangga nada, laras, dan pola iringan yang dipakai musicTracks.js & musicTracksMore.js. */
export const MAJOR = [0, 2, 4, 5, 7, 9, 11];
export const MINOR = [0, 2, 3, 5, 7, 8, 10];
export const HIJAZ = [0, 1, 4, 5, 7, 8, 10];
export const PENTA = [0, 2, 4, 7, 9];
export const CHROMATIC = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
// Laras gamelan (pendekatan, dalam semitone)
export const SLENDRO = [0, 2.4, 4.8, 7.2, 9.6];
export const DEGUNG = [0, 4, 5, 7, 11];
export const SELISIR = [0, 1.4, 2.8, 6.9, 8.1];

export const arp = (roots, pattern, beat) => roots.flatMap((r) => pattern.map((p) => `${r + p}:${beat}`)).join(' ');
export const chords = (roots, beat) => roots.map((r) => `${r}+${r + 2}+${r + 4}:${beat}`).join(' ');
export const bass = (roots, beat) => roots.map((r) => `${r}:${beat}`).join(' ');
/** Iringan "um-pa(-pa)": bas lalu akor. */
export const oompah = (roots, pas = 1) => roots.map((r) => `${r - 7}:1${` ${r}+${r + 2}+${r + 4}:1`.repeat(pas)}`).join(' ');
/** Kocokan: akor di ketukan lemah, `times` kali per akor. */
export const offbeat = (roots, times) => roots.map((r) => `-:.5 ${r}+${r + 2}+${r + 4}:.5 `.repeat(times).trim()).join(' ');

// ── Progresi & pola irama ───────────────────────────────────────
export const POP = [0, 4, 5, 3, 0, 4, 3, 0];
export const WARM = [0, 3, 0, 4, 5, 3, 4, 0];
export const BEAT = [
  ['kick', 0.5, 0, 'x:1 -:1 x:.5 x:.5 -:1'],
  ['snare', 0.22, 0, '-:1 x:1'],
  ['hat', 0.1, 0, 'x:.5'],
];
export const REBANA = [
  ['rebana', 0.45, 0, 'x:1 -:.5 x:.5 x:1 -:1'],
  ['tak', 0.2, 0, '-:.5 x:.5 -:.5 x:.25 x:.25'],
];
