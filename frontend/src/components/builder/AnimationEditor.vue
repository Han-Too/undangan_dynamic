<script setup>
import { computed, reactive, ref } from 'vue';
import { useBuilderUi } from '../../composables/useBuilderUi';
import { useInvitation } from '../../composables/useInvitation';
import { culturalIntros, getCulturalIntro, introGroups, introLayouts, introMechs, introSpeeds, themeCulture } from '../../data/culturalIntros';
import { coverTextAnims, densities, openingAnims, particleMotions, particlePresets, photoMotions, revealAnims } from '../../data/animations';
import Icon from '../Icon.vue';
import { shapes } from '../invitation/fx/shapes';
import IntroThumb from '../invitation/IntroThumb.vue';
import AccordionGroup from './ui/AccordionGroup.vue';
import PanelHeader from './ui/PanelHeader.vue';
import ToggleSwitch from './ui/ToggleSwitch.vue';

/**
 * Pengaturan animasi. Saklar utama mematikan semua gerakan; tiap pilihan "Ikuti tema" disimpan
 * sebagai string kosong sehingga ikut berubah saat tema diganti.
 */
const { state, theme } = useInvitation();
const { replayCover, playIntro } = useBuilderUi();
const a = state.animation;
const open = reactive({ culture: true, opening: true, reveal: true, text: false, particles: true, extra: true });

/** Grup pilihan bertema: key di state.animation ↔ key di theme.motion. */
const choiceGroups = computed(() => [
  { key: 'opening', acc: 'opening', title: 'Animasi Buka Undangan', list: openingAnims, replay: true },
  { key: 'reveal', acc: 'reveal', title: 'Animasi Muncul Section', list: revealAnims },
  { key: 'coverText', acc: 'text', title: 'Animasi Teks Cover', list: coverTextAnims, replay: true },
]);

const isOn = (key, id) => (id === '' ? !a[key] : a[key] === id);
const setChoice = (key, id, replay) => {
  a[key] = id;
  if (replay) replayCover();
};
const themeName = (list, key) => list.find((o) => o.id === theme.value.motion[key])?.name ?? '';

const particleIcon = (p) => (p.shapes ? shapes[p.shapes[0]] : '');
const customized = computed(
  () =>
    ['reveal', 'opening', 'coverText', 'photo', 'particles', 'motion', 'culture', 'introGreeting', 'introSub'].some((k) => a[k]) ||
    a.density !== 'normal' ||
    a.introSpeed !== 'normal' ||
    a.introTone !== 'culture',
);

/** Pembuka budaya: '' = ikuti tema, 'none' = tanpa, selain itu id dari data/culturalIntros.js. */
const themeIntro = computed(() => getCulturalIntro(themeCulture(theme.value)));
const activeCulture = computed(() => (a.culture === 'none' ? null : getCulturalIntro(a.culture || themeCulture(theme.value))));
const group = ref(activeCulture.value?.group ?? 'all');
const groupTabs = computed(() => [
  { id: 'all', name: 'Semua', count: culturalIntros.length },
  ...introGroups.map((g) => ({ ...g, count: culturalIntros.filter((c) => c.group === g.id).length })),
]);
const shownIntros = computed(() => (group.value === 'all' ? culturalIntros : culturalIntros.filter((c) => c.group === group.value)));

/** Memilih pembuka langsung memutarnya di preview. */
const setCulture = (id) => {
  a.culture = id;
  if (id === 'none') replayCover();
  else playIntro();
};
/** Kecepatan & warna: diputar ulang agar perbedaannya langsung terlihat. */
const setIntro = (key, val) => {
  a[key] = val;
  playIntro();
};
const tones = [
  { id: 'culture', name: 'Warna budaya' },
  { id: 'theme', name: 'Warna tema' },
];
function resetAll() {
  Object.assign(a, { enabled: true, reveal: '', opening: '', coverText: '', photo: '', particles: '', motion: '', density: 'normal', burst: true, ornaments: true, scene: true, luxury: true, trail: true, tilt: true, shimmer: true, rays: false, culture: '', intro: true, seams: true, introGreeting: '', introSub: '', introSpeed: 'normal', introTone: 'culture' });
}
</script>

