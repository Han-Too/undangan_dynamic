<script setup>
import { computed } from 'vue';
import { getCulturalIntro } from '../../data/culturalIntros';
import { patterns } from '../../data/patterns';

/**
 * Layar memuat undangan untuk tamu (PublicInvitationView). Tampil dengan warna, font, motif, dan
 * lambang budaya tema undangan: lambang tergambar berulang, nama pasangan berdenyut pelan.
 * `look` null = tema belum diketahui (kunjungan pertama, data belum tiba) → tampilan netral.
 */
const props = defineProps({
  /** { colors: { primary, secondary, background, text }, font, names, culture, pattern } */
  look: { type: Object, default: null },
});

const NEUTRAL = { primary: '#d8a06b', secondary: '#3a3733', background: '#1c1a17', text: '#e9e4da' };
const c = computed(() => ({ ...NEUTRAL, ...(props.look?.colors ?? {}) }));
const intro = computed(() => (props.look?.culture ? getCulturalIntro(props.look.culture) : null));
const emblem = computed(() => intro.value?.emblem().replaceAll('class="ci-draw"', 'class="ci-draw" pathLength="1"') ?? '');

const style = computed(() => ({
  '--ld-bg': c.value.background,
  '--ld-primary': c.value.primary,
  '--ld-secondary': c.value.secondary,
  '--ld-text': c.value.text,
  '--ld-font': props.look?.font ? `'${props.look.font}', Georgia, serif` : `'Playfair Display', Georgia, serif`,
  '--ld-pattern': props.look?.pattern && patterns[props.look.pattern] ? patterns[props.look.pattern](c.value.primary) : 'none',
}));
</script>

<template>
  <div class="ld" :style="style" role="status" aria-live="polite">
    <span class="ld__pattern" aria-hidden="true" />
    <div class="ld__mark" aria-hidden="true">
      <svg class="ld__ring" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="56" pathLength="1" class="ld__track" />
        <circle cx="60" cy="60" r="56" pathLength="1" class="ld__spin" />
      </svg>
      <svg v-if="emblem" class="ld__emblem" viewBox="0 0 200 200" v-html="emblem" />
      <svg v-else class="ld__emblem" viewBox="0 0 200 200">
        <path class="ci-draw" pathLength="1" d="M100 158C60 128 40 104 40 80a30 30 0 0 1 60-10 30 30 0 0 1 60 10c0 24-20 48-60 78Z" />
      </svg>
    </div>
    <p v-if="look?.names" class="ld__names">{{ look.names }}</p>
    <p class="ld__text">Membuka undangan<span class="ld__dots"><i>.</i><i>.</i><i>.</i></span></p>
  </div>
</template>

<style scoped>
.ld {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 14px;
  padding: 24px;
  overflow: hidden;
  text-align: center;
  color: var(--ld-text);
  background:
    radial-gradient(ellipse at 50% 42%, color-mix(in srgb, var(--ld-primary) 16%, transparent), transparent 62%),
    var(--ld-bg);
}
.ld__pattern {
  position: absolute;
  inset: 0;
  background-image: var(--ld-pattern);
  background-size: 72px;
  opacity: 0.08;
  animation: ld-drift 18s linear infinite;
}
.ld__mark { position: relative; width: 132px; aspect-ratio: 1; }
.ld__ring { position: absolute; inset: 0; width: 100%; height: 100%; rotate: -90deg; }
.ld__ring circle { fill: none; stroke-width: 1.5; }
.ld__track { stroke: color-mix(in srgb, var(--ld-primary) 22%, transparent); }
.ld__spin {
  stroke: var(--ld-primary);
  stroke-linecap: round;
  stroke-dasharray: 0.22 0.78;
  transform-origin: center;
  animation: ld-spin 1.6s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite;
}
.ld__emblem { position: absolute; inset: 22%; width: 56%; height: 56%; overflow: visible; }
.ld__emblem :deep(.ci-draw) {
  fill: none;
  stroke: var(--ld-primary);
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  animation: ld-draw 2.6s ease-in-out infinite;
}
.ld__emblem :deep(.ci-glyph-text) { font-family: 'Noto Serif SC', serif; font-weight: 700; fill: var(--ld-primary); animation: ld-pulse 2.6s ease-in-out infinite; }
.ld__emblem :deep(.ci-f-accent) { fill: var(--ld-primary); }
.ld__emblem :deep([class^='ci-f-']:not(.ci-f-accent)) { fill: none; }
.ld__names {
  position: relative;
  margin: 6px 0 0;
  font-family: var(--ld-font);
  font-size: 26px;
  line-height: 1.2;
  color: var(--ld-primary);
  animation: ld-pulse 2.6s ease-in-out infinite;
}
.ld__text { position: relative; margin: 0; font: 500 11px/1 system-ui, sans-serif; letter-spacing: 0.3em; text-transform: uppercase; opacity: 0.7; }
.ld__dots i { font-style: normal; animation: ld-dot 1.2s ease-in-out infinite; }
.ld__dots i:nth-child(2) { animation-delay: 0.15s; }
.ld__dots i:nth-child(3) { animation-delay: 0.3s; }

@keyframes ld-spin { to { transform: rotate(1turn); } }
@keyframes ld-draw {
  0% { stroke-dashoffset: 1; }
  45%, 70% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: -1; }
}
@keyframes ld-pulse { 0%, 100% { opacity: 0.65; } 50% { opacity: 1; } }
@keyframes ld-dot { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
@keyframes ld-drift { to { background-position: 72px 72px; } }

@media (prefers-reduced-motion: reduce) {
  .ld__pattern, .ld__spin, .ld__names, .ld__dots i { animation: none; }
  .ld__emblem :deep(.ci-draw) { animation: none; stroke-dashoffset: 0; }
}
</style>
