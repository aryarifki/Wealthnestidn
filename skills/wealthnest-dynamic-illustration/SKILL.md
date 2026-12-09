---
name: wealthnest-dynamic-illustration
description: >
  Mengatur ilustrasi DINAMIS Wealthnest IDN: ilustrasi isi dan latar yang terus
  bergerak memerankan klaimnya selama ketukan berjalan, bukan membeku setelah
  draw-in. Pakai skill ini pada SETIAP produksi video Wealthnest (Format 1
  Maskot maupun Format 2 Kinetik) pada tahap storyboard, perakitan komposisi
  Remotion, dan QC gerak: memilih primitif gerak dari katalog berdasarkan jenis
  klaim kalimat, menulis "gerak isi" tiap ketukan di storyboard, memakai
  komponen kit/dinamis.tsx, memasang latar ambien hidup, dan menjalankan
  gerbang QC gerak (anti-PPT terukur, dua still berjarak satu detik, cacat
  templat, uji paham-bisu yang menilai gerak). Katalognya memuat primitif
  data C7 Aliran Osiloskop (oscilloscope-stream), C8 Kawanan Titik
  Berkumpul Ulang (unit-dot swarm regroup), C9 Sumbu Meledak Lalu
  Men-skala Ulang (axis rescale shock), lampiran kalibrasi gerak terukur
  (durasi median per properti, distribusi stagger, anggaran overshoot,
  pita gerak luma, 12 ease terukur), tabel padanan ease GSAP (power1-4,
  back.out, elastic.out) ke fungsi Remotion dengan pola stagger
  from center/edges, dan gerbang QC batch-2 Q11 (tinggi huruf efektif),
  S5 (kompensasi offset audio), S2 (anti SFX senapan mesin), R4 (dampak
  level kamera maksimal 3 per film). BACA BRAND.md dan KIT.md dulu:
  skill ini berada DI BAWAH keduanya.
---

# Wealthnest Dynamic Illustration — Ilustrasi yang Terus Hidup

Skill fusi hasil leburan motion-prompt, huashu-art-motion, LottieFiles
motion-design, pack iArt terpilih (kinetic-typography, data-animation,
explainer-video, motion-design parsial, tiktok-video, lower-thirds,
javascript-animation, map-animation), dan metode reanimate — disaring lewat
audit internal 2026-12-08 (peta fusi dan dokumen audit sumber adalah catatan produksi internal kanal dan tidak disertakan di repo ini; substansi hasil fusinya terkandung penuh di skill ini dan referensinya).

## 1. Supremasi & cakupan (hukum tertinggi)

- **BRAND.md menang atas semua resep di skill ini, tanpa kecuali.** Bila ada
  resep sumber yang bertabrakan dengan aturan terkunci, resep itu kalah dan
  konfliknya dicatat, bukan disembunyikan. KIT.md adalah manual mesinnya.
- Berlaku untuk **kedua format**: Format 1 (Maskot) dan Format 2 (Kinetik).
- Yang terkunci dan tidak boleh diganggu skill ini: Palet Warna Resmi Terminal
  (terang/gelap persis BRAND.md); model teks KELOMPOK FRASA Format 2 (butir
  (s)); dominasi ilustrasi di frame mapan (butir (o) hasil amendemen);
  ilustrasi memimpin ketukan (butir (q)); posisi ilustrasi berotasi per bagian
  (butir (p)); lapisan kamera berdiri (butir (j) amendemen); ritme napas;
  caption chunk HANYA Format 1; satu karakter suara Orus; "TAPE" diucapkan
  "TEP"; zona aman platform (x 90..990, teks esensial di atas y=1530);
  larangan Veo menggambar teks/angka/data/wajah maskot; musik latar selalu
  `musik-latar.wav`; gerak tanpa SFX adalah cacat produksi.
- Skill ini mengatur **gerak di dalam adegan** (gerak isi ilustrasi + latar
  hidup). Naskah dan audit naskah BUKAN cakupan skill ini — itu wilayah
  `wealthnest-script-audit` (hanya sebelum render).

## 2. Doktrin inti (dari huashu-art-motion)

Adegan yang digambar kode harus **bergerak di dalam adegannya**, bukan membeku
setelah masuk. Ilustrasi yang selesai draw-in lalu diam sampai akhir ketukan
adalah cacat yang skill ini ada untuk membunuhnya (kasus video #11 v2:
timbangan diam, kalender diam, ponsel diam, latar gambar beku — konsep utama
sudah disetujui Adryan, ilustrasi dinamisnya yang belum selesai).

