# Referensi Gaya Kinetik — Bedah Reel @unio.hq "Pelajaran Warren Buffett"

Dokumen target desain Format 2 Kinetik. Disusun 2026-12-05 dari bedah frame per detik
(85 frame, `content/ref-unio-frames/s001–s085.png`) + burst frame di sekitar transisi
(`content/ref-unio-frames/burst/`) pada berkas sumber 85,08 detik, 1080×1920, 30 fps.
Narasi acuan: 14 kalimat dalam 85 detik (±6 detik per kalimat).

## (a) Grid tata letak — hasil ukur piksel

Pengukuran kotak pembatas piksel tinta (header dikecualikan) pada 19 frame kunci:

| Adegan | Tepi atas konten | Tepi bawah | Titik berat vertikal |
|---|---|---|---|
| Hook "ORANG…" (t=1) | 14,0% | 83,0% | 41,6% |
| Hook "MEMBANGUN" (t=4) | 14,0% | 85,5% | 64,3% |
| Lingkaran "ASURANSI." (t=6) | 14,0% | 73,9% | 50,1% |
| Nama + potret (t=8) | 15,7% | 83,0% | 50,6% |
| "SEMUA ORANG" (t=13) | 19,5% | 82,3% | 61,5% |
| "CERITA BESARNYA" (t=16) | 18,8% | 82,2% | 50,2% |
| Kartu tahun 1965 (t=20) | 23,9% | 50,4% | 39,1% |
| Foto pabrik (t=21) | 16,8% | 67,4% | 37,6% |
| Dokumen polis (t=28) | 16,9% | 80,7% | 50,9% |
| "KENAPA ?" (t=33) | 17,2% | 76,0% | 34,9% |
| "SATU HAL" (t=35) | 19,1% | 47,0% | 30,9% |
| Gelas gelap (t=39, piksel terang) | 17,9% | 76,0% | 42,6% |
| "PELAJARAN" (t=62) | 14,1% | 57,3% | 42,2% |
| "ATURAN #1" (t=67) | 14,1% | 46,2% | 32,6% |
| Memorial gelap (t=78) | 19,1% | 61,1% | 41,0% |
| Gelembung CTA (t=82) | 24,5% | 50,3% | 34,9% |

Kesimpulan grid:

- Pita konten utama: **±14%–82%** tinggi frame. Tidak ada konten penting di 0–10%
  (khusus header mungil) maupun di bawah 85%.
- Blok teks utama pada adegan berbasis teks: tepi atas **14–24%**, tepi bawah **±45–57%**;
  titik berat keseluruhan komposisi berulang kali jatuh di **40–51%** — pita tengah layar.
- Elemen visual pendukung (tumpukan koin, gelas, foto, diagram) menempati **45–80%**,
  berpusat ±55–70%.
- Teks rata kiri (bukan tengah) dengan margin kiri konsisten ±5% lebar frame; kata sambung
  Playfair italic kecil disisipkan sejajar di dalam blok Anton.
- **Target desain kita (koreksi Adryan atas v1 yang terlalu tinggi):** blok teks utama
  berlabuh di pita tengah — tepi atas blok ±26–32%, pusat blok ±42–48% tinggi frame;
  elemen visual berpusat ±55–68%. Header kita: logo + strip sosial di tengah atas
  (0–9%), menggantikan header referensi.

## (b) Katalog animasi teks masuk/keluar (dengan cap waktu)

Masuk:

1. **Bangun per kata mengikuti urutan narasi** — teknik dominan di semua segmen;
   kata Anton dan kata sambung italic muncul satu-satu tepat pada kata yang diucapkan.
2. **Geser naik + blur hilang** (rise + deblur) — masuk standar kata/frasa (mis. t=34 "ADA"
   tertangkap ber-blur gerak horizontal; t=63 "DUA" ber-blur vertikal saat jatuh).
3. **Sapuan blok aksen di belakang kata kunci** — blok lime menyapu (wipe) lalu kata hitam
   tampil di atasnya: "SATU HAL" (t=35), "BERKSHIRE" (t=22), "$8,6 JUTA" (t=30),
   "KEHILANGAN UANG" (t=67), "SIAP" (t=75), "ngena" (t=83), "KOMEN" (t=84).
4. **Pop skala dengan overshoot** pada kata/angka penekanan: "?" raksasa (t=33),
   "FLOAT" terbentuk huruf demi huruf dengan blok aksen sebagai kursor (t=37).
5. **Angka menghitung naik (counter/odometer):** usia 17→96 (t=11–12), harga
   $0,8→$8,6 juta (t=30), float $20 juta→$160+ miliar dengan gulungan digit (t=52).
6. **Garis bawah menggambar** di bawah kata kunci ("ASURANSI." t=18; "1967" t=51).
7. **Stempel menghantam:** stempel miring "1967" mengecil keras ke dokumen (t=25);
   pola sama pada cap "SEKARAT" di foto (t=56).
8. **Lingkaran aksen membesar** di belakang kata wahyu + kurung sudut menggambar
   di empat sisi ("ASURANSI." t=6).
9. **Geser dari bawah dengan fade gradien** untuk foto potret (t=7–8); foto kartu
   miring masuk dengan kurung sudut + keterangan kredit (t=21).
10. **Dokumen terbangun baris demi baris:** formulir polis terisi sekuensial
    ("AS SCHEDULED", "TWELVE (12) MONTHS", "PAID IN ADVANCE", t=25–27).
