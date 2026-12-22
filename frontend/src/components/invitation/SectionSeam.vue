<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * Penghubung antar-section bernuansa budaya: dua garis emas tergambar dari tengah,
 * lalu lambang kecil budaya (data/culturalIntros.js → glyph) berputar masuk.
 * Dipicu sekali saat terlihat (IntersectionObserver), tanpa listener scroll.
 */
defineProps({ glyph: { type: String, required: true } });

const el = ref(null);
const seen = ref(false);
let io;
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') return (seen.value = true);
  io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.value = true;
      io.disconnect();
    },
    { threshold: 0.6 },
  );
  io.observe(el.value);
});
onBeforeUnmount(() => io?.disconnect());
</script>

<template>
  <div ref="el" class="inv-seam" :class="{ 'is-seen': seen }" aria-hidden="true">
    <span class="inv-seam__line inv-seam__line--l" />
    <svg class="inv-seam__glyph" viewBox="0 0 24 24" fill="currentColor" v-html="glyph" />
    <span class="inv-seam__line inv-seam__line--r" />
  </div>
</template>