Tiga kewajiban yang turun dari doktrin ini:

1. **Setiap ketukan menyatakan gerak isinya di storyboard.** Kolom "gerak isi"
   wajib ada per ketukan: primitif apa, dari katalog (§3), yang terus bergerak
   selama ketukan itu. Ketukan tanpa gerak isi = storyboard BELUM selesai,
   tidak boleh lanjut ke perakitan.
2. **Gerak isi memerankan klaimnya.** Geraknya adalah metafora yang bergerak:
   klaim arus → sesuatu mengalir; klaim akumulasi → sesuatu menumpuk; klaim
   tekanan → sesuatu menekan lalu retak. Gerak dekoratif yang tidak
   memerankan klaim tidak lulus uji paham-bisu gerak (§6 butir 4).
3. **Gerak dinyatakan dalam angka.** Setiap primitif punya spesifikasi
   numerik (durasi fase, rumus easing, overshoot, stagger) — lihat katalog.
   "Bergerak halus saja" bukan spesifikasi.

## 3. Katalog primitif gerak

Katalog lengkap: `references/katalog-primitif.md` — tiap primitif memuat nama,
nomor elemen sumber, makna, spesifikasi numerik, pola loop/hold/exit,
pasangan SFX, dan larangannya, plus **tabel pemetaan klaim → gerak** yang
menjadi titik mulai setiap storyboard.

Spesifikasi elemen motion-prompt yang dipakai katalog dipin lokal di
`references/pin-motion-prompt/` (kepala spesifikasi per elemen, atribusi MIT
dipertahankan). Model waktu dan aturan portingnya: `references/model-waktu.md`.
Resep hasil ekstraksi sumber lain (reveal kinetik iArt, aturan chart
data-animation, diagram explainer, latar motion-background, tabel
timing/easing LottieFiles, metode bedah referensi reanimate):
`references/ekstraksi-sumber.md`.

