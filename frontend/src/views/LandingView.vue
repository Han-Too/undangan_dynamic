<script setup>
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue';
import {
  ArrowRightIcon,
  GiftIcon,
  HeartIcon,
  LayoutDashboardIcon,
  LinkIcon,
  LogInIcon,
  MailCheckIcon,
  MapPinIcon,
  MusicIcon,
  PaletteIcon,
  PlayIcon,
  SparklesIcon,
} from '@lucide/vue';
import { Button } from '@/components/ui/button';
import PillTabs from '@/components/PillTabs.vue';
import WhatsAppFab from '@/components/WhatsAppFab.vue';
import { useAuth } from '@/composables/useAuth';
import { useInvitation } from '@/composables/useInvitation';
import { useMusic } from '@/composables/useMusic';
import { bindRsvp } from '@/composables/useRsvp';
import { culturalIntros, introGroups, introMechs } from '@/data/culturalIntros';
import { getTheme, themeCategories, themeList } from '@/data/themes';
import { patterns } from '@/data/patterns';

/**
 * Landing page (/) untuk mempromosikan undangan digital. Gaya mengikuti dashboard admin
 * (shadcn neutral, Geist). Demo di hero adalah undangan asli (InvitationPreview) yang dimuat
 * lokal tanpa API; RSVP demo hanya tersimpan di memori (rsvpService mode 'demo').
 */
const PhoneFrame = defineAsyncComponent(() => import('@/components/builder/PhoneFrame.vue'));
const InvitationPreview = defineAsyncComponent(() => import('@/components/invitation/InvitationPreview.vue'));

const { user, fetchUser } = useAuth();
const { loadInvitation, setTheme, state } = useInvitation();
const { pause } = useMusic();

/** Setiap pembuka didemokan dengan tema pasangannya (`theme` di data/culturalIntros.js). */
const FALLBACK_THEME = 'modernElegance';
const cultures = computed(() =>
  culturalIntros.map((c) => {
    const t = getTheme(c.theme || FALLBACK_THEME);
    const tone = (v) => (v === 'primary' ? t.colors.primary : v === 'secondary' ? t.colors.secondary : v);
    const accent = tone(c.palette.accent);
    return {
      ...c,
      themeId: t.id,
      mechName: introMechs[c.mech],
      emblemSvg: c.emblem(),
      style: {
        '--cl-leaf': tone(c.palette.leaf),
        '--cl-deep': tone(c.palette.deep),
        '--cl-accent': accent,
        '--cl-ink': tone(c.palette.ink),
        '--cl-pattern': (patterns[c.pattern] ?? patterns.floral)(accent),
      },
    };
  }),
);
const cultureGroup = ref('nusantara');
const cultureTabs = computed(() => introGroups.map((g) => ({ id: g.id, label: g.name, count: cultures.value.filter((c) => c.group === g.id).length })));
const shownCultures = computed(() => cultures.value.filter((c) => c.group === cultureGroup.value));

const stats = computed(() => [
  { value: `${themeList.length}+`, label: 'tema siap pakai' },
  { value: culturalIntros.length, label: 'pembuka sinematik' },
  { value: themeCategories.length, label: 'kategori acara' },
]);
const categories = computed(() =>
  themeCategories.map((c) => ({ ...c, count: themeList.filter((t) => t.category === c.id).length })),
);

const features = [
  { icon: SparklesIcon, title: 'Pembuka budaya sinematik', text: `${culturalIntros.length} adegan pembuka: gunungan menyibak, pintu kraton berayun, kipas Tionghoa menutup, gulungan terbuka, hingga pita film. Tamu disambut seperti adegan film.` },
  { icon: LinkIcon, title: 'Link pribadi per tamu', text: 'Setiap tamu mendapat link sendiri dengan namanya tertulis di cover: “Kepada Yth. Bapak Budi”.' },
  { icon: MailCheckIcon, title: 'RSVP & buku ucapan', text: 'Konfirmasi kehadiran dan ucapan masuk langsung ke dashboard, lengkap dengan jumlah tamu.' },
  { icon: PaletteIcon, title: 'Editor visual', text: 'Ganti tema, warna, font, bingkai foto, urutan section, dan animasi dengan pratinjau langsung di layar HP.' },
  { icon: MusicIcon, title: 'Musik latar', text: 'Pilih lagu bawaan yang sesuai tema, unggah lagu sendiri, atau tempel link lagu favorit lengkap dengan liriknya. Diputar saat undangan dibuka.' },
  { icon: GiftIcon, title: 'Galeri, peta & amplop digital', text: 'Galeri foto, hitung mundur, lokasi Google Maps, simpan ke kalender, dan nomor rekening hadiah.' },
];

