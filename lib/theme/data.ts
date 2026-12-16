import type { ThemeId } from '../deck-types';

export const THEME_ORDER: ThemeId[] = [
  'default',
  'brutal',
  'cyberpunk',
  'hacker',
  'astronomi',
  'ghost',
  'halloween',
  'aquarium',
  'detective',
  'summer',
  'pixel',
  'dino',
  'zodiac',
  'tarot',
  'joker',
  'ai',
  'tax',
];

export const THEME_META: Record<ThemeId, { name: string; description: string }> = {
  default: {
    name: 'Default',
    description:
      'Identitas Orias (Perak–Emas): latar perak tenang, tinta kontras tinggi, geometri facet presisi, dan satu aksen emas datar.',
  },
  brutal: {
    name: 'Brutal',
    description:
      'Neo-brutalism penuh energi dengan kanvas latar beranimasi: ledakan bintang pop, bentuk geometris tebal berbayangan keras, pita zig-zag & papan catur bergerak, serta aksen garis tinta hitam yang membal.',
  },
  cyberpunk: {
    name: 'Cyberpunk',
    description:
      'Metropolis malam neon beranimasi: gedung pencakar langit parallax bergerak, kereta monorel & kendaraan terbang neon, papan reklame holografik, dan kartu kaca futuristik.',
  },
  hacker: {
    name: 'MatrixRain',
    description:
      'Terminal kode neon hijau dengan animasi hujan Matrix di latar belakang, tipografi monospace, dan panel kaca gelap kontras tinggi.',
  },
  astronomi: {
    name: 'Space',
    description:
      'Observatorium antariksa monokrom hitam-putih-abu dengan Bima Sakti perak, bintang berkelip, bulan mengorbit, dan planet Saturnus berwarna alami realistis.',
  },
  ghost: {
    name: 'Ghost',
    description:
      'Ruangan angker kumuh bernuansa merah darah: TV CRT rusak menyala berkedip, kursi goyang bergerak di belakang, dan sosok hantu mengintip serta melesat di sudut pintu.',
  },
  halloween: {
    name: 'Halloween',
    description:
      'Malam Halloween bernuansa oren menyala: cahaya bulan purnama, istana hitam berpagar besi, kuburan & pohon angker, labu oren menyala, burung hantu, dan kelelawar berterbangan.',
  },
  aquarium: {
    name: 'Aquarium',
    description:
      'Dunia bawah laut bernuansa biru cerah: ikan tropis, rumput laut bergoyang, bintang laut, keong, gurita, ubur-ubur, megalodon, hiu, ikan kembung, dan ikan bermoncong lampu.',
  },
  detective: {
    name: 'Detective',
    description:
      'Ruang kerja detektif bernuansa coklat mocca: meja berantakan dengan laptop kasus kriminal, papan hubung pola, sorot cahaya jendela, jas & berkas tertiup angin, kaca pembesar, dan pulpen.',
  },
  summer: {
    name: 'Summer',
    description:
      'Pantai musim panas bernuansa kuning cerah: ombak laut, ban renang mengapung, burung bangau, pohon kelapa & tenda payung beranimasi angin, matras santai, kedai & gelas minuman kuning bergoyang dengan es, papan selancar, pistol air, dan kacamata renang.',
  },
  pixel: {
    name: 'Pixel',
    description:
      'Dunia game retro pixel 8-bit bernuansa biru tua dan kuning: langit malam berpiksel, kastil & platform mengambang, koin emas berputar, pesawat luar angkasa, slime, dan karakter pahlawan pixel beranimasi.',
  },
  dino: {
    name: 'Dino',
    description:
      'Dunia game pixel Chrome Dino bernuansa abu-abu retro: trek gurun berpiksel, awan, kaktus, serta 4 dino acak yang bergantian lari terbang menabrak awan lalu jatuh dan bangkit lagi, dan berlari melompati kaktus hingga sesekali tersandung.',
  },
  zodiac: {
    name: 'Zodiac',
    description:
      'Observatorium kosmik indigo-emas megah: pita Bima Sakti & aurora astral, cincin armillary 3D berputar, roda astrolab 12 medali zodiak dengan angka Romawi, aura elemen dinamis, jejak komet planet, dan rasi bintang menyala.',
  },
  tarot: {
    name: 'Tarot',
    description:
      'Sanctum mistis beludru ungu-merah anggur dan emas antik: kartu Major Arcana melayang berputar membuka simbol arkana, lingkaran alkitab suci & fase bulan kembar tiga, kabut dupa mengalun, dan bara lilin.',
  },
  joker: {
    name: 'Joker',
    description:
      'Panggung sandiwara hot pink & beludru gelap bernuansa Joker: sorotan lampu panggung menyilang, mahkota badut & simbol kartu remi berputar, kartu Joker & kerajaan melayang berbalik 3D, gema tawa HAHA melayang, serta konfeti berlian menyala.',
  },
  ai: {
    name: 'Ai',
    description:
      'Konvergensi kecerdasan frontier (Gemini, Claude, ChatGPT, DeepSeek): nexus orbital 4 inti AI berwarna putih bersih beraksen palet 4 AI di atas kisi tensor putih, gelombang harmonik, dan partikel atensi beranimasi.',
  },
  tax: {
    name: 'Tax',
    description:
      'Sovereign Fiscal Vault & Civic Architecture: latar navy DJP dengan ukiran guilloché uang kertas, segel neraca keadilan pajak berputar, cincin giroskop Coretax, serta aliran cahaya emas yang menghidupkan siluet pembangunan negeri.',
  },
};

