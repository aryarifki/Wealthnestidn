# Bedah Video 90 Detik — "BBRI Untung Rp56 Triliun, Kok Sahamnya Turun -51%?" (Saham dari Nol)

Dokumen STUDI dengan metode yang sama persis dengan bedah referensi Format 2
(`referensi-gaya-kinetik-unio.md` + `spesifikasi-gerak-format2-unio.md`):
pengukuran dulu, tafsir kemudian, lalu perbandingan butir per butir terhadap
aturan Format 1 di `BRAND.md` dan `video/KIT.md`. Dokumen ini TIDAK mengubah
aturan apa pun; bagian terakhir hanya mencatat kandidat adopsi.

## Identitas & metode

- **Video:** "BBRI Untung Rp56 Triliun, Kok Sahamnya Turun -51%?"
  (https://youtu.be/0CXeth9hl8E), kanal **Saham dari Nol**.
- **Format berkas:** 1920×1080 (16:9 mendatar), 30 fps, durasi penuh
  **1.485 dtk (24:45)**; diunggah 2026-10-10; ±126.670 tayangan saat unduhan.
  Ini video PANJANG mendatar, bukan Shorts vertikal — semua persen tinggi
  di bawah adalah persen terhadap tinggi frame 1080 px.
- **Yang dianalisis HANYA 00:00–01:30** (ASR dijalankan 0–100 dtk untuk
  konteks batas kalimat terakhir).
- **Sumber analisis:** potongan `segmen-90.mp4` (yt-dlp `--download-sections`,
  re-encode ffmpeg ±1,0 Mbps; metrik piksel bersifat representatif, bukan
  bit-exact) + trek audio penuh `audio-full.m4a` untuk ASR dan pengukuran
  level. Berkas utuh `sumber.mp4` (600.542.340 byte, terverifikasi
  1.485,3 dtk) tersimpan di folder yang sama: `content/ref-analisis-90/`.
  Catatan jujur: aliran audio di dalam `segmen-90.mp4` hanya 10,9 dtk
  (cacat potongan HLS), karena itu ASR memakai trek audio penuh.
- **Ekstraksi:** 360 frame @4 fps untuk metrik perubahan + 100 frame @1 fps
  (`frame/s001–s100.png`) + 54 frame burst 30 fps di 6 jendela transisi
  (`burst/`), semua di `content/ref-analisis-90/`.
- **Metrik perubahan:** identik dengan bedah Unio — masker tinta = deviasi
  terhadap latar lokal (Gaussian blur) di atas ambang; perubahan = fraksi
  piksel masker yang berubah per sampel 0,25 dtk. Karena video ini berisi
  ilustrasi berwarna (bukan latar polos), ditambah metrik pendamping
  perubahan piksel mentah (mean abs diff).
- **ASR:** faster-whisper model base, bahasa id, timestamp kata; batas
  kalimat ±0,5 dtk.

## Tabel per beat (kalimat narasi ASR)

| # | Waktu (dtk) | Narasi (ringkas, ejaan ASR dirapikan) | Perangkat visual dominan |
|---|---|---|---|
| 0 | 0,00–2,80 | (sting logo, tanpa narasi) | Logo "SAHAM DARI NOL" putih di atas hitam; huruf masuk berurutan/bergeser (frame t=0 menangkap huruf terpotong di tengah animasi), lalu hitam sesaat. |
| 1 | 2,80–9,54 | "Gue mau kasih tau lu cerita tentang 2 saham, lu tebak ya mana yang harganya naik." | Adegan ruang galeri harfiah; presenter avatar besar di kanan; balon bicara hijau "Gue kasih lo 2 saham."; kartu misteri A/B naik dari bawah (t≈7) + banner amber miring "Tebak: mana yang naik?" |
| 2 | 10,06–21,76 | "Saham A, perusahaannya untung 56 triliun setahun. 56 triliun, bersih, udah dipotong gaji karyawan dan udah dipotong pajak." | Latar infografis nyaris putih; kartu A terbangun baris per baris: header → "Perusahaannya untung" → angka pahlawan "Rp56 T" di blok hijau → "setahun." → stempel miring "BERSIH" → 2 baris potongan berikon. Kartu B = placeholder putus-putus "B?". Sitiran sumber tampil di tepi bawah. |
| 3 | 22,40–32,80 | "Saham B, perusahaannya rugi, penjualannya anjlok 73%, dari 69 miliar tinggal 18 miliar." | Kartu B terisi simetris: "RUGI" di blok merah, "Penjualan anjlok −73%", batang amber menyusut Rp39 M → Rp18 M, baris "dari Rp69 miliar → tinggal Rp18 miliar". |
| 4 | 33,44–36,36 | "Udah bisa nebak mana yang harga sahamnya naik?" | Banner amber "Udah nebak?" pop di atas kedua kartu mapan. |
| 5 | 37,12–45,44 | "Saham A, harganya turun separuh, dari 6.400 sekarang 3.220." | Grafik harga A layar penuh (data Yahoo Finance, disitir); judul banner "SAHAM A harganya turun separuh"; label "Rp6.400" di titik puncak bertitik amber. |
| 6 | 46,10–49,96 | "Saham B, harganya naik 20 kali lipat." | Grafik B: sumbu lebih dulu, judul terbangun kata per kata ("…naik 20" sebelum "kali lipat" tiba); banteng maskot pasar menaiki roket di titik awal garis. |
| 7 | 50,45–57,86 | "Dari 366 rupiah, sempat menyentuh 7.400 dalam 9 bulan doang." | Garis grafik MENGGAMBAR mengikuti banteng-beroket yang menunggangi ujung garis; "20×" hijau raksasa pop; label "Rp366" dan "Rp7.400" menempel di ujung-ujung garis. |
| 8 | 58,78–66,64 | "Saham A itu BBRI, Bank Rakyat Indonesia. Saham B itu ALKA, Alakasa Industrindo." | Transisi iris lingkaran membawa kartu A/B menyeberang ke adegan meja; kartu berbalik membuka identitas: logo asli BBRI dan ALKA (berkas logo sungguhan), chip "untung Rp56 T"/"rugi", spanduk "harga −51%" dan "harga 20×". |
| 9 | 67,24–71,78 | "Mungkin lu baru denger namanya hari ini. Sama, gue juga!" | Presenter kembali di kanan (lebih kecil, bergaris tepi putih gaya stiker), tertawa, balon "Sama, gue juga!" — beat empati/relasi. |
| 10 | 73,04–77,46 | "Nah, wajar kalau misalnya lu kesel dengan perbandingan ini." | Adegan kantor malam (geser dorong masuk); presenter berekspresi marah (dahi merah); banner "Wajar kalau kesel." |
| 11 | 77,46–82,72 | "Kita diajarin dari kecil: kerja yang bener, nanti akan dapat hasilnya." | Pil putih berpanah terbangun: "Kerja yang bener → dapet **hasil.**" (kata kunci hijau). |
| 12 | 83,24–85,72 | "Perusahaan yang untung, harusnya dihargai." | Pil kedua: "Untung → **dihargai.**" |
| 13 | 86,32–90,66 | "Terus kenapa yang untung malah turun, dan yang rugi malah terbang?" | Banner merah "Untung → TURUN?"; beruang pasar masuk dari bawah dengan balon tanya "Berarti saham itu judi dong, Bang?"; presenter berubah sendu (mata berair). Kalimat berlanjut melewati 90 dtk. |

Struktur segmen: sting (2,8 dtk) → hook kuis (K1) → bukti kartu (K2–K4) →
bukti grafik (K5–K7) → ungkap identitas (K8–K9) → empati & pertanyaan
menggantung (K10–K13). 13 kalimat / 90 dtk ≈ **1 kalimat per 6,9 dtk**;
6 pergantian adegan.

## Angka global terukur

### (a) Tata bahasa visual & hierarki gambar–teks

- Pembawa frame adalah **animasi vektor datar 2D penuh**: nol footage,
  nol foto, nol panel hasil generate. Tiga lapis hierarki yang konsisten:
  (1) **adegan ilustrasi tempat harfiah** sebagai panggung (galeri, meja,
  kantor), (2) **kartu infografis & grafik data** sebagai pembawa fakta,
  (3) **tipografi yang selalu menempel pada wadah** — kartu, banner miring,
  balon bicara, label blok. Teks TIDAK pernah berdiri sendiri sebagai
  panggung kinetik; ia selalu punya wadah fisik di dalam dunia gambar.
- Di adegan infografis (K2–K7, ±47 dari 90 dtk) panggung tempat menghilang
  dan kartu/grafik mengambil seluruh frame — di sinilah kemiripan fungsi
  dengan motion graphics murni paling kuat.

### (b) Perlakuan latar per adegan

| Adegan | Latar | Karakter |
|---|---|---|
| Sting | Hitam polos | Kontras penuh untuk logo putih |
| Galeri (K1) | Krem `#ECE5BE`, dinding berpanel + jendela biru muda `#DAEFFC`, 4 lukisan bull/bear berbingkai | Tempat harfiah terang, tenang |
| Infografis (K2–K7) | Nyaris putih `#FAFCFC` + motif garis grafik & busur abu-abu sangat samar (opak ±5–8%) | "Kertas grafik" — pola abstrak samar ADA, tetapi tunduk pada ilustrasi kartu |
| Meja ungkap (K8–K9) | Dinding panel vertikal hijau keabu-abuan (`#536969` keluarga), meja, tempat pensil, daun | Tempat harfiah medium-gelap |
| Kantor (K10–K13) | Biru-hijau malam, jendela kota, lampu gantung, meja kerja | Tempat harfiah gelap, penanda emosi (kesel) lewat cahaya |

Tidak ada satu pun latar pola abstrak murni ala pustaka bg-abstrak;
bahkan latar "kertas" infografis tetap menyiratkan ruang grafik.

### (c) Tipografi — peran & tinggi tinta terukur (@1080)

| Peran | Contoh | Tinta | %H |
|---|---|---|---|
| Huruf misteri kartu | "A" / "B" (amber di kartu gelap) | 194 px | **18,0%** |
| Angka ledakan | "20×" hijau | 163 px | **15,1%** |
| Angka pahlawan kartu | "Rp56 T" putih di blok hijau | 110 px | **10,2%** |
| Label harga grafik | "Rp7.400" / "Rp6.400" putih di blok hijau | 110–120 px | **10,2–11,1%** |
| Kata vonis blok | "RUGI" putih di blok merah | 92 px | **8,5%** |
| Banner miring | "Tebak: mana yang naik?" | 80 px | **7,4%** |
| Judul grafik | "harganya turun" (tinta gelap) | 58 px | **5,4%** |
| Teks balon bicara | per baris (2 baris = 132 px termasuk jarak) | ±55 px | **±5,1%** |
| Header kartu | "SAHAM A" | 48 px | **4,4%** |
| Baris isi kartu | "Perusahaannya untung", baris potongan | 46–56 px | **4,3–5,2%** |
| Sitiran sumber | baris tepi bawah | 20 px | **1,9%** |

- Karakter font: SATU keluarga sans ekstra-bold geometris bundar
  (karakter sekeluarga Baloo/Archivo Black) untuk SEMUA peran, dari
  pahlawan sampai isi. Tidak ada serif, tidak ada italic sambung,
  tidak ada tangga font campuran — hierarki murni dari ukuran & wadah warna.
- Perbandingan tangga: pahlawan video ini (10,2–18,0%H) berada di kelas
  yang sama dengan tangga Format 2 kita (PAHLAWAN 15,1–15,5%, BESAR
  9–12%), dicapai BUKAN oleh tipografi telanjang melainkan oleh
  huruf/angka di dalam wadah kartu/blok.

### (d) Sistem caption/subtitle

- **Tidak ada caption narasi terbakar dalam bentuk apa pun** — tidak ada
  pita bawah, tidak ada karaoke, tidak ada potongan kata.
- Penggantinya dua: (1) **balon bicara** presenter untuk kalimat pendek
  sosial (maks 2 baris, ±5,1%H/baris, putih di atas hijau `#0A9E16`,
  menempel pada karakter, bukan pada posisi tetap); (2) **teks isi kartu**
  yang merupakan parafrase kata-kunci narasi yang terbangun seirama
  kalimatnya — fungsi paham-bisu dipikul kartu, bukan caption.
  Konsekuensinya: transkrip verbatim tidak tampil, tetapi klaim, angka,
  dan kontras setiap kalimat terbaca tanpa suara.

### (e) Karakter

- **Presenter avatar manusia** (pria muda berkacamata, kaos berlogo kanal):
  tinggi ±75–80%H pada adegan pembuka (dominan, kanan frame), ±55%H pada
  adegan ungkap & kantor. Bukan maskot hewan dan BUKAN elemen kecil:
  ia pembawa sosial narasi. Ekspresi berganti mengikuti beat (senyum →
  tertawa → marah berdahi merah → sendu berair mata); pose tangan
  berganti (menunjuk, bertolak pinggang); pada adegan ungkap ia tampil
  bergaris tepi putih gaya stiker.
- **Karakter pasar sekunder:** banteng (bull) dan beruang (bear)
  bergaya sama, berkaos logo kanal. Banteng menaiki roket yang
  menunggangi ujung garis grafik B (penanda ujung yang bergerak);
  beruang masuk di K13 sebagai penanya naif ("Berarti saham itu judi
  dong, Bang?") — lawan bicara yang menyuarakan keberatan penonton.

### (f) Gerak — subjek vs kamera, masuk/keluar, transisi

- **Gerak subjek/elemen adalah satu-satunya mesin gerak:** kartu naik
  sambil miring lalu tegak, baris kartu terbangun satu per satu,
  stempel "BERSIH" menghantam miring, banner pop miring, batang menyusut
  mengikuti angka, garis grafik menggambar dengan penunggang roket,
  karakter berganti pose/ekspresi, presenter meluncur masuk.
- **Kamera terukur DATAR.** Uji penskalaan ulang pasangan frame
  (metode yang sama dengan bedah zoom Unio) pada 4 jendela tahan:
  grafik A t43→45 faktor terbaik 0,990; kartu t34→36: 1,005;
  kantor t87→89,5: 0,995; ungkap t63→65: 0,995 — semua ≈1,000 dalam
  batas derau; **tidak ada push-in sinematik sistematis** dan tidak ada
  zoom loop. (Faktor 0,990 pada grafik A searah dengan gambar garis
  yang masih berjalan, bukan gerak kamera yang terbukti.)
- **Transisi antar adegan besar: 4 terukur**, semuanya beranimasi,
  tidak ada potong keras telanjang yang dominan:
  (1) sting → galeri t≈2,75–3,0 (lonjakan raw 0,26–0,30);
  (2) galeri → infografis t≈10,25: panel putih latar baru **menyapu
  masuk dari kanan** sambil adegan lama bergeser/miring keluar
  (burst b_10.1_5);
  (3) grafik → ungkap t≈59,0: **iris lingkaran** membuka adegan meja,
  dan kartu A/B **ikut menyeberang** melewati transisi (kontinuitas
  objek; burst b_58.8_5);
  (4) ungkap → kantor t≈72,75: **geser dorong horizontal** (burst
  b_72.6_5). Pergantian grafik A→B terjadi di dalam keluarga latar
  putih yang sama sehingga tidak menghasilkan lonjakan mentah besar.

### (g) Kepadatan ritme

- Perubahan tinta >1,2% pada **58,9%** sampel 0,25 dtk (pembanding
  Unio: 78%); >0,4% pada **87,8%** (Unio: 94%). Median perubahan tinta
  per 10 dtk: 0,75–2,29% (terendah t10–20 saat kartu A mapan terbangun
  lambat; tertinggi t0–10 dan t80–90).
- **Jendela statis terpanjang 2,5 dtk** (t≈60,25, kartu BBRI mapan
  sementara narasi ungkap berjalan; metrik mentah: 3,0 dtk dari
  t≈59,75 termasuk ekor transisi). Di luar itu tidak ada jendela
  statis ≥1,5 dtk. Angka ini MELONGGAR dibanding standar ritme
  Format 2 (tanpa statis ≥1 dtk) — wajar untuk video panjang 16:9
  yang kalimatnya ±6,9 dtk, tetapi tercatat apa adanya.
- Peristiwa mikro datang dari pembangunan bertahap (kartu per baris,
  grafik per segmen garis), bukan dari bangun kata per kata: laju
  peristiwa efektif ±1 per 1–3 dtk di adegan kartu.

### (h) Palet warna (sampel piksel persis)

| Peran | Hex |
|---|---|
| Latar infografis | `#FAFCFC` |
| Krem dinding galeri | `#ECE5BE` |
| Hijau terang (header, blok angka, balon) | `#0A9E16` |
| Hijau label sekunder | `#1A8D3C` |
| Hijau tinta / badan kartu | `#11322E` |
| Merah (header B, blok RUGI, banner) | `#E6303D` |
| Amber (banner, huruf kartu, batang) | `#FBB431` |
| Abu hijau kantor | `#536969` keluarga |

Perbandingan numerik dengan Palet Terminal resmi: latar terang
Terminal `#F9EDE1` (krem hangat) vs `#FAFCFC` (putih dingin) — satu
keluarga terang-netral, beda suhu. Aksen Terminal `#8C5000` (cokelat)
**tidak punya padanan**: video ini memakai hijau terang `#0A9E16`
sebagai aksen utama dan amber `#FBB431` sebagai aksen sekunder.
Positif Terminal terang `#166534` berdekatan keluarga dengan
`#1A8D3C`; negatif Terminal `#991B1B` jauh lebih gelap dari `#E6303D`.
Kesimpulan: sistem warnanya berbeda struktur (hijau-dominan vs
cokelat-dominan), hanya peran positif/negatifnya yang sebidang.

### (i) Branding / watermark

- **Tidak ada watermark mengambang** dan tidak ada strip sosial di
  dalam 90 dtk ini. Branding hidup di tiga tempat: (1) **sting logo
  pembuka** 0–2,5 dtk (satu-satunya momen logo layar penuh);
  (2) **logo di kaos** presenter dan beruang — branding menempel pada
  karakter; (3) **tiga pil kecil persisten** (hitam, hijau, merah) di
  pojok kanan bawah adegan infografis/grafik pada ±0,96H — elemen
  dekoratif/legenda yang bertahan lintas adegan data.
- Tidak ada perlakuan opasitas 0,4; semua branding opak atau tidak ada.

### (j) Lapisan audio (sejauh terukur)

- Narasi manusia asli (bukan TTS), register percakapan "gue/lu",
  satu penutur + kesan dialog lewat balon karakter.
- **Bed musik terukur hadir:** RMS celah antar kalimat −36,9…−43,6 dBFS
  terhadap narasi aktif −18,2 dBFS — bed duduk ±20–25 dB di bawah
  narasi, bukan keheningan digital. Sting logo 0–2,8 dtk berjalan pada
  level penuh (−18,2 dBFS).
- Celah antar kalimat terukur: 0,49–1,26 dtk, rata-rata ±0,7 dtk;
  celah terpanjang & terkeras tepat sebelum adegan kantor
  (1,26 dtk, −19,8 dBFS) berisi transisi + reaksi; jendela transisi
  kantor menunjukkan puncak turun ke −20,3 dBFS lalu membengkak ke
  −6,1 dBFS dalam 1 dtk — pola khas whoosh/sting transisi.
- **Batas kejujuran:** SFX per gerakan (pop kartu, hantam stempel)
  TIDAK dapat diisolasi dari amplop karena narasi kontinu memenuhi
  ceiling −3,6 dBFS di semua jendela peristiwa yang diuji; yang
  terbukti hanya bed + sting transisi di atas.

## Tafsir (interpretasi, terpisah dari pengukuran)

1. Ini pada dasarnya **kelas/stage-play animasi**: dunia tempat yang
   konsisten (galeri → meja → kantor), presenter manusia sebagai guru,
   dan kartu sebagai "alat peraga" yang ia tunjukkan. Format 1 kita
   membuang dunia tempat dan menggantinya dengan latar pola + grafis;
   video ini melakukan kebalikannya — dunia tempat adalah identitasnya.
2. Fungsi paham-bisu dicapai dengan cara berbeda: bukan caption,
   melainkan **teks kata-kunci yang terbangun di dalam kartu** seirama
   narasi. Setiap kalimat punya padanan teks layar yang ringkas;
   yang hilang hanya kata-kata penghubung narasi.
3. Perangkat retensi utamanya adalah **struktur misteri**: identitas
   disembunyikan 58 dtk penuh (A/B), data diberikan dulu, rasa penasaran
   dipelihara oleh placeholder "B?" dan banner tanya, baru diungkap
   dengan logo asli. Grafik B memakai **penunggang penanda ujung**
   (banteng beroket) untuk mengubah "garis menggambar" menjadi
   perjalanan berkarakter.
4. Perlu dicatat: kanal ini adalah salah satu dari dua referensi yang
   BRAND.md sendiri sebut untuk Standar Gerak Format 1 ("Saham dari
   Nol di YouTube dan @galihry.id di TikTok"). Yang diwarisi aturan
   kita dari kanal ini adalah **bahasa gerak penjelas per beat** —
   dan pengukuran di atas menunjukkan warisan itu akurat — sedangkan
   bahasa panggungnya (tempat harfiah, presenter besar, tanpa caption)
   justru yang DITINGGALKAN oleh revisi Format 1 2026-12-06.

## Perbandingan butir per butir — temuan vs aturan Format 1

| # | Aturan Format 1 (BRAND.md/KIT.md) | Yang dilakukan video ini (bukti terukur) | Nilai |
|---|---|---|---|
| 1 | Latar gambar pola abstrak prosedural per adegan; adegan tempat harfiah DILARANG | Latar = tempat harfiah yang digambar (galeri krem, meja, kantor malam); satu-satunya pola samar adalah motif grafik ±5–8% di balik kartu | **Bertentangan** |
| 2 | Motion graphics terprogram membawa ±90–95% adegan | Fakta memang dibawa kartu/grafik terprogram (K2–K7 ±47 dtk murni infografis), tetapi panggung adegan sosialnya adalah ilustrasi tempat + presenter, bukan MG di atas latar abstrak | **Sebagian** |
| 3 | Panel Flow/Veo bukan panggung bawaan | Nol panel fotografis/AI; 100% vektor datar terprogram — semangat "tidak bergantung panel generate" sama | **Sejalan** |
| 4 | Maskot 2D kecil & selektif, hanya pada beat presenter/reaksi | Karakter presenter manusia BESAR (±55–80%H) dan nyaris selalu hadir di adegan sosial; gaya gambar 2D datarnya sebidang, ukuran & frekuensinya tidak | **Bertentangan** |
| 5 | Caption potongan 2–3 kata pada 72% tinggi frame, kata aktif berpil aksen | Tidak ada caption narasi sama sekali; diganti balon bicara menempel karakter (±5,1%H/baris) + teks kata-kunci di kartu | **Bertentangan** |
| 6 | Tata letak pita tengah (blok teks utama di tengah frame vertikal) | Konten 16:9 memakai seluruh bidang; kartu memang berpusat (±0,17–0,87H) tetapi banner, presenter, dan sitiran bebas memakai atas/bawah | **Sebagian** |
| 7 | Branding atas-tengah: strip sosial + handle opak 0,4, tanpa logo W | Tidak ada strip/handle mengambang; branding = sting pembuka + logo di kaos karakter + pil dekoratif pojok bawah | **Bertentangan** |
| 8 | Palet Terminal resmi (krem/cokelat) | Palet sendiri hijau-dominan: `#0A9E16`, `#11322E`, `#FBB431`, `#E6303D` di atas `#FAFCFC`; hanya peran positif/negatif yang sebidang keluarga | **Bertentangan** |
| 9 | Peraturan gerak dinamis: gerak subjek, kamera diam; zoom in/out mengulang pada panel diam DILARANG | Murni gerak subjek/elemen; kamera terukur datar (faktor 0,990–1,005 pada 4 jendela); nol zoom loop | **Sejalan** |
| 10 | Jeda hening ±0,5 dtk pada batas adegan di trek narasi | Celah antar kalimat terukur 0,49–1,26 dtk (rata-rata ±0,7), termasuk di batas adegan (0,92 dtk sebelum ungkap; 1,26 dtk sebelum kantor) | **Sejalan** |
| 11 | Bed musik-latar.wav di bawah narasi pada semua video | Bed musik terukur hadir ±20–25 dB di bawah narasi di semua celah | **Sejalan** |
| 12 | Setiap gerak wajib berbunyi (isyarat SFX per gerakan, termasuk counter) | Sting transisi terbukti (celah kantor turun lalu membengkak); SFX per gerakan tidak terisolasi di bawah narasi kontinu pada ceiling −3,6 dBFS | **Sebagian** (tak terverifikasi penuh) |

**Rekap: 4 sejalan, 3 sebagian, 5 bertentangan** dari 12 butir.
Polanya tegas: video ini **sejalan pada seluruh lapisan gerak & audio**
(peraturan gerak dinamis, jeda, bed, semangat non-panel) dan
**bertentangan pada seluruh lapisan panggung & identitas** (latar,
karakter, caption, branding, palet) — konsisten dengan posisi kanal
ini di BRAND.md sebagai referensi Standar Gerak, bukan referensi
panggung, Format 1.

## Kandidat adopsi (KANDIDAT SAJA — tidak ada aturan yang berubah)

Perangkat video ini yang TIDAK dimiliki Format 1 saat ini dan layak
dipertimbangkan Adryan suatu saat, tanpa mengubah apa pun sekarang:

1. **Balon bicara presenter** untuk beat dialog/reaksi: teks pendek
   menempel pada maskot (bukan pita caption), maks 2 baris, di atas
   blok warna aksen. Berbeda fungsi dari caption potongan — ia menandai
   "maskot berbicara", bukan menerjemahkan narasi.
2. **Penunggang penanda ujung garis**: karakter kecil yang menunggangi
   ujung garis saat KurvaHarga/Jejak Tape menggambar, memberi titik
   fokus bergerak dan wajah pada data (di sini: banteng beroket).
3. **Transisi iris lingkaran dengan objek persisten**: elemen kunci
   (kartu misteri) ikut menyeberang melewati transisi antar adegan,
   menjaga kontinuitas objek — kit saat ini hanya mengenal serah-terima
   blok dan keluar adegan.
4. **Struktur kartu misteri untuk video perbandingan**: identitas
   emiten disembunyikan di balik label A/B, data dibangun dulu,
   identitas + logo asli diungkap di beat ungkap. Perangkat retensi
   naratif, bukan perangkat visual.
5. **Sitiran sumber persisten selama adegan data** (selalu tampil di
   tepi bawah adegan, ±1,9%H) plus pil legenda warna persisten —
   Format 1 saat ini menampilkan sitiran sebagai bagian dari blok data.
6. **Sting logo huruf-berurutan 0–2,5 dtk** untuk video panjang 16:9:
   Format 1 tidak punya sting pembuka bermerek; identitas kini hanya
   strip atas yang senyap.
7. **Pil rantai sebab-akibat satu baris** ("Kerja yang bener → dapet
   hasil.") sebagai varian DaftarPeriksa untuk beat empati/logika:
   rantai "X → Y" yang terbangun pil per pil, kata hasil berwarna
   positif.

## Berkas bukti

Semua di `content/ref-analisis-90/`: `sumber.mp4` (video utuh),
`sumber.info.json` (metadata), `segmen-90.mp4` (potongan analisis),
`audio-full.m4a` (trek audio penuh), `frame/s001–s100.png` (1 fps),
`burst/` (30 fps di 6 jendela transisi). Skrip pengukuran dijalankan
dari `/tmp/analisis90/` (ukur.py, ukur2.py, ukur3.py, asr.py) dengan
hasil mentah `metrik.json` dan `asr.json` di folder yang sama.
