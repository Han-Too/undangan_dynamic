<script setup>
import { onBeforeUnmount, ref, watch } from 'vue';
import InvitationLoader from '../components/invitation/InvitationLoader.vue';
import { themeCulture } from '../data/culturalIntros';
import { useRoute } from 'vue-router';
import PhoneFrame from '../components/builder/PhoneFrame.vue';
import InvitationPreview from '../components/invitation/InvitationPreview.vue';
import { useInvitation } from '../composables/useInvitation';
import { useMusic } from '../composables/useMusic';
import { bindRsvp } from '../composables/useRsvp';
import { api } from '../services/api';

/**
 * Halaman yang dibuka tamu: /{slug} atau /{slug}/{tamu}.
 * Semua isi diambil dari API publik; tidak perlu login.
 */
const route = useRoute();
const { loadInvitation, state, theme, effective, headingFont, motion } = useInvitation();
const { pause } = useMusic();

const status = ref('loading'); // 'loading' | 'ready' | 'notfound' | 'error'
const error = ref('');
const opened = ref(false);
const preview = ref(null);

/* ── Layar memuat bertema ──────────────────────────────────────
 * Tampilan tema (warna, font, lambang budaya) disimpan per slug, jadi kunjungan berikutnya langsung
 * memuat dengan tema undangan. Kunjungan pertama: netral dulu, lalu berganti ke tema begitu data tiba
 * dan bertahan sampai font & foto cover siap, agar undangan tidak tampil setengah jadi. */
const LOOK_KEY = (slug) => `undangan-online:look:${slug}`;
const MIN_LOADER_MS = 900;
const MAX_ASSET_WAIT_MS = 2500;
const look = ref(null);
const loading = ref(true);

function readLook(slug) {
  try {
    return JSON.parse(localStorage.getItem(LOOK_KEY(slug)) || 'null');
  } catch {
    return null;
  }
}
function currentLook() {
  return {
    colors: { primary: effective('primary'), secondary: effective('secondary'), background: effective('background'), text: effective('text') },
    font: headingFont.value,
    names: state.content.cover.names,
    culture: motion.value.culture?.id ?? themeCulture(theme.value),
    pattern: theme.value.pattern?.id ?? '',
  };
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function preloadImage(src) {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });
}

async function load() {
  status.value = 'loading';
  loading.value = true;
  opened.value = false;
  const { slug, guest } = route.params;
  look.value = readLook(slug);
  const started = Date.now();
  try {
    const qs = guest ? `?guest=${encodeURIComponent(guest)}` : '';
    const res = await api.get(`/public/invitations/${encodeURIComponent(slug)}${qs}`);
    loadInvitation(res.invitation, { guest: res.guest });
    await bindRsvp({ mode: 'public', slug: res.invitation.slug, guestSlug: res.guest?.slug }, res.rsvps);
    document.title = res.guest ? `${res.invitation.title} · Untuk ${res.guest.name}` : res.invitation.title;
    look.value = currentLook();
    try {
      localStorage.setItem(LOOK_KEY(slug), JSON.stringify(look.value));
    } catch {
      /* penyimpanan penuh / diblokir: abaikan */
    }
    status.value = 'ready';
    await Promise.race([Promise.all([document.fonts?.ready, preloadImage(state.photos.cover.src)]), wait(MAX_ASSET_WAIT_MS)]);
    await wait(Math.max(0, MIN_LOADER_MS - (Date.now() - started)));
    loading.value = false;
  } catch (e) {
    loading.value = false;
    status.value = e.status === 404 ? 'notfound' : 'error';
    error.value = e.message;
    document.title = 'Undangan tidak ditemukan';
  }
}

watch(() => [route.params.slug, route.params.guest], load, { immediate: true });
onBeforeUnmount(pause);
</script>

<template>
  <div class="public">
    <PhoneFrame v-if="status === 'ready'" bare>
      <InvitationPreview ref="preview" v-model:opened="opened" />
    </PhoneFrame>

    <Transition name="public-loader">
      <InvitationLoader v-if="loading" :look="look" />
    </Transition>

    <div v-if="status === 'notfound' || status === 'error'" class="public__msg">
      <span class="public__icon" aria-hidden="true">✉</span>
      <h1>{{ status === 'notfound' ? 'Undangan tidak ditemukan' : 'Undangan gagal dimuat' }}</h1>
      <p>{{ status === 'notfound' ? 'Link mungkin salah ketik, sudah diganti, atau undangan belum diterbitkan.' : error }}</p>
      <button v-if="status === 'error'" type="button" class="btn" @click="load">Coba lagi</button>
    </div>
  </div>
</template>

<style scoped>
.public { position: relative; height: 100dvh; background: #1c1a17; }
.public-loader-leave-active { transition: opacity 0.6s ease, transform 0.6s ease; }
.public-loader-leave-to { opacity: 0; transform: scale(1.04); }
.public__msg { display: grid; place-content: center; justify-items: center; gap: 10px; height: 100%; padding: 24px; text-align: center; color: #e9e4da; }
.public__msg h1 { margin: 0; font-family: 'Playfair Display', Georgia, serif; font-size: 24px; font-weight: 600; }
.public__msg p { margin: 0; max-width: 360px; color: #a9a294; }
.public__icon { font-size: 40px; color: #d8a06b; }
</style>
