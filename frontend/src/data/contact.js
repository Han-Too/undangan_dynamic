import { normalizePhone } from '../utils/phone';

/**
 * Kontak admin (tombol WhatsApp di landing & link "Hubungi admin" di halaman login).
 * Nomor diambil dari env VITE_ADMIN_WHATSAPP; kosong = tombol/link WhatsApp disembunyikan.
 */
export const ADMIN_WHATSAPP = normalizePhone(import.meta.env.VITE_ADMIN_WHATSAPP);

export const adminWhatsappUrl = (text = '') =>
  ADMIN_WHATSAPP ? `https://wa.me/${ADMIN_WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '';
