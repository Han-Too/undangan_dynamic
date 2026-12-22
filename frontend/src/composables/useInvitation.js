import { computed, reactive, ref, shallowRef, watchEffect } from 'vue';
import { getDensity, getParticlePreset } from '../data/animations';
import { getCulturalIntro, themeCulture } from '../data/culturalIntros';
import { baseContent, createDefaultInvitation, createPhoto, MAX_GALLERY } from '../data/defaults';
import { fontStack, getFont } from '../data/fonts';
import { patterns } from '../data/patterns';
import { getTheme, themes } from '../data/themes';
import { api } from '../services/api';
import { normalizeHex, readableOn } from '../utils/color';
import { assignInPlace, clone, deepMerge, flatten, getPath, isEqual, setPath } from '../utils/object';
import { loadFont } from './useFonts';

/**
 * Single source of truth. Semua editor menulis ke `state`, semua komponen undangan membaca darinya.
 * Dipakai sebagai singleton modul sehingga tidak ada salinan state di komponen; undangan yang sedang
 * dibuka (builder atau halaman tamu) dimuat ke sini lewat `loadInvitation()`.
 */
const state = reactive(createDefaultInvitation());

/** Vercel menolak body request di atas ~4,5 MB, jadi musik dibatasi 4 MB di sisi browser. */
export const MAX_AUDIO_MB = 4;

/** Data undangan dari server di luar `config` (id, title, slug, is_published, ...). */
const meta = ref(null);
/** Tamu dari link pribadi (/slug/tamu) -> { name, slug, rsvp } | null. */
const guest = ref(null);

const savedSnapshot = ref(JSON.stringify(state));
const audioBlob = shallowRef(null);
const serverAudioUrl = ref('');
const audioUrl = ref('');
const audioChanged = ref(false);

const dirty = computed(() => audioChanged.value || JSON.stringify(state) !== savedSnapshot.value);
const theme = computed(() => getTheme(state.theme));
/** Tema kategori "Ucapan": kartu ucapan tanpa detail acara (lihat `hiddenSections` di themes.js). */
const isGreeting = computed(() => theme.value.kind === 'greeting');
/** Desain cover efektif: pilihan user, atau bawaan tema. */
const coverDesign = computed(() => ({
  layout: state.coverStyle.layout || theme.value.cover.layout,
  frame: state.coverStyle.frame || theme.value.cover.frame,
  background: state.coverStyle.background || theme.value.cover.background,
}));

/** Bingkai foto profil efektif: pilihan user, atau bawaan tema. */
const photoStyle = computed(() => ({
  shape: state.profileStyle.shape || theme.value.photo.shape,
  border: state.profileStyle.border || theme.value.photo.border,
  decor: state.profileStyle.decor || theme.value.photo.decor,
}));

/** Animasi efektif. Saklar utama mati → semua gerakan dihentikan. */
const motion = computed(() => {
  const a = state.animation;
  const t = theme.value.motion;
  if (!a.enabled) {
    return { enabled: false, reveal: 'none', opening: 'none', coverText: 'none', photo: 'none', burst: false, ornaments: false, luxury: false, trail: false, tilt: false, shimmer: false, rays: false, culture: null, intro: false, seams: false };
  }
  const culture = getCulturalIntro(a.culture || themeCulture(theme.value));
  return {
    enabled: true,
    reveal: a.reveal || t.reveal,
    opening: a.opening || t.opening,
    coverText: a.coverText || t.coverText,
    photo: a.photo || t.photo,
    burst: a.burst,
    ornaments: a.ornaments,
    luxury: a.luxury,
    trail: a.trail,
    tilt: a.tilt,
    shimmer: a.shimmer,
    rays: a.rays,
    /** Definisi budaya aktif (null = tanpa pembuka budaya & ornamen penghubung). */
    culture,
    intro: !!culture && a.intro,
    seams: !!culture && a.seams,
  };
});

/**
 * Perangkat berdaya rendah (≤ 4 inti CPU atau ≤ 2 GB RAM): partikel latar dikurangi agar gulir tetap mulus.
 * Dihitung sekali; nilai `deviceMemory` hanya ada di browser Chromium.
 */
