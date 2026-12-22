<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useInvitation } from '../../composables/useInvitation';
import { introSpeeds } from '../../data/culturalIntros';
import { patterns } from '../../data/patterns';
import { formatDateDots } from '../../utils/format';
import { shapes } from './fx/shapes';

/**
 * Adegan pembuka sinematik bernuansa budaya (data/culturalIntros.js). Dipasang InvitationPreview setelah
 * tamu menekan "Buka Undangan".
 *
 * Dua sumbu variasi membuat tiap pembuka berbeda:
 *  - mech   cara layar pembuka tersingkap (16 mekanisme: daun, pintu 3D, tirai, iris, gulungan, amplop, kerai,
 *           mozaik, kipas, lorong cincin, pita film, ...). Markup tiap mekanisme ada di blok <template> di bawah.
 *  - layout cara lambang, salam, dan nama tampil (center, frame, banners, title, seal, monogram).
 * Linimasa (styles/cultural-intro.css): masuk 0–10% · lambang & teks 6–52% · tersingkap 60–92% dari --ci-dur.
 *
 * Kustomisasi dari state.animation: introGreeting, introSub, introSpeed, introTone ('culture' | 'theme').
 * Semua gerak memakai transform/opacity/clip; komponen dilepas begitu selesai. Ketuk layar = lewati.
 */
const props = defineProps({ culture: { type: Object, required: true } });
const emit = defineEmits(['reveal', 'done']);

const REVEAL_AT = 0.6;
const SKIP_DURATION = 700;

const { state, effective, isGreeting } = useInvitation();
const c = computed(() => props.culture);
const a = state.animation;

const duration = computed(() => (introSpeeds.find((s) => s.id === a.introSpeed) ?? introSpeeds[1]).ms);

/* ── Warna: palet budaya, atau warna tema undangan (introTone = 'theme') ── */
const tone = (v, fallback) => (v === 'primary' ? effective('primary') : v === 'secondary' ? effective('secondary') : v || fallback);
const colors = computed(() => {
  if (a.introTone === 'theme') {
    const sec = effective('secondary');
    return {
      leaf: `color-mix(in srgb, ${sec} 80%, #000)`,
      deep: `color-mix(in srgb, ${sec} 48%, #000)`,
      accent: effective('primary'),
      ink: '#fff8ec',
    };
  }
  const p = c.value.palette;
  return { leaf: tone(p.leaf), deep: tone(p.deep), accent: tone(p.accent, effective('primary')), ink: tone(p.ink) };
});
/** Panel berwarna terang (krem, marmer, pastel): teks panggung memakai warna gelap agar terbaca. */
const isLight = computed(() => {
  const m = /^#([0-9a-f]{6})$/i.exec(colors.value.leaf);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.62;
});
const vars = computed(() => {
  const k = colors.value;
  return {
    '--ci-leaf': k.leaf,
    '--ci-deep': k.deep,
    '--ci-accent': k.accent,
    '--ci-ink': k.ink,
    '--ci-mid': `color-mix(in srgb, ${k.leaf} 60%, ${k.accent})`,
    '--ci-pattern': (patterns[c.value.pattern] ?? patterns.floral)(k.accent),
    '--ci-dur': `${duration.value}ms`,
  };
});

/* ── Mekanisme ── */
const mech = computed(() => c.value.mech || 'slide');
const layout = computed(() => c.value.layout || 'center');
/** Mekanisme berpanel gambar: daftar potongan panelnya. */
const PIECES = {
  slide: ['a', 'b'], swing: ['a', 'b'], drift: ['a', 'b'], sway: ['a', 'b'],
  splitV: ['top', 'bottom'], diagonal: ['d1', 'd2'], quad: ['tl', 'tr', 'bl', 'br'],
  lift: ['one'], iris: ['one'], scroll: ['one'], envelope: ['one'],
};
const HALF_ART = ['slide', 'swing', 'drift', 'sway'];
const pieces = computed(() => PIECES[mech.value] ?? null);
const halfArt = computed(() => HALF_ART.includes(mech.value));
const art = computed(() => c.value.art?.() ?? '');

const strips = Array.from({ length: 8 }, (_, i) => ({ key: i, style: { '--i': i } }));
const COLS = 6;
const ROWS = 10;
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const dist = Math.hypot((col + 0.5) / COLS - 0.5, ((row + 0.5) / ROWS - 0.46) * 1.6);
  return { key: i, style: { '--d': dist.toFixed(3), '--alt': (col + row) % 2 } };
});
const blades = Array.from({ length: 13 }, (_, i) => ({ key: i, style: { '--a': `${-84 + i * 14}deg`, '--i': i } }));
const rings = Array.from({ length: 5 }, (_, i) => ({ key: i, style: { '--i': i } }));

