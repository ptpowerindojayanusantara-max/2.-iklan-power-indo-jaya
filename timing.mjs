// Isi waktu di public/timing.json dari public/narasi.srt. Setelan lain (kamera, langit, dll.) dipertahankan.
import fs from 'node:fs';
const file = 'public/timing.json';
const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
const sec = (t) => t.trim().replace(',', '.').split(':').reduce((a, v) => a * 60 + Number(v), 0);
const cues = fs.readFileSync('public/narasi.srt', 'utf8').replace(/\r/g, '').trim().split(/\n\n+/).map((b) => {
  const [, time, ...text] = b.split('\n');
  const [mulai, selesai] = time.split('-->').map(sec);
  return {mulai, selesai, teks: text.join(' ')};
});
// [aksi, langit, ekspresi, camX, camY, zoom, judul, sfx]
const D = [
  ['pabrik','siang','senang',640,1000,1.05,'','ding'],
  ['padam','badai','kaget',620,1000,1.15,'Listrik Bermasalah?','zap'],
  ['pulih','pagi','senang',1500,900,1.0,'PT. POWER INDO JAYA','power'],
  ['mitra','pagi','senang',1500,950,1.15,'Mitra Terpercaya','pop'],
  ['mitra','pagi','tekad',1450,1000,0.85,'Kontraktor Mekanikal & Elektrikal','pop'],
  ['instalasi','siang','tekad',580,1730,1.05,'Instalasi & Pemeliharaan','pop'],
  ['aman','siang','senang',560,1760,1.2,'Rapi • Aman • Sesuai Kebutuhan','ding'],
  ['rakit','siang','tekad',1580,1730,1.05,'Fabrikasi Panel Listrik','pop'],
  ['lvmdp','siang','senang',1420,1750,1.35,'Panel LVMDP','power'],
  ['ats','siang','senang',1620,1750,1.35,'Panel ATS','power'],
  ['spek','siang','tekad',1580,1730,1.0,'Sesuai Spesifikasi Proyek','ding'],
  ['supplier','sore','senang',1080,620,1.0,'Supplier & Distributor','pop'],
  ['produk1','sore','senang',1080,620,1.04,'Supplier & Distributor','pop'],
  ['produk2','sore','senang',1080,620,1.06,'Supplier & Distributor','pop'],
  ['produk3','sore','kaget',1080,620,1.02,'Supplier & Distributor','pop'],
  ['satu','malam','tekad',1080,1200,0.55,'Satu Mitra untuk Proyek Anda','power'],
  ['logo','siang','senang',1500,900,1.0,'PT. POWER INDO JAYA','ding'],
  ['kontak','siang','senang',1200,900,0.8,'','ding'],
];
const adegan = cues.map((c, i) => {
  const [aksi, langit, ekspresi, x, y, zoom, judul, sfx] = D[Math.min(i, D.length - 1)];
  return {aksi, langit, ekspresi, kamera: {x, y, zoom}, judul, sfx, ...(old?.adegan[i] ?? {}), ...c};
});
const out = {
  durasiNarasi: Number(process.argv[2] ?? old?.durasiNarasi ?? cues.at(-1).selesai),
  tampilkanKakek: old?.tampilkanKakek ?? true,
  kontak: old?.kontak ?? {Telepon: '[isi nomor telepon]', Email: '[isi email]', Website: '[isi website]', Alamat: '[isi alamat]'},
  adegan,
};
fs.writeFileSync(file, JSON.stringify(out, null, 2));
console.log(`${adegan.length} adegan -> ${file}`);