<template>
  <div class="panel">
    <PanelHeader title="Animasi" desc="Atur gerakan undangan: cara cover dibuka, cara section muncul, partikel latar, dan lainnya. Bisa dimatikan semuanya." />

    <div class="master" :class="{ 'is-off': !a.enabled }">
      <ToggleSwitch v-model="a.enabled" label="Aktifkan animasi" :hint="a.enabled ? 'Semua animasi berjalan sesuai pilihan di bawah.' : 'Undangan tampil diam tanpa gerakan.'" />
    </div>

    <div class="row">
      <button type="button" class="btn btn--sm" @click="replayCover"><Icon name="play" :size="12" /> Coba dari cover</button>
      <button v-if="customized" type="button" class="btn btn--sm btn--ghost" @click="resetAll"><Icon name="reset" :size="14" /> Ikuti tema</button>
    </div>

    <fieldset class="groups" :disabled="!a.enabled">
      <AccordionGroup v-model="open.culture" title="Pembuka Budaya Sinematik">
        <p class="note">
          Adegan pembuka setelah tamu menekan <b>Buka Undangan</b>. Ada {{ culturalIntros.length }} pembuka dengan cara tersingkap
          yang berbeda-beda (pintu, tirai, kipas, gulungan, amplop, mozaik, pita film, ...). Pilih satu untuk langsung memutarnya di preview.
        </p>

        <div class="gtabs" role="tablist" aria-label="Kelompok pembuka">
          <button
            v-for="g in groupTabs"
            :key="g.id"
            type="button"
            role="tab"
            :aria-selected="group === g.id"
            :class="{ 'is-on': group === g.id }"
            @click="group = g.id"
          >
            {{ g.name }} <em>{{ g.count }}</em>
          </button>
        </div>

        <div class="intros" role="radiogroup" aria-label="Pembuka budaya">
          <button type="button" role="radio" class="intro intro--plain" :class="{ 'is-on': !a.culture }" :aria-checked="!a.culture" @click="setCulture('')">
            <IntroThumb v-if="themeIntro" :intro="themeIntro" />
            <span v-else class="intro__blank"><Icon name="palette" :size="18" /></span>
            <span class="intro__txt"><b>Ikuti tema</b><small>{{ themeIntro?.name ?? 'Tanpa pembuka' }}</small></span>
          </button>
          <button
            v-for="ci in shownIntros"
            :key="ci.id"
            type="button"
            role="radio"
            class="intro"
            :class="{ 'is-on': a.culture === ci.id }"
            :aria-checked="a.culture === ci.id"
            :title="ci.desc"
            @click="setCulture(ci.id)"
          >
            <IntroThumb :intro="ci" />
            <span class="intro__txt"><b>{{ ci.name }}</b><small>{{ introMechs[ci.mech] }}</small></span>
          </button>
          <button type="button" role="radio" class="intro intro--plain" :class="{ 'is-on': a.culture === 'none' }" :aria-checked="a.culture === 'none'" @click="setCulture('none')">
            <span class="intro__blank"><Icon name="x" :size="18" /></span>
            <span class="intro__txt"><b>Tanpa</b><small>Animasi buka biasa</small></span>
          </button>
        </div>

        <div v-if="activeCulture" class="picked">
          <div class="picked__head">
            <div>
              <b>{{ activeCulture.name }}</b>
              <small>{{ activeCulture.desc }}</small>
            </div>
            <button type="button" class="btn btn--sm" @click="playIntro"><Icon name="play" :size="12" /> Putar</button>
          </div>
          <div class="picked__tags">
            <span>{{ introMechs[activeCulture.mech] }}</span>
            <span>{{ introLayouts[activeCulture.layout] }}</span>
          </div>
        </div>

        <fieldset class="sub" :disabled="!activeCulture">
          <ToggleSwitch v-model="a.intro" label="Adegan pembuka sinematik" hint="Diputar sekali setelah cover dibuka, menggantikan animasi buka biasa." />
          <div class="field">
            <label class="field__label" for="intro-greet">Salam pembuka</label>
            <input id="intro-greet" v-model="a.introGreeting" type="text" class="input" maxlength="60" :placeholder="activeCulture?.greeting ?? ''" />
          </div>
          <div class="field">
            <label class="field__label" for="intro-sub">Teks di bawah nama</label>
            <input id="intro-sub" v-model="a.introSub" type="text" class="input" maxlength="80" :placeholder="activeCulture?.sub || 'Tanggal acara'" />
            <small class="field__hint">Kosongkan untuk memakai teks bawaan pembuka.</small>
          </div>
          <div class="field">
            <span class="field__label">Kecepatan</span>
            <div class="seg">
              <button v-for="sp in introSpeeds" :key="sp.id" type="button" :class="{ 'is-on': a.introSpeed === sp.id }" @click="setIntro('introSpeed', sp.id)">
                {{ sp.name }} <em>{{ (sp.ms / 1000).toLocaleString('id-ID') }} dtk</em>
              </button>
            </div>
          </div>
          <div class="field">
            <span class="field__label">Warna adegan</span>
            <div class="seg seg--2">
              <button v-for="t in tones" :key="t.id" type="button" :class="{ 'is-on': a.introTone === t.id }" @click="setIntro('introTone', t.id)">{{ t.name }}</button>
            </div>
          </div>
          <ToggleSwitch v-model="a.seams" label="Ornamen budaya antar-section" hint="Garis emas dengan lambang budaya tergambar di setiap pergantian section." />
        </fieldset>
      </AccordionGroup>

      <AccordionGroup v-for="g in choiceGroups" :key="g.key" v-model="open[g.acc]" :title="g.title">
        <div class="chips" role="radiogroup" :aria-label="g.title">
          <button type="button" role="radio" class="chipbtn" :class="{ 'is-on': isOn(g.key, '') }" :aria-checked="isOn(g.key, '')" @click="setChoice(g.key, '', g.replay)">
            Ikuti tema <em>({{ themeName(g.list, g.key) }})</em>
          </button>
          <button
            v-for="o in g.list"
            :key="o.id"
            type="button"
            role="radio"
            class="chipbtn"
            :class="{ 'is-on': isOn(g.key, o.id) }"
            :aria-checked="isOn(g.key, o.id)"
            @click="setChoice(g.key, o.id, g.replay)"
          >
            <span class="demo" :data-demo="`${g.key}-${o.id}`" aria-hidden="true" />{{ o.name }}
          </button>
        </div>
      </AccordionGroup>

      <AccordionGroup v-model="open.particles" title="Partikel Latar">
        <div class="parts" role="radiogroup" aria-label="Partikel latar">
          <button
            v-for="p in particlePresets"
            :key="p.id"
            type="button"
            role="radio"
            class="part"
            :class="{ 'is-on': p.id === 'theme' ? !a.particles : a.particles === p.id }"
            @click="a.particles = p.id === 'theme' ? '' : p.id"
          >
            <svg v-if="p.shapes" viewBox="0 0 24 24" fill="currentColor" v-html="particleIcon(p)" />
            <Icon v-else :name="p.id === 'none' ? 'x' : 'palette'" :size="18" />
            <small>{{ p.name }}</small>
          </button>
        </div>

        <div class="field">
          <span class="field__label">Arah gerak</span>
          <div class="seg seg--5">
            <button v-for="m in particleMotions" :key="m.id" type="button" :class="{ 'is-on': a.motion === m.id }" @click="a.motion = m.id">{{ m.name }}</button>
          </div>
        </div>
        <div class="field">
          <span class="field__label">Jumlah partikel</span>
          <div class="seg">
            <button v-for="d in densities" :key="d.id" type="button" :class="{ 'is-on': a.density === d.id }" @click="a.density = d.id">{{ d.name }}</button>
          </div>
        </div>
      </AccordionGroup>

      <AccordionGroup v-model="open.extra" title="Ilustrasi, Ornamen &amp; Efek Mewah">
        <div class="field">
          <span class="field__label">Gerak foto profil</span>
          <div class="chips">
            <button type="button" class="chipbtn" :class="{ 'is-on': !a.photo }" @click="a.photo = ''">Ikuti tema <em>({{ themeName(photoMotions, 'photo') }})</em></button>
            <button v-for="m in photoMotions" :key="m.id" type="button" class="chipbtn" :class="{ 'is-on': a.photo === m.id }" @click="a.photo = m.id">{{ m.name }}</button>
          </div>
        </div>
        <ToggleSwitch v-model="a.burst" label="Ledakan partikel saat dibuka" hint="Partikel memercik dari tombol Buka Undangan." />
        <ToggleSwitch v-model="a.ornaments" label="Ornamen bergoyang" hint="Ornamen bingkai cover & pembatas bergerak pelan." />
        <ToggleSwitch v-model="a.scene" label="Ilustrasi latar bergerak" hint="Ranting, lampion, bukit, atau atap adat khas tema yang berayun dan bergeser saat digulir." />
        <ToggleSwitch v-model="a.luxury" label="Animasi mewah" hint="Scroll super halus, judul terkuak per huruf, dan parallax berlapis." />
        <ToggleSwitch v-model="a.trail" label="Jejak kilau sentuhan" hint="Butiran kilau emas mengikuti jari atau kursor tamu." />
        <ToggleSwitch v-model="a.tilt" label="Kedalaman 3D cover" hint="Ornamen & ilustrasi cover bergeser mengikuti kursor atau kemiringan HP." />
        <ToggleSwitch v-model="a.shimmer" label="Kilau emas" hint="Kilatan cahaya melintas di tombol dan pembatas secara berkala." />
        <ToggleSwitch v-model="a.rays" label="Sinar cahaya di cover" hint="Berkas cahaya lembut berputar di belakang nama." />
      </AccordionGroup>
    </fieldset>
  </div>
