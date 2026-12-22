<script setup>
import { onMounted, ref } from 'vue';
import { adminWhatsappUrl } from '@/data/contact';

/**
 * Tombol WhatsApp mengambang di kanan bawah (landing page). Label "Tanya admin" muncul sebentar
 * setelah halaman dibuka, lalu menyusut menjadi ikon; muncul lagi saat di-hover.
 */
const props = defineProps({
  message: { type: String, default: 'Halo admin, saya tertarik membuat undangan digital.' },
});
const href = adminWhatsappUrl(props.message);
const expanded = ref(false);
onMounted(() => {
  setTimeout(() => (expanded.value = true), 1200);
  setTimeout(() => (expanded.value = false), 6500);
});
</script>

<template>
  <a v-if="href" :href="href" class="wa-fab" :class="{ 'is-expanded': expanded }" target="_blank" rel="noopener" aria-label="Chat admin lewat WhatsApp">
    <svg class="wa-fab__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.45 9.45 0 0 1-4.81-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.47-9.46 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.45-9.46 9.45Zm8.05-17.5A11.32 11.32 0 0 0 12.05.67C5.78.67.67 5.77.67 12.05c0 2 .52 3.96 1.52 5.69L.57 23.67l6.07-1.6a11.37 11.37 0 0 0 5.41 1.38h.01c6.27 0 11.38-5.1 11.38-11.38 0-3.04-1.18-5.9-3.34-8.05Z"
      />
    </svg>
    <span class="wa-fab__label">Tanya admin</span>
  </a>
</template>

<style scoped>
.wa-fab {
  position: fixed;
  right: max(18px, env(safe-area-inset-right));
  bottom: max(18px, env(safe-area-inset-bottom));
  z-index: 40;
  display: flex;
  align-items: center;
  height: 54px;
  padding: 0 15px;
  color: #fff;
  text-decoration: none;
  background: #25d366;
  border-radius: 999px;
  box-shadow: 0 12px 28px -10px rgb(37 211 102 / 0.7), 0 2px 6px rgb(0 0 0 / 0.15);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  animation: wa-in 0.6s cubic-bezier(0.3, 1.4, 0.5, 1) 0.6s backwards;
}
.wa-fab::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: #25d366;
  animation: wa-ping 2.6s ease-out 2s infinite;
}
.wa-fab:hover { transform: translateY(-2px); box-shadow: 0 16px 32px -10px rgb(37 211 102 / 0.8), 0 2px 6px rgb(0 0 0 / 0.15); }
.wa-fab:focus-visible { outline: 3px solid #128c7e; outline-offset: 3px; }
.wa-fab__icon { width: 24px; height: 24px; flex: none; }
.wa-fab__label {
  max-width: 0;
  overflow: hidden;
  font: 600 14px/1 var(--font-sans, system-ui, sans-serif);
  white-space: nowrap;
  opacity: 0;
  transition: max-width 0.4s ease, opacity 0.3s ease, margin 0.4s ease;
}
.wa-fab.is-expanded .wa-fab__label,
.wa-fab:hover .wa-fab__label,
.wa-fab:focus-visible .wa-fab__label { max-width: 120px; margin-left: 9px; opacity: 1; }
@keyframes wa-in { from { opacity: 0; transform: translateY(20px) scale(0.6); } }
@keyframes wa-ping { 0% { opacity: 0.55; transform: scale(1); } 70%, 100% { opacity: 0; transform: scale(1.5); } }
@media (prefers-reduced-motion: reduce) {
  .wa-fab, .wa-fab::before { animation: none; }
  .wa-fab__label { transition: none; }
}
</style>
