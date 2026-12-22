<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

/**
 * Deretan pill dengan penanda aktif yang bergeser halus ke pill terpilih (juga lintas baris saat
 * pill membungkus). Dipakai landing page untuk tab kelompok pembuka & pilihan demo.
 */
const props = defineProps({
  modelValue: { type: String, default: '' },
  /** [{ id, label, count? }] */
  items: { type: Array, required: true },
  /** 'tab' (role tablist) atau 'radio' (role radiogroup) */
  kind: { type: String, default: 'tab' },
  size: { type: String, default: 'md' }, // 'sm' | 'md'
  label: { type: String, default: '' },
});
const emit = defineEmits(['update:modelValue', 'pick']);

const root = ref(null);
const marker = ref({ opacity: 0 });
let ro;

function place() {
  const el = root.value?.querySelector('[data-active="true"]');
  if (!el) return (marker.value = { opacity: 0 });
  marker.value = {
    opacity: 1,
    width: `${el.offsetWidth}px`,
    height: `${el.offsetHeight}px`,
    transform: `translate(${el.offsetLeft}px, ${el.offsetTop}px)`,
  };
}
function pick(item) {
  emit('update:modelValue', item.id);
  emit('pick', item);
}

watch(() => [props.modelValue, props.items.length], () => nextTick(place));
onMounted(() => {
  place();
  ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(place) : null;
  ro?.observe(root.value);
});
onBeforeUnmount(() => ro?.disconnect());
</script>

<template>
  <div ref="root" class="pills" :class="`pills--${size}`" :role="kind === 'tab' ? 'tablist' : 'radiogroup'" :aria-label="label">
    <span class="pills__marker" :style="marker" aria-hidden="true" />
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      class="pills__item"
      :role="kind"
      :data-active="modelValue === item.id"
      :aria-selected="kind === 'tab' ? modelValue === item.id : undefined"
      :aria-checked="kind === 'radio' ? modelValue === item.id : undefined"
      @click="pick(item)"
    >
      {{ item.label }}<span v-if="item.count != null" class="pills__count">{{ item.count }}</span>
    </button>
  </div>
</template>

<style scoped>
.pills { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; isolation: isolate; }
.pills__marker {
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  background: var(--primary);
  border-radius: 999px;
  box-shadow: 0 6px 16px -8px color-mix(in srgb, var(--primary) 70%, transparent);
  transition: transform 0.45s cubic-bezier(0.3, 1.25, 0.5, 1), width 0.45s cubic-bezier(0.3, 1.25, 0.5, 1), height 0.3s ease, opacity 0.2s;
  pointer-events: none;
}
.pills__item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
  color: var(--muted-foreground);
  background: color-mix(in srgb, var(--background) 70%, transparent);
  border: 1px solid var(--border);
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.3s ease, border-color 0.3s ease, background-color 0.3s ease, scale 0.15s ease;
}
.pills__item:hover { color: var(--foreground); border-color: color-mix(in srgb, var(--foreground) 40%, transparent); }
.pills__item:active { scale: 0.96; }
.pills__item:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.pills__item[data-active='true'] { color: var(--primary-foreground); background: transparent; border-color: transparent; }
.pills--md .pills__item { padding: 6px 14px; font-size: 14px; }
.pills--sm .pills__item { padding: 4px 12px; font-size: 12px; }
.pills__count { opacity: 0.6; font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) {
  .pills__marker { transition: opacity 0.2s; }
}
</style>
