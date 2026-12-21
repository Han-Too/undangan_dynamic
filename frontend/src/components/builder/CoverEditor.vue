<script setup>
import { computed, reactive } from 'vue';
import { useBuilderUi } from '../../composables/useBuilderUi';
import { useInvitation } from '../../composables/useInvitation';
import { coverBackgrounds, coverLayouts } from '../../data/coverBackgrounds';
import { coverFrames } from '../../data/coverFrames';
import Icon from '../Icon.vue';
import CoverFrame from '../invitation/CoverFrame.vue';
import AccordionGroup from './ui/AccordionGroup.vue';
import PanelHeader from './ui/PanelHeader.vue';

/**
 * Desain cover: layout, bingkai, dan background. Pilihan "Ikuti tema" disimpan sebagai string kosong
 * sehingga cover ikut berubah saat tema diganti.
 */
const { state, theme, cssVars, effective, coverDesign } = useInvitation();
const { openPanel } = useBuilderUi();
const open = reactive({ layout: true, frame: true, background: true });

const colors = computed(() => ({
  primary: effective('primary'),
  secondary: effective('secondary'),
  bg: effective('background'),
  text: effective('text'),
}));
const bgOf = (b) => (b.css ? b.css(colors.value) : `var(--pattern-img) 0 0 / 40px, ${colors.value.bg}`);

/** '' = ikuti tema. Pilihan eksplisit tetap dipakai walau tema diganti. */
const choose = (key, id) => (state.coverStyle[key] = id === 'theme' ? '' : id);
const isActive = (key, id) => (id === 'theme' ? !state.coverStyle[key] : coverDesign.value[key] === id);
const resetAll = () => Object.assign(state.coverStyle, { layout: '', frame: '', background: '' });
const customized = computed(() => Object.values(state.coverStyle).some(Boolean));
</script>

<template>
  <div class="panel" :style="cssVars">
    <PanelHeader title="Desain Cover" desc="Pilih layout, bingkai, dan background halaman pembuka. Warnanya otomatis mengikuti tema." />

    <div class="row">
      <button type="button" class="btn btn--sm" @click="openPanel('general', 'cover')"><Icon name="pencil" :size="14" /> Edit teks cover</button>
      <button type="button" class="btn btn--sm" @click="openPanel('photos')"><Icon name="image" :size="14" /> Foto cover</button>
      <button v-if="customized" type="button" class="btn btn--sm btn--ghost" @click="resetAll"><Icon name="reset" :size="14" /> Ikuti tema</button>
    </div>

    <AccordionGroup v-model="open.layout" title="Layout">
      <div class="opts opts--layout" role="radiogroup" aria-label="Layout cover">
        <button
          v-for="l in coverLayouts"
          :key="l.id"
          type="button"
          role="radio"
          class="opt"
          :class="{ 'is-active': isActive('layout', l.id) }"
          :aria-checked="isActive('layout', l.id)"
          :title="l.desc"
          @click="choose('layout', l.id)"
        >
          <span class="lay" :data-l="l.id" :style="{ background: colors.bg }">
            <i class="lay__hero" /><i class="lay__box"><b /><b /><b /></i>
          </span>
          <small>{{ l.name }}<em v-if="l.id === theme.cover.layout"> · tema</em></small>
        </button>
      </div>
    </AccordionGroup>

    <AccordionGroup v-model="open.frame" title="Bingkai">
      <div class="opts" role="radiogroup" aria-label="Bingkai cover">
        <button
          v-for="f in coverFrames"
          :key="f.id"
          type="button"
          role="radio"
          class="opt"
          :class="{ 'is-active': isActive('frame', f.id) }"
          :aria-checked="isActive('frame', f.id)"
          @click="choose('frame', f.id)"
        >
          <span class="mini" :style="{ background: colors.bg }">
            <CoverFrame :frame="f.id" :theme-corner="theme.ornaments.corner" />
          </span>
          <small>{{ f.name }}</small>
        </button>
      </div>
    </AccordionGroup>

    <AccordionGroup v-model="open.background" title="Background">
      <div class="opts" role="radiogroup" aria-label="Background cover">
        <button
          v-for="b in coverBackgrounds"
          :key="b.id"
          type="button"
          role="radio"
          class="opt"
          :class="{ 'is-active': isActive('background', b.id) }"
          :aria-checked="isActive('background', b.id)"
          @click="choose('background', b.id)"
        >
          <span class="mini" :style="{ background: bgOf(b) }" />
          <small>{{ b.name }}</small>
        </button>
      </div>
    </AccordionGroup>
  </div>
