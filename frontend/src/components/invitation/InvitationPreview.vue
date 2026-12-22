<script setup>
import { computed, onBeforeUnmount, onMounted, provide, ref, toRef } from 'vue';
import { useInvitation } from '../../composables/useInvitation';
import { useLuxuryMotion } from '../../composables/useLuxuryMotion';
import { useMusic } from '../../composables/useMusic';
import { usePointerTrail } from '../../composables/usePointerTrail';
import { sectionsForTheme } from '../../data/sections';
import { closePhotoViewer, openPhotoViewer } from '../../utils/photoViewer';
import CulturalIntro from './CulturalIntro.vue';
import BackgroundFx from './fx/BackgroundFx.vue';
import SceneFx from './fx/SceneFx.vue';
import { shapes } from './fx/shapes';
import InvitationCover from './InvitationCover.vue';
import MusicButton from './MusicButton.vue';
import SectionShell from './SectionShell.vue';

/**
 * Undangan lengkap sebagaimana dilihat tamu. Komponen ini tidak tahu apa pun soal builder:
 * mode edit hanya aktif bila `editable` = true, dan permintaan edit dikirim lewat event `edit`.
 */
const props = defineProps({ editable: { type: Boolean, default: false } });
const emit = defineEmits(['edit']);
const opened = defineModel('opened', { type: Boolean, default: false });

const { state, theme, cssVars, motion, fx } = useInvitation();
const { play, pause } = useMusic();

provide('invEditor', {
  editable: toRef(props, 'editable'),
  request: (panel, focus) => emit('edit', { panel, focus }),
});

/** Foto galeri dibuka layar penuh lewat Viewer.js. */
provide('invLightbox', { open: openPhotoViewer });
onBeforeUnmount(closePhotoViewer);

const root = ref(null);
const scroller = ref(null);
const content = ref(null);
const sections = computed(() => sectionsForTheme(theme.value, state.sectionOrder).filter((s) => state.sections[s.id] !== false));

usePointerTrail(root, () => motion.value.trail);

/**
 * Pembuka budaya sinematik (CulturalIntro). `introHold` menahan isi undangan tetap terkunci
 * di balik daun pembuka; dilepas saat daun mulai tersibak agar isi masuk bersamaan.
 */
const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const introKey = ref(0);
const introOn = ref(false);
const introHold = ref(false);
function startIntro() {
  introKey.value++;
  introOn.value = true;
  introHold.value = true;
}
function endIntro() {
  introOn.value = false;
  introHold.value = false;
}

/** GSAP + Lenis: aktif setelah cover dibuka. SplitText hanya di halaman tamu (lihat useLuxuryMotion). */
const luxury = useLuxuryMotion({
  root,
  scroller,
  content,
  enabled: () => motion.value.luxury,
  opened: () => opened.value && !introHold.value,
  splitText: () => !props.editable,
  deps: () => [theme.value.id, fx.value.scene, motion.value.reveal, sections.value.map((s) => s.id).join()],
});

/** Ledakan partikel saat cover dibuka; bentuk partikel mengikuti tema. */
const burst = ref(null);
let burstTimer;
function fireBurst({ x, y }) {
  const names = fx.value.particles.count ? fx.value.particles.shapes : theme.value.fx.particles.shapes;
  const n = 14;
  const particles = Array.from({ length: n }, (_, i) => {
    const angle = (i / n) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1);
    const dist = 90 + (i % 3) * 45;
    return {
      key: i,
      svg: shapes[names[i % names.length]],
      style: {
        '--tx': `${Math.cos(angle) * dist}px`,
        '--ty': `${Math.sin(angle) * dist}px`,
        '--rot': `${(i % 2 ? 1 : -1) * (90 + i * 20)}deg`,
        '--s': `${12 + (i % 3) * 5}px`,
        '--d': `${(i % 4) * 30}ms`,
        color: i % 3 === 0 ? 'var(--c-secondary)' : 'var(--c-primary)',
      },
    };
  });
  burst.value = { key: Date.now(), x, y, particles };
  clearTimeout(burstTimer);
  burstTimer = setTimeout(() => (burst.value = null), 1600);
}

