import { ART, EMBLEM, GLYPH } from './introArt';

/**
 * Pembuka budaya tambahan (lihat format di data/culturalIntros.js).
 * Tiap entri memadukan mekanisme pembuka (mech), tata letak panggung (layout), lambang, motif, dan palet
 * yang berbeda, sehingga tidak ada dua pembuka yang terasa sama.
 * Dekorasi bersifat interpretasi visual; detail adat dapat berbeda menurut daerah.
 */
const P = (leaf, deep, accent, ink = '#fff6e6') => ({ leaf, deep, accent, ink });

export const moreIntros = [
  /* ───────────── Adat Nusantara ───────────── */
  {
    id: 'jawaKraton', group: 'nusantara', name: 'Keraton Jawa', desc: 'Pintu gebyok berukir terbuka, keris pusaka',
    greeting: 'Sugeng Rawuh', sub: 'Paes Ageng', mech: 'swing', layout: 'title',
    palette: P('#2a1d12', '#150e08', 'primary', '#f6e8cc'), pattern: 'parang', particles: ['jasmine', 'sparkle'],
    glyph: GLYPH.kawung, emblem: EMBLEM.keris, art: ART.gebyok, theme: 'sekarJawi',
  },
  {
    id: 'jawaSolo', group: 'nusantara', name: 'Solo Basahan', desc: 'Tirai beludru hijau naik, kawung emas',
    greeting: 'Wilujeng Rawuh', sub: 'Solo Basahan', mech: 'lift', layout: 'seal',
    palette: P('#1f3b2a', '#10231a', '#d8b25e'), pattern: 'kawung', particles: ['jasmine', 'flower'],
    glyph: GLYPH.four, emblem: EMBLEM.kawung, art: ART.curtain, theme: 'batikParang',
  },
  {
    id: 'jawaTimur', group: 'nusantara', name: 'Manten Pegon', desc: 'Kerai parang berputar, gong gamelan',
    greeting: 'Pahargyan Manten', sub: 'Gending Kebo Giro', mech: 'blinds', layout: 'title',
    palette: P('#5b1a17', '#2a0b09', '#e6b85c'), pattern: 'parang', particles: ['sparkle', 'dot'],
    glyph: GLYPH.kawung, emblem: EMBLEM.gong, theme: 'pendopoSenja',
  },
  {
    id: 'sundaKujang', group: 'nusantara', name: 'Kujang Pasundan', desc: 'Lingkaran terbuka di rumpun bambu',
    greeting: 'Sampurasun', sub: 'Siger Sunda', mech: 'iris', layout: 'seal',
    palette: P('#0f3d3a', '#072523', '#d9b45a'), pattern: 'megamendung', particles: ['leaf', 'flower'],
    glyph: GLYPH.cloud, emblem: EMBLEM.kujang, art: ART.bamboo, theme: 'pasundan',
  },
  {
    id: 'sundaAngklung', group: 'nusantara', name: 'Mapag Panganten', desc: 'Mozaik anyaman bambu, angklung',
    greeting: 'Rampes', sub: 'Mapag Panganten', mech: 'mosaic', layout: 'banners',
    palette: P('#b89a5a', '#4a3a19', '#fff1c9'), pattern: 'grid', particles: ['leaf', 'sparkle'],
    glyph: GLYPH.leaf, emblem: EMBLEM.angklung, theme: 'sunda',
  },
  {
    id: 'betawi', group: 'nusantara', name: 'Palang Pintu Betawi', desc: 'Belah atas-bawah, gigi balang merah',
    greeting: 'Palang Pintu', sub: 'Pernikahan Adat Betawi', mech: 'splitV', layout: 'title',
    palette: P('#c2272d', '#6e1015', '#f2c14e'), pattern: 'tumpalBand', particles: ['flower', 'confetti'],
    glyph: GLYPH.tumpal, emblem: EMBLEM.gigiBalang, art: ART.gigiBalang, theme: 'betawi',
  },
  {
    id: 'baliKori', group: 'nusantara', name: 'Kori Agung', desc: 'Relief pura terbelah empat, meru bertingkat',
    greeting: 'Om Swastyastu', sub: 'Kori Agung', mech: 'quad', layout: 'frame', frame: 'rect',
    palette: P('#3b2a22', '#1b120d', 'primary'), pattern: 'patra', particles: ['frangipani', 'sparkle'],
    glyph: GLYPH.flower, emblem: EMBLEM.meru, art: ART.relief, theme: 'puriMalam',
  },
  {
    id: 'baliCanang', group: 'nusantara', name: 'Canang Sari', desc: 'Lorong cincin persembahan, jingga & emas',
    greeting: 'Rahajeng Rawuh', sub: 'Upacara Pawiwahan', mech: 'tunnel', layout: 'seal',
    palette: P('#d9792a', '#6a2a10', '#fbe5a8'), pattern: 'poleng', particles: ['frangipani', 'petal'],
    glyph: GLYPH.flower, emblem: EMBLEM.canang, theme: 'baliDewata',
  },
  {
    id: 'lombok', group: 'nusantara', name: 'Merariq Sasak', desc: 'Tenun ikat terbelah diagonal, lumbung',
    greeting: 'Merariq', sub: 'Adat Sasak Lombok', mech: 'diagonal', layout: 'center',
    palette: P('#2e3a2b', '#151c14', '#e0b45a'), pattern: 'tenun', particles: ['diamond', 'dot'],
    glyph: GLYPH.diamond, emblem: EMBLEM.lumbung, art: ART.ikat, theme: 'baliAtelier',
  },
  {
    id: 'minangSuntiang', group: 'nusantara', name: 'Suntiang Anak Daro', desc: 'Tirai pelaminan naik, suntiang emas',
    greeting: 'Salamaik Datang', sub: 'Suntiang Anak Daro', mech: 'lift', layout: 'title',
    palette: P('#7c0f1d', '#36050b', '#e8c065'), pattern: 'songket', particles: ['goldLeaf', 'sparkle'],
    glyph: GLYPH.gonjong, emblem: EMBLEM.suntiang, art: ART.curtain, theme: 'suntiang',
  },
  {
    id: 'batakUlos', group: 'nusantara', name: 'Mangulosi', desc: 'Kerai ulos berputar, gondang taganing',
    greeting: 'Horas!', sub: 'Mangulosi', mech: 'blinds', layout: 'banners',
    palette: P('#5a1712', '#180b09', '#ecdcc2'), pattern: 'gorga', particles: ['diamond', 'dot'],
    glyph: GLYPH.diamond, emblem: EMBLEM.taganing, theme: 'gorgaToba',
  },
  {
    id: 'karo', group: 'nusantara', name: 'Mejuah-juah Karo', desc: 'Atap siwaluh jabu terbelah, tanduk kerbau',
    greeting: 'Mejuah-juah', sub: 'Adat Karo', mech: 'splitV', layout: 'seal',
    palette: P('#1d1a18', '#0b0a09', '#d93b2b', '#f4eee6'), pattern: 'gorga', particles: ['diamond', 'sparkle'],
    glyph: GLYPH.spiral, emblem: EMBLEM.karo, art: ART.carving, theme: 'batak',
  },
  {
    id: 'makassar', group: 'nusantara', name: 'Appabbunting', desc: 'Gulungan lontar terbuka, kapal pinisi',
    greeting: 'Tabe’', sub: 'Appabbunting Makassar', mech: 'scroll', layout: 'frame', frame: 'arch',
    palette: P('#1c4a63', '#0b2433', '#f0d28a'), pattern: 'waves', particles: ['sparkle', 'dot'],
    glyph: GLYPH.wave, emblem: EMBLEM.phinisi, art: ART.waves, theme: 'bugis',
  },
  {
    id: 'toraja', group: 'nusantara', name: 'Rambu Tuka’', desc: 'Lorong ukiran pa’barre allo, tongkonan',
    greeting: 'Rambu Tuka’', sub: 'Sukacita Adat Toraja', mech: 'tunnel', layout: 'title',
    palette: P('#2a1d17', '#110b08', '#e3b14d'), pattern: 'toraja', particles: ['sparkle', 'diamond'],
    glyph: GLYPH.spiral, emblem: EMBLEM.tongkonan, theme: 'parreAllo',
  },
  {
    id: 'dayak', group: 'nusantara', name: 'Enggang Dayak', desc: 'Kipas bulu enggang terbentang',
    greeting: 'Adil Ka’ Talino', sub: 'Bacuramin Ka’ Saruga', mech: 'fan', layout: 'seal',
    palette: P('#16302a', '#08150f', '#e7c25a'), pattern: 'chevron', particles: ['feather', 'sparkle'],
    glyph: GLYPH.spiral, emblem: EMBLEM.enggang,
  },
  {
    id: 'aceh', group: 'nusantara', name: 'Pintu Aceh', desc: 'Pintu kayu Aceh terbuka, rencong pusaka',
    greeting: 'Peumulia Jamee', sub: 'Adat Aceh', mech: 'swing', layout: 'banners',
    palette: P('#0f3b2d', '#06201a', 'primary'), pattern: 'kerawang', particles: ['sparkle', 'star8'],
    glyph: GLYPH.star8, emblem: EMBLEM.rencong, art: ART.gebyok, theme: 'pintoAceh',
  },
  {
    id: 'melayu', group: 'nusantara', name: 'Tepak Sirih Melayu', desc: 'Amplop kuning diraja, tepak sirih',
    greeting: 'Selamat Datang', sub: 'Bersanding di Pelamin', mech: 'envelope', layout: 'center',
    palette: P('#d4a22b', '#5c3d0b', '#fff0c2', '#fff8e6'), pattern: 'songket', particles: ['goldLeaf', 'jasmine'],
    glyph: GLYPH.flower, emblem: EMBLEM.tepakSirih, art: ART.envelope, theme: 'songketKencana',
  },
  {
    id: 'palembang', group: 'nusantara', name: 'Aesan Gede', desc: 'Lingkaran songket terbuka, rumah limas',
    greeting: 'Aesan Gede', sub: 'Pernikahan Adat Palembang', mech: 'iris', layout: 'frame', frame: 'octagon',
    palette: P('#5b1a2e', '#280a13', '#e2b85c'), pattern: 'songket', particles: ['goldLeaf', 'sparkle'],
    glyph: GLYPH.gonjong, emblem: EMBLEM.limas, art: ART.songket, theme: 'pelaminDiraja',
  },
  {
    id: 'lampung', group: 'nusantara', name: 'Siger Lampung', desc: 'Kain tapis terbelah empat, siger sembilan',
    greeting: 'Tabik Pun', sub: 'Siger Lampung', mech: 'quad', layout: 'center',
    palette: P('#8a1c1c', '#3a0909', '#f0c75e'), pattern: 'tumpalBand', particles: ['goldLeaf', 'diamond'],
    glyph: GLYPH.tumpal, emblem: EMBLEM.sigerLampung, art: ART.tapis,
  },
  {
    id: 'papua', group: 'nusantara', name: 'Tifa Papua', desc: 'Mozaik ukiran tanah, tifa bertalu',
    greeting: 'Tanah Papua', sub: 'Pesta Adat', mech: 'mosaic', layout: 'seal',
    palette: P('#4a2a18', '#1b0e07', '#f2a541'), pattern: 'chevron', particles: ['feather', 'dot'],
    glyph: GLYPH.spiral, emblem: EMBLEM.tifa,
  },
  {
    id: 'maluku', group: 'nusantara', name: 'Pela Gandong', desc: 'Ombak laut tersibak, bunga cengkih',
    greeting: 'Pela Gandong', sub: 'Adat Maluku', mech: 'drift', layout: 'title',
    palette: P('#0d4f6b', '#062a3a', '#f3d27a'), pattern: 'waves', particles: ['bubble', 'sparkle'],
    glyph: GLYPH.wave, emblem: EMBLEM.cengkih, art: ART.waves,
  },
  {
    id: 'ntt', group: 'nusantara', name: 'Flobamora', desc: 'Kerai tenun ikat, petikan sasando',
    greeting: 'Flobamora', sub: 'Tenun Ikat Nusa Tenggara', mech: 'blinds', layout: 'seal',
    palette: P('#6b2a1a', '#2c0f09', '#e9b44c'), pattern: 'tenun', particles: ['diamond', 'note'],
    glyph: GLYPH.diamond, emblem: EMBLEM.sasando,
  },

  /* ───────────── Tionghoa & Asia ───────────── */
  {
    id: 'tionghoaFan', group: 'asia', name: 'Kipas Merah', desc: 'Kipas sutra terbentang, bait berpasangan',
    greeting: '百年好合', sub: 'Bǎi Nián Hǎo Hé', mech: 'fan', layout: 'banners',
    palette: P('#b3121f', '#55060d', '#f0c15d'), pattern: 'lattice', particles: ['peony', 'sparkle'],
    glyph: GLYPH.ruyi, emblem: EMBLEM.fan, theme: 'redGoldLuxe',
  },
  {
    id: 'tionghoaMoon', group: 'asia', name: 'Gerbang Bulan', desc: 'Moon gate terbuka di taman plum',
    greeting: '花好月圆', sub: 'Huā Hǎo Yuè Yuán', mech: 'iris', layout: 'center',
    palette: P('#1e4d40', '#0c271f', '#d9b45a'), pattern: 'ruyi', particles: ['plum', 'sparkle'],
    glyph: GLYPH.ruyi, emblem: EMBLEM.moonGate, art: ART.plum, theme: 'jadeMoon',
  },
  {
    id: 'tionghoaScroll', group: 'asia', name: 'Gulungan Restu', desc: 'Lukisan tinta terbuka, cap merah 喜',
    greeting: '天作之合', sub: 'Tiān Zuò Zhī Hé', mech: 'scroll', layout: 'banners',
    palette: P('#efe2c6', '#3b1410', '#b3202c', '#fff4e0'), pattern: 'ruyi', particles: ['plum', 'dot'],
    glyph: GLYPH.ruyi, emblem: EMBLEM.charSeal('喜'), art: ART.inkMountains, theme: 'shanShui',
  },
  {
    id: 'tionghoaDragon', group: 'asia', name: 'Naga & Phoenix', desc: 'Lorong cincin awan ruyi, merah emas',
    greeting: '永结同心', sub: 'Yǒng Jié Tóng Xīn', mech: 'tunnel', layout: 'monogram',
    palette: P('#8a0f19', '#360307', '#f2c65e'), pattern: 'ruyi', particles: ['lantern', 'sparkle'],
    glyph: GLYPH.ruyi, emblem: EMBLEM.ruyiRing, theme: 'dragonPhoenix', monogram: true,
  },
  {
    id: 'jepang', group: 'asia', name: 'Kotobuki', desc: 'Noren indigo terangkat, kamon & 寿',
    greeting: '寿 · Kotobuki', sub: 'Japanese Wedding', mech: 'lift', layout: 'center',
    palette: P('#1f2a44', '#0d1324', '#e8d6b0'), pattern: 'seigaiha', particles: ['sakura', 'petal'],
    glyph: GLYPH.sakura, emblem: EMBLEM.charRound('寿'), art: ART.noren, theme: 'fujiSpring',
  },
  {
    id: 'korea', group: 'asia', name: 'Pyebaek', desc: 'Dancheong terbelah diagonal, bebek kayu',
    greeting: 'Pyebaek', sub: 'Upacara Restu Korea', mech: 'diagonal', layout: 'frame', frame: 'rect',
    palette: P('#1d6b5f', '#0b332d', '#e24a3b'), pattern: 'lattice', particles: ['flower', 'sparkle'],
    glyph: GLYPH.flower, emblem: EMBLEM.ducks, art: ART.dancheong, theme: 'hanokPalace',
  },
  {
    id: 'sakura', group: 'asia', name: 'Sakura Bloom', desc: 'Mozaik kelopak sakura yang berguguran',
    greeting: 'Sakura Bloom', sub: 'Hanami Wedding', mech: 'mosaic', layout: 'center',
    palette: P('#e7a9b9', '#6b2a3e', '#fff6f8', '#fff6f8'), pattern: 'floral', particles: ['sakura', 'petal'],
    glyph: GLYPH.sakura, emblem: EMBLEM.sakura, theme: 'sakuraDream',
  },

  /* ───────────── Islami ───────────── */
  {
    id: 'islamiMihrab', group: 'islami', name: 'Mihrab Suci', desc: 'Pintu masjid terbuka, bintang delapan',
    greeting: 'Bismillahirrahmanirrahim', sub: 'Walimatul ‘Ursy', mech: 'swing', layout: 'frame', frame: 'arch',
    palette: P('#0f4a3c', '#062a21', '#d9b65f'), pattern: 'islamicStar', particles: ['star8', 'sparkle'],
    glyph: GLYPH.star8, emblem: EMBLEM.star8, art: ART.geo, theme: 'mihrabJasmine',
  },
  {
    id: 'islamiLentera', group: 'islami', name: 'Lentera Malam', desc: 'Tirai biru malam naik, lentera berayun',
    greeting: 'Walimatul ‘Ursy', sub: 'Dengan Rahmat Allah', mech: 'lift', layout: 'banners',
    palette: P('#14213d', '#0a1224', '#f2c66d'), pattern: 'moroccan', particles: ['lantern', 'star8'],
    glyph: GLYPH.crescent, emblem: EMBLEM.lantern, art: ART.lanterns, theme: 'hijabArch',
  },
  {
    id: 'islamiArabesque', group: 'islami', name: 'Arabesque', desc: 'Kerai motif arabesque, rub el hizb',
    greeting: 'Barakallahu Lakuma', sub: 'Wa Baraka ‘Alaikuma', mech: 'blinds', layout: 'center',
    palette: P('#ede3cf', '#4b3a24', '#b8893f', '#fff8ea'), pattern: 'moroccan', particles: ['star8', 'dot'],
    glyph: GLYPH.star8, emblem: EMBLEM.rubElHizb, theme: 'islamiSyari',
  },
  {
    id: 'islamiBulan', group: 'islami', name: 'Bulan Sabit', desc: 'Lorong cahaya menuju bulan sabit',
    greeting: 'Sakinah Mawaddah Warahmah', sub: 'QS. Ar-Rum: 21', mech: 'tunnel', layout: 'center',
    palette: P('#101a33', '#060b1a', '#e9cf86'), pattern: 'islamicStar', particles: ['star8', 'sparkle'],
    glyph: GLYPH.crescent, emblem: EMBLEM.crescent, theme: 'starryNight',
  },
  {
    id: 'islamiSurat', group: 'islami', name: 'Surat Walimah', desc: 'Amplop gading bersegel lilin',
    greeting: 'Walimatul ‘Ursy', sub: 'Undangan Pernikahan', mech: 'envelope', layout: 'seal',
    palette: P('#e6dcc6', '#36443a', '#9c7a3c', '#fffaf0'), pattern: 'damask', particles: ['jasmine', 'sparkle'],
    glyph: GLYPH.star8, emblem: EMBLEM.waxSeal, art: ART.envelope, theme: 'sakinahIvory',
  },

  /* ───────────── Modern & Elegan ───────────── */
  {
    id: 'deco', group: 'modern', name: 'Art Deco', desc: 'Kipas deco hitam-emas, sunburst',
    greeting: 'Together With Their Families', sub: '', mech: 'fan', layout: 'title',
    palette: P('#111114', '#050506', '#d4af6a'), pattern: 'deco', particles: ['sparkle', 'dot'],
    glyph: GLYPH.star4, emblem: EMBLEM.sunburst, theme: 'decoGold',
  },
  {
    id: 'noirFilm', group: 'modern', name: 'Film Noir', desc: 'Hitung mundur pita film 3-2-1',
    greeting: 'A Love Story', sub: '', mech: 'countdown', layout: 'title',
    palette: P('#1a1917', '#0a0a09', '#e8e1d3', '#f4efe6'), pattern: 'lines', particles: ['dot', 'sparkle'],
    glyph: GLYPH.star4, emblem: EMBLEM.filmReel, theme: 'satinNoir',
  },
  {
    id: 'champagne', group: 'modern', name: 'Champagne Toast', desc: 'Gelembung terbuka, gelas bersulang',
    greeting: 'Cheers to Love', sub: '', mech: 'iris', layout: 'monogram',
    palette: P('#ead9bd', '#4d3b22', '#c9a45c', '#fffaf0'), pattern: 'dots', particles: ['bubble', 'sparkle'],
    glyph: GLYPH.star4, emblem: EMBLEM.glasses, art: ART.marble, theme: 'ivoryLetter', monogram: true,
  },
  {
    id: 'marble', group: 'modern', name: 'Marble & Gold', desc: 'Marmer terbelah, sepasang cincin',
    greeting: 'Save The Date', sub: '', mech: 'splitV', layout: 'frame', frame: 'circle',
    palette: P('#ece9e4', '#2b2a28', '#b89656', '#fffdf8'), pattern: 'terrazzo', particles: ['sparkle', 'dot'],
    glyph: GLYPH.ring, emblem: EMBLEM.rings, art: ART.marble, theme: 'silverMirror',
  },
  {
    id: 'minimalLine', group: 'modern', name: 'Garis Hati', desc: 'Belah diagonal minimalis, satu garis hati',
    greeting: 'Forever Begins', sub: '', mech: 'diagonal', layout: 'title',
    palette: P('#f3efe8', '#1c1b19', '#c8a46a', '#fffdf8'), pattern: 'lines', particles: ['dot'],
    glyph: GLYPH.heart, emblem: EMBLEM.heartLine, art: () => ART.marble().replace(/ci-s-deep/g, 'ci-s-accent'), theme: 'pureLine',
  },

  /* ───────────── Garden & Romantis ───────────── */
  {
    id: 'rosegarden', group: 'romantic', name: 'Rose Garden', desc: 'Rumpun mawar berarak tersibak',
    greeting: 'In Full Bloom', sub: '', mech: 'drift', layout: 'seal',
    palette: P('#5b1222', '#2a0610', '#f3c7cf'), pattern: 'floral', particles: ['rose', 'petal'],
    glyph: GLYPH.heart, emblem: EMBLEM.rose, art: ART.roses, theme: 'eternalRose',
  },
  {
    id: 'starry', group: 'romantic', name: 'Under the Stars', desc: 'Langit malam terbuka melingkar',
    greeting: 'Under the Stars', sub: '', mech: 'iris', layout: 'title',
    palette: P('#0e1630', '#060a1a', '#e9d9a6'), pattern: 'stars', particles: ['star5', 'sparkle'],
    glyph: GLYPH.star4, emblem: EMBLEM.constellation, art: ART.stars, theme: 'moonlitGarden',
  },
  {
    id: 'seaside', group: 'romantic', name: 'By the Sea', desc: 'Gulungan ombak pantai, kerang mutiara',
    greeting: 'By the Sea', sub: '', mech: 'scroll', layout: 'monogram',
    palette: P('#cfe3e6', '#1d4a57', '#c79a5c', '#fffdf8'), pattern: 'seigaiha', particles: ['bubble', 'dot'],
    glyph: GLYPH.wave, emblem: EMBLEM.shell, art: ART.waves, theme: 'dustyBlue', monogram: true,
  },
];
