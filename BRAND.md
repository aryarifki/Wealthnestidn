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
- **Caption C, Garis Tipis (SUBTITLE UTAMA, dipilih Adryan 2026-12-04):** subtitle resmi di dalam video; Space Grotesk 500 kapital berjarak huruf, krem, di tengah bawah, dengan garis progres emas per kalimat di atasnya. Teks subtitle selalu dari naskah, bukan token whisper.
- **Aturan storyboard penuh (ditetapkan Adryan 2026-12-04, dari diagram alurnya 2026-11-30):** sebelum produksi, setiap kalimat/beat WAJIB direncanakan visual dinamisnya dalam dokumen storyboard (langkah "7 prompt" pada diagram), dan gaya visual Wealthnest adalah ANIMASI DINAMIS yang menjelaskan isi, bukan gambar statis. Tidak boleh ada segmen berlatar kosong. Gambar hasil generate hanya referensi konsep bila diperlukan, bukan isi video.
- **Caption B, Pop per Kata:** varian penekanan, karaoke per kata mengikuti timing whisper; kata aktif emas dan membesar. Token sambung seperti "mu", "nya", "ku" wajib digabung ke kata sebelumnya. **Caption A, Pil Emas:** varian segmen tenang atau kutipan.
- **Header standar:** logo 80px sudut kiri atas + "WEALTHNEST IDN" Jakarta 800 emas, selalu tampil di luar adegan hook.

## Aturan Produksi

1. Tidak ada segmen panjang dengan latar kosong; setiap beat punya visual isi atau panel.
2. Caption tidak pernah menutupi subjek visual utama; area bawah frame disisakan untuk caption.
3. Adegan visual berjalan seirama kalimat yang sedang diucapkan (pemetaan per kalimat dari timing caption).
4. Sebelum render final: cek still di tiap pergantian adegan. Sebelum unggah: dengarkan dan ASR-cek narasi.
5. Konten edukasi, bukan rekomendasi. Topik sensitif (utang, judi, kehilangan) dibahas dengan empati dan mekanisme, tanpa menghakimi.
