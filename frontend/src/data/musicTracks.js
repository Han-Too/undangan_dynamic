import { BEAT, CHROMATIC, DEGUNG, HIJAZ, MAJOR, MINOR, PENTA, POP, REBANA, SELISIR, SLENDRO, WARM, arp, bass, chords, offbeat, oompah } from './musicTheory';
import { moreTracks } from './musicTracksMore';

/**
 * Lagu bawaan, ditulis sebagai data dan disintesis di browser (utils/defaultMusic.js).
 * Isinya melodi tradisional / domain publik atau gubahan asli, jadi tidak memakai rekaman berhak cipta.
 *
 * Track : { name, desc, bpm, root (MIDI), scale, voices }
 * Voice : [instrumen, volume, geser semitone, not]. Voice pertama menentukan panjang lagu;
 *         voice yang lebih pendek diulang sampai lagunya habis (panjangnya harus habis membagi).
 * Not   : "derajat:ketukan" (0 = nada dasar, boleh negatif), "-" diam, "0+2+4" akor.
 */
// ── Melodi domain publik / tradisional ──────────────────────────
const HAPPY_BIRTHDAY =
  '-3:.75 -3:.25 -2 -3 0 -1:2 -3:.75 -3:.25 -2 -3 1 0:2 -3:.75 -3:.25 4 2 0 -1 -2 3:.75 3:.25 2 0 1 0:2';
const BIRTHDAY_WALTZ = `-:1 ${oompah([0, 4, 4, 0, 0, 3], 2)} -7 0+2+4 4+6+8 -7:2`;
const ODE_TO_JOY =
  '2 2 3 4 4 3 2 1 0 0 1 2 2:1.5 1:.5 1:2 2 2 3 4 4 3 2 1 0 0 1 2 1:1.5 0:.5 0:2';
const ODE_CHORDS = [0, 4, 0, 4, 0, 4, 0, 0];
const AULD_LANG_SYNE =
  '-3 0:1.5 0:.5 0 2 1:1.5 0:.5 1 2 0:1.5 0:.5 2 4 5:3 5 4:1.5 2:.5 2 0 1:1.5 0:.5 1 2 0:1.5 -2:.5 -2 -3 0:3';
const AULD_CHORDS = `-:1 ${chords([0, 4, 0, 3, 0, 4, 3], 4)} 0+2+4:3`;
const LULLABY =
  '2:.5 2:.5 4:2 2:.5 2:.5 4:2 2:.5 4:.5 7 6:1.5 5:.5 5 4 1:.5 2:.5 3 1 1:.5 2:.5 3:2 1:.5 3:.5 6:.5 5:.5 4 6 7:2';
const BRIDAL =
  '-3 0:.75 0:.25 0:2 -3 1:.75 -1:.25 0:2 -3 0:.75 3:.25 3 2:.75 1:.25 0 -1:.75 0:.25 1:2 ' +
  '-3 0:.75 0:.25 0:2 -3 1:.75 -1:.25 0:2 -3 0:.75 2:.25 4 2:.75 0:.25 -2 1:.75 2:.25 0:2';
const CANON = [0, 4, 5, 2, 3, 0, 3, 4];
const JINGLE =
  '2 2 2:2 2 2 2:2 2 4 0:1.5 1:.5 2:4 3 3 3:1.5 3:.5 3 2 2 2:.5 2:.5 2 1 1 2 1:2 4:2 ' +
  '2 2 2:2 2 2 2:2 2 4 0:1.5 1:.5 2:4 3 3 3:1.5 3:.5 3 2 2 2:.5 2:.5 4 4 3 1 0:4';
const JINGLE_CHORDS = [0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 1, 1, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 4, 4, 0, 0];
const SILENT_NIGHT =
  '4:1.5 5:.5 4 2:3 4:1.5 5:.5 4 2:3 8:2 8 6:3 7:2 7 4:3 5:2 5 7:1.5 6:.5 5 4:1.5 5:.5 4 2:3 ' +
  '5:2 5 7:1.5 6:.5 5 4:1.5 5:.5 4 2:3 8:2 8 10:1.5 8:.5 6 7:3 9:3 7:1.5 4:.5 2 4:1.5 3:.5 1 0:6';
const SILENT_CHORDS = [0, 0, 0, 0, 4, 4, 0, 0, 3, 3, 0, 0, 3, 3, 0, 0, 4, 4, 0, 0, 0, 4, 0, 0];
// Pentatonik: 0=do 1=re 2=mi 3=sol 4=la 5=do'
const MO_LI_HUA =
  '2 2:.5 3:.5 4:.5 5:.5 5:.5 4:.5 3 3:.5 4:.5 3:2 2 2:.5 3:.5 4:.5 5:.5 5:.5 4:.5 3 3:.5 4:.5 3:2 ' +
  '3 3 3 2:.5 3:.5 4 4 3:2 2 1:.5 2:.5 3 2:.5 1:.5 0 0:.5 1:.5 0:2 2:.5 1:.5 0:.5 2:.5 1:1.5 2:.5 3 4:.5 5:.5 3:2 ' +
  '1 2:.5 3:.5 1:.5 2:.5 0:.5 -1:.5 -2:2 -1 0 1:1.5 2:.5 0:.5 1:.5 0:.5 -1:.5 -2:4';
// Kromatik dari A
const SAKURA =
  '0 0 2:2 0 0 2:2 0 2 3 2 0 2:.5 0:.5 -4:2 -5 -9 -5 -4 -5 -5:.5 -9:.5 -10:2 ' +
  '0 2 3 2 0 2:.5 0:.5 -4:2 -5 -9 -5 -4 -5 -5:.5 -9:.5 -10:2 0 0 2:2 0 0 2:2 -5 -4 2:.5 0:.5 -4 -5:4';
