# BRAND.md — Wealthnest IDN

Dokumen identitas produksi kanal. Semua video mengikuti dokumen ini.
Disahkan Adryan pada 2026-12-04 lewat Brand Lab Ronde 1 dan Ronde 2 (15 sampel, semuanya Keep).

## Identitas

- **Logo:** huruf W jangka-penggaris emas dengan infinity di tengah, di atas hitam (`video/public/logo.webp`).
- **Warna:** Emerald `#0b3d2e`, Emerald Gelap `#05231b`, Emas `#e3b341`, Krem `#f5efe0`, Merah Panik `#e05d4f`, Hijau Naik `#3fae6a`.
- **Font:** Plus Jakarta Sans (utama, hook bersih dan caption), Archivo Black (hook keras dan angka besar), Playfair Display (nuansa reflektif/sinematik), Space Grotesk (caption minimal).
- **Suara:** Gemini TTS preset **Charon** (model `gemini-2.5-flash-preview-tts` bila memakai style prompt; buka hasil render selalu dicek ASR sebelum dipakai). Angka dalam naskah selalu dieja.

## Kosakata Visual Isi (lapisan utama)

Setiap beat narasi digambarkan oleh adegan animasi, bukan teks diam di latar kosong.

| Visual | Komponen | Dipakai untuk beat |
|---|---|---|
| Candlestick amblas + nilai portofolio merosot | `VisualJatuh` | harga turun, crash, portofolio berdarah |
| Panel aplikasi trading + jari menekan JUAL | `VisualJual` | keputusan impulsif, tombol jual, aksi di ponsel |
| Jantung + garis ECG melonjak ke PANIK | `VisualOtak` | emosi, stres, rasa sakit karena rugi |
| Figur investor menular panik ke pintu JUAL SEMUA | `VisualKawanan` | herding, FOMO, semua ikut menjual/membeli |
| Timer 3 menit vs kalender 3 bulan robek | `VisualKalender` | kontras waktu: keputusan sesaat vs hasil lama |

## Elemen Pendukung

- **Panel Angka** (`ElemenAngka`): statistik satu angka besar. Ukuran huruf wajib muat frame (perbaikan dari sampel: jangan sampai terpotong tepi).
- **Grafik Garis** (`ElemenGrafik`): tren abstrak yang digambar bergerak. Untuk harga saham sungguhan, utamakan `VisualJatuh`.
- **Panel Liquid Glass** (`ElemenKaca`): kalimat kunci atau temuan riset, satu panel per segmen penting.
- **Transisi Geser Emas** (`TransisiGeser`): perpindahan bab utama, sapuan emas layar penuh.

## Lapisan Teks

- **Hook A, Rapi Jakarta (UTAMA, dipilih Adryan 2026-12-04):** hook pembuka semua video; Jakarta 800 krem rata kiri di latar emerald polos, batang emas tumbuh di atas teks. **Hook B, Kinetik Archivo:** varian untuk pembuka yang lebih keras, kata muncul satu per satu, kata kunci terakhir emas. **Hook C, Serif Sinematik:** topik reflektif dan penutup.
- **Caption Karaoke Kata-per-Kata (SUBTITLE UTAMA sejak 2026-12-04 17:18, koreksi Adryan):** meniru gaya caption video TikTok @aimasukptn yang ditunjuk Adryan dengan benar: SATU kata tampil bergantian tersinkron dengan suara (bukan satu kalimat penuh, yang memakan ruang visual), pill gelap membulat seukuran kata (rgba(30,26,23,0.88)), font Baloo 800 krem hangat, kata kunci berwarna amber #FFC24D, pop spring per kata. Timing dari props.words (teks naskah + timing whisper). Caption C dan caption pill satu-kalimat sama-sama pensiun. Label teks di dalam visual dilarang: semua teks penjelasan adalah tugas caption.
- **Palet Pastel Terminal (berlaku sejak 2026-12-04 sore, menggantikan emerald gelap):** mengikuti token mode terang terminal.avenia.my.id: latar krem #F9EDE1, panel putih/#F3E7DB/#EDDFD3, teks tinta #1E1A17, sekunder #4E453F, primary cokelat #8C5000, container peach #FFDCC2, amber #FFC24D, positif #166534, negatif #991B1B (di video dipakai #C62828/#2E7D32 untuk bentuk besar). Logo hitam-emas tetap sebagai jangkar header.
- **Aturan storyboard penuh (ditetapkan Adryan 2026-12-04, dari diagram alurnya 2026-11-30):** sebelum produksi, setiap kalimat/beat WAJIB direncanakan visual dinamisnya dalam dokumen storyboard (langkah "7 prompt" pada diagram), dan gaya visual Wealthnest adalah ANIMASI DINAMIS yang menjelaskan isi, bukan gambar statis. Tidak boleh ada segmen berlatar kosong. Gambar hasil generate hanya referensi konsep bila diperlukan, bukan isi video.
- **Caption B, Pop per Kata:** varian penekanan, karaoke per kata mengikuti timing whisper; kata aktif emas dan membesar. Token sambung seperti "mu", "nya", "ku" wajib digabung ke kata sebelumnya. **Caption A, Pil Emas:** varian segmen tenang atau kutipan.
- **Header standar:** logo 80px sudut kiri atas + "WEALTHNEST IDN" Jakarta 800 emas, selalu tampil di luar adegan hook.