/* ── Teks ── */
const names = computed(() => state.content.cover.names || '');
const nameChars = computed(() => [...names.value].map((ch, i) => ({ ch, i, space: ch === ' ' })));
const initials = computed(() =>
  names.value
    .split(/\s*(?:&|\+|\bdan\b)\s*/i)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.trim()[0]?.toUpperCase() ?? ''),
);
const greeting = computed(() => a.introGreeting.trim() || c.value.greeting);
const subline = computed(() => {
  if (a.introSub.trim()) return a.introSub.trim();
  if (c.value.sub) return c.value.sub;
  if (isGreeting.value) return state.content.cover.label;
  return formatDateDots(state.content.cover.date);
});
const showMono = computed(() => (layout.value === 'monogram' || c.value.monogram) && initials.value.length > 0);
/** pathLength=1: animasi garis (stroke-dashoffset 1 → 0) seragam untuk semua bentuk. */
const withLength = (svg) => svg.replaceAll('class="ci-draw"', 'class="ci-draw" pathLength="1"');
const emblem = computed(() => withLength(c.value.emblem()));

const FRAMES = {
  arch: '<path class="ci-draw" d="M20 330 V120 C20 56 66 12 120 12 C174 12 220 56 220 120 V330 Z"/><path class="ci-draw" d="M32 318 V122 C32 66 72 26 120 26 C168 26 208 66 208 122 V318 Z"/><path class="ci-draw" d="M120 2 l7 9 -7 9 -7 -9 Z"/>',
  rect: '<path class="ci-draw" d="M14 14 H226 V326 H14 Z"/><path class="ci-draw" d="M26 26 H214 V314 H26 Z"/><path class="ci-draw" d="M6 6 h16 v16 h-16 Z M218 6 h16 v16 h-16 Z M6 318 h16 v16 h-16 Z M218 318 h16 v16 h-16 Z"/>',
  circle: '<circle class="ci-draw" cx="120" cy="170" r="112"/><circle class="ci-draw" cx="120" cy="170" r="100"/><path class="ci-draw" d="M120 50 V36 M120 290 V304"/>',
  octagon: '<path class="ci-draw" d="M78 14 H162 L226 78 V262 L162 326 H78 L14 262 V78 Z"/><path class="ci-draw" d="M84 28 H156 L212 84 V256 L156 312 H84 L28 256 V84 Z"/>',
};
const frameSvg = computed(() => withLength(FRAMES[c.value.frame] ?? FRAMES.arch));

/** Partikel melayang: posisi deterministik. */
const motes = computed(() =>
  Array.from({ length: 12 }, (_, i) => ({
    key: i,
    svg: shapes[c.value.particles[i % c.value.particles.length]] ?? shapes.sparkle,
    style: {
      left: `${(i * 37 + 11) % 100}%`,
      top: `${(i * 53 + 23) % 90}%`,
      '--s': `${8 + (i % 4) * 4}px`,
      '--d': `${(i % 6) * 180}ms`,
      '--dx': `${((i % 5) - 2) * 14}px`,
    },
  })),
);

/* ── Waktu ── */
const skipping = ref(false);
let timer;
let revealTimer;
let revealed = false;
function reveal() {
  if (revealed) return;
  revealed = true;
  emit('reveal');
}
function finish() {
  clearTimeout(timer);
  reveal();
  emit('done');
}
function skip() {
  if (skipping.value) return;
  skipping.value = true;
  clearTimeout(timer);
  clearTimeout(revealTimer);
  reveal();
  timer = setTimeout(finish, SKIP_DURATION);
}
function onKey(e) {
  if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip();
}
onMounted(() => {
  timer = setTimeout(finish, duration.value);
  revealTimer = setTimeout(reveal, duration.value * REVEAL_AT);
  window.addEventListener('keydown', onKey);
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  clearTimeout(revealTimer);
  window.removeEventListener('keydown', onKey);
});
</script>

