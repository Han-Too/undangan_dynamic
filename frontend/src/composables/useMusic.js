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

const { state, audioUrl, theme, meta } = useInvitation();
const trackId = computed(() => resolveTrackId(state.music.track, theme.value));
/** `meta` kosong = undangan belum dimuat, jadi lagunya belum diketahui. */
const source = computed(() => {
  if (!state.music.enabled || !meta.value) return '';
  return (state.music.custom && audioUrl.value) || getTrackUrl(trackId.value);
});

let wired = false;
function wire() {
  wired = true;
  audio.loop = true;
  audio.addEventListener('play', () => (playing.value = true));
  audio.addEventListener('pause', () => (playing.value = false));

  // Scope terpisah: player hidup lebih lama dari komponen pertama yang memakainya.
  effectScope(true).run(() => {
    watch(
      source,
      (src) => {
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
  return { playing, trackId, play, pause, toggle };
}