const steps = [
  { title: 'Pilih tema', text: 'Adat Nusantara, Tionghoa, Islami, garden, elegan, hingga ulang tahun dan syukuran.' },
  { title: 'Isi & atur', text: 'Masukkan nama, acara, foto, dan musik. Semua perubahan langsung terlihat di pratinjau.' },
  { title: 'Bagikan', text: 'Terbitkan, buat link per tamu, lalu kirim lewat WhatsApp lengkap dengan preview link.' },
];

/* ── Demo undangan live ── */
const demo = ref(null);
const demoSection = ref(null);
const opened = ref(false);
const activeIntro = ref('jawa');
const ready = ref(false);

function loadDemo() {
  loadInvitation({ id: null, slug: 'demo', title: 'Demo', config: { theme: 'jawa', animation: { culture: activeIntro.value } } });
  state.content.cover.names = 'Raka & Ayu';
  bindRsvp({ mode: 'demo' }, []);
  ready.value = true;
}

/** Ganti pembuka & tema demo. play = langsung putar adegan pembukanya (dari kartu budaya). */
const switching = ref(false);
let switchTimer;
function pickIntro(c, play = false) {
  activeIntro.value = c.id;
  // efek pergantian singkat pada layar HP demo
  switching.value = false;
  requestAnimationFrame(() => (switching.value = true));
  clearTimeout(switchTimer);
  switchTimer = setTimeout(() => (switching.value = false), 600);
  pause();
  setTheme(c.themeId);
  state.animation.culture = c.id;
  if (play) {
    demoSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // tunggu gulir selesai agar adegan terlihat dari awal
    setTimeout(() => demo.value?.playIntro(), 450);
  } else {
    opened.value = false;
    demo.value?.showCover();
  }
}

/** Pilihan cepat di bawah HP demo: satu wakil dari tiap gaya. */
const DEMO_PICKS = ['jawa', 'sunda', 'tionghoa', 'bali', 'minang', 'islamiMihrab', 'jepang', 'noirFilm', 'garden'];
const demoChips = computed(() =>
  DEMO_PICKS.map((id) => cultures.value.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => ({ id: c.id, label: c.name, intro: c })),
);

const loggedIn = computed(() => !!user.value);
const year = new Date().getFullYear();

onMounted(() => {
  document.title = 'Undangan Studio · Undangan Digital Sinematik & Berbudaya';
  fetchUser();
  loadDemo();
});
onBeforeUnmount(pause);
</script>