const LOW_POWER = typeof navigator !== 'undefined' && ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2);

/** Konfigurasi latar animasi (BackgroundFx) setelah pilihan partikel / kepadatan / saklar animasi diterapkan. */
const fx = computed(() => {
  const base = theme.value.fx;
  const a = state.animation;
  const preset = getParticlePreset(a.particles);
  const particles = { ...base.particles, ...(preset ? { shapes: preset.shapes, motion: preset.motion, size: preset.size ?? base.particles.size } : {}) };
  if (a.motion) particles.motion = a.motion;
  particles.count = a.particles === 'none' ? 0 : Math.round((preset?.count ?? base.particles.count) * getDensity(a.density).factor * (LOW_POWER ? 0.6 : 1));
  return { ...base, particles, still: !a.enabled, patternMotion: a.enabled ? base.patternMotion : 'none', scene: a.scene ? theme.value.scene ?? 'none' : 'none' };
});

/** `blob` = file lokal yang belum diunggah; null = pakai audio dari server (bila ada). */
const setAudioBlob = (blob) => {
  if (audioUrl.value.startsWith('blob:')) URL.revokeObjectURL(audioUrl.value);
  audioBlob.value = blob;
  audioUrl.value = blob ? URL.createObjectURL(blob) : '';
};

const markSaved = () => {
  savedSnapshot.value = JSON.stringify(state);
  audioChanged.value = false;
};

/** Muat undangan dari API ke state (config kosong / lama dilengkapi default terbaru). */
function loadInvitation(invitation, { guest: g = null } = {}) {
  const { config, ...rest } = invitation;
  const source = config && typeof config === 'object' && !Array.isArray(config) ? config : {};
  assignInPlace(state, deepMerge(createDefaultInvitation(), clone(source)));
  // Undangan lama hanya punya 4 slot galeri: lengkapi sampai MAX_GALLERY.
  while (state.photos.gallery.length < MAX_GALLERY) state.photos.gallery.push(createPhoto());
  meta.value = rest;
  guest.value = g;
  setAudioBlob(null);
  serverAudioUrl.value = invitation.audio_url || '';
  audioUrl.value = serverAudioUrl.value;
  if (!serverAudioUrl.value) state.music.custom = false;
  markSaved();
}

/** Nilai efektif: override user, atau default tema. */
const effective = (key) => state.colors[key] || theme.value.colors[key];
const headingFont = computed(() => state.typography.heading || theme.value.fonts.heading);
const bodyFont = computed(() => state.typography.body || theme.value.fonts.body);

watchEffect(() => {
  loadFont(headingFont.value);
  loadFont(bodyFont.value);
});

const glowColor = (c, primary, secondary) => (c === 'primary' ? primary : c === 'secondary' ? secondary : c);

/** CSS variables yang menjadi kontrak antara konfigurasi tema dan seluruh styling undangan. */
const cssVars = computed(() => {
  const t = theme.value;
  const primary = effective('primary');
  const secondary = effective('secondary');
  const bg = effective('background');
  const text = effective('text');
  const headingRole = { text, primary, secondary }[t.headingColor] ?? text;
  const surface = state.colors.background || state.colors.text
    ? `color-mix(in srgb, ${bg} 88%, ${text})`
    : t.colors.surface;

  return {
    '--c-primary': primary,
    '--c-secondary': secondary,
    '--c-bg': bg,
    '--c-text': text,
    '--c-surface': surface,
    '--c-heading': headingRole,
    '--c-muted': `color-mix(in srgb, ${text} 68%, ${bg})`,
    '--c-on-primary': readableOn(primary),
    '--c-on-secondary': readableOn(secondary),
    '--f-heading': fontStack(headingFont.value),
    '--f-body': fontStack(bodyFont.value),
    '--h-scale': getFont(headingFont.value).scale,
    '--pattern-img': (patterns[t.pattern.id] ?? patterns.floral)(primary),
    '--pattern-size': `${t.pattern.size}px`,
    '--pattern-opacity': t.pattern.opacity,
    '--band-img': t.ornaments.band ? patterns.tumpalBand(primary) : 'none',
    '--tumpal-img': patterns.tumpalBand(primary),
    '--glow-a': glowColor(t.fx.glow[0], primary, secondary),
    '--glow-b': glowColor(t.fx.glow[1] ?? t.fx.glow[0], primary, secondary),
    ...t.vars,
  };
});