</template>

<style scoped>
.note { margin: 0 0 10px; font-size: 12.5px; line-height: 1.55; color: var(--ui-muted); }
.gtabs { display: flex; gap: 4px; margin: 0 -2px 10px; padding: 2px; overflow-x: auto; scrollbar-width: none; }
.gtabs button {
  flex: none;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--ui-muted);
  background: none;
  border: 1px solid transparent;
  border-radius: 999px;
}
.gtabs button em { font-style: normal; font-weight: 500; opacity: 0.6; }
.gtabs button:hover { color: var(--ui-ink); }
.gtabs button.is-on { color: var(--ui-ink); background: var(--ui-surface); border-color: var(--ui-border); }
.intros { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); grid-auto-rows: max-content; gap: 8px; max-height: 420px; padding: 2px; overflow-y: auto; }
.intro {
  display: grid;
  align-content: start;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  text-align: left;
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: var(--ui-radius);
  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;
}
.intro:hover { border-color: var(--ui-ink); transform: translateY(-1px); }
.intro.is-on { border-color: var(--ui-ink); box-shadow: 0 0 0 1px var(--ui-ink); }
.intro__blank { display: grid; place-items: center; aspect-ratio: 4 / 3; color: var(--ui-muted); background: var(--ui-sunken); }
.intro__txt { display: grid; min-width: 0; padding: 6px 8px 7px; line-height: 1.25; }
.intro__txt b { overflow: hidden; font-size: 12px; color: var(--ui-ink); text-overflow: ellipsis; white-space: nowrap; }
.intro__txt small { overflow: hidden; font-size: 10.5px; color: var(--ui-muted); text-overflow: ellipsis; white-space: nowrap; }
.picked { display: grid; gap: 8px; margin-top: 12px; padding: 10px 12px; background: var(--ui-sunken); border-radius: var(--ui-radius); }
.picked__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.picked__head b { display: block; font-size: 13px; color: var(--ui-ink); }
.picked__head small { display: block; font-size: 11.5px; line-height: 1.45; color: var(--ui-muted); }
.picked__tags { display: flex; flex-wrap: wrap; gap: 5px; }
.picked__tags span { padding: 3px 8px; font-size: 11px; font-weight: 600; color: var(--ui-ink); background: var(--ui-surface); border: 1px solid var(--ui-border); border-radius: 999px; }
.field__hint { font-size: 11px; color: var(--ui-muted); }
.seg--2 { grid-template-columns: repeat(2, 1fr); }
.seg button em { display: block; font-size: 10px; font-style: normal; font-weight: 500; opacity: 0.6; }
.sub { display: grid; gap: 10px; margin: 12px 0 0; padding: 0; border: 0; min-width: 0; transition: opacity 0.2s; }
.sub:disabled { opacity: 0.45; }
.row { display: flex; flex-wrap: wrap; gap: 6px; }
.master { padding: 12px 14px; background: var(--ui-accent-soft); border-radius: var(--ui-radius); }
.master.is-off { background: var(--ui-sunken); }
.groups { display: grid; gap: 14px; min-width: 0; margin: 0; padding: 0; border: 0; transition: opacity 0.2s; }
.groups:disabled { opacity: 0.45; pointer-events: none; }