</template>

<style scoped>
.row { display: flex; flex-wrap: wrap; gap: 6px; }
.opts { display: grid; grid-template-columns: repeat(auto-fill, minmax(78px, 1fr)); gap: 10px; }
.opt {
  display: grid;
  gap: 5px;
  padding: 5px;
  text-align: center;
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: 11px;
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}
.opt:hover { transform: translateY(-1px); box-shadow: var(--ui-shadow); }
.opt.is-active { border-color: var(--ui-ink); box-shadow: 0 0 0 1px var(--ui-ink); }
.opt small { font-size: 11px; line-height: 1.25; color: var(--ui-muted); }
.opt small em { font-style: normal; color: var(--ui-faint); }

.mini {
  position: relative;
  display: block;
  aspect-ratio: 9 / 14;
  overflow: hidden;
  border-radius: 7px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}
/* Skala ornamen bingkai untuk thumbnail */
.mini :deep(.corner) { width: 40%; }
.mini :deep(.cframe__line) { inset: 5px; }
.mini :deep(.cframe[data-line='double'] .cframe__line) { outline-offset: -4px; }
.mini :deep(.cframe[data-line='arch'] .cframe__line) { inset: 8px 7px; outline-offset: -4px; }
.mini :deep(.cframe[data-line='polaroid'] .cframe__line) { inset: 4px; border-width: 4px 4px 14px; }
.mini :deep(.cframe__svgline) { inset: 6px 5px 5px; width: calc(100% - 10px); height: calc(100% - 11px); }
.mini :deep(.cframe__mid) { width: 60%; }
.mini :deep(.cframe__mid--top) { top: 5px; }
.mini :deep(.cframe__mid--bottom) { bottom: 5px; }
.mini :deep(.cframe__edge) { height: 6px; background-size: 10px 6px !important; }
.mini :deep(.cframe[data-edge='bunting'] .cframe__edge),
.mini :deep(.cframe[data-edge='lights'] .cframe__edge) { height: 8px; background-size: 100% 1px, 14px 8px, 14px 8px !important; background-position: 0 0, 0 0, 7px 0 !important; }
.mini :deep(.cframe[data-line='dotted'] .cframe__line),
.mini :deep(.cframe[data-line='rounded'] .cframe__line),
.mini :deep(.cframe[data-line='thick'] .cframe__line) { inset: 5px; outline-offset: -4px; }
.mini :deep(.cframe[data-line='rounded'] .cframe__line) { border-radius: 12px; }
.mini :deep(.cframe[data-line='thick'] .cframe__line) { border-width: 2px; }
.mini :deep(.cframe[data-line='oval'] .cframe__line) { inset: 7px 5px; outline-offset: -4px; }
.mini :deep(.cframe[data-line='triple'] .cframe__line) { outline-offset: -3px; }
.mini :deep(.cframe__line::after) { inset: 5px !important; }
.mini :deep(.cframe[data-line='offset'] .cframe__line) { inset: 4px 8px 8px 4px; }
.mini :deep(.cframe[data-line='offset'] .cframe__line::after) { inset: -1px !important; translate: 4px 4px; }