/**
 * Ganti tema. Teks bawaan tema lama yang belum diubah user ikut diganti ke teks bawaan tema baru,
 * sedangkan teks yang sudah diedit user dibiarkan.
 */
function setTheme(id) {
  if (!themes[id] || id === state.theme) return;
  // Copy dilengkapi isi dasar, agar teks yang hanya ditimpa sebagian tema (mis. tombol "Buka Ucapan")
  // ikut kembali ke bawaan saat pindah ke tema yang tidak menimpanya.
  const withBase = (t) => deepMerge(baseContent(), clone(t.copy));
  const prev = withBase(getTheme(state.theme));
  for (const [path, value] of flatten(withBase(themes[id]))) {
    const current = getPath(state.content, path);
    if (!isEqual(current, getPath(prev, path))) continue;
    if (Array.isArray(current)) current.splice(0, current.length, ...clone(value));
    else setPath(state.content, path, value);
  }
  state.theme = id;
}

function setAudio(file) {
  if (!file || !file.type.startsWith('audio/')) throw new Error('Pilih file audio (MP3, WAV, OGG, M4A).');
  if (file.size > MAX_AUDIO_MB * 1024 * 1024) {
    throw new Error(`Ukuran musik maksimal ${MAX_AUDIO_MB} MB. Kompres dulu (mis. MP3 128 kbps) atau potong lagunya.`);
  }
  setAudioBlob(file);
  state.music.custom = true;
  state.music.link = false;
  state.music.name = file.name;
  audioChanged.value = true;
}

function removeAudio() {
  setAudioBlob(null);
  audioUrl.value = '';
  state.music.custom = false;
  state.music.name = '';
  audioChanged.value = true;
}

/**
 * Simpan setelan ke database, lalu unggah / hapus file musik bila berubah.
 * Setelan disimpan lebih dulu agar kegagalan musik tidak ikut menggagalkan foto & teks yang sudah diatur.
 */
async function save() {
  const id = meta.value?.id;
  if (!id) throw new Error('Undangan belum dimuat.');

  // eslint-disable-next-line no-unused-vars
  const { config, ...updated } = await api.put(`/invitations/${id}`, { config: clone(state) });
  meta.value = { ...meta.value, ...updated };
  savedSnapshot.value = JSON.stringify(state);

  if (!audioChanged.value) return;
  try {
    if (audioBlob.value) {
      const res = await api.upload(`/invitations/${id}/audio`, audioBlob.value, state.music.name || 'audio');
      serverAudioUrl.value = res.audio_url;
    } else if (serverAudioUrl.value) {
      await api.delete(`/invitations/${id}/audio`);
      serverAudioUrl.value = '';
    }
    audioChanged.value = false;
  } catch (e) {
    // audioChanged tetap true → tombol Save tetap aktif untuk mencoba lagi.
    throw new Error(`Undangan tersimpan, tetapi musik gagal diunggah: ${e.message}`);
  }
}

/** Kembalikan ke default (lokal saja; tersimpan ke server setelah Save). */
function reset() {
  assignInPlace(state, createDefaultInvitation());
  setAudioBlob(null);
  audioUrl.value = '';
  audioChanged.value = !!serverAudioUrl.value;
}

export function useInvitation() {
  return {
    state,
    meta,
    guest,
    theme,
    isGreeting,
    coverDesign,
    photoStyle,
    motion,
    fx,
    cssVars,
    headingFont,
    bodyFont,
    effective,
    audioUrl,
    dirty,
    setTheme,
    setAudio,
    removeAudio,
    save,
    reset,
    loadInvitation,
  };
}
