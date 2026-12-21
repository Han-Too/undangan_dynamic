<script setup>
import { computed, nextTick, ref } from 'vue';
import { MAX_AUDIO_MB, useInvitation } from '../../composables/useInvitation';
import { useMusic } from '../../composables/useMusic';
import { getThemeTrackId } from '../../data/themeMusic';
import { musicTracks, trackGroups } from '../../data/musicTracks';
import { useToast } from '../../composables/useToast';
import Icon from '../Icon.vue';
import FieldRange from './ui/FieldRange.vue';
import PanelHeader from './ui/PanelHeader.vue';
import ToggleSwitch from './ui/ToggleSwitch.vue';

const { state, theme, audioUrl, setAudio, removeAudio } = useInvitation();
const { playing, trackId, play, toggle } = useMusic();
const { push } = useToast();
const input = ref(null);
const query = ref('');
const group = ref('');

const volume = computed({
  get: () => Math.round(state.music.volume * 100),
  set: (v) => (state.music.volume = v / 100),
});

const usingUpload = computed(() => state.music.custom && !!audioUrl.value);
const themeTrack = computed(() => musicTracks[getThemeTrackId(theme.value)]);
const current = computed(() => {
  if (usingUpload.value) return { name: state.music.name || 'Musik kustom', desc: 'File yang Anda unggah' };
  const { name, desc } = musicTracks[trackId.value];
  return { name, desc: state.music.track ? desc : `Bawaan tema · ${desc}` };
});

const totalTracks = Object.keys(musicTracks).length;
const results = computed(() => {
  const q = query.value.trim().toLowerCase();
  return trackGroups
    .filter((g) => !group.value || g.id === group.value)
    .map((g) => ({
      ...g,
      items: g.tracks.map((id) => ({ id, ...musicTracks[id] })).filter((t) => !q || `${t.name} ${t.desc} ${g.name}`.toLowerCase().includes(q)),
    }))
    .filter((g) => g.items.length);
});

const isPicked = (id) => !usingUpload.value && state.music.track === id;

/** Pilih lagu dan langsung putar. Klik lagi pada lagu yang sama = jeda / lanjut. File unggahan tidak dihapus. */
async function pick(id) {
  if (isPicked(id)) return toggle();
  state.music.custom = false;
  state.music.track = id;
  await nextTick(); // tunggu player mengganti sumber lagu
  play();
}

async function pickUpload() {
  if (usingUpload.value) return toggle();
  state.music.custom = true;
  await nextTick();
  play();
}

function onFile(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    setAudio(file);
    push('Musik diganti. Klik Save untuk menyimpan.', 'success');
  } catch (err) {
    push(err.message, 'error');
  }
  e.target.value = '';
}
</script>