function open(origin) {
  const withIntro = motion.value.intro && !reducedMotion();
  if (withIntro) startIntro();
  else if (origin && motion.value.burst) fireBurst(origin);
  opened.value = true;
  play(); // dipanggil dari klik user, jadi lolos kebijakan autoplay browser
  luxury.scrollTo(0, { immediate: true });
}

function scrollToSection(id) {
  const el = scroller.value?.querySelector(`[data-section="${id}"]`);
  if (el) luxury.scrollTo(el);
}

function showCover() {
  endIntro();
  opened.value = false;
  pause();
  luxury.scrollTo(0, { immediate: true });
}

/** Putar ulang adegan pembuka budaya tanpa kembali ke cover (dipakai builder & landing saat memilih pembuka). */
function playIntro() {
  if (!motion.value.culture) return;
  opened.value = true;
  luxury.scrollTo(0, { immediate: true });
  startIntro();
}

defineExpose({ scrollToSection, showCover, playIntro });

/* ── Micro-interaction: riak cahaya dari titik sentuh pada tombol undangan ── */
function onPress(e) {
  if (!motion.value.enabled || e.button > 0) return;
  const btn = e.target.closest?.('.inv-btn, .inv-choice span, .inv-music');
  if (!btn || btn.disabled) return;
  const box = btn.getBoundingClientRect();
  const size = Math.max(box.width, box.height) * 2.2;
  const dot = document.createElement('span');
  dot.className = 'inv-ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - box.left - size / 2}px;top:${e.clientY - box.top - size / 2}px`;
  btn.classList.add('has-ripple');
  btn.appendChild(dot);
  dot.addEventListener('animationend', () => dot.remove(), { once: true });
}

/* ── Benang emas penanda progres gulir (rAF, tanpa reflow berulang) ── */
const progress = ref(null);
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const el = scroller.value;
    if (!el || !progress.value) return;
    const max = el.scrollHeight - el.clientHeight;
    progress.value.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollTop / max) : 0})`;
  });
}

/* ── Performa: hentikan animasi CSS saat tab tidak terlihat ── */
const hidden = ref(false);
const onVisibility = () => (hidden.value = document.hidden);
onMounted(() => document.addEventListener('visibilitychange', onVisibility));
onBeforeUnmount(() => document.removeEventListener('visibilitychange', onVisibility));
</script>

<template>
  <div
    ref="root"
    class="inv-root"
    :style="cssVars"
    :data-theme="theme.id"
    :data-section-style="theme.sectionStyle"
    :data-editable="editable"
    :data-reveal="motion.reveal"
    :data-anim="motion.enabled ? 'on' : 'off'"
    :data-orn-motion="motion.ornaments ? 'on' : 'off'"
    :data-shimmer="motion.shimmer ? 'on' : 'off'"
    :data-seams="motion.seams ? 'on' : 'off'"
    :data-culture="motion.culture?.id"
    :data-paused="hidden || null"
    @pointerdown="onPress"
  >
    <BackgroundFx :fx="fx" />
    <SceneFx :scene="fx.scene" :still="fx.still" />

    <div ref="scroller" class="inv-scroll" :class="{ 'is-locked': !opened || introHold }" @scroll.passive="onScroll">
      <div ref="content" class="inv-scroll__content">
        <SectionShell v-for="s in sections" :id="s.id" :key="`${s.id}-${motion.reveal}`" :label="s.label" :panel="s.panel" :focus="s.focus">
          <component :is="s.component" />
        </SectionShell>
      </div>
    </div>

    <InvitationCover :opened="opened" @open="open" />
    <div v-if="burst" :key="burst.key" class="inv-burst" :style="{ left: `${burst.x}px`, top: `${burst.y}px` }" aria-hidden="true">
      <span class="inv-burst__ring" />
      <svg
        v-for="p in burst.particles"
        :key="p.key"
        class="inv-burst__p"
        :style="p.style"
        viewBox="0 0 24 24"
        fill="currentColor"
        v-html="p.svg"
      />
    </div>
    <span v-show="opened && !introOn && motion.enabled" ref="progress" class="inv-progress" aria-hidden="true" />
    <MusicButton v-if="opened && state.music.enabled" />
    <CulturalIntro v-if="introOn && motion.culture" :key="introKey" :culture="motion.culture" @reveal="introHold = false" @done="endIntro" />
  </div>
</template>
