# Changelog

Riwayat perubahan sistem produksi Wealthnest IDN di repo ini. Entri ditulis
dari riwayat commit dan catatan produksi; tanggal adalah tanggal commit
atau tanggal produksi yang tercatat.

## 2026-12-09

- **Video #15 "Utang Negara"** — komposisi `VideoUtangNegara` + sampul
  `CoverUtangNegara`, props, storyboard, dan paket terbit. Produksi pertama
  yang dirender resmi lewat jalur paralel Kaggle 4 kernel (3.599 frame,
  ±7,5 menit ujung-ke-ujung), termasuk pelajaran concat-nya: audio wajib
  di-encode ulang satu kali saat penggabungan chunk.
- **Video #14 "Pasar Bukan Meja Judi"** — komposisi `VideoJudi` + sampul
  `CoverJudi`, props, paket pra-produksi Gemini, paket terbit, dan caption
  per platform di `content/terbit-14/`. Paket produksi pertama yang lahir
  dari skill Gemini `wealthnestidn`.
- **Jalur render Kaggle digeneralisasi** ke `render/kaggle/`: notebook
  shard, templat metadata dataset/kernel, skrip polling (pencocokan status
  `COMPLETE` yang benar), orkestrator 4 shard, dan README yang menyatakan
  jujur hasil Kaggle setara visual (SSIM ±0,999) tetapi tidak bit-identik;
  render lokal tetap jalur bawaan.
- **Dua skill pengatur masuk repo** di `skills/`: `wealthnest-script-audit`
  (pra-produksi) dan `wealthnest-dynamic-illustration` (gerak kedua
  format), dengan rujukan jalur lokal diganti rujukan relatif repo.
- **Paket skill Gemini** `wealthnestidn` masuk repo di `gemini-skill/`
  lengkap dengan panduan pasang ulang.
- **Skrip VO API produksi** masuk `voice/`: `tts_api_penuh.py` dan
  `tts_api_batch.py` (digeneralisasi: kunci dari variabel lingkungan/berkas
  lokal gitignore, tanpa nilai kunci), plus `voice/README-TTS-API.md`.
- **README** dilengkapi panduan reproduksi ujung-ke-ujung untuk orang yang
  baru meng-clone repo, dan CHANGELOG ini dibuat.
- `video/chunk-manifest.tsv`: tanggal terbit `render-chunks-bbca-v2`
  (2026-12-09) dan baris baru `render-chunks-utang-negara`.

## 2026-12-08

- **Aturan BRAND #15 dan #16**: penyebutan "Broker Tape" wajib dengan
  pengucapan TTS `broker tep` + gerbang verifikasi ASR; identitas emiten
  di video berupa logo resmi dominan dengan kode saham kecil, dan sampul
  tanpa kode saham (logo + nama perusahaan, dengan pengecualian logo-saja
  berkriteria ganda).
- **KIT gerbang 25**: sapuan integritas teks interval ≤0,25 detik atas
  seluruh video; satu glif terpotong/tertutup di frame mana pun, termasuk
  transisi, adalah kegagalan total.
- **Kit ilustrasi dinamis fusi** (`video/src/kit/dinamis.tsx`, KIT §6e dan
  gerbang 16–25) dari skill `wealthnest-dynamic-illustration`.
- **Video #12 "Menabung"** dan **video #13 "BBCA"** (termasuk sampul
  CoverBBCA v3 hasil amendemen aturan thumbnail).
- **Toolchain: Remotion 4.0.549** seragam; **HyperFrames dicabut** dari
  dependensi dan contohnya.

## 2026-12-06

- Pembaruan sistem produksi besar: palet Terminal terpadu + tata letak
  seragam, kit komponen Format 1 dan keluarga `IlustrasiProgram`, aturan
  BRAND #10–#12 (jalur kit, mute comprehension, gerbang anti-cacat visual
  termasuk larangan anotasi produksi di layar), diagram perbandingan skala
  terpadu, manifest siklus hidup chunk, README bahasa Inggris.
- Video #6 FUTR dan video #7 (opini Format 2) masuk repo.
- Standar kinetik Format 2 terukur dikunci (pilot v1–v4).

## 2026-12-05

- Video #4 BREN dan aturan pendampingnya (dua mode, logo hitam-putih,
  caption per chunk, aturan gerak dinamis, set maskot 2D resmi).
- Video #5 Ponzi: produksi Format 2 v1–v4, sampul, aturan Format 2 + Zona
  Aman.

## 2026-12-04

- Pipeline produksi lengkap pertama masuk repo: suara Gemini/Luna + QC,
  caption whisper.cpp, Remotion, perkakas FFmpeg/yt-dlp.
- **BRAND v2 dikunci**: maskot profesor, komponen data, transisi khas,
  sampul v2, penutup CTA; sistem cover (template CoverA dan CoverC);
  caption karaoke kata-per-kata; palet pastel terminal; perpustakaan 11
  efek suara sintesis + musik latar.
- Video #1 Panic Selling, #2 Disposition Effect (produksi BRAND v2 penuh
  pertama), dan #3 POLA (termasuk segmen Jejak Tape) masuk repo.

## 2026-11-30

- Commit awal repo (LICENSE dan kerangka awal).
