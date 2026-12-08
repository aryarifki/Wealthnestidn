# Spesifikasi Gerak Format 2 — Bedah Terukur Reel Referensi Unio

Dokumen spesifikasi numerik hasil pengukuran reel referensi Format 2
@unio.hq "Pelajaran Warren Buffett" (https://www.instagram.com/reel/DgeTlpPR_Y8/).
Disusun 2026-12-06 sebagai pendamping terukur dari studi kualitatif
`referensi-gaya-kinetik-unio.md`. Ini dokumen STUDI, bukan aturan produksi:
BRAND.md dan KIT.md tidak berubah oleh dokumen ini.

## Metode & sumber data

- Berkas video diperoleh utuh via yt-dlp (berhasil pada percobaan pertama,
  tanpa login): 1080×1920, 30 fps, 85,08 detik. Arsip lokal:
  `content/ref-unio-video.mp4`.
- Ekstraksi rapat: 340 frame @4 fps (seluruh durasi) + jendela 30 fps pada
  5 momen masuk terpilih + 15 frame "settled" resolusi penuh untuk ukur
  tinggi baris teks.
- Pengukuran piksel: masker tinta = deviasi warna terhadap latar lokal
  (Gaussian blur σ36) > 55, dibersihkan morfologis; pita baris = run baris
  tinta selebar > 140 px. Tinggi baris dilaporkan sebagai tinggi TINTA
  (ink height); untuk Anton, tinggi tinta huruf kapital ≈ 0,72 × fontSize.
- Batas kalimat narasi dari ASR whisper.cpp (model base, bahasa id) atas
  audio referensi: 29 segmen ≈ 14 kalimat. Ketelitian batas ±0,5 detik;
  timing per kata referensi TIDAK diukur (hanya level segmen).
- Perubahan antar frame (change) = fraksi piksel masker tinta yang berubah
  per sampel 0,25 detik; dipakai untuk peta ritme dan durasi tahan.

## Tabel per beat (kalimat narasi)

Kolom: jendela waktu · isi narasi · perangkat visual dominan · posisi/ukuran
terukur · masuk/keluar.

| # | Waktu (dtk) | Narasi (ringkas) | Perangkat & ukuran terukur |
|---|---|---|---|
| 1 | 0,00–2,24 | "Orang paling jago investasi di dunia," | Hook tipe murni, rata kiri x≈0,09W. Baris tinta: ORANG 112 px (5,8%H), JAGO 298 px (15,5%H), INVESTASI 172 px (9,0%H); "paling" italic ±58 px. Tumpukan koin tumbuh di 0,72–0,87H; satu koin berputar jatuh ±3 dtk. Masuk: bangun per kata secepat laju ASR; blok rampung ±2,2 dtk. |
| 2 | 2,24–5,72 | "ternyata membangun kerajaannya dari asuransi." | **Carry-over**: blok beat 1 MENYUSUT ke ±0,51× (tinta ORANG 112→56 px) dan mengabu (desaturasi) di 0,14–0,31H; baris pahlawan baru MEMBANGUN/KERAJAANNYA tinta 127–147 px (6,6–7,7%H) di bawahnya; bendera mungil tertancap di tumpukan koin tertinggi ±4 dtk. |
| 3 | 6,22–8,00 | "Namanya Warren Buffett." | Lingkaran aksen membesar dari kata (cakupan aksen memuncak 24% frame di t≈6) + kurung sudut menggambar; foto B&W Buffett meluncur naik dari bawah + fade gradien; panel aksen di belakang potret; kredit foto mungil di bawah foto. |
| 4 | 8,00–11,44 | "Beliau baru aja meninggal di usia 96 tahun." | Baris tinta 174/227/290 px (9,1/11,8/15,1%H); strip ticker hitam miring berjalan di 0,72–0,83H (BANK ▲1,1% · RITEL ▲0,7% · …); angka usia MENGHITUNG 17→96 di t≈11–12; ikon mahkota garis di atas "RAJA". |
| 5 | 11,44–14,04 | "Semua orang kenal dia sebagai raja saham," | Blok teks 0,19–0,47H, tinta ±530 px gabungan; ticker bertahan (elemen persisten lintas kalimat). |
| 6 | 14,04–17,92 | "tapi cerita besarnya justru dimulai dari bisnis asuransi." | Baris tinta 185–186 px (9,6%H); garis bawah MENGGAMBAR di bawah "ASURANSI." ±18 dtk (masuk beat berikut); kerapatan tinta memuncak 40% frame di t≈17–18 (frame terpadat seluruh reel). |
| 7 | 18,52–22,28 | "Tahun 1965, Buffett mengambil alih Berkshire Hathaway," | Kartu tahun berbingkai "1965" (blok 0,25–0,51H, tinta 486 px); "BERKSHIRE" disorot sapuan blok aksen ±22 dtk. |
| 8 | 22,28–24,16 | "pabrik tekstil yang lagi sekarat." | Foto pabrik B&W miring masuk dengan kurung sudut + kredit; dokumen polis mulai terbangun. |
| 9 | 24,16–27,16 | "2 tahun kemudian, dia beli perusahaan asuransi kecil" | Dokumen polis terisi BARIS DEMI BARIS (baris tinta stabil 124–139 px = teks dokumen ±7%H); stempel "1967" MENGHANTAM mengecil keras ke dokumen ±25 dtk. |
| 10 | 27,16–31,36 | "bernama National Indemnity, seharga 8,6 juta dolar." | Label harga blok aksen; harga MENGHITUNG $0,8→$8,6 juta ±30 dtk; cakupan aksen 4,7–4,8% frame. |
| 11 | 32,00–33,16 | "Kenapa asuransi?" | Tanda tanya aksen RAKSASA pop (blok 0,16–0,46H); pembangunan zona "KENAPA" terukur 1,67 dtk dari kosong ke rampung; overshoot tinggi elemen ×1,19. |
| 12 | 33,16–35,88 | "Karena ada satu hal yang Buffett suka banget." | "SATU HAL": blok aksen MENYAPU (wipe) lalu kata tampil di atasnya; baris tinta 96/219/74/206 px (5,0/11,4/3,9/10,7%H). Keluar: potong ke gelap. |
| 13 | 37,36–40,48 | "Nasabah bayar premi sekarang, klaimnya dibayar nanti." | ADEGAN GELAP (potong keras ±37,4; perubahan frame 0,75). Gelas ukur MENGGAMBAR diri; koin jatuh berlabel panah "PREMI MASUK"; kata FLOAT terbentuk huruf demi huruf dengan blok aksen sebagai kursor ±37–38 dtk. |
| 14 | 40,48–43,28 | "Di antara 2 waktu itu, ada uang yang mengendap," | Permukaan cairan NAIK lintas kalimat di dalam gelas (elemen persisten); garis waktu SEKARANG — masa tunggu — KLAIM NANTI menggambar kiri→kanan. |
| 15 | 43,28–45,84 | "dan uang itulah yang Buffett investasikan." | Pipa cabang MENGGAMBAR ke tiga ikon chip (grafik naik, gedung, pabrik) berlabel "DIINVESTASIKAN". |
| 16 | 46,60–49,28 | "Float yang awalnya cuma sekitar 20 juta dolar," | Transisi sapuan bujur aksen (perubahan 0,65 di ±46,3); sumbu grafik menggambar. |
| 17 | 49,28–52,88 | "tumbuh jadi lebih dari 160 miliar dolar." | Batang kecil vs batang RAKSASA tumbuh; angka ODOMETER $20 jt→$160+ M dengan gulungan digit ±52 dtk; cakupan aksen 12–13%. |
| 18 | 52,88–55,96 | "Buffett sendiri menyebut asuransi sebagai mesin yang mendorong" | Roda gigi logam+aksen BERPUTAR masuk; batang bergerigi naik. |
| 19 | 55,96–58,64 | "pertumbuhan Berkshire sejak 1967." | Batang bergerigi MENGANGKAT foto pabrik bercap stempel "SEKARAT" ±56 dtk; panah zig-zag naik menggambar. |
| 20 | 59,28–61,92 | "Tapi pelajaran Buffett gak cuma soal bisnis." | POTONG KERAS ±59,2 ke kartu bab: header kecil ber-hairline + judul seri (di produksi kita nomor bab DILARANG, lihat rekonsiliasi). |
| 21 | 61,92–63,64 | "Dia punya 2 aturan terkenal." | Kartu aturan terbangun; baris tinta 48–107 px (2,5–5,6%H). |
| 22 | 63,64–66,68 | "Aturan nomor 1, jangan sampai kehilangan uang." | "KEHILANGAN UANG" disorot blok aksen ±67 dtk; baris tinta 149–150 px (7,8%H); kutipan Inggris mungil miring di samping kartu. |
| 23 | 66,68–69,88 | "Aturan nomor 2, jangan lupain aturan nomor 1." | Panah kurung MELINGKAR kembali dari Aturan #2 ke #1 (menggambar). |
| 24 | 69,88–73,48 | "Dan kadang, kita kehilangan uang bukan karena salah investasi," | Coretan grafik garis menurun MENGGAMBAR sendiri ±73 dtk. |
| 25 | 73,48–75,96 | "tapi karena gak siap waktu musibah datang." | Foto rumah B&W MELUNCUR NAIK dari bawah lalu menggelap oleh lapisan badai/hujan (t 74–77; perubahan 0,35→0,21→0,98). |
| 26 | 76,88–78,36 | "Selamat jalan Warren Buffett," | MEMORIAL GELAP (potong ±76,5, perubahan 0,98): potret fade-in vignette; aksara sambung "Selamat jalan, Warren Buffett" tinta 112 px (5,8%H); hairline menggambar; tahun 1930–2026. Satu-satunya tahan senyap panjang (±3 dtk, disengaja). |
| 27 | 78,36–79,96 | "terima kasih untuk pelajarannya." | Memorial bertahan; potret 0,31–0,63H (609 px). |
| 28 | 80,52–82,52 | "Pelajaran Buffett mana yang paling ngena buat lu?" | Kartu CTA: gelembung komentar putih di atas cakram cahaya aksen; teks terbangun per frasa; baris tinta 55–66 px (2,9–3,4%H). |
| 29 | 82,52–85,08 | "Tulis di komen." | "KOMEN" blok aksen; emoji tangan menunjuk; cakupan aksen 8–12%. |

## Angka global terukur

### Geometri bingkai (1080×1920)
- Pita header referensi: y 0,125–0,145H (nomor bab kiri + judul seri kanan);
  watermark tengah di ±0,72H (di produksi kita digantikan branding tengah atas).
- Kotak konten (tinta) frame settled: tepi atas 0,14–0,17H pada HAMPIR SEMUA
  beat; tepi bawah 0,83–0,90H; tepi kiri teks 0,05–0,11W; titik berat vertikal
  komposisi 0,37–0,59H, berulang kali jatuh di 0,44–0,51H.
- Pita pendukung visual: 0,45–0,90H (koin 0,72–0,87H; ticker 0,72–0,83H;
  foto potret 0,31–0,63H pada memorial, ±0,45–0,85H pada beat tokoh).
- Cakupan tinta: 3–41% frame (terpadat t≈17–18: 40–41%; transisi murni
  seperti t≈36: ±0%).
- Cakupan warna aksen (lime): basal 0–5%; puncak 24% saat lingkaran wahyu
  (t≈6); 12–19% pada beat blok sorotan/data.

### Tangga ukuran tipe (tinggi tinta → font Anton ekuivalen)
| Kelas | Tinta terukur | %H | Font ekuivalen |
|---|---|---|---|
| PAHLAWAN (1 kata/baris per beat) | 290–300 px | 15,1–15,5% | ±400–415 px |
| BESAR | 172–227 px | 9,0–11,8% | ±240–315 px |
| STANDAR | 96–150 px | 5,0–7,8% | ±135–210 px |
| SAMBUNG italic (Playfair) | 43–96 px | 2,2–5,0% | ±60–130 px |
| LABEL/kredit | 16–55 px | 0,9–2,9% | ±24–76 px |

- Rasio penekanan: PAHLAWAN : STANDAR = 2,2–2,7×; PAHLAWAN : SAMBUNG =
  ±5–6×; BESAR : STANDAR = ±1,6×.
- Per beat hanya ADA SATU baris kelas PAHLAWAN; hierarki diturunkan
  bertingkat, tidak ada dua baris raksasa bersaing.

### Dinamika masuk/keluar
- Bangun kata: setiap kata masuk pada awal kata ASR-nya; durasi masuk per
  kata ±0,25–0,45 dtk (dari laju rampung blok hook: 4 baris selesai dalam
  ±2,2 dtk mengikuti laju segmen ASR).
- Pop penekanan: overshoot tinggi elemen terukur ×1,12–1,24 (hook ×1,12;
  "?" ×1,19; lingkaran wahyu: luas memuncak ×3,7 dari footprint akhirnya
  karena lingkaran mengembang melewati lalu tertutup teks).
- Rise + deblur adalah masuk standar kata/frasa (blur gerak terlokalisasi
  per kata; pada agregat zona teks varians blur saat masuk 191 vs settled
  177 — blur TIDAK global, hanya pada elemen yang sedang masuk).
- Sapuan blok aksen di belakang kata kunci: ±0,2–0,3 dtk, mendahului kata
  sepersekian detik; maksimal 1 kata berblok per beat.
- Menggambar (garis bawah, garis waktu, pipa, panah, kurung): 0,4–0,6 dtk
  per elemen, arah mengikuti arah baca.
- Penghitung/odometer: mulai bersamaan frasa angkanya, mendarat di akhir
  frasa (usia 17→96 ±1 dtk; $0,8→$8,6 jt dalam frasa harganya;
  $20 jt→$160 M dalam ±3,5 dtk dengan gulungan digit).
- Stempel menghantam: ±0,25 dtk, mengecil keras dari besar ke ukuran final.
- Keluar/transisi: blur-wipe adalah pola dominan; sapuan diagonal/bujur
  aksen untuk masuk adegan konsep; potong keras TERBATAS (terukur 2–3 di
  85 dtk: kartu bab ±59,2 dan memorial ±76,5; lonjakan perubahan ≥0,5 juga
  di ±37,4 dan ±46,3 tetapi keduanya sapuan animasi, bukan potong).
- Carry-over antar kalimat dalam satu adegan: blok lama MENYUSUT ke
  0,5–0,6× dan mengabu, TIDAK keluar (pola hook beat 1→2).

### Peta ritme (pacing)
- 14 kalimat / 85,08 dtk → 1 kalimat per ±6,1 dtk; 29 segmen ASR →
  sub-beat per ±2,9 dtk.
- 78% sampel 0,25 dtk berubah >1,2% piksel; 94% berubah >0,4% → peristiwa
  mikro visual baru setiap ±0,5–1,5 dtk; 2–5 peristiwa mikro per kalimat.
- TIDAK ADA jendela statis ≥1 dtk pada ambang 0,4% di seluruh reel kecuali
  memorial (tahan senyap ±3 dtk termasuk fade-in lambat, disengaja).
- Elemen persisten (ticker, gelas+cairan, tumpukan koin) menjaga gerak di
  celah antar kata dan lintas kalimat.

### Zoom sinematik (diukur 2026-12-07, tambahan atas koreksi Adryan)

Perangkat yang luput dari bedah awal: komposisi referensi melakukan
**push-in perlahan (zoom masuk halus)** pada jendela tahan beat. Metode:
pasangan frame di dalam jendela yang sama diskalakan ulang (0,960–1,060,
langkah 0,005, bicubic) dan dicari faktor yang meminimalkan selisih
absolut rata-rata (MAD) terhadap frame pasangannya pada wilayah tengah
frame. Kontrol lantai derau (pasangan Δ0,1 dtk pada memorial): faktor
terbaik tepat 1,000 dengan MAD 0,91 — metode bersih.

Hasil per jendela:

| Jendela | Δ | Faktor terbaik | Laju tersirat | Catatan |
|---|---|---|---|---|
| Memorial beat 26–27 (77,3→79,6) | 2,3 dtk | **1,030** | ±1,3%/dtk | Jendela paling statis; kurva MAD mulus, minimum tegas. Bukti terkuat. |
| Beat 9 dokumen (25,8→26,9) | 1,1 dtk | **1,010** | ±0,9%/dtk | Kurva MAD bersih (17,05 → 16,10). |
| Beat 5 tahan (12,6→13,9) | 1,3 dtk | 1,020 | ±1,5%/dtk | MAD tinggi (44,9): ticker berjalan mengotori; arah konsisten, nilai indikatif. |
| Beat 22 kartu aturan (65,0→66,4) | 1,4 dtk | 1,005 | ±0,4%/dtk | MAD@1,000 ≈ MAD terbaik: praktis datar. |
| Beat 2 pasca carry-over (4,2→5,5) | 1,3 dtk | 1,000 | 0 | Tidak ada zoom terdeteksi (MAD datar, terotori animasi bendera/koin). |
| Beat 3 foto pasca-masuk (7,0→7,9) | 0,9 dtk | 1,000 | 0 | Tidak terdeteksi pada jendela ini. |

Karakter perangkat: (a) SATU ARAH masuk, kontinu dan lambat, hidup
selama pembangunan/tahanan beat — bukan bolak-balik, bukan loop;
(b) magnitudo per beat kecil: total ±+1–3%, laju ±0,9–1,3%/dtk pada
jendela yang bersih; (c) TIDAK universal: sebagian beat praktis datar
(beat 22, 2, 3) — zoom adalah aksen sinematik selektif, bukan gerak
wajib tiap beat; (d) ia hidup DI BAWAH gerak elemen (kata, diagram,
foto tetap bergerak dengan perangkaiannya sendiri).

Batas kejujuran pengukuran: (1) pull-out (zoom keluar) TIDAK terukur
dari jendela tahan mana pun — transisi antar beat referensi berupa
potongan keras atau penyusutan elemen, sehingga pull-out pada momen
lepas adalah penerapan pelengkap dari produksi kita, bukan temuan
terukur; (2) elemen yang bergerak di dalam jendela (ticker, odometer,
stempel) menaikkan MAD dan melemahkan ketegasan minimum — nilai beat 5
bersifat indikatif; (3) resolusi langkah 0,005 dan penurunan skala ke
360×640 membatasi ketelitian pada ±0,5–1 poin persen; (4) zoom diukur
pada komposisi keseluruhan (teks + pendukung diskala bersama); apakah
latar ikut diskala tidak dapat dipisahkan pada latar polos referensi.

**Keputusan produksi sesudah pengukuran ini (Adryan 2026-12-07 malam):**
gerak kamera dinaikkan statusnya menjadi lapisan berdiri (hadir pada
setiap beat kecuali ketukan diam yang disengaja) dan ditambah komponen
geser mengikuti penempatan ilustrasi — lihat Spesifikasi target butir
10. Keputusan itu adalah pilihan produksi pemilik kanal yang melampaui
karakter selektif yang terukur di bagian ini, dan dicatat sebagai
penyimpangan sadar baru, bukan sebagai temuan.

### Warna & tekstur (referensi)
- Latar terang: putih keabu-abuan radial (pusat terang → tepi abu), tinta
  hitam pekat, SATU warna aksen lime (≈#C8F542) untuk semua sorotan.
- Adegan konsep & memorial: latar gelap pekat, aksen sama, teks krem/putih.
- Foto selalu B&W, diberi kredit mungil di dalam frame; perlakuan foto:
  gradien bawah, vignette (memorial), miring + kurung sudut (dokumen/foto
  pabrik), tertutup lapisan cuaca (rumah).
- Grain film halus + vignette radial permanen di semua frame.

## Spesifikasi target (aturan numerik untuk kit Remotion)

1. **Zona**: header ≤0,10H; jangkar atas konten 0,14–0,17H; dasar konten
   ≤0,88H; margin kiri teks 0,05–0,09W (54–96 px); titik berat blok
   0,40–0,52H.
2. **Tangga tipe** (font px @1080×1920, Anton): PAHLAWAN 380–430; BESAR
   250–330; STANDAR 135–210; SAMBUNG Playfair Italic 64–130; LABEL 24–76.
   Maksimal SATU baris PAHLAWAN per beat; rasio PAHLAWAN:STANDAR 2,2–2,7×.
3. **Bangun kata**: kata masuk pada start ASR-nya (±0,05 dtk); durasi masuk
   0,25–0,45 dtk; TANPA stagger tetap — jeda mengikuti jeda ASR; kumulatif
   di dalam adegan. **(Keputusan produksi Adryan 2026-12-08: kumulatif
   kini hanya di dalam KELOMPOK FRASA — lihat butir 11. Perilaku per
   frasa sendiri punya preseden terukur di referensi: teks kartu CTA
   beat 28 "terbangun per frasa".)**
4. **Kosakata masuk** (saham per beat): rise+deblur untuk kata standar &
   sambung; pop overshoot (puncak 1,10–1,25×) untuk kata penekanan;
   sapuan blok aksen 0,2–0,3 dtk untuk maks. 1 kata kunci; gambar-garis
   0,4–0,6 dtk; penghitung sinkron frasa; stempel 0,25 dtk maks. 1×/adegan.
5. **Carry-over (dua modus — amendemen produksi Adryan 2026-12-07 malam
   menyelaraskan aturan produksi dengan perilaku terukur ini)**: kalimat
   baru yang MASIH SATU KONTEKS → blok lama menyusut 0,5–0,6× +
   desaturasi ke abu, BERGESER KE ATAS dan TETAP tampil sebagai konteks
   (maksimal satu blok konteks; pola terukur beat 1→2); kalimat yang
   membuka KONTEKS BARU atau pergantian adegan → blok lama keluar penuh
   memakai kosakata enam jurus serah-terima, hilang sebelum blok
   berikutnya mapan. (Aturan produksi 2026-12-06 sempat membatalkan
   retensi ini sepenuhnya; amendemen 2026-12-07 mengembalikannya khusus
   untuk kesinambungan konteks, dengan syarat anti-tumpuk di BRAND.md
   Format 2 butir (g) amendemen.) **(Amendemen produksi Adryan
   2026-12-08: satuan retensi turun ke tingkat FRASA — yang tertahan
   maksimal frasa terakhir kalimat sebelumnya, bukan blok kalimat utuh;
   lihat butir 11.)**
6. **Keluar/transisi**: blur-wipe 0,35–0,5 dtk (dominan); sapuan aksen
   untuk masuk adegan konsep; potong keras ≤3 per video (kartu bab,
   memorial); dua beat berurutan tidak berbagi perlakuan keluar yang sama.
7. **Ritme**: peristiwa mikro tiap 0,5–1,5 dtk; celah statis maks. 1,5 dtk
   (kecuali tahan dramatis yang disengaja ≤3 dtk); sediakan ≥1 elemen
   persisten bergerak per adegan untuk mengisi celah antar kata.
   **(Klausul napas produksi, Adryan 2026-12-08: pada level TEKS berlaku
   pengecualian arah sebaliknya — kelompok frasa diberi waktu mapan dan
   celah napas visual antar frame, serah-terima tidak rapat; kepadatan
   peristiwa mikro dipenuhi gerak ilustrasi dan kamera, bukan pergantian
   teks. Lihat butir 11.)**
8. **Ilustrasi (pembawa setara — amendemen produksi Adryan 2026-12-07
   malam; DINAIKKAN menjadi MENDOMINASI — amendemen produksi Adryan
   2026-12-08)**: ilustrasi berukuran BESAR dengan bobot visual
   MELAMPAUI blok teks yang aktif (tipografi berperan pendukung; still
   mapan yang terbaca teks-saja = gagal, dan still yang bobot teksnya
   melampaui ilustrasinya = gagal). Dominasi adalah KEHADIRAN visual
   (isian, massa, detail, cakupan piksel berwarna), bukan kotak batas:
   ilustrasi kerangka garis tipis renggang tidak dihitung dominan. Wilayah 0,45–0,88H adalah wilayah awal, bukan
   satu-satunya rumah: posisi BERVARIASI per beat (bawah/kiri/kanan/
   atas/tengah mengikuti komposisi beat — referensi menempatkan foto
   ±0,31–0,63H, tanda tanya raksasa 0,16–0,46H, gelas di tengah
   bingkai), dan dua beat berurutan tidak berbagi posisi yang sama.
   Foto B&W tinggi 25–35%H + kredit mungil di frame. Ilustrasi mulai
   terbangun SEDIKIT LEBIH DULU daripada kata pertama beat-nya
   (memimpin: diagram menggambar diri membuka panggung, kata mendarat
   pada proses yang sudah berjalan) dengan gerak yang dirancang
   spesifik per isi, bukan pola masuk yang berulang.
9. **Tekstur**: grain + vignette radial selalu; cakupan aksen 3–8% frame
   pada beat biasa, ≤25% hanya pada puncak wahyu.
10. **Lapisan kamera (amendemen produksi Adryan 2026-12-07 malam —
    MELAMPAUI temuan terukur, atas keputusan pemilik kanal)**: kamera
    adalah lapisan berdiri pada setiap beat kecuali ketukan diam yang
    disengaja: push-in satu arah selama pembangunan/tahanan beat,
    total +1–3% per beat (laju ±0,9–1,3%/dtk), easing halus
    (smoothstep), DITAMBAH geser (pan) lambat yang mengikuti
    penempatan ilustrasi beat itu; diterapkan pada lapisan tipografi
    + ilustrasi; pull-out lembut hanya sebagai pelepasan pada momen
    serah/transisi. DILARANG: zoom bolak-balik/loop, zoom sebagai
    satu-satunya gerak pada panel statis, dan zoom yang menggantikan
    gerak subjek. (Catatan kejujuran: yang TERUKUR dari referensi
    hanyalah push-in selektif +1–3% pada sebagian beat — lihat bagian
    "Zoom sinematik" untuk angka dan batasnya; status lapisan berdiri
    dan komponen geser adalah keputusan produksi 2026-12-07, bukan
    temuan terukur.)
11. **Model teks per frame: KELOMPOK FRASA (keputusan produksi Adryan
    2026-12-08, dari audit video #11 v1 — produksi menyimpang dari
    perilaku kumulatif-satu-frame referensi atas penilaian pemilik
    kanal bahwa dinding teks satu kalimat terasa seperti poster
    kampanye)**: kalimat dipecah menjadi kelompok frasa mengikuti klausa
    dan napas narasi; satu frame hanya memuat kelompok frasa yang sedang
    berjalan; bangun kumulatif per kata berlaku DI DALAM kelompok;
    kelompok selesai keluar/menyusut memberi jalan sebelum kelompok
    berikut masuk; TIDAK ada frame berisi teks satu kalimat penuh.
    Retensi konteks berlaku pada tingkat frasa (maksimal frasa terakhir
    kalimat sebelumnya) dan gugur bila bersaing dengan dominasi
    ilustrasi butir 8. **Klausul ritme napas (Adryan 2026-12-08 01:23
    WIB)**: setiap kelompok diberi waktu mapan sesudah terbangun pada
    jeda klausa narasinya sebelum kelompok berikut masuk; gerak
    keluar/masuk antar frame diperlambat (durasi serah frasa 0,6–0,75
    dtk, easing in-out) dan diselingi celah napas visual; celah antar
    frasa diukur dari timing trek final dan dilaporkan per serah-terima.
12. **Konsistensi karakter suara (keputusan produksi Adryan 2026-12-08,
    dari audit video #11 v1)**: trek narasi satu karakter suara konsisten
    awal sampai akhir; jalur utama SATU TAKE PENUH; strategi segmen hanya
    bila QC tempo memaksa, dengan pemeriksaan kontinuitas terukur
    (laju, F0 median, centroid spektrum, energi RMS pada jendela
    ±2,5 dtk kedua sisi sambungan) + pendengaran pada setiap sambungan;
    sambungan yang terdengar = ambil ulang segmennya.

## Rekonsiliasi dengan studi kualitatif 2026-12-05

1. **DIPERHALUS — jangkauan vertikal pendukung.** Studi lama: elemen visual
   "menempati 45–80%, berpusat ±55–70%". Terukur: pendukung rutin mencapai
   0,83–0,90H (koin 0,87H; dasar konten settled 0,83–0,90H). Angka 80%
   terlalu konservatif; yang benar: teks utama memang berhenti ±0,57H,
   tetapi pendukung sah turun sampai ±0,88H.
2. **DIPERKUAT — kepadatan gerak.** Studi lama: "hampir tidak ada frame
   statis lebih dari ±2 detik". Terukur lebih ketat: tidak ada jendela
   statis ≥1 dtk pun (ambang perubahan 0,4%) di luar memorial. Standar
   ritme yang benar adalah peristiwa mikro per 0,5–1,5 dtk, bukan 2 dtk.
3. **BARU — pola carry-over menyusut-mengabu.** Studi lama tidak mencatat
   bahwa blok hook beat 1 menyusut ke ±0,51× dan mengabu saat beat 2
   membangun (tinta 112→56 px, warna hitam→abu). Ini perangkat retensi
   utama referensi di dalam adegan dan absen dari katalog lama.
4. **DIKOREKSI — jumlah potong keras.** Studi lama: "hanya 3 potong keras".
   Pengukuran lonjakan perubahan menunjukkan 2 potong bersih (kartu bab
   ±59,2; memorial ±76,5); lonjakan di ±37,4 dan ±46,3 adalah sapuan
   animasi (perubahan 0,65–0,75 tersebar ≥2 sampel), bukan potong.
5. **BARU — tangga ukuran tipe terukur.** Studi lama tidak memberi ukuran
   font sama sekali. Terukur sekarang: PAHLAWAN tinta 15,1–15,5%H
   (font Anton ±400–415 px) — sebagai pembanding, kata pahlawan produksi
   VideoOpini v3 hanya 88–235 px. Ini kesenjangan kuantitatif terbesar
   antara referensi dan produksi kita.
6. **TETAP BERLAKU — penyimpangan sadar produksi.** Nomor bab dilarang,
   branding tengah atas menggantikan header referensi, dan palet Terminal
   resmi menggantikan lime referensi (bagian "Penyimpangan sadar" studi
   lama butir 1–2 dan koreksi palet 2026-12-06 tetap mengikat; angka
   palet lama di studi 2026-12-05 sudah tidak berlaku).
7. **DIPERHALUS — titik berat.** Studi lama menyimpulkan titik berat
   40–51% untuk adegan teks; pengukuran semua frame settled memberi
   rentang 0,37–0,59H (beat padat visual menariknya ke bawah). Target
   desain pita tengah BRAND (pusat blok 42–48%) tetap kompatibel untuk
   blok TEKS, bukan untuk keseluruhan komposisi.
