# Ekstraksi Sumber — Resep yang Dilebur (tanpa footer promosi)

Ringkasan resep dari tiap sumber hasil audit 2026-12-08 (peta fusi §4).
Semua footer "Built by the team behind iart.ai" ber-UTM **tidak pernah
disalin** ke dokumen ini maupun ke skill. Bila resep bertabrakan dengan
BRAND.md, BRAND.md menang; tabrakan yang diketahui dicatat di tiap bagian.

## 1. iArt kinetic-typography (pack terbersih; inti reveal Format 2)

- Tipografi statis dikunci dulu sebelum digerakkan (line-height display
  1,1–1,2; tracking display diperketat −1% sampai −3%).
- Granularitas belah: per baris (paling tenang/premium), per kata (energik),
  per karakter (paling kinetik; hanya untuk string pendek).
- Empat reveal pekerja keras:
  - **Mask/clip reveal** (paling kokoh): bungkus baris `overflow: hidden`,
    anak naik dari translateY(110%) → 0. Selaras primitif A3 katalog.
  - **Blur-in**: blur 12 px → 0 + opasitas 0 → 1; radius jangan besar,
    durasi pendek (biaya render).
  - **Clip-path wipe**: `inset(0 100% 0 0)` → `inset(0 0 0 0)`, arah baca.
  - **Stagger karakter**: offset 20–40 ms per karakter.
- Timing prinsip: masuk ease-out `cubic-bezier(0.16, 1, 0.3, 1)`; durasi per
  fragmen 400–600 ms; stagger baris 60–100 ms, kata 40–70 ms, karakter
  20–40 ms; total reveal ditutup di ±800 ms (string panjang: kurangi offset
  atau naikkan granularitas ke kata/baris).
- **Konflik yang dicatat:** angka ms di atas adalah resep web/UI umum. Di
  Format 2, durasi masuk kata yang mengikat adalah BRAND (h): 0,25–0,45 dtk
  per kata mengikuti awal kata ASR — resep iArt dipakai untuk TEKNIK reveal
  dan urutan stagger relatifnya, bukan untuk menimpa timing ASR.

## 2. iArt data-animation / chart-animation (tulang punggung chart Jejak Tape)

- Setiap nilai animasi adalah fungsi murni dari `useCurrentFrame()`; matikan
  animasi internal library chart apa pun (`animation: false`, tanpa
  `.transition()`); library hanya untuk skala dan bentuk.
- **Gerakkan NILAINYA, bukan opasitasnya**: interpolasi nilai data per frame
  (tinggi batang, posisi titik, angka penghitung), bukan fade elemen jadi.
- Jangan interpolasi linear pada nilai yang sedang dibaca penonton (terasa
  robotik) kecuali sumbu waktu yang memang stabil. Selaras A5 katalog
  (quartic ease-out untuk penghitung).
- Bar race / transisi peringkat: peringkat berubah lewat interpolasi posisi
  antar frame kunci data, bukan potongan keras antar urutan.
- Ketepatan angka adalah gerbangnya: still inspeksi wajib — kesalahan satu
  digit tidak termaafkan, kesalahan satu piksel layout masih bisa.
- **Konflik yang dicatat:** aturan kejujuran Jejak Tape BRAND mengikat di
  atas semua resep ini (tape dilaporkan apa adanya; tidak ada narasi
  akumulasi/distribusi karangan; vonis bukan ramalan harga).

## 3. iArt explainer-video / diagram-animation (ilustrasi materi dua format)

- Jangan tampilkan semuanya sekaligus. Urutan ungkap: **simpul → tepi →
  label**. Elemen aktif penuh, sisanya redup sebagai konteks (fokus +
  konteks). Selaras primitif C5 katalog.
- Tahan tiap langkah 0,5–1,5 dtk agar mendarat; kecepatan mengikuti
  pemahaman, bukan kemeriahan.
- Tata bahasa visual konsisten: warna berarti makna, dan pemetaan itu tidak
  berubah di tengah karya (di kita: pemetaan warna = palet terminal dan
  nada positif/negatif BRAND).
- `whiteboard-animation` dipakai terbatas (papan tulis adalah adegan resmi
  Format 1, jadi resep gambar-tangan relevan di sana); `isometric-animation`
  dan `wrapped-video` adalah yang terlemah di pack ini — opsional tingkat
  rendah, jangan jadikan pola baku.

## 4. iArt motion-design parsial (5 dari 9 skill)