export const THEME_SWATCHES: Record<
  ThemeId,
  {
    name: string;
    colors: string[];
  }
> = {
  default: {
    name: THEME_META.default.name,
    colors: ['#EEF1F4', '#FFFFFF', '#A9C6DC', '#D4A72C', '#0D0D0D'],
  },
  brutal: {
    name: THEME_META.brutal.name,
    colors: ['#fff4d6', '#ffd23f', '#ff6b35', '#2ec4b6', '#111111'],
  },
  cyberpunk: {
    name: THEME_META.cyberpunk.name,
    colors: ['#090612', '#150d28', '#a855f7', '#ff2a85', '#fcee0a'],
  },
  hacker: {
    name: THEME_META.hacker.name,
    colors: ['#030804', '#06150b', '#00ff66', '#16a34a', '#d9ffe5'],
  },
  astronomi: {
    name: THEME_META.astronomi.name,
    colors: ['#050507', '#18181b', '#71717a', '#d4d4d8', '#ffffff'],
  },
  ghost: {
    name: THEME_META.ghost.name,
    colors: ['#080405', '#1a0a0c', '#dc2626', '#7f1d1d', '#f4eaea'],
  },
  halloween: {
    name: THEME_META.halloween.name,
    colors: ['#09060d', '#1c1024', '#f97316', '#fbbf24', '#fff4e8'],
  },
  aquarium: {
    name: THEME_META.aquarium.name,
    colors: ['#04182e', '#0c4a6e', '#0ea5e9', '#38bdf8', '#e0f2fe'],
  },
  detective: {
    name: THEME_META.detective.name,
    colors: ['#1c120d', '#462818', '#8c5a3c', '#d4a373', '#f5ebe0'],
  },
  summer: {
    name: THEME_META.summer.name,
    colors: ['#fef9c3', '#fde047', '#facc15', '#f59e0b', '#713f12'],
  },
  pixel: {
    name: THEME_META.pixel.name,
    colors: ['#08122e', '#132b6b', '#1d4ed8', '#facc15', '#fef08a'],
  },
  dino: {
    name: THEME_META.dino.name,
    colors: ['#e5e7eb', '#d4d4d8', '#9ca3af', '#535353', '#27272a'],
  },
  zodiac: {
    name: THEME_META.zodiac.name,
    colors: ['#050816', '#141e4a', '#4f46e5', '#f5c84c', '#faf6eb'],
  },
  tarot: {
    name: THEME_META.tarot.name,
    colors: ['#0c0611', '#221033', '#8b2c4e', '#c99846', '#f5ecda'],
  },
  joker: {
    name: THEME_META.joker.name,
    colors: ['#12040c', '#2b091d', '#ff1f8e', '#ff66b2', '#fff1f7'],
  },
  ai: {
    name: THEME_META.ai.name,
    colors: ['#ffffff', '#4285f4', '#d97757', '#10a37f', '#4d6bfe'],
  },
  tax: {
    name: THEME_META.tax.name,
    colors: ['#040b18', '#0b1d3d', '#e6b84c', '#38bdf8', '#10b981'],
  },
};
