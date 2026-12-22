/**
 * v-no-clipboard: melarang copy, cut, paste, dan seret-lepas teks pada input (dipakai di kolom ganti
 * password agar password diketik sendiri, bukan ditempel). Nilai binding = fungsi yang dipanggil setiap
 * kali percobaan ditolak, mis. untuk menampilkan notifikasi.
 * Bisa dipasang di <input> langsung atau di pembungkusnya (event clipboard menggelembung).
 */
const EVENTS = ['copy', 'cut', 'paste', 'drop'];

export const noClipboard = {
  mounted(el, binding) {
    const block = (e) => {
      e.preventDefault();
      el._noClipboardCb?.(e.type);
    };
    el._noClipboardCb = binding.value;
    el._noClipboardBlock = block;
    EVENTS.forEach((type) => el.addEventListener(type, block));
    // dragover harus dibatalkan juga agar browser tidak menampilkan kursor "boleh dilepas"
    el._noClipboardDrag = (e) => e.preventDefault();
    el.addEventListener('dragover', el._noClipboardDrag);
  },
  updated(el, binding) {
    el._noClipboardCb = binding.value;
  },
  unmounted(el) {
    EVENTS.forEach((type) => el.removeEventListener(type, el._noClipboardBlock));
    el.removeEventListener('dragover', el._noClipboardDrag);
  },
};