<template>
  <div
    class="ci"
    :class="{ 'is-skip': skipping }"
    :data-culture="c.id"
    :data-mech="mech"
    :data-layout="layout"
    :data-light="isLight || null"
    :style="vars"
    role="presentation"
    @click="skip"
  >
    <div class="ci__reveal" aria-hidden="true">
      <!-- Panel bergambar: daun, pintu, belahan, tirai, iris, gulungan, amplop -->
      <template v-if="pieces">
        <div v-for="p in pieces" :key="p" class="ci__piece ci-skin" :class="`ci__piece--${p}`">
          <svg v-if="halfArt" class="ci__art" viewBox="0 0 200 600" preserveAspectRatio="xMaxYMid slice" v-html="art" />
          <div v-else class="ci__full">
            <svg class="ci__half" viewBox="0 0 200 600" preserveAspectRatio="xMaxYMid slice" v-html="art" />
            <svg class="ci__half ci__half--r" viewBox="0 0 200 600" preserveAspectRatio="xMaxYMid slice" v-html="art" />
          </div>
          <span v-if="mech === 'lift'" class="ci__fold" />
        </div>
        <template v-if="mech === 'scroll'">
          <span class="ci__rod ci__rod--top" />
          <span class="ci__rod ci__rod--bottom" />
        </template>
        <template v-if="mech === 'envelope'">
          <span class="ci__flap ci-skin" />
          <span class="ci__card" />
        </template>
        <span v-if="mech === 'iris'" class="ci__iris-ring" />
      </template>

      <!-- Kerai berputar -->
      <div v-else-if="mech === 'blinds'" class="ci__blinds">
        <span v-for="s in strips" :key="s.key" class="ci__strip ci-skin" :style="s.style" />
      </div>

      <!-- Mozaik -->
      <div v-else-if="mech === 'mosaic'" class="ci__mosaic">
        <span v-for="t in tiles" :key="t.key" class="ci__tile ci-skin" :style="t.style" />
      </div>

      <!-- Kipas -->
      <div v-else-if="mech === 'fan'" class="ci__fan">
        <span v-for="b in blades" :key="b.key" class="ci__blade" :style="b.style" />
        <span class="ci__fan-pin" />
      </div>

      <!-- Lorong cincin -->
      <div v-else-if="mech === 'tunnel'" class="ci__tunnel">
        <span v-for="r in rings" :key="r.key" class="ci__ring" :class="`ci__ring--${r.key}`" :style="r.style" />
      </div>

      <!-- Pita film hitung mundur -->
      <div v-else-if="mech === 'countdown'" class="ci__leader">
        <span class="ci__leader-sweep" />
        <span class="ci__leader-cross" />
        <span class="ci__leader-circle" />
        <span v-for="n in [3, 2, 1]" :key="n" class="ci__leader-num" :style="{ '--n': 3 - n }">{{ n }}</span>
        <span class="ci__grain" />
      </div>
    </div>

    <div class="ci__flare" aria-hidden="true" />

    <div class="ci__stage">
      <svg v-if="layout === 'frame'" class="ci__frame" viewBox="0 0 240 340" aria-hidden="true" v-html="frameSvg" />
      <template v-if="layout === 'banners'">
        <div class="ci__banner ci__banner--l"><span>{{ greeting }}</span></div>
        <div class="ci__banner ci__banner--r"><span>{{ subline }}</span></div>
      </template>

      <div v-if="layout !== 'frame'" class="ci__emblem" aria-hidden="true">
        <svg viewBox="0 0 200 200" v-html="emblem" />
        <span v-if="showMono" class="ci__mono">{{ initials[0] }}<i>&amp;</i>{{ initials[1] }}</span>
      </div>

      <span v-if="layout === 'title'" class="ci__rule" aria-hidden="true" />
      <p v-if="layout !== 'banners'" class="ci__greet">{{ greeting }}</p>
      <p class="ci__names" :aria-label="names">
        <template v-if="layout === 'seal'">
          <span v-for="ch in nameChars" :key="ch.i" class="ci__ch" :class="{ 'is-space': ch.space }" :style="{ '--i': ch.i }" aria-hidden="true">{{ ch.ch }}</span>
        </template>
        <template v-else>{{ names }}</template>
      </p>
      <span v-if="layout === 'title'" class="ci__rule ci__rule--b" aria-hidden="true" />
      <p v-if="subline && layout !== 'banners'" class="ci__sub">{{ subline }}</p>
    </div>

    <div class="ci__motes" aria-hidden="true">
      <svg v-for="m in motes" :key="m.key" class="ci__mote" :style="m.style" viewBox="0 0 24 24" fill="currentColor" v-html="m.svg" />
    </div>

    <span class="ci__bar ci__bar--top" aria-hidden="true" />
    <span class="ci__bar ci__bar--bottom" aria-hidden="true" />

    <button type="button" class="ci__skip" @click.stop="skip">Lewati</button>
  </div>
</template>