- **motion-background**: latar ambien murah — mesh gradient berlapis yang
  posisinya berdrift, keyframe 0% dan 100% identik sehingga loop tanpa
  jahitan; aturan emasnya: halus (kontras rendah terhadap isi, gerak lambat,
  periode 8–30 dtk), terbaca (kontras teks depan terjaga; tambah scrim bila
  perlu), dan mulus (fungsi periodik). Dilebur ke `latar-dinamis.md` dengan
  palet diganti palet terminal.
- **remotion-video**: pola komposisi Remotion umum (dirujuk; praktik bakunya
  tetap `remotion-best-practices` yang terpasang).
- **beat-sync-editing**: potongan dan aksen diselaraskan ke ketukan audio —
  di kita ketukannya adalah timing kata/kalimat ASR trek final dan isyarat
  SFX per gerak, bukan ketukan musik generatif.
- **color-motion**: warna yang berubah mengikuti fase gerak dipakai hanya
  di dalam palet terminal (mis. angka penghitung beralih ke warna penekanan
  saat mendarat, A5 katalog).
- **shot-composition**: komposisi bidikan per bagian — di kita tunduk pada
  aturan posisi ilustrasi berotasi BRAND (p) dan zona aman.
- Yang TIDAK diambil: `animation-principles` (duplikat LottieFiles),
  `after-effects` (bukan stack kita), `logo-animation` (branding di dalam
  video terkunci statis), `motion-art-direction` (arah seni kita terkunci
  BRAND).

## 5. iArt tiktok-video, lower-thirds, javascript-animation, map-animation

- **tiktok-video**: struktur short-form vertikal dan `countdown-video` untuk
  beat angka. Dari `caption-animation` hanya TEKNIK timing kata yang
  dirujuk — karaoke per kata gaya Hormozi DITOLAK (caption chunk Format 1
  terkunci; Format 2 tanpa trek caption).
- **lower-thirds** (versi pack lower-thirds-skills, bukan versi duplikat di
  pack tiktok): label nama/data bergaya lower-third, render lokal — untuk
  segmen pendukung sesekali; di dalam video Wealthnest label tetap tunduk
  zona aman dan anti-anotasi produksi (label adalah bagian cerita, bukan
  catatan produksi).
- **javascript-animation**: teknik render JS/Canvas dan dua pemeriksaan
  QC-nya yang layak dirujuk — `asset-audit` (inventaris aset yang benar-benar
  terpakai) dan `layout-check` (pemeriksaan tata letak terprogram) sebagai
  pelengkap QC stills kita. Skill `soundtrack` TIDAK diambil (musik
  generatif via API melawan musik latar terkunci); hanya prinsip
  sinkronisasi ketukannya yang dirujuk.
- **map-animation** (prioritas rendah): teknik peta Remotion/SVG untuk slide
  pendukung sesekali (sebaran wilayah, lokasi). Bukan pola baku Wealthnest.

## 6. huashu-art-motion (doktrin + tata bahasa + gerbang)

- **Doktrin inti**: adegan yang digambar kode bergerak di dalam adegannya
  (lihat SKILL.md §2).
- **Tata bahasa grafik keuangan**: sumbu dulu, lalu data, label hanya satu
  hal — ini tata bahasa Jejak Tape dan primitif A2/C5 katalog.
- **Tata bahasa teks kinetik dan morph ala 3Blue1Brown**: kata penekanan
  sebagai peristiwa, dan bentuk yang bermetamorfosis antar konsep (B4).
- **Gerbang anti-PPT**: gerak di dalam adegan DIUKUR sebelum pengiriman;
  nyaris tanpa gerak = ditolak. Dilebur sebagai gerbang QC §8 peta / KIT.md
  §11 butir 16.
- **Metode bedah referensi**: memetakan animasi referensi menjadi potongan,
  kisi ketukan, dan peta panas gerak sebelum menirunya.
- Yang TIDAK diambil: mesin render Canvas/SVG via Playwright (stack kita
  Remotion; hanya tata bahasa, doktrin, dan metode QC yang pindah) dan 36
  gaya seninya yang di luar palet terminal.

## 7. LottieFiles motion-design (teori timing & prinsip)

- **Tabel durasi** (konteks UI, dipakai sebagai jangkar relatif, bukan angka
  mutlak video): mikro-feedback 80–120 ms; tombol/toggle 120–180 ms; ikon
  150–250 ms; kartu masuk/keluar 200–350 ms. Skala jarak: 50 px = 0,8×;
  100 px = 1,0×; 200 px = 1,3×; 300 px = 1,5×; 400 px = 1,6×; layar penuh
  1,8–2,0×.
- **Stagger**: mikro cascade 20–40 ms; standar 50–100 ms; dramatis
  100–200 ms; gelombang 30–60 ms.
