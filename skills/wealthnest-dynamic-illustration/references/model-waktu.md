# Model Waktu & Aturan Porting (dari motion-prompt `porting.md`)

Sumber: `skills/motion-prompt/references/porting.md`, repo
showheyohtaki/motion-prompt, MIT License, Copyright (c) 2026 Shohei Ohtaki.
Diringkas dan diterjemahkan untuk konteks Remotion Wealthnest; angka dan
aturannya dipertahankan. Spesifikasi per elemen yang dipakai katalog dipin
lokal di folder `pin-motion-prompt/` (19 elemen) — JANGAN mengambil data
katalog dari server penulis saat produksi (data harus terpin lokal; katalog
hulu bisa berubah tanpa pemberitahuan).

## Setiap elemen adalah loop

Setiap elemen motion-prompt ditulis sebagai loop `cycle` detik (umumnya
4,7 dtk) yang berisi fase masuk – tahan – keluar/reset sehingga loopnya
menutup. Tiga cara memakainya:

1. **Loop** (latar, indikator, siklus): `u = t mod cycle`, `t` = waktu sejak
   adegan mulai.
2. **Main sekali lalu tahan** (judul, elemen yang menetap):
   `u = min(t, uHold)`, dengan `uHold` di dalam fase tahan, sesudah masuk
   selesai. Cari `uHold` dari baris spesifikasi elemen atau batas fase di
   kodenya. Jangan biarkan `u` berjalan masuk ke fase keluar.
3. **Main sekali dengan exit**: jalankan fase masuk, tahan di `uHold` selama
   adegan membutuhkan, lalu lanjutkan `u` dari awal fase keluar saat adegan
   berakhir. Masuk dan keluar tetap pada kecepatan rancangannya, berapa pun
   panjang adegannya.

## Memasang ke slot tetap

**Perpanjang atau persingkat TAHAN, jangan regangkan geraknya.** Hanya bila
slot lebih pendek daripada masuk + keluar, skala waktu merata
(`u = t × k`) — dan itu wajib dilaporkan dalam catatan produksi. Jangan
pernah mengumpankan `u` di luar `[0, cycle)`.

## Di Remotion (jalur kita)

- Gambar elemen sebagai fungsi murni dari frame: waktu hanya dari
  `useCurrentFrame()` (di dalam `<Sequence>`, frame mulai dari 0, jadi waktu
  sudah waktu lokal adegan).
- **Dilarang** `requestAnimationFrame`, `Date.now()`, `performance.now()`,
  dan jam library animasi/chart pihak ketiga (matikan animasi internalnya;
  library boleh dipakai untuk skala/bentuk, bukan untuk timer).
- Satu modul per pack sumber bila mengimpor kode elemen mentah: kit tiap
  pack mendeklarasikan nama top-level yang sama, jadi dua pack dalam satu
  scope adalah tabrakan. Untuk Wealthnest, jalur baku adalah memindahkan
  ANGKA dan ritmenya ke komponen kit (`video/src/kit/dinamis.tsx`), bukan
  menempel kode Canvas mentah.
- Elemen digambar untuk kartu kecil (539×208 px): yang dipindahkan adalah
  angka, durasi, dan rumus easingnya. Ukuran piksel diskalakan ke bingkai
  1080×1920; banyak elemen mengecat latar kartunya sendiri — latar itu tidak
  ikut dipindahkan (latar kita palet terminal).
- Font elemen sumber adalah tumpukan font sistemnya; di komposisi kita teks
  selalu font terkunci formatnya (Anton/Playfair untuk Format 2, Baloo/Plus
  Jakarta Sans untuk Format 1) — jangan mewarisi font sumber.
- "Acak" pada elemen (scramble, partikel) selalu deterministik: seed tetap
  atau hash dari nomor frame. Render Remotion harus identik frame demi
  frame antara pratinjau dan ekspor.
- Bila font perlu dimuat sebelum menggambar, pakai `delayRender()` /
  `continueRender()`.

## Rumus easing yang berulang di katalog

- Spring teredam generik: `1 − e^(−a·t)·cos(b·t)` — a mengatur kecepatan
  reda, b frekuensi osilasi (mis. #007 pendaratan: a=7, b=15; #002 titik:
  a=7, b=16; #008 meregang: a=4,2, b=12).
- backOut(s): overshoot dengan parameter s (1,1–2,6 di katalog; s besar =
  overshoot besar).
- Peluruhan guncangan: `A·e^(−λt)·sin(ωt)` (mis. slam #008: 10px·e^(−9t)·
  sin(38t)).
- Quartic ease-out untuk penghitung: nilai = target × (1 − (1 − p)^4).
- Squash benturan: skala mengecil sesaat sebanding e^(−λt) (mis. #008
  squash vertikal 20% × e^(−11t)).
