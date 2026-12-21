import { musicTracks } from '../data/musicTracks';

/**
 * Mensintesis lagu bawaan (data/musicTracks.js) menjadi WAV langsung di browser, sehingga project
 * tidak butuh file audio. Lagu dibuat saat dibutuhkan lalu di-cache sebagai object URL.
 * Buffer bersifat melingkar (tail membungkus ke awal) agar loop terdengar mulus.
 */
const SAMPLE_RATE = 22050;
const MAX_FREQ = 9500;
const TAU = 2 * Math.PI;

/** Tabel sinus: jauh lebih cepat dari Math.sin, supaya render tidak terasa di HP. Fase dalam putaran (0..1). */
const TABLE_SIZE = 4096;
const SINE = Float32Array.from({ length: TABLE_SIZE }, (_, i) => Math.sin((TAU * i) / TABLE_SIZE));
const sine = (turns) => SINE[(turns * TABLE_SIZE) & (TABLE_SIZE - 1)];

/**
 * partials: [rasio, volume, laju peluruhan]. `hold` = nada ditahan (tiup/gesek) alih-alih meluruh.
 * Rasio tak bulat memberi warna logam/bambu; pasangan rasio berdekatan memberi ombak khas gamelan.
 */
const harmonics = (amps, decay = 0, spread = 0) => amps.map((a, i) => [i + 1, a, decay + spread * i]);
const INSTRUMENTS = {
  piano: { partials: harmonics([1, 0.4, 0.18, 0.08], 1.8, 1.4), ring: 2.4 },
  gitar: { partials: harmonics([1, 0.55, 0.35, 0.2, 0.1], 2.4, 1.2), ring: 1.8, attack: 0.004 },
  kacapi: { partials: harmonics([1, 0.6, 0.45, 0.25, 0.18, 0.1], 2, 1), ring: 2.2, attack: 0.003 },
  guzheng: { partials: harmonics([1, 0.7, 0.4, 0.35, 0.18, 0.12], 1.8, 0.9), ring: 2.4, attack: 0.003, scoop: 0.012 },
  gambus: { partials: harmonics([1, 0.8, 0.5, 0.25, 0.15], 3, 1.4), ring: 1.5, attack: 0.004 },
  bass: { partials: harmonics([1, 0.45, 0.15], 1.6, 1.5), ring: 1.4, attack: 0.01 },
  musicbox: { partials: [[1, 1, 2.4], [3, 0.22, 5], [5.4, 0.12, 9]], ring: 2, attack: 0.002 },
  lonceng: { partials: [[1, 1, 0.7], [2.01, 0.5, 1], [3.02, 0.3, 1.6], [5.4, 0.15, 3]], ring: 5 },
  saron: { partials: [[1, 1, 1.5], [1.004, 0.4, 1.5], [2.76, 0.28, 4], [5.4, 0.14, 8]], ring: 2.6, attack: 0.002 },
  gender: { partials: [[1, 1, 1.2], [1.006, 0.5, 1.2], [2.7, 0.1, 5]], ring: 2.8, attack: 0.008 },
  gangsa: { partials: [[1, 1, 2], [1.014, 0.8, 2], [2.76, 0.4, 4], [5.4, 0.22, 7]], ring: 2, attack: 0.002 },
  bonang: { partials: [[1, 1, 3], [1.52, 0.3, 5], [2.4, 0.28, 6], [3.9, 0.14, 9]], ring: 1.4, attack: 0.002 },
  kenong: { partials: [[1, 1, 1.4], [2.02, 0.4, 2], [3.1, 0.18, 4]], ring: 2.6, attack: 0.003 },
  gong: { partials: [[1, 1, 0.6], [1.008, 0.7, 0.6], [2.02, 0.5, 0.9], [2.74, 0.25, 1.5], [4.1, 0.12, 2.5]], ring: 5.5, attack: 0.03 },
  bambu: { partials: [[1, 1, 6], [3.9, 0.3, 14], [9.2, 0.08, 26]], ring: 0.8, attack: 0.002 },
  suling: { partials: harmonics([1, 0.22, 0.1, 0.03]), hold: true, attack: 0.07, release: 0.18, vibrato: 0.007, breath: 0.035 },
  siul: { partials: harmonics([1, 0.05]), hold: true, attack: 0.04, release: 0.12, vibrato: 0.008, breath: 0.015 },
  gesek: { partials: harmonics([1, 0.6, 0.42, 0.3, 0.2, 0.14]), hold: true, attack: 0.09, release: 0.2, vibrato: 0.008 },
  serune: { partials: harmonics([0.6, 1, 0.8, 0.5, 0.35, 0.2]), hold: true, attack: 0.03, release: 0.1, vibrato: 0.009 },
  akordeon: { partials: [...harmonics([1, 0.6, 0.5, 0.3, 0.2]), [1.006, 0.7, 0], [2.012, 0.4, 0]], hold: true, attack: 0.05, release: 0.12 },
  brass: { partials: harmonics([1, 0.8, 0.6, 0.4, 0.25, 0.15]), hold: true, attack: 0.04, release: 0.14, vibrato: 0.002 },
  pad: { partials: [...harmonics([1, 0.35, 0.15]), [1.004, 0.7, 0]], hold: true, attack: 0.5, release: 0.9 },
  synth: { partials: [...harmonics([1, 0.5, 0.33, 0.25, 0.2]), [1.007, 0.6, 0]], hold: true, attack: 0.01, release: 0.12 },
  chip: { partials: [[1, 1, 0], [3, 0.33, 0], [5, 0.2, 0], [7, 0.14, 0]], hold: true, attack: 0.004, release: 0.04 },
};

