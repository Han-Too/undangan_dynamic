<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue';
import { useInvitation } from '../../composables/useInvitation';
import { moveSection, sectionsForTheme } from '../../data/sections';
import Icon from '../Icon.vue';
import PanelHeader from './ui/PanelHeader.vue';

/** Urutan & visibilitas section: seret pegangan (mouse / sentuh) atau pakai tombol naik-turun. */
const { state, theme } = useInvitation();
const list = ref(null);
const sections = computed(() => sectionsForTheme(theme.value, state.sectionOrder));
const customized = computed(() => state.sectionOrder.length > 0);
const isShown = (id) => state.sections[id] !== false;
const announcement = ref('');

const setOrder = (ids) => state.sectionOrder.splice(0, state.sectionOrder.length, ...ids);
function move(from, to) {
  if (from === to || to < 0 || to >= sections.value.length) return;
  const { label } = sections.value[from];
  setOrder(moveSection(theme.value, state.sectionOrder, from, to));
  announcement.value = `${label} dipindah ke posisi ${to + 1}`;
}

/** Baris berpindah di DOM sehingga fokus bisa hilang: kembalikan ke tombolnya (atau pasangannya bila sudah di ujung). */
async function step(id, from, delta) {
  move(from, from + delta);
  await nextTick();
  const [up, down] = list.value.querySelectorAll(`[data-id="${id}"] .sec__btn`);
  const [first, second] = delta < 0 ? [up, down] : [down, up];
  (first.disabled ? second : first).focus();
}

/* Listener dipasang di window, bukan di pegangan, karena pegangan ikut berpindah di DOM selama diseret. */
const dragging = ref('');
function onDragMove(e) {
  const rows = [...list.value.children];
  const under = rows.findIndex((row) => e.clientY < row.getBoundingClientRect().bottom);
  move(
    sections.value.findIndex((s) => s.id === dragging.value),
    under < 0 ? rows.length - 1 : under,
  );
}
function stopDrag() {
  dragging.value = '';
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', stopDrag);
  window.removeEventListener('pointercancel', stopDrag);
}
function startDrag(e, id) {
  if (e.button) return;
  e.preventDefault();
  dragging.value = id;
  window.addEventListener('pointermove', onDragMove);
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
}
onBeforeUnmount(stopDrag);
</script>

<template>
  <div class="panel">
    <PanelHeader title="Susunan Section" desc="Seret untuk mengubah urutan, atau sembunyikan section yang tidak dipakai. Cover selalu paling depan." />

    <ol ref="list" class="secs">
      <li
        v-for="(s, i) in sections"
        :key="s.id"
        class="sec"
        :class="{ 'is-dragging': dragging === s.id, 'is-off': !isShown(s.id) }"
        :data-id="s.id"
      >
        <span class="sec__grip" aria-hidden="true" @pointerdown="startDrag($event, s.id)"><i /><i /><i /><i /><i /><i /></span>
        <span class="sec__label">{{ s.label }}</span>
        <button type="button" class="sec__btn" :disabled="i === 0" :aria-label="`Naikkan ${s.label}`" @click="step(s.id, i, -1)">
          <Icon name="chevron" class="sec__up" :size="16" />
        </button>
        <button type="button" class="sec__btn" :disabled="i === sections.length - 1" :aria-label="`Turunkan ${s.label}`" @click="step(s.id, i, 1)">
          <Icon name="chevron" :size="16" />
        </button>
        <button
          type="button"
          class="sec__btn"
          :aria-pressed="isShown(s.id)"
          :aria-label="`Tampilkan ${s.label}`"
          :title="isShown(s.id) ? 'Sembunyikan' : 'Tampilkan'"
          @click="state.sections[s.id] = !isShown(s.id)"
        >
          <Icon :name="isShown(s.id) ? 'eye' : 'eyeOff'" :size="16" />
        </button>
      </li>
    </ol>
    <p class="sr-only" aria-live="polite">{{ announcement }}</p>

    <button v-if="customized" type="button" class="btn btn--block" @click="setOrder([])">
      <Icon name="reset" :size="15" /> Kembalikan urutan bawaan
    </button>
  </div>
</template>

<style scoped>
.secs { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
.sec {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding-right: 6px;
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius-sm);
}
.sec.is-dragging { border-color: var(--ui-ink); box-shadow: var(--ui-shadow); }
.sec.is-off .sec__label { color: var(--ui-muted); text-decoration: line-through; }
.sec__grip {
  display: grid;
  grid-template-columns: 3px 3px;
  place-content: center;
  gap: 4px;
  width: 40px;
  align-self: stretch;
  cursor: grab;
  touch-action: none;
}
.sec.is-dragging .sec__grip { cursor: grabbing; }
.sec__grip i { width: 3px; height: 3px; background: var(--ui-muted); border-radius: 50%; }
.sec__label { flex: 1; min-width: 0; font-size: 13.5px; font-weight: 600; }
.sec__btn {
  display: grid;
  place-items: center;
  width: 36px;
  height: 40px;
  color: var(--ui-ink);
  background: none;
  border: 0;
  border-radius: 8px;
}
.sec__btn:hover:not(:disabled) { background: var(--ui-sunken); }
.sec__btn:disabled { opacity: 0.3; cursor: default; }
.sec__up { rotate: 180deg; }
</style>
