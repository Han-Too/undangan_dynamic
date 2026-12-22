<script setup>
import { computed } from 'vue';
import { useInvitation } from '../../composables/useInvitation';
import { patterns } from '../../data/patterns';

/**
 * Pratinjau mini satu pembuka budaya (data/culturalIntros.js): warna panel, motif adat, dan lambangnya.
 * Ikon kecil di pojok menandai cara pembuka tersingkap (mech). Dipakai panel Animasi builder & landing page.
 */
const props = defineProps({ intro: { type: Object, required: true } });
const { effective } = useInvitation();

const tone = (v, fallback) => (v === 'primary' ? effective('primary') : v === 'secondary' ? effective('secondary') : v || fallback);
const style = computed(() => {
  const p = props.intro.palette;
  const accent = tone(p.accent, effective('primary'));
  return {
    '--t-leaf': tone(p.leaf),
    '--t-deep': tone(p.deep),
    '--t-accent': accent,
    '--t-ink': tone(p.ink),
    '--t-pattern': (patterns[props.intro.pattern] ?? patterns.floral)(accent),
  };
});
const emblem = computed(() => props.intro.emblem());

/** Garis kecil yang menggambarkan arah tersingkapnya pembuka. */
const MECH_ICON = {
  slide: 'M4 12h6M20 12h-6M7 9l-3 3 3 3M17 9l3 3-3 3',
  swing: 'M5 5v14l5-2V7zM19 5v14l-5-2V7z',
  drift: 'M4 9c3-3 5 3 8 0s5 3 8 0M4 15c3-3 5 3 8 0s5 3 8 0',
  sway: 'M6 20C6 12 9 8 12 4M18 20c0-8-3-12-6-16',
  splitV: 'M4 12h16M12 4v4M12 20v-4M9 7l3-3 3 3M9 17l3 3 3-3',
  diagonal: 'M5 19L19 5M5 9l4-4M15 19l4-4',
  quad: 'M12 4v16M4 12h16M6 6l-2-2M18 6l2-2M6 18l-2 2M18 18l2 2',
  lift: 'M4 4h16M6 4v8c2 2 4 2 6 0 2 2 4 2 6 0V4M12 16v4M9 18l3-3 3 3',
  iris: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0',
  scroll: 'M4 5h16M4 19h16M6 5v14M18 5v14',
  envelope: 'M3 6h18v12H3zM3 6l9 7 9-7',
  blinds: 'M5 4v16M9 4v16M13 4v16M17 4v16',
  mosaic: 'M4 4h4v4H4zM10 4h4v4h-4zM16 10h4v4h-4zM10 16h4v4h-4zM4 10h4v4H4z',
  fan: 'M12 20L4 8M12 20l-4-14M12 20V5M12 20l4-14M12 20l8-12M4 8c5-4 11-4 16 0',
  tunnel: 'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0',
  countdown: 'M12 12m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 4v16M4 12h16',
};
const mechIcon = computed(() => MECH_ICON[props.intro.mech] ?? MECH_ICON.slide);
</script>

<template>
  <span class="ithumb" :style="style" aria-hidden="true">
    <span class="ithumb__pattern" />
    <svg class="ithumb__emblem" viewBox="0 0 200 200" v-html="emblem" />
    <svg class="ithumb__mech" viewBox="0 0 24 24"><path :d="mechIcon" /></svg>
  </span>
</template>

<style scoped>
.ithumb {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background:
    radial-gradient(ellipse at 50% 50%, color-mix(in srgb, var(--t-accent) 22%, transparent), transparent 70%),
    linear-gradient(160deg, var(--t-leaf), var(--t-deep));
  border-radius: inherit;
}
.ithumb__pattern {
  position: absolute;
  inset: 0;
  background-image: var(--t-pattern);
  background-size: 34px;
  opacity: 0.22;
}
.ithumb__emblem {
  position: relative;
  width: 62%;
  height: 62%;
  overflow: visible;
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--t-accent) 45%, transparent));
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.ithumb__emblem :deep(.ci-draw) { fill: none; stroke: var(--t-accent); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
.ithumb__emblem :deep(.ci-glyph-text) { font-family: 'Noto Serif SC', 'Songti SC', serif; font-weight: 700; fill: var(--t-accent); }
.ithumb__emblem :deep(.ci-f-leaf) { fill: var(--t-leaf); }
.ithumb__emblem :deep(.ci-f-deep) { fill: var(--t-deep); }
.ithumb__emblem :deep(.ci-f-accent) { fill: var(--t-accent); }
.ithumb__emblem :deep(.ci-f-ink) { fill: var(--t-ink); }
.ithumb__emblem :deep(.ci-f-mid) { fill: color-mix(in srgb, var(--t-leaf) 60%, var(--t-accent)); }
.ithumb__mech {
  position: absolute;
  right: 6px;
  bottom: 6px;
  width: 18px;
  height: 18px;
  padding: 2px;
  fill: none;
  stroke: var(--t-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  background: color-mix(in srgb, var(--t-deep) 70%, transparent);
  border-radius: 5px;
}
:global(*:hover > .ithumb .ithumb__emblem),
:global(*:focus-visible > .ithumb .ithumb__emblem) { transform: scale(1.12) rotate(-4deg); }
</style>
