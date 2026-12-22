import { toast } from 'vue-sonner';

/** Pesan saat copy/paste di kolom password ditolak (lihat directives/noClipboard.js). */
const MESSAGES = {
  paste: 'Password tidak boleh ditempel. Silakan ketik manual.',
  drop: 'Password tidak boleh ditempel. Silakan ketik manual.',
  copy: 'Password tidak boleh disalin.',
  cut: 'Password tidak boleh disalin.',
};
let last = 0;

/** Tampilkan peringatan, paling sering sekali per 1,5 detik agar tidak menumpuk. */
export function warnClipboard(type) {
  const now = Date.now();
  if (now - last < 1500) return;
  last = now;
  toast.warning(MESSAGES[type] ?? MESSAGES.paste, { id: 'pw-clipboard' });
}