const ARIRANG =
  '-2:1.5 -1:.5 -2:.5 -1:.5 0:1.5 1:.5 0:.5 1:.5 2 1:.5 2:.5 0:.5 -1:.5 -2:1.5 -1:.5 -2:.5 -1:.5 ' +
  '0:1.5 1:.5 0:.5 1:.5 2:.5 1:.5 0:.5 -1:.5 -2:.5 -1:.5 0:1.5 1:.5 0 0:3 ' +
  '3:2 3 3 2 1 2 1:.5 2:.5 0:.5 -1:.5 -2:1.5 -1:.5 -2:.5 -1:.5 ' +
  '0:1.5 1:.5 0:.5 1:.5 2:.5 1:.5 0:.5 -1:.5 -2:.5 -1:.5 0:1.5 1:.5 0 0:3';

export const musicTracks = {
  // ── Adat Nusantara ──
  jawa: {
    name: 'Gamelan Jawa', desc: 'Saron, gender, dan gong laras slendro', bpm: 60, root: 60, scale: SLENDRO,
    voices: [
      ['saron', 0.42, 0, '1 0 1 -1 1 2 3 2 3 4 3 2 1 2 1 0 2 3 4 3 5 4 3 2 1 2 3 1 2 1 -1 0'],
      ['gender', 0.2, 0, '1:.5 3:.5 0:.5 3:.5 1:.5 4:.5 -1:.5 2:.5 1:.5 4:.5 2:.5 5:.5 3:.5 5:.5 2:.5 4:.5 3:.5 5:.5 4:.5 6:.5 3:.5 5:.5 2:.5 4:.5 1:.5 3:.5 2:.5 4:.5 1:.5 3:.5 0:.5 2:.5'],
      ['suling', 0.13, 12, '-:4 1:1.5 2:.5 3:2 3:.5 4:.5 5:3 3 2 0:2 -:4 5 4:.5 3:.5 2:2 1 2:.5 3:.5 1:2 2:.5 1:.5 -1 0:2'],
      ['kendang', 0.3, 0, '-:2 x:1 7:.5 7:.5 x:1 -:1 7:1 x:1'],
      ['gong', 0.75, -24, '0:16'],
      ['kenong', 0.22, 0, '-:3 0:1'],
    ],
  },
  jawaRiang: {
    name: 'Lancaran Jawa', desc: 'Gamelan riang untuk tradisi dan selamatan', bpm: 104, root: 62, scale: SLENDRO,
    voices: [
      ['saron', 0.42, 0, '0 2 0 2 3 2 1 0 0 2 0 2 4 3 2 3 5 3 4 3 2 3 1 2 3 2 1 2 1 0 -1 0'],
      ['bonang', 0.2, 12, '-:.5 0:.5 -:.5 2:.5'],
      ['kendang', 0.38, 0, 'x:1 7:.5 7:.5 x:.5 7:.5 x:1'],
      ['gong', 0.6, -24, '0:8'],
      ['kenong', 0.22, 0, '-:1 0:1'],
    ],
  },
  sunda: {
    name: 'Kacapi Suling Sunda', desc: 'Petikan kacapi dan suling laras degung', bpm: 66, root: 60, scale: DEGUNG,
    voices: [
      ['suling', 0.3, 12, '-:2 3:.5 4:.5 5:3 4:.5 3:.5 2 3:3 1 2:.5 1:.5 0:3 2 3 4:.5 3:.5 5:2.5 4:.5 3 2:.5 1:.5 2:2 3:.5 2:.5 1 0:4'],
      ['kacapi', 0.3, 0, '0:.5 3:.5 5:.5 3:.5 2:.5 5:.5 3:.5 5:.5 0:.5 4:.5 5:.5 4:.5 3:.5 5:.5 2:.5 1:.5'],
      ['kacapi', 0.36, -12, '0:2 3:2 0:2 2:1 1:1'],
      ['gong', 0.4, -24, '0:16'],
    ],
  },
  bali: {
    name: 'Gamelan Bali', desc: 'Gangsa bersahutan dan gong laras selisir', bpm: 112, root: 61, scale: SELISIR,
    voices: [
      ['gangsa', 0.4, 0, '0:2 2:2 3:2 2:2 4:2 3:2 2 1 0:2 0:2 1:2 2:2 3:2 5:2 4:2 3 1 0:2'],
      ['gangsa', 0.17, 12, '0:.5 1:.5 -:.5 1:.5 0:.5 -:.5 0:.5 1:.5'],
      ['gangsa', 0.15, 12, '-:.5 2:.5 3:.5 2:.5 -:.5 3:.5 2:.5 -:.5'],
      ['kendang', 0.32, 0, 'x:1 7:.5 7:.5 x:.5 x:.5 7:1'],
      ['gong', 0.7, -24, '0:16'],
      ['tak', 0.1, 0, 'x:1'],
    ],
  },
  baliHening: {
    name: 'Rindik Bali', desc: 'Bambu dan suling yang hening', bpm: 58, root: 61, scale: SELISIR,
    voices: [
      ['suling', 0.24, 12, '0:3 1 2:4 3:2 2 1 0:4 2:2 3:2 5:3 4 3:2 1:2 0:4'],
      ['bambu', 0.34, 0, '0:.5 2:.5 3:.5 2:.5 1:.5 3:.5 2:.5 3:.5'],
      ['gong', 0.45, -24, '0:16'],
    ],
  },
  minang: {
    name: 'Talempong Minang', desc: 'Talempong, saluang, dan gandang', bpm: 108, root: 62, scale: MAJOR,
    voices: [
      ['bonang', 0.4, 0, '0:.5 1:.5 2 4:.5 3:.5 2 3:.5 2:.5 1 2:.5 1:.5 0 2:.5 3:.5 4 5:.5 4:.5 3 4:.5 3:.5 2 1:.5 2:.5 0 ' +
        '4:.5 4:.5 5 4:.5 3:.5 2 3:.5 3:.5 4 3:.5 2:.5 1 2:.5 3:.5 4 3:.5 2:.5 1 2:.5 1:.5 -1 0:2'],
      ['bonang', 0.17, -12, '0:.5 4:.5 0:.5 4:.5 1:.5 4:.5 1:.5 4:.5'],
      ['suling', 0.13, 12, '4:4 3:2 2:2 4:3 3 2:4 4:4 3:3 2 4:2 1:2 0:4'],
      ['kendang', 0.38, 0, 'x:.75 7:.25 x:.5 7:.5'],
      ['gong', 0.35, -12, '0:8'],
    ],
  },
  batak: {
    name: 'Gondang Batak', desc: 'Taganing, hasapi, dan ogung', bpm: 116, root: 60, scale: MAJOR,
    voices: [
      ['kacapi', 0.4, 12, '2:.5 3:.5 4 4:.5 3:.5 2 1:.5 2:.5 3 2:.5 1:.5 0 2:.5 3:.5 4 5:.5 4:.5 3 2:.5 1:.5 -1 0:2 ' +
        '4 4:.5 5:.5 4 2 3 3:.5 4:.5 3 1 2:.5 3:.5 4:.5 3:.5 2 1 0:.5 1:.5 -1 0:2'],
      ['taganing', 0.4, 0, '0:.5 4:.5 7:.5 4:.5 0:.5 0:.5 7:1'],
      ['gong', 0.4, -12, '0:2 4:2'],
      ['tak', 0.13, 0, 'x:.5 x:.25 x:.25'],
    ],
  },
  bugis: {
    name: 'Kecapi Bugis', desc: 'Kecapi, suling, dan gendang Sulawesi', bpm: 92, root: 62, scale: PENTA,
    voices: [
      ['kacapi', 0.42, 0, '3:.5 3:.5 4:.5 3:.5 2:.5 3:.5 2:.5 1:.5 0 1:.5 2:.5 1:2 3:.5 3:.5 4:.5 5:.5 4:.5 3:.5 2:.5 1:.5 2 1:.5 -1:.5 0:2'],
      ['suling', 0.15, 12, '3:3 2 1:4 4:2 3:2 1:2 0:2'],
      ['kacapi', 0.24, -12, '0 3 0 2'],
      ['kendang', 0.32, 0, 'x:1 7:.5 7:.5 -:.5 x:.5 7:1'],
    ],
  },
  toraja: {
    name: 'Bambu Toraja', desc: 'Paduan suling bambu Pa’pompang', bpm: 72, root: 60, scale: MAJOR,
    voices: [
      ['suling', 0.32, 12, '4:1.5 3:.5 2 4 5:2 4:2 3:1.5 2:.5 1 3 2:4 4:1.5 5:.5 7 5 4:2 2:2 3 2 1 -1 0:4'],
      ['suling', 0.15, 0, chords([0, 3, 4, 0, 0, 0, 4, 0], 4)],
      ['suling', 0.22, -12, bass([0, 3, 4, 0, 0, 0, 4, 0], 4)],
      ['kendang', 0.32, -3, 'x:2 -:1 x:1'],
    ],
  },
  betawi: {
    name: 'Gambang Kromong Betawi', desc: 'Gambang, tehyan, dan gendang', bpm: 116, root: 62, scale: PENTA,
    voices: [
      ['bambu', 0.42, 0, '3:.5 4:.5 5:.5 4:.5 3 2 1:.5 2:.5 3:.5 2:.5 1:2 2:.5 3:.5 4:.5 3:.5 2 1 0:.5 1:.5 2:.5 1:.5 0:2 ' +
        '5 5:.5 6:.5 5 4 3:.5 4:.5 5:.5 4:.5 3:2 4:.5 3:.5 2:.5 1:.5 2 3 1:.5 2:.5 1:.5 -1:.5 0:2'],
      ['gesek', 0.12, 12, '3:3 2 1:4 2:3 1 0:4 5:3 4 3:4 2:2 3:2 1:2 0:2'],
      ['bonang', 0.14, 0, '0:.5 3:.5 2:.5 3:.5'],
      ['kendang', 0.38, 0, 'x:.5 7:.5 7:.5 x:.5 -:.5 x:.5 7:1'],
      ['gong', 0.4, -12, '-:3 0:1'],
    ],
  },
  melayu: {
    name: 'Zapin Melayu', desc: 'Akordeon, gambus, dan marwas', bpm: 100, root: 57, scale: [0, 2, 3, 5, 7, 8, 11],
    voices: [
      ['akordeon', 0.2, 12, '4:1.5 3:.5 2 3 4 5:.5 4:.5 3:2 3:1.5 2:.5 1 2 3:.5 2:.5 1 0:2 4:.5 5:.5 7 6:.5 5:.5 4 5:.5 4:.5 3 2:2 3:.5 2:.5 1 2:.5 1:.5 -1 0:4'],
      ['gambus', 0.4, 0, '0:.5 2:.5 4:.5 2:.5 0:.5 4:.5 2:.5 4:.5 3:.5 5:.5 7:.5 5:.5 4:.5 6:.5 4:.5 1:.5'],
      ['rebana', 0.4, 0, 'x:.5 -:.5 7:.5 7:.5 x:.5 7:.5 x:1'],
    ],
  },
  aceh: {
    name: 'Rapai Aceh', desc: 'Serune kalee dan tabuhan rapai', bpm: 118, root: 62, scale: [0, 1, 3, 5, 7, 8, 10],
    voices: [
      ['serune', 0.2, 12, '0:2 1:.5 2:.5 1 0:2 -1 0 2:.5 3:.5 4:2 3 2:.5 1:.5 0:3 4:2 5:.5 4:.5 3 4:3 2 3:.5 2:.5 1 2:.5 1:.5 -1 0:4'],
      ['rebana', 0.55, 0, 'x:.5 7:.25 7:.25 x:.5 7:.5 x:.5 x:.5 7:1'],
      ['tak', 0.22, 0, '-:.5 x:.5'],
      ['gambus', 0.2, -12, '0 4 0 6'],
    ],
  },
  gayo: {
    name: 'Senandung Gayo', desc: 'Suling dan canang dataran tinggi', bpm: 74, root: 62, scale: MINOR,
    voices: [
      ['suling', 0.3, 12, '4:3 3:.5 2:.5 3:2 2 1 2:2 1:.5 0:.5 -1 0:4 2:1.5 3:.5 4:2 5 4 3:2 2 1:.5 2:.5 1 -1 0:4'],
      ['bonang', 0.2, 0, '0:.5 4:.5 2:.5 4:.5 0:.5 4:.5 3:.5 4:.5'],
      ['rebana', 0.35, 0, 'x:1.5 7:.5 x:1 7:1'],
      ['gong', 0.3, -12, '0:8'],
    ],
  },

  // ── Asia Timur ──
  tionghoa: {
    name: 'Mo Li Hua (Bunga Melati)', desc: 'Lagu rakyat Tionghoa dengan guzheng dan erhu', bpm: 78, root: 62, scale: PENTA,
    voices: [
      ['guzheng', 0.44, 0, MO_LI_HUA],
      ['gesek', 0.1, 12, MO_LI_HUA],
      ['guzheng', 0.18, -12, '0:.5 3:.5 5:.5 7:.5 5:.5 3:.5 2:.5 3:.5'],
    ],
  },
  imlek: {
    name: 'Perayaan Imlek', desc: 'Dizi, guzheng, dan tambur barongsai', bpm: 126, root: 62, scale: PENTA,
    voices: [
      ['suling', 0.24, 12, '3:.5 4:.5 5 4:.5 3:.5 2 3 3:.5 2:.5 1:2 2:.5 3:.5 4 3:.5 2:.5 1 0:.5 1:.5 -1 0:2 5 5:.5 6:.5 7 5 4:.5 5:.5 4:.5 3:.5 2:2 3 2:.5 1:.5 2 3 1 -1 0:2'],
      ['guzheng', 0.32, 0, '0:.5 3:.5 2:.5 3:.5 0:.5 4:.5 3:.5 2:.5'],
      ['taganing', 0.42, -5, 'x:1 x:.5 x:.5 x:.5 x:.5 x:1'],
      ['simbal', 0.13, 0, 'x:1 -:1 x:.5 x:.5 x:1'],
    ],
  },
  tionghoaTenang: {
    name: 'Taman Giok', desc: 'Guzheng dan seruling yang tenang', bpm: 60, root: 60, scale: PENTA,
    voices: [
      ['guzheng', 0.42, 0, '0:.5 2:.5 3:.5 5:.5 7:2 6:.5 5:.5 4:.5 3:.5 5:2 2:.5 3:.5 4:.5 5:.5 6:2 5:.5 4:.5 3:.5 2:.5 1:2 0:.5 3:.5 5:.5 7:.5 8:2 7:.5 5:.5 4:.5 3:.5 4:2 3:.5 2:.5 1:.5 -1:.5 0:2 -2 0:3'],
      ['suling', 0.15, 12, '-:2 3:4 2:2 4:4 3 1:3 -:2 5:4 4:2 2:2 0:4 -:2'],
      ['guzheng', 0.22, -12, '0:4 3:4 4:4 1:4 0:4 4:4 1:4 0:4'],
    ],
  },
  jepang: {
    name: 'Sakura Sakura', desc: 'Lagu rakyat Jepang dengan koto', bpm: 68, root: 69, scale: CHROMATIC,
    voices: [
      ['guzheng', 0.44, 0, SAKURA],
      ['suling', 0.1, 0, SAKURA],
      ['guzheng', 0.24, -24, '0 7 12:2 0 7 12:2 -4 3 8:2 -4 3 8:2 -5 2 7:2 -5 2 7:2 -4 3 8:2 ' +
        '-4 3 8:2 -5 2 7:2 -5 2 7:2 0 7 12:2 0 7 12:2 -4 3 8:2 -5 2 7:2'],
    ],
  },
  korea: {
    name: 'Arirang', desc: 'Lagu rakyat Korea dengan gayageum', bpm: 88, root: 67, scale: PENTA,
    voices: [
      ['guzheng', 0.42, 0, ARIRANG],
      ['gesek', 0.1, 0, ARIRANG],
      ['guzheng', 0.2, -12, '0 3 5'],
      ['taganing', 0.22, -7, 'x:1.5 x:.5 x:1'],
    ],
  },
  waisak: {
    name: 'Hening Waisak', desc: 'Genta dan seruling untuk perenungan', bpm: 50, root: 60, scale: PENTA,
    voices: [
      ['suling', 0.24, 12, '0:3 1 2:4 3:3 2 1:4 2:2 3:2 4:4 3:2 1:2 0:4'],
      ['gong', 0.4, -12, '0:8'],
      ['lonceng', 0.16, 0, '-:4 3:4'],
      ['pad', 0.1, 0, '0+3:8 1+3:8'],
    ],
  },

  // ── Islami ──
  islami: {
    name: 'Gambus Islami', desc: 'Petikan gambus, ney, dan rebana', bpm: 88, root: 62, scale: HIJAZ,
    voices: [
      ['gambus', 0.42, 0, '4:.5 4:.5 5:.5 4:.5 3 2 3:.5 2:.5 1:.5 2:.5 0:2 2:.5 3:.5 4 5:.5 4:.5 3 4:.5 3:.5 2:.5 1:.5 2:2 ' +
        '4 7 6:.5 5:.5 4 5:.5 4:.5 3:.5 2:.5 3:2 2:.5 3:.5 2:.5 1:.5 2 1:.5 0:.5 -1:.5 1:.5 0:3'],
      ['suling', 0.13, 12, '4:4 2:2 0:2 4:3 3 2:4 4:2 7:2 5:2 3:2 2:4 0:4'],
      ['gambus', 0.24, -12, '0:1.5 4:.5 0:2'],
      ...REBANA,
    ],
  },
  islamiTenang: {
    name: 'Senandung Doa', desc: 'Ney dan pad lembut untuk doa dan pengajian', bpm: 58, root: 60, scale: HIJAZ,
    voices: [
      ['suling', 0.28, 12, '0:2 1:.5 2:1.5 3:2 2:2 4:3 3:.5 2:.5 1 0:3 4:2 5:.5 4:1.5 7:3 6:.5 5:.5 4:2 3 2 1 0:3'],
      ['pad', 0.13, 0, '0+4:8 0+2+4:8 3+5+7:8 0+4:8'],
      ['gambus', 0.24, 0, '0:.5 2:.5 4:.5 7:.5 4:2 0:.5 3:.5 5:.5 7:.5 5:2'],
    ],
  },
  lebaran: {
    name: 'Semarak Lebaran', desc: 'Bedug, rebana, dan akordeon', bpm: 104, root: 60, scale: MAJOR,
    voices: [
      ['akordeon', 0.18, 12, '2 4 4 5:.5 4:.5 3 2 1:2 1 3 3 4:.5 3:.5 2 1 0:2 4 7 6 5 5 4 3:2 3:.5 4:.5 5 4 2 1 -1 0:2'],
      ['gambus', 0.3, 0, arp([0, 4, 4, 0, 0, 3, 4, 0], [0, 2, 4, 2, 0, 2, 4, 2], 0.5)],
      ['bedug', 0.6, 0, 'x:1 -:1 x:.5 x:.5 -:1'],
      ...REBANA,
    ],
  },

  // ── Pernikahan ──
  klasik: {
    name: 'Canon', desc: 'Pachelbel, piano dan gesek', bpm: 66, root: 62, scale: MAJOR,
    voices: [
      ['piano', 0.38, 12, '2:2 1:2 0:2 -1:2 -2:2 -3:2 -2:2 -1:2 0 2 4 3 2 0 2 1 0 -2 0 4 3 5 4 3'],
      ['piano', 0.18, 0, arp(CANON, [-7, -3, 0, 2], 0.5)],
      ['pad', 0.07, 0, chords(CANON, 2)],
    ],
  },
  mars: {
    name: 'Bridal Chorus', desc: 'Mars pengantin karya Wagner', bpm: 72, root: 65, scale: MAJOR,
    voices: [
      ['piano', 0.4, 12, BRIDAL],
      ['pad', 0.12, 0, chords([0, 0, 3, 4, 0, 0, 0, 0], 4)],
      ['piano', 0.2, -12, arp([0, 0, 3, 4, 0, 0, 0, 0], [0, 4, 7, 4], 1)],
    ],
  },
  romantis: {
    name: 'Janji Suci', desc: 'Piano romantis yang lembut', bpm: 72, root: 60, scale: MAJOR,
    voices: [
      ['piano', 0.4, 12, '4:1.5 2:.5 4 7 6:2 4 1 5:1.5 4:.5 2 0 3 4 5:2 7:1.5 6:.5 4 2 1 4 6:2 5:1.5 4:.5 3 5 4 2 0:2'],
      ['piano', 0.2, 0, arp(POP, [-7, -3, 0, 2, 4, 2, 0, -3], 0.5)],
      ['pad', 0.07, 0, chords(POP, 4)],
    ],
  },
  taman: {
    name: 'Taman Bunga', desc: 'Harpa dan seruling', bpm: 80, root: 65, scale: MAJOR,
    voices: [
      ['suling', 0.2, 12, '2:2 4 3:2 5 4:1.5 3:.5 2 1:3 0:2 2 5:2 4 3 2 1 0:3'],
      ['kacapi', 0.28, 0, arp([0, 3, 0, 4, 5, 3, 4, 0], [-7, -3, 0, 2, 4, 2], 0.5)],
      ['pad', 0.06, 0, chords([0, 3, 0, 4, 5, 3, 4, 0], 3)],
    ],
  },
  waltz: {
    name: 'Waltz Cinta', desc: 'Waltz romantis untuk pasangan', bpm: 96, root: 62, scale: MAJOR,
    voices: [
      ['gesek', 0.13, 12, '4:2 2 4:2 5 4 3 1 3:3 3:2 1 3:2 4 3 2 1 2:3 4:2 2 4:2 7 7 6 5 5:3 5 4 3 2:2 4 3 2 1 0:3'],
      ['piano', 0.26, 0, oompah([0, 0, 4, 4, 4, 4, 4, 0, 0, 0, 3, 3, 3, 0, 4, 0], 2)],
      ['musicbox', 0.1, 24, '-:1 4:.5 2:.5 4:1'],
    ],
  },
  akustik: {
    name: 'Senja Akustik', desc: 'Petikan gitar yang hangat', bpm: 88, root: 60, scale: MAJOR,
    voices: [
      ['gitar', 0.4, 12, '2 2:.5 3:.5 4 2 3:1.5 5:.5 4:2 4 2:.5 1:.5 0 2 1:4 5 5:.5 4:.5 2 0 3 5 4:2 4:.5 3:.5 1 -1 1 0:4'],
      ['gitar', 0.26, 0, arp(WARM, [-7, 0, 2, 4, 2, 4, 2, 0], 0.5)],
      ['tak', 0.07, 0, '-:1 x:1'],
    ],
  },
  ceria: {
    name: 'Kita Berdua', desc: 'Ukulele dan siulan ceria', bpm: 116, root: 60, scale: MAJOR,
    voices: [
      ['siul', 0.18, 12, '4 4:.5 2:.5 4 5 5:.5 4:.5 3 5:2 4 2:.5 0:.5 2 4 1:3 -:1 5 5:.5 4:.5 2 0 3:.5 4:.5 5 3:2 4 3 1 -1 0:3 -:1'],
      ['gitar', 0.24, 12, offbeat(WARM, 4)],
      ['bass', 0.3, -24, arp(WARM, [0, 4], 2)],
      ['tak', 0.16, 0, '-:1 x:1'],
    ],
  },
  pedangPora: {
    name: 'Mars Pedang Pora', desc: 'Brass dan genderang seremonial', bpm: 96, root: 58, scale: MAJOR,
    voices: [
      ['brass', 0.22, 12, '0 0:.75 0:.25 2 4 4:1.5 3:.5 2:2 3 3:.75 4:.25 5 3 4:4 7 7:.75 6:.25 5 4 5:1.5 4:.5 3:2 1 4:.75 3:.25 1 -1 0:4'],
      ['brass', 0.09, 0, chords([0, 0, 3, 0, 0, 3, 4, 0], 4)],
      ['snare', 0.2, 0, 'x:1 x:.5 x:.25 x:.25 x:1 x:.5 x:.5'],
      ['kick', 0.45, 0, 'x:2'],
    ],
  },

  // ── Ulang tahun ──
  ultahAnak: {
    name: 'Selamat Ulang Tahun (Anak)', desc: 'Happy Birthday dengan kotak musik', bpm: 126, root: 65, scale: MAJOR,
    voices: [
      ['musicbox', 0.44, 12, HAPPY_BIRTHDAY],
      ['gitar', 0.24, 0, BIRTHDAY_WALTZ],
      ['tak', 0.13, 0, '-:2 x:1'],
    ],
  },
  ultahDigital: {
    name: 'Selamat Ulang Tahun (8-bit)', desc: 'Happy Birthday bergaya game', bpm: 138, root: 65, scale: MAJOR,
    voices: [
      ['chip', 0.2, 12, HAPPY_BIRTHDAY],
      ['chip', 0.08, 0, BIRTHDAY_WALTZ],
      ['hat', 0.12, 0, 'x:.5'],
      ['kick', 0.35, 0, '-:1 x:1 -:1'],
    ],
  },
  ultahTropis: {
    name: 'Selamat Ulang Tahun (Tropis)', desc: 'Happy Birthday dengan marimba', bpm: 120, root: 65, scale: MAJOR,
    voices: [
      ['bambu', 0.44, 12, HAPPY_BIRTHDAY],
      ['gitar', 0.24, 0, BIRTHDAY_WALTZ],
      ['kendang', 0.32, 5, '7:.5 7:.5 x:1 7:1'],
    ],
  },
  ultahPesta: {
    name: 'Selamat Ulang Tahun (Pesta)', desc: 'Happy Birthday dengan beat pesta', bpm: 132, root: 65, scale: MAJOR,
    voices: [
      ['synth', 0.2, 12, HAPPY_BIRTHDAY],
      ['piano', 0.24, 0, BIRTHDAY_WALTZ],
      ['kick', 0.5, 0, '-:1 x:1 -:1'],
      ['snare', 0.18, 0, 'x:1 -:1 x:1'],
      ['hat', 0.09, 0, 'x:.5'],
    ],
  },
  ultahPiano: {
    name: 'Selamat Ulang Tahun (Piano)', desc: 'Happy Birthday yang lembut', bpm: 84, root: 65, scale: MAJOR,
    voices: [
      ['piano', 0.42, 12, HAPPY_BIRTHDAY],
      ['piano', 0.17, 0, BIRTHDAY_WALTZ],
      ['pad', 0.07, 0, `-:1 ${chords([0, 4, 4, 0, 0, 3, 0], 3)} 0+2+4:2`],
    ],
  },

  // ── Kelahiran, wisuda, pencapaian ──
  ninaBobo: {
    name: 'Lullaby', desc: 'Nina bobo karya Brahms', bpm: 80, root: 60, scale: MAJOR,
    voices: [
      ['musicbox', 0.42, 12, LULLABY],
      ['piano', 0.17, 0, `-:1 ${arp([0, 0, 0, 0, 4, 4, 4], [0, 2, 4], 1)} 0 2`],
      ['pad', 0.07, 0, `-:1 ${chords([0, 0, 0, 0, 4, 4, 4], 3)} 0+2+4:2`],
    ],
  },
  wisuda: {
    name: 'Mars Wisuda', desc: 'Aransemen Pomp and Circumstance, brass dan gesek', bpm: 80, root: 67, scale: MAJOR,
    voices: [
      ['brass', 0.2, 0, '0:2 -1:.5 0:.5 1 -2:2 -3:2 -4:2 -5:.5 -4:.5 -3 -6:4 0:2 -1:.5 0:.5 1 -2:2 -3:2 -4 -3 -2 -1 0:4'],
      ['pad', 0.13, -12, chords([0, 0, 3, 4, 0, 0, 3, 0], 4)],
      ['bass', 0.3, -24, arp([0, 0, 3, 4, 0, 0, 3, 0], [0, 4], 2)],
      ['snare', 0.08, 0, 'x:1 x:.5 x:.5'],
    ],
  },
  gembira: {
    name: 'Ode to Joy', desc: 'Beethoven, untuk ucapan selamat dan sukacita', bpm: 112, root: 62, scale: MAJOR,
    voices: [
      ['piano', 0.38, 12, ODE_TO_JOY],
      ['pad', 0.12, 0, chords(ODE_CHORDS, 4)],
      ['piano', 0.2, 0, arp(ODE_CHORDS, [-7, 0, 2, 0], 1)],
    ],
  },
  semangat: {
    name: 'Langkah Baru', desc: 'Piano optimis dan penuh semangat', bpm: 108, root: 60, scale: MAJOR,
    voices: [
      ['piano', 0.38, 12, '2 4:.5 4:.5 4 5 4:.5 1:.5 1 4:2 2 0:.5 0:.5 2 4 3:.5 4:.5 5 5:2 7 7:.5 6:.5 4 2 4:.5 6:.5 8 6:2 5 7:.5 5:.5 4 3 2 1 0:2'],
      ['gitar', 0.2, 0, arp(POP, [0, 2, 4, 2, 0, 2, 4, 2], 0.5)],
      ['bass', 0.3, -24, arp(POP, [0, 0], 2)],
      ['kick', 0.35, 0, 'x:2'],
      ['tak', 0.14, 0, '-:1 x:1'],
    ],
  },

  // ── Hari raya ──
  natal: {
    name: 'Jingle Bells', desc: 'Lonceng Natal yang ceria', bpm: 160, root: 67, scale: MAJOR,
    voices: [
      ['musicbox', 0.4, 12, JINGLE],
      ['piano', 0.2, 0, oompah(JINGLE_CHORDS)],
      ['simbal', 0.07, 12, 'x:1'],
    ],
  },
  malamKudus: {
    name: 'Malam Kudus', desc: 'Silent Night yang hangat', bpm: 92, root: 60, scale: MAJOR,
    voices: [
      ['musicbox', 0.36, 12, SILENT_NIGHT],
      ['piano', 0.18, 0, arp(SILENT_CHORDS, [-7, 0, 2], 1)],
      ['pad', 0.09, 0, chords(SILENT_CHORDS, 3)],
    ],
  },
  tahunBaru: {
    name: 'Auld Lang Syne', desc: 'Lagu tahun baru dengan lonceng', bpm: 104, root: 65, scale: MAJOR,
    voices: [
      ['musicbox', 0.36, 12, AULD_LANG_SYNE],
      ['piano', 0.2, 0, AULD_CHORDS],
      ['kick', 0.4, 0, '-:1 x:1'],
      ['hat', 0.1, 0, 'x:.5'],
    ],
  },
  merdeka: {
    name: 'Mars Kemerdekaan', desc: 'Mars gubahan asli dengan brass dan drum', bpm: 116, root: 60, scale: MAJOR,
    voices: [
      ['brass', 0.22, 12, '0 0:.75 0:.25 2 4 4:.75 3:.25 1 -1:2 1 1:.75 1:.25 3 4 2:.75 1:.25 2 0:2 4:.75 4:.25 4 2 4 5:.75 4:.25 3 5:2 4:.75 3:.25 1 -1 1 0:4'],
      ['bass', 0.34, -24, arp([0, 4, 4, 0, 0, 3, 4, 0], [0, 4, 0, 4], 1)],
      ['snare', 0.2, 0, 'x:.5 x:.25 x:.25 x:.5 x:.5'],
      ['kick', 0.42, 0, 'x:1'],
    ],
  },

  // ── Suasana ──
  kenangan: {
    name: 'Kenangan', desc: 'Auld Lang Syne, untuk reuni dan perpisahan', bpm: 76, root: 65, scale: MAJOR,
    voices: [
      ['gitar', 0.42, 12, AULD_LANG_SYNE],
      ['gitar', 0.17, 0, AULD_CHORDS],
      ['pad', 0.09, 0, AULD_CHORDS],
    ],
  },
  keluarga: {
    name: 'Rumah yang Hangat', desc: 'Gitar dan piano untuk keluarga', bpm: 92, root: 62, scale: MAJOR,
    voices: [
      ['piano', 0.36, 12, '4 2 3 4 5:2 3:2 4 2 0 2 1:4 2 2:.5 3:.5 5 4 3 5 3:2 4 3 1 -1 0:4'],
      ['gitar', 0.26, 0, arp(WARM, [-7, 0, 2, 0], 1)],
      ['pad', 0.05, 0, chords(WARM, 4)],
    ],
  },
  tropis: {
    name: 'Angin Pantai', desc: 'Marimba dan ukulele tropis', bpm: 112, root: 60, scale: MAJOR,
    voices: [
      ['bambu', 0.42, 12, '4:.5 4:.5 2:.5 4:.5 -:.5 5:.5 4 3:.5 3:.5 5:.5 3:.5 -:.5 4:.5 3 4:.5 2:.5 0:.5 2:.5 -:.5 3:.5 2 1:.5 1:.5 3:.5 1:.5 -1:2'],
      ['gitar', 0.24, 12, offbeat([0, 3, 0, 4], 4)],
      ['bass', 0.32, -24, arp([0, 3, 0, 4], [0, 4], 2)],
      ['kendang', 0.26, 5, 'x:1 7:.5 7:.5 -:.5 7:.5 x:1'],
    ],
  },
  jazz: {
    name: 'Malam Elegan', desc: 'Jazz santai dengan piano dan bas', bpm: 96, root: 60, scale: MAJOR,
    voices: [
      ['piano', 0.34, 12, '-:.67 4:.33 5:.67 4:.33 3:2 -:.67 3:.33 4:.67 3:.33 1:2 -:.67 6:.33 7:.67 6:.33 4 2 3:.67 2:.33 1:.67 -1:.33 0:2'],
      ['piano', 0.13, 0, '-:1 1+3+5+7:1 -:2 -:1 1+3+4+6:1 -:2 -:1 0+2+4+6:1 -:2 -:1 1+3+4+6:1 0+2+4+6:2'],
      ['bass', 0.4, -24, '1 3 5 3 4 3 2 1 0 2 4 5 4 1 0 -3'],
      ['hat', 0.1, 0, 'x:1 x:.67 x:.33'],
    ],
  },
  retro: {
    name: 'Retro Disco', desc: 'Synth dan beat 80-an', bpm: 118, root: 57, scale: MINOR,
    voices: [
      ['synth', 0.18, 12, '4:.5 4:.5 -:.5 3:.5 4 2 5:.5 5:.5 -:.5 4:.5 2:2 4:.5 4:.5 -:.5 3:.5 2 4 3:.5 2:.5 1:.5 -1:.5 1:2'],
      ['bass', 0.36, -12, arp([-7, -2, -5, -1], [0, 7, 0, 7, 0, 7, 0, 7], 0.5)],
      ['synth', 0.05, 0, chords([0, 5, 2, 6], 4)],
      ['kick', 0.5, 0, 'x:1'],
      ['snare', 0.2, 0, '-:1 x:1'],
      ['hat', 0.12, 0, '-:.5 x:.5'],
    ],
  },
  pesta: {
    name: 'Malam Pesta', desc: 'Pop elektronik yang enerjik', bpm: 124, root: 60, scale: MAJOR,
    voices: [
      ['synth', 0.17, 12, '4:.5 4:.5 5:.5 4:.5 2 4 1:.5 1:.5 4:.5 1:.5 6:2 5:.5 5:.5 4:.5 2:.5 0 2 3:.5 3:.5 5:.5 4:.5 3:2'],
      ['piano', 0.2, 0, chords([0, 0, 4, 4, 5, 5, 3, 3], 2)],
      ['bass', 0.36, -24, arp([0, 4, 5, 3], [0, 0, 0, 0, 0, 0, 0, 0], 0.5)],
      ...BEAT,
    ],
  },
  korporat: {
    name: 'Inspirasi', desc: 'Instrumental profesional yang optimis', bpm: 104, root: 62, scale: MAJOR,
    voices: [
      ['piano', 0.32, 12, '0:.5 2:.5 4:.5 2:.5 4:2 1:.5 4:.5 6:.5 4:.5 6:2 0:.5 2:.5 5:.5 2:.5 7:2 0:.5 3:.5 5:.5 3:.5 5:2'],
      ['gitar', 0.17, 0, arp([0, 4, 5, 3], [0, 4, 2, 4, 0, 4, 2, 4], 0.5)],
      ['pad', 0.08, 0, chords([0, 4, 5, 3], 4)],
      ['bass', 0.28, -24, bass([0, 4, 5, 3], 4)],
      ['kick', 0.28, 0, 'x:2'],
    ],
  },
  lembut: {
    name: 'Pelukan Hangat', desc: 'Piano lembut yang menenangkan', bpm: 66, root: 60, scale: MAJOR,
    voices: [
      ['piano', 0.38, 12, '2:2 4:2 3 2 0:2 2:1.5 1:.5 0 2 1:4 0:2 2:2 5 4 3:2 4 3 1 -1 0:4'],
      ['piano', 0.17, 0, arp(WARM, [-7, -3, 0, 2, 4, 2, 0, -3], 0.5)],
      ['pad', 0.08, 0, chords(WARM, 4)],
    ],
  },
  duka: {
    name: 'Dalam Doa', desc: 'Piano dan gesek yang khidmat', bpm: 50, root: 57, scale: MINOR,
    voices: [
      ['piano', 0.38, 12, '4:3 2 3:2 5:2 2:2 0:2 1:4 2:2 4:2 5:2 3:2 4 3 1 -1 0:4'],
      ['pad', 0.15, 0, chords([0, 3, 5, 4, 0, 3, 4, 0], 4)],
      ['piano', 0.17, -12, arp([0, 3, 5, 4, 0, 3, 4, 0], [0, 4, 7, 4], 1)],
    ],
  },
};

