<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useInvitation } from '../../composables/useInvitation';
import { patterns } from '../../data/patterns';
import { formatDateDots } from '../../utils/format';
import { shapes } from './fx/shapes';

/**
 * Adegan pembuka sinematik bernuansa budaya. Dipasang InvitationPreview setelah tamu menekan
 * "Buka Undangan": layar berbingkai letterbox, lambang budaya tergambar, salam & nama pasangan
 * muncul, lalu dua daun bermotif adat tersibak menyingkap isi undangan.
 *
 * Seluruh gerak memakai transform/opacity (lihat styles/cultural.css) dan komponen dilepas
 * dari DOM begitu selesai, sehingga tidak membebani gulir undangan. Ketuk layar = lewati.
 */
const props = defineProps({ culture: { type: Object, required: true } });
const emit = defineEmits(['reveal', 'done']);

/** Total adegan; daun mulai tersibak di REVEAL_AT (selaras dengan keyframe ci-leaf-* di cultural.css). */
const DURATION = 4600;
const REVEAL_AT = 0.6;
const SKIP_DURATION = 700;

const { state, effective, isGreeting } = useInvitation();
const c = computed(() => props.culture);

const tone = (v, fallback) => (v === 'primary' ? effective('primary') : v === 'secondary' ? effective('secondary') : v || fallback);
const palette = computed(() => {
  const p = c.value.palette;
  const accent = tone(p.accent, effective('primary'));
  return {
    '--ci-leaf': tone(p.leaf),
    '--ci-deep': tone(p.deep),
    '--ci-accent': accent,
    '--ci-ink': tone(p.ink),
    '--ci-mid': `color-mix(in srgb, ${tone(p.leaf)} 60%, ${accent})`,
    '--ci-pattern': (patterns[c.value.pattern] ?? patterns.floral)(accent),
    '--ci-dur': `${DURATION}ms`,
  };
});

const leafArt = computed(() => c.value.art());
/** pathLength=1 membuat animasi gambar garis (stroke-dashoffset 1 → 0) seragam untuk semua bentuk. */
const emblem = computed(() => c.value.emblem().replaceAll('class="ci-draw"', 'class="ci-draw" pathLength="1"'));

const names = computed(() => state.content.cover.names || '');
const initials = computed(() =>
  names.value
    .split(/\s*(?:&|\+|\bdan\b)\s*/i)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.trim()[0]?.toUpperCase() ?? ''),
);
const subline = computed(() => {
  if (c.value.sub) return c.value.sub;
  if (isGreeting.value) return state.content.cover.label;
  return formatDateDots(state.content.cover.date);
});

/** Partikel melayang: posisi deterministik agar tidak "melompat" saat dirender ulang. */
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
  timer = setTimeout(finish, DURATION);
  revealTimer = setTimeout(reveal, DURATION * REVEAL_AT);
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
    :data-leaf="c.leaf"
    :style="palette"
    role="presentation"
    @click="skip"
  >
    <div class="ci__leaves" aria-hidden="true">
      <div v-for="side in ['a', 'b']" :key="side" class="ci__leaf" :class="`ci__leaf--${side}`">
        <svg class="ci__art" viewBox="0 0 200 600" preserveAspectRatio="xMaxYMid slice" v-html="leafArt" />
      </div>
    </div>

    <div class="ci__flare" aria-hidden="true" />

    <div class="ci__stage">
      <div class="ci__emblem" aria-hidden="true">
        <svg viewBox="0 0 200 200" v-html="emblem" />
        <span v-if="c.monogram && initials.length" class="ci__mono">
          {{ initials[0] }}<i>&amp;</i>{{ initials[1] }}
        </span>
      </div>
      <p class="ci__greet" :class="{ 'is-glyph': c.greeting.length <= 2 }">{{ c.greeting }}</p>
      <p class="ci__names">{{ names }}</p>
      <p v-if="subline" class="ci__sub">{{ subline }}</p>
    </div>

    <div class="ci__motes" aria-hidden="true">
      <svg v-for="m in motes" :key="m.key" class="ci__mote" :style="m.style" viewBox="0 0 24 24" fill="currentColor" v-html="m.svg" />
    </div>

    <span class="ci__bar ci__bar--top" aria-hidden="true" />
    <span class="ci__bar ci__bar--bottom" aria-hidden="true" />

    <button type="button" class="ci__skip" @click.stop="skip">Lewati</button>
  </div>
</template>