## Sampul / Thumbnail (dikunci 2026-12-04, pilihan Adryan: Cover A dan Cover C)

Setiap video WAJIB punya sampul rancangan sebelum diunggah; sampul otomatis platform tidak dipakai. Kanvas 1080x1920, palet Pastel Terminal, kepala logo + nama kanal di atas, pil "SERI PSIKOLOGI UANG" di bawah. Komponen: `video/src/CoverLab.tsx`.

- **Template A "Tanya Raksasa" (utama):** judul video sebagai teks sampul, satu kata kunci diperbesar dan diwarnai merah (#C62828), satu elemen visual isi di bawahnya (mis. grafik lilin jatuh). Dipakai untuk judul berbentuk pertanyaan atau pernyataan judul.
- **Template C "Angka Kontras" (alternatif):** dua angka atau frasa kontras ditumpuk (Archivo Black, satu baris per frasa), kata hasil akhir dicoret merah bila konsepnya menuntut. Dipakai untuk topik berbingkai angka atau perbandingan waktu/skala. Dilarang menumpuk garis grafik di atas coretan.
- Teks sampul maksimal ±7 kata, harus terbaca pada ukuran grid ponsel. Satu elemen visual dominan, tanpa teks penjelasan kecil.
- Penerapan per platform: Instagram sampul diunggah sebagai cover saat publish; YouTube Shorts sampul dipilih dari bingkai video lewat aplikasi (pastikan bingkai hook kuat; untuk video panjang gunakan varian 1280x720 dari template yang sama); TikTok sampul dipilih dari bingkai video di aplikasi saat posting; Facebook mengikuti pilihan otomatis dari bingkai awal, jadi bingkai 0-1 detik video harus layak sampul.
- Cover B "Tombol JUAL" di-drop oleh Adryan 2026-12-04; komponennya tetap di repo sebagai referensi, bukan template aktif.

## Aturan Produksi

1. Tidak ada segmen panjang dengan latar kosong; setiap beat punya visual isi atau panel.
2. Caption tidak pernah menutupi subjek visual utama; area bawah frame disisakan untuk caption.
3. Adegan visual berjalan seirama kalimat yang sedang diucapkan (pemetaan per kalimat dari timing caption).
4. Sebelum render final: cek still di tiap pergantian adegan. Sebelum unggah: dengarkan dan ASR-cek narasi.
5. Konten edukasi, bukan rekomendasi. Topik sensitif (utang, judi, kehilangan) dibahas dengan empati dan mekanisme, tanpa menghakimi.
6. Sampul rancangan (Template A atau C) dibuat dan diperiksa still-nya sebelum unggah ke platform mana pun; tahap ini setara wajibnya dengan cek narasi.