Object.assign(musicTracks, moreTracks);

/** Kelompok pada pemilih lagu (urutan = urutan tampil). Tiap lagu ada di tepat satu kelompok. */
export const trackGroups = [
  { id: 'romantis', name: 'Pernikahan & Romantis', tracks: 'romantis klasik mars waltz taman akustik ceria jazz cintaPertama selamanya altarPutih bulanMadu dansaBerdua suratCinta kitaSelalu hujanSore sinarRembulan janjiSenja gaunSutra bintangJatuh pedangPora' },
  { id: 'nusantara', name: 'Nusantara', tracks: 'jawa jawaRiang pangrawit sunda jaipong bali baliHening sasak minang batak melayu aceh gayo betawi keroncong dangdut banjar sape bugis toraja maluku sasando papua' },
  { id: 'dunia', name: 'Asia & Dunia', tracks: 'tionghoa tionghoaTenang imlek shanghai jepang korea waisak india celtic hawaii paris' },
  { id: 'islami', name: 'Islami', tracks: 'islami islamiTenang hadrah padangPasir subuh lebaran' },
  { id: 'ultah', name: 'Ulang Tahun & Anak', tracks: 'ultahAnak ultahDigital ultahTropis ultahPesta ultahPiano ninaBobo bintangKecil balonUdara hoppla istanaPermen' },
  { id: 'pesta', name: 'Pesta & Ceria', tracks: 'pesta retro tropis semangat akhirPekan piknikPagi lampuKota lantaiDansa pantaiReggae fiesta saints' },
  { id: 'klasik', name: 'Klasik', tracks: 'gembira greensleeves scarborough furElise gymnopedie minuet jesu danauAngsa musimSemi serenade amazingGrace' },
  { id: 'acara', name: 'Hari Raya & Acara', tracks: 'natal malamKudus joyToTheWorld weWishYou tahunBaru merdeka wisuda karpetMerah puncakGunung korporat masaDepan' },
  { id: 'tenang', name: 'Tenang & Haru', tracks: 'lembut keluarga kenangan duka langitPagi kopiSusu terimaKasih sampaiJumpa' },
].map((g) => ({ ...g, tracks: g.tracks.split(' ') }));