- **Sifat bahan**: kaku (logam) durasi 1,2× overshoot 0%; elastis (karet)
  0,8× overshoot 15–25% — dipakai saat memilih parameter primitif (elemen
  data terasa kaku; elemen organik terasa elastis).
- **12 prinsip Disney** yang diadaptasi (anticipation, follow-through,
  squash & stretch, dsb.) adalah lapisan teori di belakang primitif B1–B3
  katalog; pemetaan emosi → gerak dipakai saat memilih primitif dari nada
  kalimatnya (tekanan → lambat dan berat; lega → ringan dan mengalir).
- **Pola ambient berkelanjutan** (napas, parallax) adalah fondasi teori
  `latar-dinamis.md`.
- Yang TIDAK diambil: contoh konteks UI-nya (tombol/modal) dan seluruh
  handoff Creator MCP (sudah dicabut dari salinan terpasang; tidak ikut
  fusi).

## 8. reanimate (metode belajar dari referensi)

- Alur: tangkap referensi frame demi frame → lacak posisi/ukuran/opasitas/
  transformasi per frame → ekstrak kurva easing → tulis tabel spesifikasi
  gerak → bangun tiruan di stack kita → verifikasi frame demi frame sampai
  timing cocok **±80 ms**.
- Pemakaian pertama yang direncanakan: membedah gerak ilustrasi referensi
  Unio agar angka gerak isi kita sejajar referensi, bukan sejajar kesan.
- `setup.sh`-nya (Bun/Playwright/Chromium/ffmpeg ±250 MB) TIDAK dijalankan
  oleh skill ini; baru dipasang saat pembedahan pertama benar-benar dimulai.

## 9. Tiga skrip verifikasi bersama iArt (pola QC, dari audit)

14 pack iArt berbagi tiga skrip verifikasi lokal yang bersih dan sejalan
dengan gerbang kita: probe spesifikasi MP4 hasil render (ffprobe),
contact-sheet frame untuk pemeriksaan sekilas, dan screenshot animasi pada
detik tertentu (Playwright). Polanya — bukan berkasnya — yang dilebur:
pemeriksaan hasil render selalu terprogram dan berbasis still pada detik
yang ditentukan, bukan menonton video penuh dan menilai dari ingatan.

## 10. Batch-2 (ekstraksi 2026-12-08, atas perintah Adryan sebelum produksi #12)

Audit: dokumen audit batch-2 internal 2026-12-08 (catatan produksi internal, tidak disertakan di repo).
Yang diambil, dan ke mana ia pergi:

- **video-shotcraft** (Apache-2.0, Vincent Wei) — kartu
  `chart-live-moves` menjadi primitif katalog **C7/C8/C9** (+ komponen
  kit `AliranOsiloskop`, `TitikBerkumpul`, `SumbuMeledak`); aturan
  **Q11, S5, S2, R4** dari `aesthetic-rules.md` menjadi gerbang QC
  KIT.md §11 butir 21–24; prinsip **R2** (kecepatan terbaca berasal dari
  akselerasi + metafora fisik, bukan kecepatan konstan; gerak linear
  konstan hanya untuk drift/arus yang memang konstan datanya) memperkuat
  C1/C2 dan dicatat di `kalibrasi-gerak.md` §2. TIDAK diambil: pola
  promosi penulis di badan skill sumbernya (anjuran menyebut akun
  penulis dan mengirim karya ke pameran penulis), sponsor ber-referral
  di README sumber, jalur penerbitan berbayar pihak ketiga, unduhan
  SFX dari perpustakaan luar (perpustakaan SFX kita terkunci), template
  film dan perkakas ekspor/editor sumber.
- **motionmaxxing** (Apache-2.0, Tejas Makwana) — HANYA lapisan angka
  `motion.md` §1–2 + nuansa penghitung `type.md` §8, menjadi
  `kalibrasi-gerak.md` (parafrase + atribusi). TIDAK diambil: runtime
  GSAP/HTML-nya, jalur suara/musik generatif berbayarnya, berkas
  selera penulisnya, dan daftar larangan "jangan pernah kirim" miliknya
  (beberapa justru kewajiban terkunci kita: strip branding dalam video
  dan struktur penutup).
- **gsap-skills** (MIT, GreenSock) — definisi ease kanonik + pola
  stagger `from` menjadi `padanan-ease.md`. Runtime dan API GSAP tidak
  diambil (stack kita Remotion murni).
- **sculta** — TIDAK ada ekstraksi (mesin CAD 3D GPL-3.0, di luar
  domain); klon stagingnya dihapus.
