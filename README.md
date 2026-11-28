# Iklan Animasi PT Power Indo Jaya (1080x1920, 30 fps)

Butuh Node.js 18 ke atas.

    npm install
    npm run render        # hasil: out/iklan.mp4 (sudah bersuara)

Opsional: `npm run studio` (pratinjau), `npm run typecheck`.

## Setel sendiri (public/timing.json)
- `kontak`: GANTI placeholder sebelum render. Kosongkan ("") untuk menyembunyikan baris.
- `tampilkanKakek`: `false` untuk menghilangkan tokoh kakek.
- Tiap `adegan`: `mulai`/`selesai` (detik), `teks`, `judul`, `ekspresi` (senang/sedih/kaget/tekad),
  `langit` (siang/badai/pagi/sore/malam), `kamera` {x,y,zoom}, `sfx` (pop/ding/zap/power atau "").

## Ganti SRT / narasi
Timpa file di public/, lalu `npm run timing -- <durasi_detik>` dan `npm run audio`.
`npm run timing` mengambil waktu dan teks dari SRT; setelan lain dipertahankan per urutan adegan.
