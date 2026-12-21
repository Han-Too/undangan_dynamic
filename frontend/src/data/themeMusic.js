import { musicTracks } from './musicTracks';

/**
 * Lagu bawaan tiap tema. Urutan pencarian: id tema -> scene -> grup -> kategori.
 * Tema baru otomatis mendapat lagu dari scene/grupnya; isi BY_ID hanya bila perlu lagu khusus.
 */
const ids = (track, list) => Object.fromEntries(list.split(' ').map((id) => [id, track]));

const BY_ID = {
  // Adat & budaya
  ...ids('jawa', 'jawa mitoni'),
  ...ids('jawaRiang', 'tedakSiten selapanan sedekahBumi tumpengSyukur jogloHome'),
  ...ids('sunda', 'sunda tingkeban'),
  ...ids('bali', 'bali'),
  ...ids('baliHening', 'ucapanNyepi'),
  ...ids('minang', 'minang'),
  ...ids('batak', 'batak'),
  ...ids('bugis', 'bugis'),
  ...ids('betawi', 'betawi'),
  ...ids('gayo', 'kerawangMinimal'),
  ...ids('aceh', 'jeumpa pelitaAceh'),
  ...ids('tionghoa', 'tionghoa'),
  ...ids('tionghoaTenang', 'jadeMoon shanShui jadeMinimal koiPond celadon porcelainBlue springTea teaPai'),
  ...ids('imlek', 'imlekParty ucapanImlek lanternFestival redGoldLuxe'),
  ...ids('jepang', 'sakuraDream'),
  ...ids('waisak', 'ucapanWaisak'),

  // Islami
  ...ids('islami', 'islamiSyari khitanan khitanSky aqiqah ucapanNikahIslami'),
  ...ids('islamiTenang', 'syukuran tujuhBulanan pengajian tahlilan khatamQuran moonBaby starryNight bukber'),
  ...ids('lebaran', 'halalBihalal idulAdha takbiran keluargaBesar openHouse ucapanLebaran ucapanLebaranModern ucapanIdulAdha'),

  // Pernikahan & pasangan
  ...ids('klasik', 'wedding emerald ivoryLetter snowElegance eternalBloom watercolorBloom silver25'),
  ...ids('mars', 'navyGold golden50Wedding ucapanNikah'),
  ...ids('waltz', 'vintage lavender silverMirror ucapanAnniversary ucapanAnniversaryGold ucapanAnniversaryLove ucapanValentine'),
  ...ids('taman', 'garden dustyBlue'),
  ...ids('akustik', 'rusticBoho minimalMono ucapanNikahModern pureLine modernMinimal cafeOpening bbqParty'),
  ...ids('ceria', 'coquette arisanCantik'),

  // Ulang tahun
  ...ids('ultahDigital', 'space robotLab rocketKids pixelBlocks superHero carRacing footballStar'),
  ...ids('ultahTropis', 'tropicalParty beachSunset oceanAdventure mermaidTail pirateIsland dinoParty safariJungle'),
  ...ids('ultahPiano', 'goldenBirthday ucapanUltahCewek ucapanUltahCowok ucapanKekasih ucapanIbu ucapanAyah ucapanAtasan'),
  ...ids('ultahAnak', 'ucapanSiKecil'),
  ...ids('ultahPesta', 'ucapanSahabat'),

  // Keluarga, pencapaian, hari raya, komunitas
  ...ids('ninaBobo', 'ucapanKelahiran'),
  ...ids('lembut', 'kesembuhan ucapanMaaf donorDarah'),
  ...ids('duka', 'ucapanDukaCita'),
  ...ids('keluarga', 'rumahBaru movingHome dreamHome familyDay baksos ucapanHariIbu ucapanHariAyah ucapanRumahBaru pameranSeni bazarAmal'),
  ...ids('gembira', 'paskah ucapanNaikJabatan peresmianGedung usahaBaru'),
  ...ids('semangat', 'siswaBaru funRun ucapanSemangat ucapanWelcome wisudaTK'),
  ...ids('kenangan', 'reuni reuniKampus perpisahanSekolah makrab purnabakti ucapanFarewell ucapanPensiun'),
  ...ids('wisuda', 'syukuranWisuda kelulusanAnak'),
  ...ids('natal', 'natal ucapanNatal'),
  ...ids('malamKudus', 'natalKeluarga ucapanNatalCozy'),
  ...ids('tahunBaru', 'tahunBaru fireworksNye ucapanTahunBaru'),
  ...ids('korporat', 'umum seminar newOffice'),
  ...ids('retro', 'promNight reuniRetro turnamenEsport'),
  ...ids('jazz', 'galaDinner cocktailNight'),
  ...ids('tropis', 'gatheringKantor piknikKomunitas'),
};

/** Scene yang menandai budaya/suasana tertentu; berlaku apa pun kategorinya. */
const BY_SCENE = {
  jawa: 'jawa',
  pendopo: 'jawa',
  sunda: 'sunda',
  bali: 'bali',
  minang: 'minang',
  batak: 'batak',
  toraja: 'toraja',
  betawi: 'betawi',
  melayu: 'melayu',
  aceh: 'aceh',
  gayo: 'gayo',
  korean: 'korea',
  zen: 'jepang',
  hanaRinpa: 'jepang',
  sakuraFuji: 'jepang',
  pedangPora: 'pedangPora',
  islamic: 'islami',
  islamicJasmine: 'islami',
  islamicRose: 'islami',
  islamicNight: 'islamiTenang',
  ramadan: 'islamiTenang',
  khitan: 'islami',
  christmas: 'natal',
  merdeka: 'merdeka',
};

/** Suasana khusus undangan nikah; scene yang sama di kategori lain ikut grupnya. */
const BY_WEDDING_SCENE = { noir: 'jazz', deco: 'jazz', rustic: 'akustik', bohemian: 'akustik', meadow: 'akustik', retro: 'retro' };

const BY_GROUP = {
  Tionghoa: 'tionghoa',
  'Lamaran & Tunangan': 'romantis',
  'Taman & Bunga': 'taman',
  'Elegan & Mewah': 'klasik',
  'Lucu & Ceria': 'ceria',
  Anak: 'ultahAnak',
  'Remaja & Dewasa': 'ultahPesta',
  'Khitanan & Aqiqah': 'islami',
  'Kehamilan & Kelahiran': 'ninaBobo',
  'Rumah & Usaha': 'semangat',
  'Pencapaian & Syukur': 'gembira',
  'Wisuda & Umum': 'wisuda',
  'Pesta & Komunitas': 'pesta',
  'Seni & Sosial': 'pesta',
  'Ucapan Wisuda': 'wisuda',
  'Ucapan Semoga Sukses': 'semangat',
  'Ucapan Terima Kasih': 'keluarga',
};

const BY_CATEGORY = { pernikahan: 'romantis', ulangTahun: 'ultahPiano', syukuran: 'islamiTenang', lainnya: 'korporat', ucapan: 'lembut' };

export function getThemeTrackId(theme) {
  return (
    BY_ID[theme.id] ||
    BY_SCENE[theme.scene] ||
    (theme.category === 'pernikahan' && BY_WEDDING_SCENE[theme.scene]) ||
    BY_GROUP[theme.group] ||
    BY_CATEGORY[theme.category] ||
    'romantis'
  );
}

/** Lagu yang dipakai: pilihan user, atau bawaan tema bila kosong / sudah tidak ada. */
export const resolveTrackId = (track, theme) => (musicTracks[track] ? track : getThemeTrackId(theme));