11. **Diagram menggambar diri:** gelas tergambar, koin jatuh masuk, permukaan cairan
    naik lintas kalimat, panah garis waktu menggambar kiri→kanan dengan label ujung
    (t=38–44); pipa cabang menggambar ke ikon investasi (t=45–46); sumbu grafik
    menggambar lalu batang raksasa tumbuh (t=49–53); roda gigi berputar masuk dan
    batang bergerigi naik mengangkat foto (t=55–59); panah kurung melingkar kembali
    dari Aturan #2 ke #1 (t=70); coretan grafik garis menggambar sendiri (t=73).
12. **Kartu bab:** header kecil ber-hairline "06 · DUA ATURAN" + judul seri (t=60).

Keluar / transisi antar segmen:

- **Blur-wipe:** blok teks ber-blur + bergeser lalu diganti blok berikut (paling sering).
- **Sapuan diagonal aksen** menutup layar (t=1–2).
- **Potong keras ke gelap** untuk segmen konsep (t=37,4 — satu dari hanya 3 potong keras
  yang terdeteksi pemindai adegan; dua lainnya t=46,4 bujur aksen → grafik dan
  t=59,2 → kartu bab).
- **Foto meluncur naik dari bawah** lalu menggelap oleh lapisan badai/hujan (t=74–77).
- Elemen kecil (ticker, ikon) keluar dengan geser turun/memudar.

## (c) Inventaris elemen visual per segmen

- **0–6 dtk (Hook):** teks bangun per kata; tumpukan koin tumbuh tumpuk demi tumpuk;
  satu koin berputar jatuh (t=3); bola dunia kecil; bendera mungil tertancap di tumpukan
  tertinggi (t=4); sapuan diagonal lime; lingkaran lime + kurung sudut.
- **6–18 dtk (Tokoh):** foto B&W Buffett dua perlakuan (potret bergradien bawah dengan
  panel lime di belakang; potret memorial vignette di akhir), kredit foto mungil di bawah
  foto ("Foto: USA International Trade Administration / Wikimedia Commons, Public domain"),
  angka usia menghitung, strip ticker hitam miring berjalan di dasar frame
  (BANK ▲1,1% · RITEL ▲0,7% · OBLIGASI · DIVIDEN ▲0,9% · ASURANSI ▲2,4% · ENERGI),
  ikon mahkota garis di atas "RAJA".
- **18–32 dtk (Cerita):** kartu tahun berbingkai "1965"; foto pabrik tekstil B&W miring
  dengan kurung sudut + kredit; dokumen polis properti + stempel 1967; label harga
  blok lime menghitung.
- **32–46 dtk (Konsep, GELAP):** tanda tanya lime raksasa; gelas ukur kaca dengan cairan
  lime yang naik; koin jatuh berlabel panah penunjuk ("PREMI MASUK"); garis waktu
  SEKARANG — masa tunggu — KLAIM NANTI; kata FLOAT muncul di dalam cairan; pipa cabang
  ke tiga ikon chip (grafik naik, gedung, pabrik) berlabel "DIINVESTASIKAN".
- **46–59 dtk (Data):** bujur lime wipe; grafik batang dua batang (kecil vs raksasa)
  dengan angka odometer; roda gigi logam + lime berputar; batang bergerigi menaikkan
  foto pabrik bercap "SEKARAT"; panah zig-zag naik menggambar.
- **59–77 dtk (Pelajaran):** kartu header bab; dua kartu aturan dengan kutipan Inggris
  mungil miring di sampingnya; coretan grafik menurun; foto rumah B&W meluncur naik
  lalu tertutup gelap badai.
- **77–85 dtk (Penutup):** memorial gelap — potret fade-in vignette, "Selamat jalan,
  Warren Buffett" aksara sambung, hairline menggambar, tahun 1930–2026; lalu kartu CTA:
  gelembung komentar putih di atas cakram cahaya lime, teks terbangun per frasa,
  "TULIS di KOMEN" + emoji tangan menunjuk.
- **Tekstur permanen:** grain film halus + vignette radial di semua frame; watermark
  "UNIO @unio.hq" kecil di tengah atas; header bab mungil di segmen tertentu.

## (d) Pacing

- Peristiwa visual baru setiap **±0,5–1,5 detik**; hampir tidak ada frame statis
  lebih dari ±2 detik (pengecualian: memorial ±3 detik, memang disengaja senyap).
- Setiap kalimat narasi (±6 detik) memuat **2–5 peristiwa mikro** (kata masuk,
  sorotan menyapu, ikon menggambar, angka menghitung).
- Hanya **3 potong keras** terdeteksi di 85 detik; sisanya transisi animasi
  (blur-wipe, sapuan, gambar-menggambar) — kontinuitas dijaga oleh elemen yang
  bertahan lintas kalimat (gelas, foto, strip ticker).

## Penyimpangan sadar pada produksi kita (perintah Adryan, bukan kelalaian)

1. **Nomor bab (01, 06…) DIHILANGKAN** — referensi memakainya, kita tidak.
2. **Branding di tengah atas:** logo Wealthnest + strip sosial (opacity 0,4) di tengah
  atas, menggantikan watermark tengah-atas referensi; logo kanan atas v1 dihapus.
3. **Palet Wealthnest, bukan lime:** terang = kertas #F7F5EF, tinta #173F35, aksen amber
  #F5A623, sekunder sage #DCE8DC; gelap = zamrud #05231B, panel #0B3D2E, aksen emas
  #E3B341, teks krem #F7EBD7.
4. Blok teks diturunkan ke pita tengah sesuai pengukuran di atas (v1 terlalu tinggi).