<template>
  <div class="ui-admin landing">
    <!-- Navigasi -->
    <header class="bg-background/80 sticky top-0 z-30 border-b backdrop-blur">
      <div class="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <RouterLink to="/" class="flex items-center gap-2 font-semibold">
          <span class="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg"><HeartIcon class="size-4" /></span>
          Undangan Studio
        </RouterLink>
        <nav class="text-muted-foreground ml-4 hidden items-center gap-6 text-sm md:flex" aria-label="Navigasi halaman">
          <a href="#fitur" class="hover:text-foreground transition-colors">Fitur</a>
          <a href="#budaya" class="hover:text-foreground transition-colors">Tema Budaya</a>
          <a href="#cara" class="hover:text-foreground transition-colors">Cara Kerja</a>
        </nav>
        <div class="ml-auto">
          <Button as-child>
            <RouterLink v-if="loggedIn" to="/admin"><LayoutDashboardIcon /> Dashboard</RouterLink>
            <RouterLink v-else to="/login"><LogInIcon /> Login</RouterLink>
          </Button>
        </div>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section class="hero relative overflow-hidden border-b">
        <div class="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div class="flex flex-col items-start gap-6">
            <span class="bg-background text-muted-foreground inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
              <SparklesIcon class="size-3.5" /> Undangan digital adat Nusantara &amp; modern
            </span>
            <h1 class="hero__title font-semibold tracking-tight text-balance">
              Undangan digital yang dibuka seperti <em>adegan film</em>.
            </h1>
            <p class="text-muted-foreground max-w-xl text-base text-pretty">
              Buat undangan pernikahan dan acara dengan {{ culturalIntros.length }} pembuka sinematik (adat Nusantara, Tionghoa, Jepang, Islami, modern),
              link pribadi untuk tiap tamu, RSVP, galeri, musik, dan amplop digital. Semua diatur dari satu dashboard.
            </p>
            <div class="flex flex-wrap gap-3">
              <Button size="lg" as-child>
                <RouterLink :to="loggedIn ? '/admin' : '/login'">
                  {{ loggedIn ? 'Buka Dashboard' : 'Login & Mulai Buat' }} <ArrowRightIcon />
                </RouterLink>
              </Button>
              <Button size="lg" variant="outline" as-child>
                <a href="#demo"><PlayIcon /> Coba demo</a>
              </Button>
            </div>
            <dl class="mt-2 grid w-full max-w-md grid-cols-3 gap-4 border-t pt-6">
              <div v-for="s in stats" :key="s.label">
                <dt class="sr-only">{{ s.label }}</dt>
                <dd class="text-2xl font-semibold tracking-tight">{{ s.value }}</dd>
                <dd class="text-muted-foreground text-xs">{{ s.label }}</dd>
              </div>
            </dl>
          </div>

          <div id="demo" ref="demoSection" class="flex scroll-mt-24 flex-col items-center gap-4">
            <div class="demo-phone" :class="{ 'is-switching': switching }">
              <PhoneFrame v-if="ready">
                <InvitationPreview ref="demo" v-model:opened="opened" />
              </PhoneFrame>
            </div>
            <p class="text-muted-foreground text-center text-xs">Demo langsung. Tekan <b class="text-foreground">Buka Undangan</b>, lalu gulir di layar HP.</p>
            <PillTabs
              class="max-w-md"
              kind="radio"
              size="sm"
              label="Pilih tema demo"
              :model-value="activeIntro"
              :items="demoChips"
              @pick="(item) => pickIntro(item.intro)"
            />
          </div>
        </div>
      </section>

      <!-- Kategori -->
      <section class="border-b">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 text-sm">
          <span class="text-muted-foreground">Untuk semua acara:</span>
          <span v-for="c in categories" :key="c.id" class="font-medium">
            {{ c.name }} <span class="text-muted-foreground font-normal">· {{ c.count }} tema</span>
          </span>
        </div>
      </section>

      <!-- Fitur -->
      <section id="fitur" class="scroll-mt-16">
        <div class="mx-auto max-w-6xl px-5 py-20">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <p class="text-muted-foreground mb-2 text-xs font-semibold tracking-widest uppercase">Fitur</p>
            <h2 class="text-3xl font-semibold tracking-tight text-balance">Semua yang dibutuhkan undangan, dalam satu link</h2>
            <p class="text-muted-foreground mt-3 text-pretty">Tamu cukup membuka link dari WhatsApp. Anda mengelola semuanya dari dashboard.</p>
          </div>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article v-for="f in features" :key="f.title" class="feature bg-card rounded-xl border p-6">
              <span class="bg-primary text-primary-foreground mb-4 flex size-10 items-center justify-center rounded-lg"><component :is="f.icon" class="size-5" /></span>
              <h3 class="mb-1.5 font-semibold">{{ f.title }}</h3>
              <p class="text-muted-foreground text-sm">{{ f.text }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- Budaya -->
      <section id="budaya" class="bg-muted/50 scroll-mt-16 border-y">
        <div class="mx-auto max-w-6xl px-5 py-20">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <p class="text-muted-foreground mb-2 text-xs font-semibold tracking-widest uppercase">Tema Budaya</p>
            <h2 class="text-3xl font-semibold tracking-tight text-balance">{{ cultures.length }} pembuka sinematik, tidak ada yang kembar</h2>
            <p class="text-muted-foreground mt-3 text-pretty">
              Tiap pembuka punya lambang, motif, dan cara terbuka sendiri: pintu kayu, tirai, kipas, gulungan, amplop, mozaik, hingga pita film.
              Pilih salah satu untuk memutarnya di demo.
            </p>
          </div>
          <PillTabs v-model="cultureGroup" class="mb-6" label="Kelompok pembuka" :items="cultureTabs" />
          <Transition name="cards" mode="out-in">
          <div :key="cultureGroup" class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <button
              v-for="(c, i) in shownCultures"
              :key="c.id"
              type="button"
              class="culture group text-left"
              :class="{ 'is-on': activeIntro === c.id }"
              :style="{ ...c.style, '--i': i }"
              @click="pickIntro(c, true)"
            >
              <span class="culture__art" aria-hidden="true">
                <svg viewBox="0 0 200 200" v-html="c.emblemSvg" />
              </span>
              <span class="culture__body">
                <span class="culture__greet">{{ c.greeting }}</span>
                <span class="culture__name">{{ c.name }}</span>
                <span class="culture__desc">{{ c.desc }}</span>
                <span class="culture__cta"><PlayIcon class="size-3.5" /> {{ c.mechName }}</span>
              </span>
            </button>
          </div>
          </Transition>
        </div>
      </section>

      <!-- Cara kerja -->
      <section id="cara" class="scroll-mt-16">
        <div class="mx-auto max-w-6xl px-5 py-20">
          <div class="mx-auto mb-12 max-w-2xl text-center">
            <p class="text-muted-foreground mb-2 text-xs font-semibold tracking-widest uppercase">Cara Kerja</p>
            <h2 class="text-3xl font-semibold tracking-tight">Tiga langkah, siap dibagikan</h2>
          </div>
          <ol class="grid gap-4 md:grid-cols-3">
            <li v-for="(s, i) in steps" :key="s.title" class="bg-card relative rounded-xl border p-6">
              <span class="text-muted-foreground mb-4 block font-mono text-xs">0{{ i + 1 }}</span>
              <h3 class="mb-1.5 font-semibold">{{ s.title }}</h3>
              <p class="text-muted-foreground text-sm">{{ s.text }}</p>
            </li>
          </ol>
          <div class="text-muted-foreground mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <span class="inline-flex items-center gap-1.5"><MapPinIcon class="size-4" /> Lokasi Google Maps</span>
            <span class="inline-flex items-center gap-1.5"><MailCheckIcon class="size-4" /> Ucapan masuk real-time</span>
            <span class="inline-flex items-center gap-1.5"><LinkIcon class="size-4" /> Preview link WhatsApp</span>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="px-5 pb-20">
        <div class="cta bg-primary text-primary-foreground mx-auto flex max-w-6xl flex-col items-center gap-5 overflow-hidden rounded-2xl px-6 py-14 text-center">
          <h2 class="max-w-xl text-3xl font-semibold tracking-tight text-balance">Siap membuat undangan yang dikenang tamu?</h2>
          <p class="max-w-lg text-sm opacity-75">Masuk ke dashboard untuk membuat undangan, mengatur desain, dan membagikan link ke tamu.</p>
          <Button size="lg" variant="secondary" as-child>
            <RouterLink :to="loggedIn ? '/admin' : '/login'">
              <component :is="loggedIn ? LayoutDashboardIcon : LogInIcon" /> {{ loggedIn ? 'Buka Dashboard' : 'Login' }}
            </RouterLink>
          </Button>
        </div>
      </section>
    </main>

    <footer class="border-t">
      <div class="text-muted-foreground mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs sm:flex-row">
        <span class="text-foreground flex items-center gap-2 font-medium">
          <span class="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md"><HeartIcon class="size-3.5" /></span>
          Undangan Studio
        </span>
        <span>© {{ year }} Undangan Studio. Undangan digital sinematik &amp; berbudaya.</span>
      </div>
    </footer>

    <WhatsAppFab />
  </div>
</template>

<style scoped>
.landing { scroll-behavior: smooth; }
:global(html:has(.landing)) { scroll-behavior: smooth; }

.hero {
  background:
    radial-gradient(60rem 30rem at 85% 10%, color-mix(in oklab, var(--color-muted) 100%, transparent), transparent 70%),
    linear-gradient(to bottom, var(--color-background), var(--color-muted) 140%);
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(color-mix(in oklab, var(--color-foreground) 12%, transparent) 1px, transparent 1px);
  background-size: 22px 22px;
  mask-image: radial-gradient(ellipse at 70% 40%, #000, transparent 70%);
  pointer-events: none;
}
.hero > * { position: relative; }
.hero__title { font-size: clamp(2.1rem, 5vw, 3.6rem); line-height: 1.08; }
.hero__title em { font-family: 'Playfair Display', Georgia, serif; font-style: italic; font-weight: 500; }

.demo-phone { width: 100%; height: min(640px, 82svh); }
.demo-phone.is-switching { animation: demo-swap 0.55s cubic-bezier(0.2, 0.7, 0.2, 1); }
@keyframes demo-swap {
  0% { opacity: 0.35; transform: scale(0.97); filter: blur(3px); }
  100% { opacity: 1; transform: none; filter: none; }
}

/* Pergantian kelompok pembuka: kartu lama memudar, kartu baru muncul bergiliran */
.cards-leave-active { transition: opacity 0.18s ease, transform 0.18s ease; }
.cards-leave-to { opacity: 0; transform: translateY(6px); }
.culture { animation: card-in 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) backwards; animation-delay: calc(var(--i) * 45ms); }
@keyframes card-in {
  from { opacity: 0; transform: translateY(14px) scale(0.97); }
  to { opacity: 1; transform: none; }
}

.feature { transition: transform 0.25s ease, box-shadow 0.25s ease; }
.feature:hover { transform: translateY(-3px); box-shadow: 0 18px 40px -28px rgb(0 0 0 / 0.45); }

/* Kartu budaya: warna & motif diambil dari data/culturalIntros.js */
.culture {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  overflow: hidden;
  color: var(--cl-ink);
  background: var(--cl-leaf);
  border-radius: calc(var(--radius) + 4px);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.08);
  isolation: isolate;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.culture::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: var(--cl-pattern);
  background-size: 56px;
  opacity: 0.18;
}
.culture::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(to bottom, transparent 22%, color-mix(in srgb, var(--cl-deep) 75%, transparent) 52%, var(--cl-deep) 100%);
}
.culture:hover { transform: translateY(-4px); box-shadow: 0 24px 40px -26px rgb(0 0 0 / 0.6); }
.culture:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 3px; }
.culture__art { display: grid; place-items: center; padding: 26px 0 8px; }
.culture__art svg {
  width: 80px;
  height: 80px;
  overflow: visible;
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--cl-accent) 45%, transparent));
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.5, 1);
}
.culture:hover .culture__art svg { transform: scale(1.08) rotate(-4deg); }
.culture__art :deep(.ci-draw) { fill: none; stroke: var(--cl-accent); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.culture__art :deep(.ci-glyph-text) { font: 700 84px/1 'Noto Serif SC', 'Songti SC', serif; fill: var(--cl-accent); }
.culture__body { display: grid; align-content: end; gap: 2px; padding: 12px 16px 16px; }
.culture__greet { font-size: 10px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--cl-accent); }
.culture__name { font-family: 'Playfair Display', Georgia, serif; font-size: 1.15rem; font-weight: 600; }
.culture__desc { font-size: 12px; line-height: 1.45; opacity: 0.8; }
.culture__cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  font-size: 11px;
  font-weight: 600;
  color: var(--cl-accent);
  opacity: 0.85;
}
.culture.is-on { outline: 2px solid var(--color-primary); outline-offset: 3px; }

.cta { position: relative; isolation: isolate; }
.cta::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: radial-gradient(rgb(255 255 255 / 0.09) 1px, transparent 1px);
  background-size: 20px 20px;
  mask-image: radial-gradient(ellipse at center, #000, transparent 75%);
}

@media (prefers-reduced-motion: reduce) {
  .landing, :global(html:has(.landing)) { scroll-behavior: auto; }
  .feature, .culture, .culture__art svg { transition: none; }
  .demo-phone.is-switching, .culture { animation: none; }
}
</style>