<template>
  <div class="panel">
    <PanelHeader title="Musik" desc="Musik diputar saat tamu menekan “Buka Undangan”, dengan tombol jeda di pojok undangan." />

    <ToggleSwitch v-model="state.music.enabled" label="Aktifkan musik" hint="Matikan untuk menyembunyikan tombol musik." />

    <template v-if="state.music.enabled">
      <div class="track">
        <button type="button" class="track__play" :aria-label="playing ? 'Jeda preview' : 'Putar preview'" @click="toggle">
          <Icon :name="playing ? 'pause' : 'play'" :size="18" />
        </button>
        <div class="track__meta">
          <strong>{{ current.name }}</strong>
          <small>{{ current.desc }}</small>
        </div>
        <span v-if="playing" class="bars" aria-hidden="true"><i /><i /><i /></span>
      </div>

      <FieldRange v-model="volume" label="Volume" suffix="%" />

      <section class="library" aria-labelledby="music-library">
        <div>
          <h3 id="music-library" class="field__label">Pilih lagu ({{ totalTracks }})</h3>
          <p class="field__hint">Klik lagu untuk memilih dan mendengarkannya.</p>
        </div>

        <div class="filters">
          <input v-model="query" type="search" class="input" placeholder="Cari lagu atau alat musik" aria-label="Cari lagu" />
          <select v-model="group" class="input" aria-label="Kategori lagu">
            <option value="">Semua kategori</option>
            <option v-for="g in trackGroups" :key="g.id" :value="g.id">{{ g.name }}</option>
          </select>
        </div>

        <div class="songs">
          <button type="button" class="song" :class="{ 'is-on': isPicked('') }" :aria-pressed="isPicked('')" @click="pick('')">
            <Icon :name="isPicked('') && playing ? 'pause' : 'play'" :size="14" />
            <span class="song__text"><strong>Ikuti tema</strong><small>{{ themeTrack.name }}, berganti bila tema diganti</small></span>
            <Icon v-if="isPicked('')" name="check" :size="16" />
          </button>

          <template v-for="g in results" :key="g.id">
            <h4 class="songs__group">{{ g.name }}</h4>
            <button
              v-for="t in g.items"
              :key="t.id"
              type="button"
              class="song"
              :class="{ 'is-on': isPicked(t.id) }"
              :aria-pressed="isPicked(t.id)"
              @click="pick(t.id)"
            >
              <Icon :name="isPicked(t.id) && playing ? 'pause' : 'play'" :size="14" />
              <span class="song__text"><strong>{{ t.name }}</strong><small>{{ t.desc }}</small></span>
              <Icon v-if="isPicked(t.id)" name="check" :size="16" />
            </button>
          </template>
          <p v-if="!results.length" class="songs__empty">Tidak ada lagu yang cocok. Coba kata lain atau ganti kategori.</p>
        </div>
      </section>

      <section class="library" aria-labelledby="music-upload">
        <h3 id="music-upload" class="field__label">Lagu sendiri</h3>
        <button v-if="audioUrl" type="button" class="song song--own" :class="{ 'is-on': usingUpload }" :aria-pressed="usingUpload" @click="pickUpload">
          <Icon :name="usingUpload && playing ? 'pause' : 'play'" :size="14" />
          <span class="song__text"><strong>{{ state.music.name || 'Musik kustom' }}</strong><small>File yang Anda unggah</small></span>
          <Icon v-if="usingUpload" name="check" :size="16" />
        </button>
        <input ref="input" type="file" accept="audio/*" class="sr-only" tabindex="-1" @change="onFile" />
        <div class="actions">
          <button type="button" class="btn" @click="input.click()"><Icon name="upload" :size="15" /> {{ audioUrl ? 'Ganti file' : 'Unggah lagu' }}</button>
          <button v-if="audioUrl" type="button" class="btn btn--danger" @click="removeAudio"><Icon name="trash" :size="15" /> Hapus file</button>
        </div>
        <p class="note">Format: MP3, OGG, M4A (maks. {{ MAX_AUDIO_MB }} MB). Lagu 4 menit dalam MP3 128 kbps sekitar 4 MB.</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.track {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
}
.track__play {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: #fff;
  background: var(--ui-ink);
  border: 0;
  border-radius: 50%;
  transition: transform 0.15s, background 0.15s;
}
.track__play:hover { background: var(--ui-accent); transform: scale(1.05); }
.track__meta { flex: 1; display: grid; min-width: 0; }
.track__meta strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.track__meta small { color: var(--ui-muted); font-size: 12px; }
.library { display: grid; gap: 10px; }
.library h3, .library p { margin: 0; }
.filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
.songs {
  position: relative;
  max-height: 380px;
  overflow-y: auto;
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
}
.songs__group {
  position: sticky;
  top: 0;
  margin: 0;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 600;
  color: var(--ui-muted);
  background: var(--ui-sunken);
}
.songs__empty { padding: 20px 12px; color: var(--ui-muted); text-align: center; }
.song {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 52px;
  padding: 8px 12px;
  color: var(--ui-ink);
  text-align: left;
  background: transparent;
  border: 0;
}
.song:hover { background: var(--ui-sunken); }
.song.is-on { background: var(--ui-accent-soft); }
.song:focus-visible { outline: 2px solid var(--ui-accent); outline-offset: -2px; }
.song--own { background: var(--ui-surface); border: 1px solid var(--ui-border); border-radius: var(--ui-radius); }
.song__text { flex: 1; display: grid; min-width: 0; }
.song__text strong { overflow: hidden; font-size: 13.5px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.song__text small { color: var(--ui-muted); font-size: 12px; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
.bars { display: flex; align-items: flex-end; gap: 3px; height: 18px; }
.bars i { width: 3px; background: var(--ui-accent); border-radius: 2px; animation: bar 0.9s ease-in-out infinite; }
.bars i:nth-child(2) { animation-delay: -0.3s; }
.bars i:nth-child(3) { animation-delay: -0.6s; }
@keyframes bar { 0%, 100% { height: 4px; } 50% { height: 18px; } }
</style>