**Ekstraksi batch-2 (2026-12-08, sebelum produksi #12):** katalog kini
memuat tiga primitif data baru dari kartu `chart-live-moves`
video-shotcraft — **C7 Aliran Osiloskop, C8 Kawanan Titik Berkumpul
Ulang, C9 Sumbu Meledak Lalu Men-skala Ulang** — plus dua lampiran yang
mengikat seluruh katalog: `references/kalibrasi-gerak.md` (distribusi
populasi terukur motionmaxxing: durasi median per properti, jeda
stagger — 56% berjeda 1 frame — anggaran overshoot 8,8% dan terlambat,
pita gerak luma median 6,8 untuk gerbang anti-PPT, 12 ease sebagai
persen perjalanan per kuartil) dan `references/padanan-ease.md` (tabel
padanan ease kanonik GSAP power1–4/`back.out(s)`/`elastic.out(a,p)` →
fungsi Remotion, pola stagger `from: "center"/"edges"`). Catatan
ekstraksinya: `references/ekstraksi-sumber.md` §10.

Komponen Remotion siap pakai untuk pola tersering ada di
`video/src/kit/dinamis.tsx` (manual: KIT.md §6e): `AntreanMengalir`,
`TumpukanTumbuh`, `TimbanganBerayun`, `RetakanMenyebar`, `KurvaGambarDiri`,
`LatarAmbienHidup`, dan sejak batch-2 `AliranOsiloskop`, `TitikBerkumpul`,
`SumbuMeledak`. Produksi MERAKIT ilustrasi hidup dari komponen ini;
ilustrasi khas satu cerita tetap lokal adegan, dan dipromosikan ke kit hanya
bila cerita berikutnya membutuhkannya (prinsip pertumbuhan kit KIT.md §10).

## 4. Model waktu (dari motion-prompt `porting.md`)

Setiap primitif adalah fungsi murni dari waktu adegan `u`:

- **Loop** (latar, indikator, siklus): `u = t mod siklus`.
- **Main sekali lalu tahan** (judul, elemen yang menetap): `u = min(t, uHold)`
  — berhenti di dalam fase tahan, jangan biarkan `u` lari ke fase keluar.
- **Main sekali dengan exit**: jalankan masuk, tahan di `uHold` selama adegan
  butuh, lalu lanjutkan ke fase keluar pada kecepatan rancangan aslinya.
- **Memasang ke slot tetap: perpanjang HOLD, jangan regangkan gerak.** Hanya
  bila slot lebih pendek dari masuk+keluar barulah skala waktu merata
  (`u = t × k`), dan itu WAJIB dilaporkan di catatan produksi.
- Di Remotion: waktu HANYA dari `useCurrentFrame()`. Dilarang
  `requestAnimationFrame`, `Date.now()`, `performance.now()`, dan timer
  library chart/animasi pihak ketiga.

## 5. Standar latar dinamis

Latar berhenti menjadi gambar diam: `references/latar-dinamis.md`. Ringkasnya:
lapisan abstrak palet terminal yang bergeser lambat, paralaks halus, dan napas
gradasi, dengan loop mulus 8–30 detik dan **plafon ketenangan ketat** — latar
bernyawa tanpa pernah merebut fokus dari klaim. Komponen bakunya
`LatarAmbienHidup` di kit. Latar diuji dengan gerbang yang sama dengan gerak
isi: dua still berjarak satu detik harus berbeda bermakna, tetapi still bisu
tetap harus terbaca klaimnya lebih dulu daripada latarnya.

## 6. Gerbang QC gerak (juga tertulis di KIT.md §11 butir 16–25)

1. **Anti-PPT terukur** (dari gerbang huashu): sebelum pengiriman, gerak di
   dalam adegan diukur, bukan dinilai dari kesan. Cara ukur baku kita:
   rangkaian still per ketukan dari berkas final (lihat butir 2) — ketukan
   yang still-stillnya identik di luar elemen yang memang dirancang diam
   (jeda dramatis/memorial yang disengaja) GAGAL.
2. **Dua still berjarak satu detik** di dalam ketukan mapan harus menunjukkan
   ilustrasi berubah bermakna (posisi/fase gerak isi berbeda terbaca mata),
   untuk ilustrasi isi DAN latar.
3. **Cacat templat**: primitif gerak internal yang sama pada ketukan berurutan
   adalah cacat — rotasikan primitif/variannya, sejajar rotasi jurus keluar
   dan rotasi posisi ilustrasi.
4. **Uji paham-bisu menilai gerak**: rangkaian still bisu harus menceritakan
   klaimnya lewat gerak itu sendiri (arah aliran, arah tumpukan, arah ayunan),
   bukan hanya lewat teks yang menemaninya.
5. Semua gerbang lama tetap berlaku penuh (KIT.md §11 butir 1–15): zona
   larangan teks, visibilitas prematur, kontras on-accent, verifikasi
   tipografi melawan acuan, konsistensi suara, model frasa, dominasi
   ilustrasi. Skill ini MENAMBAH, tidak menggantikan satu pun.
6. **Gerbang batch-2 (dari aesthetic-rules video-shotcraft; KIT.md §11
   butir 21–24):**
   - **Q11 — tinggi huruf efektif:** teks yang harus dibaca diukur pada
     piksel render final (termasuk semua skala leluhur dan kompresi
     perspektif): teks narasi ≥5,2% tinggi frame, teks bantu ≥3%. Teks
     hanya boleh berstatus "terbaca" atau "tekstur" (sengaja diburamkan
     agar tidak dibaca) — wilayah tengah adalah cacat.
   - **S5 — kompensasi offset audio:** offset trek audio keluaran diukur
     per jalur render (priming AAC ±1,28 f pada 48 kHz adalah tersangka
     pertama, bukan konstanta yang boleh disalin antar jalur) dan
     dikurangkan secara seragam pada perhitungan `from` SFX:
     `from = frame puncak target − lag puncak berkas sumber − offset
     keluaran`.
   - **S2 — anti SFX senapan mesin:** isyarat sejenis yang beruntun
     (per blok, per cabang, per kata) memakai alternasi dua sampel,
     tangga volume menurun, dan interval yang mengikuti kurva akselerasi
     geraknya — bukan sampel sama, volume sama, interval sama.
   - **R4 — dampak level kamera ≤3 per film:** guncangan/pompa/flash
     yang bekerja pada seluruh frame atau lapisan kamera dihitung
     sebagai slam besar: maksimal 3 per film, berjauhan; selebihnya
     dampak hanya pada level elemen. Lapisan kamera berdiri kita tetap
     kontinu dan halus — yang dibatasi adalah dampaknya, bukan
     kehadirannya.
7. **Integritas teks lintas transisi (KIT.md §11 butir 25; Adryan
   2026-12-08, dari audit video #12 v2):** sapuan frame interval ≤0,25
   detik atas SELURUH berkas final — satu glif terpotong tepi
   bingkai/panel/pembawa atau tertimpa elemen grafik non-teks pada frame
   mana pun = GAGAL TOTAL. Zona eksklusi teks berlaku juga SELAMA
   transisi, bukan hanya frame mapan: amplop serah terima ilustrasi
   keluar-tuntas-sebelum-masuk (gerbang masuk bertahap di bawah plafon
   opasitas selama keluar belum tuntas); jalur keluar blok teks tidak
   boleh melintasi zona ilustrasi kalimatnya; label tidak boleh lebih
   lebar dari elemen pembawanya dalam arah mana pun (label panci
   `TimbanganBerayun` diperkecil otomatis ke bentang piring dan ditaruh
   utuh di bawah mangkuk); label kurva diberi offset dari garis dan
   titiknya (`KurvaGambarDiri` membalik label penunggang ke sisi titik
   yang lapang); aliran chip yang melintasi tepi wadah memudar via
   masker gradasi (`AntreanMengalir`), tidak terpotong keras di tengah
   glif. Hasil sapuan nol kejadian dicantumkan di laporan produksi.

## 7. Yang TIDAK difusi (jangan dihidupkan dari sumber mana pun)

talking-head iArt (unggah foto/suara ke fal.ai/ElevenLabs berbayar; konflik
Orus + larangan video AI Format 2) · generative-illustration iArt (tanpa
LICENSE, API berbayar, gambar AI melawan ilustrasi prosedural palet terkunci —
kodenya tidak disalin dalam bentuk apa pun) · webgl-animation iArt (duplikat
byte-per-byte skill terpasang) · seluruh jalur API berbayar termasuk
soundtrack generatif OpenRouter (musik terkunci `musik-latar.wav`; hanya
prinsip sinkronisasi ketukannya yang dirujuk) · bagian prompt Veo/Sora
motion-prompt · pack photo/artstyle/ui/lp motion-prompt · karaoke per kata
gaya Hormozi dari caption-animation iArt (hanya teknik timingnya yang dirujuk;
caption chunk Format 1 terkunci menang) · pola promosi penulis video-shotcraft
(anjuran menyebut akun penulis/mengirim karya ke pameran penulis, sponsor
ber-referral, jalur penerbitan berbayar, unduhan SFX dari perpustakaan luar —
perpustakaan SFX kita terkunci) · runtime, berkas selera, dan jalur suara
generatif motionmaxxing · seluruh sculta (mesin CAD 3D GPL-3.0, di luar
domain) · intro/outro bergaya sting
(dicabut dan dilarang) · footer UTM dan materi promosi iArt (tidak pernah
disalin) · perangkat A1–A8 Format 1 (dihapus permanen atas perintah Adryan
2026-12-07).

## 8. Atribusi

- Spesifikasi dan pola porting motion-prompt: MIT License, Copyright (c) 2026
  Shohei Ohtaki. Baris atribusi pada kepala spesifikasi elemen di
  `references/pin-motion-prompt/` dipertahankan sebagaimana kewajiban lisensi.
- Pack iArt: MIT, Copyright (c) 2026 iart.ai — hanya resep/teks hasil
  ekstraksi yang diringkas ulang di `references/ekstraksi-sumber.md`; tidak
  ada footer promosi yang ikut tersalin.
- huashu-art-motion dan LottieFiles motion-design dirujuk sebagai skill
  terpasang; prinsipnya diringkas, berkasnya tidak disalin ke skill ini.
- Batch-2 (2026-12-08): video-shotcraft — Apache License 2.0, Copyright
  Vincent Wei (kartu `chart-live-moves` dan aturan Q11/S5/S2/R4 ditulis
  ulang sebagai primitif C7–C9 dan gerbang; tidak ada materi promosi,
  sponsor, atau jalur berbayar sumbernya yang disalin). motionmaxxing —
  Apache License 2.0, Copyright Tejas Makwana (hanya tabel statistik
  `motion.md` §1–2 yang diparafrase ke `kalibrasi-gerak.md`).
  gsap-skills — MIT License, Copyright GreenSock (definisi ease dan pola
  stagger di `padanan-ease.md`).