/* Skema layout */
.lay {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 9 / 14;
  padding: 8px;
  border-radius: 7px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
}
.lay__hero { display: none; }
.lay__box { display: grid; justify-items: center; gap: 4px; width: 100%; padding: 6px 4px; }
.lay__box b { display: block; height: 4px; width: 60%; border-radius: 2px; background: var(--c-primary); opacity: 0.55; }
.lay__box b:nth-child(2) { height: 8px; width: 80%; background: var(--c-heading); opacity: 0.8; }
.lay__box b:nth-child(3) { width: 40%; height: 6px; border-radius: 4px; background: var(--c-secondary); opacity: 0.9; }
.lay[data-l='bottom'] { place-items: end center; }
.lay[data-l='card'] .lay__box { background: var(--c-surface); border: 1px solid var(--c-primary); border-radius: 5px; padding: 9px 4px; }
.lay[data-l='arch'] .lay__box { background: var(--c-surface); border: 1px solid var(--c-primary); border-radius: 99px 99px 5px 5px; padding: 18px 4px 8px; }
.lay[data-l='editorial'] { place-items: end start; }
.lay[data-l='editorial'] .lay__box { justify-items: start; }
.lay[data-l='editorial'] .lay__box b:nth-child(2) { height: 13px; width: 90%; }
.lay[data-l='split'] { grid-template-rows: 1fr auto; padding: 8px 8px 6px; }
.lay[data-l='monogram'] .lay__box::before { content: ''; width: 18px; aspect-ratio: 1; margin-bottom: 2px; border: 1px solid var(--c-primary); border-radius: 50%; }
.lay:is([data-l='circle'], [data-l='polaroid']) { grid-template-rows: auto auto; align-content: center; gap: 5px; }
.lay:is([data-l='circle'], [data-l='polaroid']) .lay__hero { display: block; }
.lay[data-l='circle'] .lay__hero { width: 46%; aspect-ratio: 1; border-radius: 50%; background: color-mix(in srgb, var(--c-primary) 35%, transparent); box-shadow: 0 0 0 2px var(--c-surface), 0 0 0 3px var(--c-primary); }
.lay[data-l='polaroid'] .lay__hero { width: 50%; aspect-ratio: 0.85; background: color-mix(in srgb, var(--c-primary) 35%, transparent); border: 3px solid #fff; border-bottom-width: 8px; rotate: -5deg; box-shadow: 0 4px 8px -4px rgba(0, 0, 0, 0.4); }
.lay[data-l='glass'] .lay__box { padding: 10px 4px; background: color-mix(in srgb, #fff 45%, transparent); border: 1px solid #fff; border-radius: 7px; outline: 1px solid color-mix(in srgb, var(--c-primary) 50%, transparent); outline-offset: -3px; }
.lay[data-l='stacked'] .lay__box b:nth-child(2) { height: 20px; width: 64%; background: repeating-linear-gradient(180deg, var(--c-heading) 0 5px, transparent 5px 7px); }
.lay[data-l='top'] { place-items: start center; padding-top: 12px; }
.lay[data-l='cornerLeft'] { place-items: start; }
.lay[data-l='right'] { place-items: end; }
.lay:is([data-l='cornerLeft'], [data-l='vertical'], [data-l='side']) .lay__box { justify-items: start; }
.lay[data-l='right'] .lay__box { justify-items: end; }
.lay:is([data-l='cornerLeft'], [data-l='right']) .lay__box b:nth-child(2) { height: 13px; width: 90%; }
.lay[data-l='spread'] .lay__box { height: 100%; align-content: space-between; }
.lay[data-l='vertical'] .lay__box { padding-left: 14px; }
.lay[data-l='vertical'] .lay__box b:first-child { position: absolute; top: 18px; bottom: 18px; left: 10px; width: 4px; height: auto; }
.lay:is([data-l='banner'], [data-l='sheet']) { padding-inline: 0; }
.lay:is([data-l='banner'], [data-l='sheet'], [data-l='ticket'], [data-l='medallion'], [data-l='layered']) .lay__box { padding: 12px 6px; background: var(--c-surface); border: 0 solid var(--c-primary); }
.lay[data-l='banner'] .lay__box { border-width: 1px 0; }
.lay[data-l='sheet'] { place-items: end center; padding-bottom: 0; }
.lay[data-l='sheet'] .lay__box { border-top-width: 1px; border-radius: 10px 10px 0 0; }
.lay[data-l='ticket'] .lay__box {
  border-radius: 5px;
  -webkit-mask: radial-gradient(circle at 0 62%, transparent 3.5px, #000 4px) 0 0 / 51% 100% no-repeat, radial-gradient(circle at 100% 62%, transparent 3.5px, #000 4px) 100% 0 / 51% 100% no-repeat;
  mask: radial-gradient(circle at 0 62%, transparent 3.5px, #000 4px) 0 0 / 51% 100% no-repeat, radial-gradient(circle at 100% 62%, transparent 3.5px, #000 4px) 100% 0 / 51% 100% no-repeat;
}
.lay[data-l='medallion'] .lay__box { align-content: center; height: 80%; border-width: 1px; border-radius: 50%; outline: 1px solid var(--c-primary); outline-offset: 2px; }
.lay[data-l='layered'] .lay__box { position: relative; width: 84%; border-width: 1px; }
.lay[data-l='layered'] .lay__box::before { content: ''; position: absolute; inset: 0; z-index: -1; background: color-mix(in srgb, var(--c-primary) 40%, var(--c-surface)); rotate: -8deg; }
.lay[data-l='layered'] { isolation: isolate; }
.lay:is([data-l='curve'], [data-l='photoBottom'], [data-l='side'], [data-l='photoCard'], [data-l='ovalPhoto'], [data-l='heartPhoto']) .lay__hero { display: block; background: color-mix(in srgb, var(--c-primary) 35%, transparent); }
.lay[data-l='curve'] { grid-template-rows: 46% 1fr; padding: 0; overflow: hidden; }
.lay[data-l='curve'] .lay__hero { width: 100%; height: 100%; border-radius: 0 0 50% 50% / 0 0 24% 24%; }
.lay[data-l='photoBottom'] { grid-template-rows: auto 1fr; padding-bottom: 0; }
.lay[data-l='photoBottom'] .lay__box { grid-row: 1; }
.lay[data-l='photoBottom'] .lay__hero { grid-row: 2; width: 70%; height: 100%; border-radius: 99px 99px 0 0; }
.lay[data-l='side'] { grid-template-columns: 38% 1fr; padding: 0; overflow: hidden; }
.lay[data-l='side'] .lay__hero { width: 100%; height: 100%; }
.lay[data-l='photoCard'] { grid-template-rows: 36% auto; align-content: center; }
.lay[data-l='photoCard'] .lay__hero { width: 86%; height: 100%; border: 3px solid var(--c-surface); border-bottom: 0; border-radius: 5px 5px 0 0; }
.lay[data-l='photoCard'] .lay__box { width: 86%; background: var(--c-surface); border-radius: 0 0 5px 5px; }
.lay:is([data-l='ovalPhoto'], [data-l='heartPhoto']) { grid-template-rows: auto auto; align-content: center; gap: 5px; }
.lay[data-l='ovalPhoto'] .lay__hero { width: 40%; aspect-ratio: 3 / 4; border-radius: 50%; box-shadow: 0 0 0 2px var(--c-surface), 0 0 0 3px var(--c-primary); }
.lay[data-l='heartPhoto'] .lay__hero { width: 52%; aspect-ratio: 1.06; clip-path: polygon(50% 100%, 8% 58%, 0 32%, 8% 10%, 28% 0, 50% 16%, 72% 0, 92% 10%, 100% 32%, 92% 58%); }
.lay[data-l='split'] .lay__hero {
  display: block;
  width: 80%;
  height: 100%;
  border-radius: 99px 99px 0 0;
  background: color-mix(in srgb, var(--c-primary) 35%, transparent);
}
</style>
