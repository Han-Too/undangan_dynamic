import InvitationClosing from '../components/invitation/InvitationClosing.vue';
import InvitationCountdown from '../components/invitation/InvitationCountdown.vue';
import InvitationEvent from '../components/invitation/InvitationEvent.vue';
import InvitationGallery from '../components/invitation/InvitationGallery.vue';
import InvitationGift from '../components/invitation/InvitationGift.vue';
import InvitationLocation from '../components/invitation/InvitationLocation.vue';
import InvitationOpening from '../components/invitation/InvitationOpening.vue';
import InvitationProfile from '../components/invitation/InvitationProfile.vue';
import InvitationRsvp from '../components/invitation/InvitationRsvp.vue';

/**
 * Daftar section undangan (urutan = urutan tampil bawaan), selain Cover.
 * Menambah section baru: buat komponen, daftarkan di sini, lalu (opsional) tambahkan
 * `sections.<id>` di data/defaults.js agar bisa dimatikan user.
 *
 *  id     kunci visibilitas di state.sections
 *  label  nama pada tombol "Edit …" dan daftar toggle
 *  panel  id panel editor yang dibuka saat tombol Edit diklik (lihat data/editorPanels.js)
 *  focus  sub-bagian di dalam panel yang dibuka
 */
export const invitationSections = [
  { id: 'opening', label: 'Pembuka', component: InvitationOpening, panel: 'general', focus: 'opening' },
  { id: 'profile', label: 'Profil', component: InvitationProfile, panel: 'general', focus: 'profile' },
  { id: 'event', label: 'Acara', component: InvitationEvent, panel: 'event' },
  { id: 'countdown', label: 'Countdown', component: InvitationCountdown, panel: 'general', focus: 'cover' },
  { id: 'gallery', label: 'Galeri', component: InvitationGallery, panel: 'gallery' },
  { id: 'location', label: 'Lokasi', component: InvitationLocation, panel: 'location' },
  { id: 'rsvp', label: 'RSVP', component: InvitationRsvp, panel: 'rsvp' },
  { id: 'gift', label: 'Hadiah', component: InvitationGift, panel: 'gift' },
  { id: 'closing', label: 'Penutup', component: InvitationClosing, panel: 'general', focus: 'closing' },
];

/** Id semua section menurut `order`. Section yang belum tercatat (mis. baru ditambahkan) ditaruh setelah tetangga bawaannya. */
export function orderSections(order = []) {
  const defaults = invitationSections.map((s) => s.id);
  const ids = [...new Set(order)].filter((id) => defaults.includes(id));
  if (!ids.length) return defaults;
  defaults.forEach((id, i) => {
    if (!ids.includes(id)) ids.splice(i ? ids.indexOf(defaults[i - 1]) + 1 : 0, 0, id);
  });
  return ids;
}

/** Section yang berlaku untuk tema (tema Ucapan tidak punya Acara, RSVP, dll.), menurut urutan pilihan user. */
export const sectionsForTheme = (theme, order) =>
  orderSections(order)
    .filter((id) => !theme.hiddenSections?.includes(id))
    .map((id) => invitationSections.find((s) => s.id === id));

/** Urutan baru setelah satu section dipindah. Indeks = posisi di `sectionsForTheme`; section yang tak berlaku tetap di tempatnya. */
export function moveSection(theme, order, from, to) {
  const visible = sectionsForTheme(theme, order).map((s) => s.id);
  visible.splice(to, 0, ...visible.splice(from, 1));
  return orderSections(order).map((id) => (theme.hiddenSections?.includes(id) ? id : visible.shift()));
}