/** Perkusi: nada turun dari `from` ke `to` (Hz) + derau. Angka pada not menggeser nadanya (semitone). */
const DRUMS = {
  kick: { from: 130, to: 48, decay: 9, noise: 0.03, ring: 0.45 },
  bedug: { from: 105, to: 62, decay: 4, noise: 0.05, ring: 1 },
  kendang: { from: 170, to: 105, decay: 11, noise: 0.12, ring: 0.4 },
  rebana: { from: 210, to: 145, decay: 13, noise: 0.22, ring: 0.35 },
  taganing: { from: 190, to: 140, decay: 8, noise: 0.1, ring: 0.5 },
  snare: { from: 210, to: 180, decay: 17, noise: 0.9, ring: 0.25 },
  tak: { from: 950, to: 820, decay: 45, noise: 0.35, ring: 0.1 },
  hat: { decay: 55, noise: 1, ring: 0.09, bright: true },
  simbal: { decay: 12, noise: 1, ring: 0.35, bright: true },
};

function makeNoise() {
  let seed = 7;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };
}

function renderDrum({ from, to, decay, noise, ring, bright }, semitones) {
  const n = Math.floor(ring * SAMPLE_RATE);
  const out = new Float32Array(n);
  const rand = makeNoise();
  const shift = 2 ** (semitones / 12);
  let phase = 0;
  let last = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * decay) * Math.min(1, (n - i) / 200);
    const raw = rand();
    const hiss = bright ? (raw - last) / 2 : raw * Math.exp(-t * decay);
    last = raw;
    if (from) phase += (TAU * shift * (to + (from - to) * Math.exp(-t * 28))) / SAMPLE_RATE;
    out[i] = (Math.sin(phase) + hiss * noise) * env;
  }
  return out;
}

function renderTone(ins, freq, dur) {
  const { attack = 0.008, release = 0.1, vibrato = 0, breath = 0, scoop = 0, hold } = ins;
  const total = hold ? dur + release : ins.ring;
  const n = Math.floor(total * SAMPLE_RATE);
  const out = new Float32Array(n);
  const rand = makeNoise();
  const partials = ins.partials.filter(([ratio]) => ratio * freq < MAX_FREQ);
  const count = partials.length;
  const ratios = partials.map((p) => p[0]);
  const levels = Float64Array.from(partials, (p) => p[1]);
  const fades = partials.map((p) => Math.exp(-p[2] / SAMPLE_RATE)); // peluruhan per sampel
  const step = freq / SAMPLE_RATE;
  let bend = scoop;
  const bendFade = Math.exp(-35 / SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SAMPLE_RATE;
    const wobble = vibrato ? vibrato * Math.min(1, t / 0.6) * sine(5.2 * t) : 0;
    phase += step * (1 + wobble - bend);
    bend *= bendFade;
    let v = breath && rand() * breath;
    for (let k = 0; k < count; k++) {
      v += levels[k] * sine(phase * ratios[k]);
      levels[k] *= fades[k];
    }
    out[i] = v * Math.min(1, t / attack) * Math.min(1, hold ? (total - t) / release : (n - i) / 400);
  }
  return out;
}

