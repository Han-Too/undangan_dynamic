import { computed, effectScope, ref, watch } from 'vue';
import { resolveTrackId } from '../data/themeMusic';
import { getTrackUrl } from '../utils/defaultMusic';
import { useInvitation } from './useInvitation';

/**
 * Player musik tunggal yang dipakai tombol mengambang di undangan dan panel Music di editor.
 * `play()` tidak pernah dipaksa: bila browser memblokir autoplay, state tetap "paused"
 * dan user memulai lewat tombol.
 */
const audio = typeof Audio !== 'undefined' ? new Audio() : null;
const playing = ref(false);
/** Sumber lagu gagal dimuat (mis. tautan lagu salah atau bukan file audio langsung). */
const failed = ref(false);

const { state, audioUrl, theme, meta } = useInvitation();
const trackId = computed(() => resolveTrackId(state.music.track, theme.value));
/** `meta` kosong = undangan belum dimuat, jadi lagunya belum diketahui. */
const source = computed(() => {
  if (!state.music.enabled || !meta.value) return '';
  if (state.music.custom && audioUrl.value) return audioUrl.value;
  const link = state.music.link && directAudioUrl(state.music.url);
  if (link) return link;
  return getTrackUrl(trackId.value);
});

/**
 * Tautan lagu → URL file audio langsung. Tautan berbagi Google Drive & Dropbox diubah ke
 * bentuk unduhan langsung; selain http(s) ditolak.
 */
export function directAudioUrl(raw) {
  const url = String(raw || '').trim();
  if (!/^https?:\/\//i.test(url)) return '';
  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
  if (drive) return `https://drive.google.com/uc?export=download&id=${drive[1]}`;
  if (/^https?:\/\/(www\.)?dropbox\.com\//i.test(url)) {
    const u = new URL(url);
    u.searchParams.delete('dl');
    u.searchParams.set('raw', '1');
    return u.toString();
  }
  return url;
}

let wired = false;
function wire() {
  wired = true;
  audio.loop = true;
  audio.addEventListener('play', () => (playing.value = true));
  audio.addEventListener('pause', () => (playing.value = false));
  audio.addEventListener('error', () => {
    failed.value = !!audio.getAttribute('src');
    playing.value = false;
  });
  audio.addEventListener('canplay', () => (failed.value = false));

  // Scope terpisah: player hidup lebih lama dari komponen pertama yang memakainya.
  effectScope(true).run(() => {
    watch(
      source,
      (src) => {
        failed.value = false;
        if (!src) return audio.pause();
        const wasPlaying = !audio.paused;
        audio.src = src;
        if (wasPlaying) audio.play().catch(() => {});
      },
      { immediate: true },
    );
    watch(() => state.music.volume, (v) => (audio.volume = Math.min(1, Math.max(0, v))), { immediate: true });
  });
}

const play = async () => {
  if (!audio || !source.value) return false;
  try {
    await audio.play();
    return true;
  } catch {
    return false; // diblokir browser; menunggu interaksi user
  }
};
const pause = () => audio?.pause();
const toggle = () => (playing.value ? pause() : play());

export function useMusic() {
  if (audio && !wired) wire();
  return { playing, failed, trackId, play, pause, toggle };
}