.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chipbtn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 11px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-muted);
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: 999px;
  transition: color 0.15s, background 0.15s, border-color 0.15s;
}
.chipbtn em { font-style: normal; font-weight: 500; opacity: 0.75; }
.chipbtn:hover { color: var(--ui-ink); border-color: var(--ui-ink); }
.chipbtn.is-on { color: #fff; background: var(--ui-ink); border-color: var(--ui-ink); }

/* Demo mini: kotak kecil yang memperagakan efek saat chip di-hover */
.demo {
  width: 12px;
  height: 12px;
  flex: none;
  background: var(--ui-accent);
  border-radius: 3px;
  opacity: 0.85;
}
.chipbtn.is-on .demo { background: #fff; }
.chipbtn:hover .demo { animation: demo-generic 1.1s ease-in-out infinite; }
.chipbtn:hover .demo[data-demo$='-fade'] { animation-name: demo-fade; }
.chipbtn:hover .demo[data-demo*='zoom'] { animation-name: demo-zoom; }
.chipbtn:hover .demo[data-demo$='-slideLeft'],
.chipbtn:hover .demo[data-demo$='-alternate'],
.chipbtn:hover .demo[data-demo$='-shoji'] { animation-name: demo-left; }
.chipbtn:hover .demo[data-demo$='-slideRight'] { animation-name: demo-right; }
.chipbtn:hover .demo[data-demo$='-drop'],
.chipbtn:hover .demo[data-demo$='-slideDown'],
.chipbtn:hover .demo[data-demo$='-envelope'] { animation-name: demo-drop; }
.chipbtn:hover .demo[data-demo$='-flip'],
.chipbtn:hover .demo[data-demo$='-book'],
.chipbtn:hover .demo[data-demo$='-doors'] { animation-name: demo-flip; }
.chipbtn:hover .demo[data-demo$='-rotate'] { animation-name: demo-rotate; }
.chipbtn:hover .demo[data-demo$='-none'] { animation: none; }
@keyframes demo-generic { 0% { opacity: 0; transform: translateY(6px); } 60%, 100% { opacity: 1; transform: none; } }
@keyframes demo-fade { 0% { opacity: 0; } 60%, 100% { opacity: 1; } }
@keyframes demo-zoom { 0% { opacity: 0; transform: scale(0.3); } 60%, 100% { opacity: 1; transform: none; } }
@keyframes demo-left { 0% { opacity: 0; transform: translateX(8px); } 60%, 100% { opacity: 1; transform: none; } }
@keyframes demo-right { 0% { opacity: 0; transform: translateX(-8px); } 60%, 100% { opacity: 1; transform: none; } }
@keyframes demo-drop { 0% { opacity: 0; transform: translateY(-8px); } 60%, 100% { opacity: 1; transform: none; } }
@keyframes demo-flip { 0% { transform: perspective(40px) rotateY(90deg); } 60%, 100% { transform: none; } }
@keyframes demo-rotate { 0% { transform: rotate(-90deg); opacity: 0; } 60%, 100% { transform: none; opacity: 1; } }

.parts { display: grid; grid-template-columns: repeat(auto-fill, minmax(70px, 1fr)); gap: 8px; }
.part {
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 10px 4px 8px;
  color: var(--ui-accent);
  background: var(--ui-surface);
  border: 1px solid var(--ui-border);
  border-radius: 11px;
}
.part svg { width: 20px; height: 20px; }
.part small { font-size: 11px; line-height: 1.2; color: var(--ui-muted); }
.part:hover { border-color: var(--ui-ink); }
.part.is-on { border-color: var(--ui-ink); box-shadow: 0 0 0 1px var(--ui-ink); }
.part:hover svg { animation: demo-zoom 1s ease-in-out infinite alternate; }

.seg { display: grid; grid-template-columns: repeat(3, 1fr); padding: 3px; gap: 3px; background: var(--ui-sunken); border-radius: 10px; }
.seg--5 { grid-template-columns: repeat(4, 1fr); }
.seg button { padding: 8px 2px; font-size: 11.5px; font-weight: 600; color: var(--ui-muted); background: none; border: 0; border-radius: 8px; }
.seg button.is-on { color: var(--ui-ink); background: var(--ui-surface); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12); }
</style>