/** "0:1.5 -:1 0+2+4:2" -> { notes: [{ at, beats, degrees }], beats: 4.5 } */
export function parseNotes(text) {
  const notes = [];
  let at = 0;
  for (const token of text.trim().split(/\s+/)) {
    const [pitch, len = '1'] = token.split(':');
    const beats = Number(len);
    if (pitch !== '-') notes.push({ at, beats, degrees: pitch.split('+').map((p) => (p === 'x' ? 0 : Number(p))) });
    at += beats;
  }
  return { notes, beats: at };
}

const degreeToSemitone = (scale, degree) => {
  const octave = Math.floor(degree / scale.length);
  return scale[degree - octave * scale.length] + 12 * octave;
};

export function renderTrack({ bpm, root, scale, voices }) {
  const beat = 60 / bpm;
  const parts = voices.map(([instrument, amp, shift, text]) => ({ instrument, amp, shift, ...parseNotes(text) }));
  const totalBeats = parts[0].beats;
  const length = Math.round(totalBeats * beat * SAMPLE_RATE);
  const buf = new Float32Array(length);
  const cache = new Map();

  const getTone = (instrument, shift, degree, beats) => {
    const drum = DRUMS[instrument];
    const key = `${instrument}|${shift}|${degree}|${INSTRUMENTS[instrument]?.hold ? beats : ''}`;
    if (!cache.has(key)) {
      const midi = drum ? 0 : root + shift + degreeToSemitone(scale, degree);
      cache.set(key, drum ? renderDrum(drum, shift + degree) : renderTone(INSTRUMENTS[instrument], 440 * 2 ** ((midi - 69) / 12), beats * beat));
    }
    return cache.get(key);
  };

  for (const { instrument, amp, shift, notes, beats } of parts) {
    for (let offset = 0; offset < totalBeats - 0.01; offset += beats) {
      for (const note of notes) {
        const start = Math.round((offset + note.at) * beat * SAMPLE_RATE);
        for (const degree of note.degrees) {
          const tone = getTone(instrument, shift, degree, note.beats);
          for (let i = 0, at = start % length; i < tone.length; i++) {
            buf[at] += tone[i] * amp;
            if (++at === length) at = 0;
          }
        }
      }
    }
  }

  // gema sederhana (feedback delay melingkar)
  const delay = Math.floor(0.31 * SAMPLE_RATE);
  for (let i = 0; i < length; i++) buf[i] += 0.2 * buf[(i - delay + length) % length];

  let peak = 0;
  for (let i = 0; i < length; i++) peak = Math.max(peak, Math.abs(buf[i]));
  const gain = peak ? 0.8 / peak : 1;
  for (let i = 0; i < length; i++) buf[i] *= gain;
  return buf;
}

export function toWav(samples) {
  const size = samples.length * 2;
  const pcm = new DataView(new ArrayBuffer(44 + size));
  const w = (o, s) => [...s].forEach((c, i) => pcm.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF');
  pcm.setUint32(4, 36 + size, true);
  w(8, 'WAVEfmt ');
  pcm.setUint32(16, 16, true);
  pcm.setUint16(20, 1, true);
  pcm.setUint16(22, 1, true);
  pcm.setUint32(24, SAMPLE_RATE, true);
  pcm.setUint32(28, SAMPLE_RATE * 2, true);
  pcm.setUint16(32, 2, true);
  pcm.setUint16(34, 16, true);
  w(36, 'data');
  pcm.setUint32(40, size, true);
  for (let i = 0; i < samples.length; i++) pcm.setInt16(44 + i * 2, samples[i] * 32767, true);
  return new Blob([pcm], { type: 'audio/wav' });
}

/** Satu lagu ±1-2 MB, jadi hanya beberapa yang terakhir dipakai yang disimpan. */
const MAX_CACHED = 6;
const urls = new Map();
export function getTrackUrl(id) {
  const url = urls.get(id) ?? URL.createObjectURL(toWav(renderTrack(musicTracks[id])));
  urls.delete(id);
  urls.set(id, url);
  if (urls.size > MAX_CACHED) {
    const [oldest, oldUrl] = urls.entries().next().value;
    URL.revokeObjectURL(oldUrl);
    urls.delete(oldest);
  }
  return url;
}
