# Kit Template Format 1 — Wealthnest IDN

Kit komponen Remotion untuk merakit video **Format 1 (Maskot)** secara cepat dan konsisten, diekstrak dan digeneralisasi dari komposisi uji FUTR yang lolos audit (`src/ShortUjiF1.tsx`, video #6). Aturan merek yang mengikat tetap di `BRAND.md`; dokumen ini adalah manual mesinnya.

**Prinsip (penjaga variasi, ditetapkan Adryan 2026-12-06):** kit TIDAK membekukan adegan FUTR. Yang konstan hanya bingkai merek (branding atas-tengah, caption potongan, palet Terminal, zona aman, jeda batas adegan, batang progres). Yang di dalam bingkai WAJIB bervariasi antar video: latar, varian grafik, layout perbandingan, pose maskot, urutan adegan mengikuti bentuk cerita. Setiap arketipe menerima parameter, bukan tata letak mati. Bila sebuah cerita butuh varian baru, tambahkan varian itu ke komponennya (kit tumbuh, tidak mengulang).

Impor semua dari satu titik: `import { ... } from './kit';`

---

## 1. Fondasi

### `kit/theme.ts`
- `FPS = 30`, `S(detik)` = konversi detik ke frame.
- `palet('terang' | 'gelap')` → objek palet Terminal resmi (kunci: `bg, lapis1–4, kartu, teks, sub, aksen, aksenTeks, aksenWadah, aksenWadahTeks, pos, neg, garis, garisRedup`). Nilai hex persis bagian "Palet Warna Resmi Terminal" di BRAND.md. Jangan menulis hex lepas di komposisi.
- `berkasBg(id)` → nama berkas `bg-XX.jpg`; `modeBg(id)` → id ≥ 11 berarti latar gelap.
- `fmtID(n)` format ribuan id-ID (titik), untuk penghitung dan label.

### `kit/timing.ts` — model jeda batas adegan
- `JEDA_BATAS_ADEGAN = 0.5` (detik, aturan BRAND Aturan Produksi #8).
- Timing adegan SELALU diturunkan dari trek narasi yang SUDAH disisipi hening 0,5 dtk di setiap batas adegan (pola `build_jeda` pada pembangunan FUTR v2): sisipkan hening ke WAV, geser seluruh timing kalimat sesudahnya, baru turunkan props kata/kalimat dari ASR trek final itu.
- `mulaiAdegan(props, indeks)`, `lokal(tAbsolut, tMulai)`, `celahSetelah(props, indeks)` untuk membaca props; `periksaJedaBatas(props, indeksBatas)` memvalidasi celah akustik di batas ≥ ±0,8 dtk (0,5 sisipan + ekor alami kalimat).

### `kit/primitives.tsx`
- `Muncul` — pembungkus masuk standar (spring pop). Parameter: `delay` (frame), `varian`: `'pop'` (skala, baku) | `'naik'` (geser dari bawah) | `'kiri'` | `'kanan'` | `'pudar'` | `'diagKi'` | `'diagKa'` (geser diagonal) | `'putar'` (rotasi + skala) | `'zoom'` (skala dari besar) | `'jatuh'` (geser dari atas). Rotasikan varian antar adegan/video. **Aturan variasi arah (audit video #7 v2, 2026-12-06): dua adegan berurutan tidak boleh berbagi arah masuk dominan yang sama.** `gayaMasuk(varian, m)` diekspor untuk pemakaian kustom.
- `MunculKata` — teks masuk KATA PER KATA dengan arah CAMPURAN dalam satu baris: `{teks, at, arah (daftar VarianMasuk dirotasi per kata), jedaKata (frame), gayaKata}`. Pola tipografi kinetik untuk baris pahlawan (satu-dua kali per video), bukan untuk semua teks.
- `Maskot` — slot maskot selektif. Parameter: `pose` (11 pose: sambut, jelaskan, bingung, ide, tunjuk, pikir, senang, lompat, kaget, kecewa, detektif), `width`, `style` (posisi), `delay`, `outAt` (opsional, keluar memudar). Pose `null` pada level komposisi = adegan tanpa maskot (keputusan storyboard, bukan bawaan).
- `Sfx` — isyarat suara per beat: `{at (detik absolut), src, volume}`. Aturan BRAND: gerakan tanpa suara adalah cacat produksi; setiap elemen yang bergerak/berubah dapat isyaratnya.
- `Kartu` — permukaan kartu mode-sadar (putih di terang, lapisan gelap di gelap).
- `Sitiran` — baris sitasi data kecil (bawaan "Data: SMtracker/IDX").
- `BannerAksen` — plakat aksen miring (judul segmen/penekanan): `{text, size, rotate, mode}`.
- `Stempel` — stempel miring −9°: `{text, at, gaya: 'penuh' (isi warna, teks putih) | 'garis' (kerangka putus/garis warna, transparan), warna, size, rotate}`.
- `JudulTicker` — judul huruf-per-huruf pegas: `{teks, font: 'Archivo Black' | 'Anton', size, mulaiPada, jedaHuruf}`.

## 2. Bingkai merek (konstan, jangan diubah per video)

### `kit/branding.tsx`
- `BrandingAtas` — HANYA strip sosial (IG/TikTok/YouTube + @wealthnestidn) atas-tengah opasitas 0,4, TANPA logo mark W (revisi Adryan 2026-12-06: logo W tidak lagi tampil di dalam video format apa pun; ia hanya untuk sampul dan avatar/profil). Parameter: `mode` tetap, atau `rentangGelap {dari, sampai}` agar mode mengikuti waktu (pola segmen Jejak Tape).
- `BatangProgres` — batang progres aksen di tepi bawah; `selesaiPada` = awal CTA; mode mengikuti rentang gelap yang sama.

### `kit/captions.tsx`
- `CaptionPotongan` — **HANYA Format 1.** Format 2 Kinetik TIDAK memakai pita caption dalam bentuk apa pun (koreksi Adryan 2026-12-06): teks narasinya adalah tipografi kinetik di pita tengah, tampil LENGKAP kata per kata secara kumulatif mengikuti timing ASR (lihat `VideoOpini`). Sistem caption potongan 2–3 kata dari NASKAH (bukan ASR), timing kata dari ASR trek final. Parameter: `words`, `sentences` (dari props ASR), `ctaMulai`, `rentangGelap`, `kalimatTerakhirDikecualikan` (bawaan: kalimat terakhir/CTA tidak di-caption), `pusatVertikal` (bawaan `'72%'` = standar BRAND; `'75%'` untuk video yang motion graphic-nya turun rendah — koreksi audit video #7 v2: pita caption tidak boleh ditempel elemen MG, dan elemen MG wajib berhenti ≥ ±20 px di atas tepi atas pita caption; tepi bawah potongan tetap di atas y=1530). Pil kata aktif mengikuti mode: terang #8C5000 teks putih; gelap #FFB879 teks #4B2800. Kata nonaktif putih halo tinta gelap tipis.
- `buatPotongan(...)` bila perlu daftar potongan mentah (QC/diagnostik).

### `kit/shell.tsx`
- `LatarAdegan {bg}` — latar abstrak layar penuh dari pustaka 20 (`public/bg-abstrak/`, bg-01..10 terang, bg-11..20 gelap).
- `RangkaAdegan {bg, children}` — LatarAdegan + isi.
- `TutupPotong {kind: 'aksen' | 'bulu' | 'papan' | 'gelap', mode}` — penutup geser transisi antaradegan (19 frame, menutupi penuh di titik potong).

## 3. Arketipe data (`kit/dataviz.tsx`)

Semua menerima `mode` dan mengikuti zona aman (konten di pita tengah).

- `PenghitungAngka` — penghitung beranimasi mendarat tepat di angka terverifikasi: `{to, mulai, durasi, format, size, color}`. Format bawaan: `fmtID` (ribuan), `rpM(n)` ("Rp… M" dari satuan Rp juta × 100).
- `GrafikGaris` — grafik garis seri harga: `{data, labels, dari, sampai, warna, tinggi, labelAkhir}`. Animasi gambar garis mengikuti jendela [dari, sampai]; label nilai per titik.
- `GrafikBatang` — grafik batang nilai harian: `{judul, batang: [{label, nilai, labelNilai, posisiLabel: 'atas'|'dalam', nada: 'aksen'|'redup', tumbuhPada}], skalaMaks, garisMaks {nilai, label}, chips [{label, aktifPada}], posisiX?, sitiran}`. Garis maksimum putus-putus dengan label legenda di kiri-atas area plot (perbaikan v2: label tidak boleh tertutup batang). Batang terdistribusi otomatis per slot; `posisiX` menimpa bila komposisi menuntut posisi persis. Perhatian komposisi: label 'atas' pada batang pendek yang nilainya dekat garis maks bisa bersinggungan dengan garis; pilih `posisiLabel: 'dalam'` atau geser stempel/elemen lain agar tidak menutupi label.
- `TumpukanPenghitung` — kartu tumpukan baris penghitung (pola "hari tergila"): `{judul, baris: [{label, to, mulai, durasi, format, color?, size?}], masukPada, tinggiKartu?, sitiran}`. Sudah termasuk pembungkus masuk dan posisi baku (atas 520, kiri 90).
- `GrafikDatar` — pita datar kisaran sempit untuk adegan "tidur/sepi": `{labelAtas, labelBawah}`.

Varian grafik yang tersedia untuk rotasi: **batang** (GrafikBatang), **garis** (GrafikGaris), **tumpukan penghitung** (TumpukanPenghitung), plus **datar** (GrafikDatar) untuk kontras sepi.

## 4. Arketipe perbandingan (`kit/comparison.tsx`)

- `KartuBandingkan {items: [{judul, vonis, nada: 'neg'|'pos'|'netral'}], layout, mulaiPada, jedaAntar, varianMasuk, lebar}`.
  - `layout: 'sejajar'` — kartu berdampingan (pola vonis FOMO di FUTR).
  - `layout: 'bertumpuk'` — baris penuh-lebar judul-kiri/vonis-kanan.
  Rotasikan layout antar video; jangan memakai layout yang sama dua video berturut-turut untuk adegan sejenis.

## 5. Jejak Tape (`kit/jejaktape.tsx`) — selalu mode gelap

- `PapanJejakTape {periode, sinyal: [{tgl, teks, jenis}], sinyalPada: number[], indeksSorot?, sumber, denganMaskot}` — kepala papan berbingkai aksen, maskot detektif, kisi chip 3 kolom yang menyala satu per satu mengikuti kalimat pembacaan tape, baris sumber di bawah kisi.
- `KartuBuktiTape {judul, nada, children}` — kartu bukti gelap berbingkai nada (neg/pos/aksen), isi bebas (angka broker, mini-batang, dst).
- `VonisTape {baris: string[], label}` — blok vonis aksen penutup segmen.
- KEJUJURAN TAPE mengikat di level data: chip, angka, dan vonis berasal dari query basis data pada hari produksi; sinyal flip-flop dilaporkan apa adanya; vonis tidak pernah berupa ramalan arah harga.

## 6. Pelajaran dan penutup

- `DaftarPeriksa` (`kit/checklist.tsx`) — daftar periksa terbangun kumulatif: `{items: [{teks, status: 'ya'|'tidak'|'info'}], judul?, mulaiPada, jedaAntar, varianMasuk, lebar}`. Item yang sudah muncul bertahan sampai akhir adegan.
- `PenutupCTA` (`kit/cta.tsx`) — penutup baku BRAND: `{poseMaskot, teksBanner, kalimat, tekanFollowPada, tekanBagikanPada, mode}`. Waktu tekan tombol diambil dari timing kata "follow"/"bagikan" pada kalimat VO penutup (dari ASR trek final).

## 6b. IlustrasiProgram (`kit/ilustrasi.tsx`) — pilot video #7, berlaku semua format

Keluarga ilustrasi vektor BERLAPIS yang menggambar/membangun dirinya bertahap mengikuti ketukan narasi (acuan Unio: diagram menggambar diri; melekproteksi: elemen terbangun lapis demi lapis). Standar yang mengikat: **pemahaman bisu** (BRAND.md Aturan Produksi #11) — klaim, angka, dan kontras inti terbaca dari ilustrasi + tipografi layar tanpa audio. Waktu props dalam detik lokal Sequence induk, kecuali komponen bertanda `t0` yang menerima detik absolut trek.

**Aturan pelapisan adegan gelap (audit video #7 v2, 2026-12-06):** urutan render wajib latar → ilustrasi → teks. Teks TIDAK PERNAH dirender di bawah lapisan ilustrasi; bila ilustrasi lewat di belakang teks, redupkan ilustrasinya atau beri teks pelat belakang solid / halo gelap (`HALO_GELAP`) agar teks selalu menang. Pada mode gelap, teks isi memakai warna teks utama `#EBE0D9`; warna sekunder tidak memikul teks isi kecil di atas latar/ilustrasi yang ramai.

- `BatangBandingModal {kiri, kanan, skalaMaks, tinggiPlot, t0, susutPada, susutSkala}` — diagram banding modal dua sisi sebagai SATU DIAGRAM TERPADU (aturan desain Adryan 2026-12-06): tinggi batang memakai skala visual TERMAMPAT (logaritmik terhadap `skalaMaks`) sehingga perbandingan beda orde besaran tetap satu diagram — kedua sisi selalu terlihat dengan selisih tinggi tipis-sedang, TANPA diagram kedua, inset, atau lensa pembesar (mekanisme lensa lama sudah dihapus; jangan dihidupkan lagi untuk perbandingan beda orde). Kejujuran angka hidup di figur label penghitung yang persis dan menonjol (`fmtRpRingkas`: "Rp200 RB", "Rp20 RB", "Rp2 M", "Rp200 JT"), bukan di proporsionalitas harfiah tinggi batang. Penjelasan pemampatan skala adalah catatan produksi internal dan TIDAK pernah dirender sebagai teks di dalam video (koreksi Adryan 2026-12-06: kalimat "satu diagram · angka persis, tinggi batang dimampatkan" sempat tampil di video #7 v3 dan itu cacat anotasi produksi, lihat gerbang anti-anotasi di BRAND.md Aturan Produksi #12e). Batang + penghitung tumbuh mengikuti jendela frasa angkanya dan mendarat di akhir frasa; nilai penghitung di tengah hitungan BUKAN cacat. Garis grid horizontal hanya dekoratif tanpa label nilai (label sumbu linear akan menyesatkan pada skala termampat). `susutPada` menyusutkan diagram ke latar (tahan baca tetap berlaku) saat beat penutup segmen masuk. Detail kerajinan: tumpukan koin yang tumbuh di samping batang modal, tick sumbu, dan bayangan tanah.
- `KurvaMajemuk {progres, progresSumbu}` — kurva eksponensial landai yang menggambar dirinya; KECEPATAN gambar dikendalikan pemanggil dari timing narasi (pada kalimat "sabar dan lambat" progres sengaja hanya mencapai sebagian). Sumbu + grid putus-putus (horizontal dan vertikal di posisi tahun) menggambar lebih dulu, panah ujung sumbu, titik kepala berdenyut, titik penanda tahun di atas kurva, chip anotasi "+10% / TAHUN", label tahun (TAHUN 1/10/20+) muncul bertahap mengikuti progres.
- `PonselRetak {gambar, retak, nyala, redup, lebar}` — ponsel berlayar retak yang membangun dirinya: bingkai menggambar (draw-on), tombol fisik samping + kamera depan + speaker, UI aplikasi cuan terperinci di layar (bar status dengan jam/ikon sinyal/baterai, kepala aplikasi, kartu saldo palsu, tombol DEPOSIT/TARIK, grafik hijau palsu terlalu curam, baris riwayat transaksi, kilau diagonal), retakan menyebar bertahap dari titik benturan (10 jalur + serpihan + cincin benturan), partikel cahaya melayang saat layar menyala, lalu layar MEREDUP total saat `redup` naik (pola pivot empati). Semua progres 0..1 dihitung pemanggil dari timing kata.
- `NotifikasiCuan {kartu: [{pada, judul, label, x, y, rotasi}], pudarMulai}` — kartu notifikasi cuan palsu (ikon aplikasi "Rp" + label + cap waktu "baru saja" + titik merah + angka Baloo besar + sparkline curam) yang pop masuk per ketukan, melayang naik perlahan, dan bertahan kumulatif. `pudarMulai` memudarkan semua kartu sambil TURUN perlahan (perlakuan keluar khas segmen empati).
- `TigaPilar {pilar: [{label, motif: 'tangga'|'koin'|'waktu', pada}], lintelPada, lintelTeks, t0}` — tiga pilar terbangun satu per satu dari dasar (plinth berundak dua tingkat → blok poros bertumpuk bergaris fluting → lempeng kapital berornamen → motif kapitel: anak tangga naik / tumpukan koin / garis waktu memanjang → label Anton), ditutup balok lintel yang mendarat di atas ketiganya, dengan garis dasar + arsir detail tanah. `lintelTeks` KOSONG = balok murni dekoratif (garis + belah ketupat, tanpa teks): pakai bentuk ini bila frasa lintel sama dengan judul adegan, agar tidak ada frasa tampil dua kali dalam satu bingkai (Gerbang Anti-Cacat Visual butir 3).

## 6c. Kinetik Format 2 (`kit/kinetik.tsx`) — serah-terima batas (carry-over menyusut-mengabu) + tangga tipe terukur

Mesin adegan **Format 2 Kinetik**, dibangun dari bedah terukur reel referensi Unio (`content/spesifikasi-gerak-format2-unio.md`). Tangga tipe dan kosakata gerak dibuktikan komposisi `src/VideoOpiniPilot2.tsx` (pilot v2); model serah-terima dibuktikan komposisi `src/VideoOpiniPilot3.tsx` (pilot v3, koreksi Adryan 2026-12-06 atas model kohabitasi v2; render `video-07-pilot-kinetik-v3.mp4`, still QC di `~/workspace/user/files/qc-pilot-kinetik-v3/`); MODEL LENGKAP (tipografi + ilustrasi kaya + zoom sinematik + audio penuh, sekaligus) dibuktikan komposisi `src/VideoOpiniPilot4.tsx` (pilot v4, koreksi kelengkapan Adryan 2026-12-07; render `video-07-pilot-kinetik-v4.mp4`, still QC di `~/workspace/user/files/qc-pilot-kinetik-v4/`). Aturan yang mengikat ada di BRAND.md bagian Format 2, "Standar kinetik terukur" butir (f)–(k); bagian ini adalah manual mesinnya. Bagian Format 2 dirakit dari komponen ini, bukan ditulis bebas per video.

### Tangga tipe (`TANGGA_TIPE`, font px @1080×1920, Anton)

| Kelas | Font | Tinta terukur | Pemakaian |
|---|---|---|---|
| `pahlawan` | 380–430 | 15,1–15,5%H | SATU baris per beat; kata pendek mencapai kelas penuh |
| `besar` | 250–330 | 9–12%H | baris penekanan kedua, kata pahlawan yang tidak muat kelas penuh |
| `standar` | 135–210 | 5–7,8%H | baris isi Anton biasa |
| `sambung` | 64–130 | 2,2–5%H | kata sambung Playfair Display Italic |
| `label` | 24–76 | 0,9–2,9%H | kredit, label kecil |

Rasio PAHLAWAN:STANDAR 2,2–2,7×. **Aturan muat lebar aman:** ukuran baris ditentukan dari still uji, bukan dari perkiraan — lebar tinta Anton ≈ 0,46× font per glif (ditambah letterSpacing 1 px/glif), dan baris flex akan MEMBUNGKUS diam-diam bila total lebar melebihi `lebar` blok (888 px), menggeser semua baris di bawahnya. Baris yang wajib satu baris diukur pada still render dan diturunkan ukurannya sampai muat (pilot v2: baris tiga kata 17 glif muat satu baris pada font 104; pada 114–138 ia membungkus). Kata pahlawan panjang diskalakan ke kelas terbesar yang muat dan tetap menjadi baris terbesar di beat-nya (pilot v2: "MISKIN" font 320 → tinta 230 px = 12,0%H; "TIDAK"/"PEDULI" font 240 → tinta ±206 px = 10,7%H; "SEDERHANA." font 200 → tinta ±173 px = 9,0%H; bandingkan pilot v1: pahlawan 88–235 px font, tinta maks ±200 px).

### `Kata {at, size, font, italic, color, mode, blok}` — satu kata, masuk pada awal kata ASR-nya

Kosakata masuk baku (durasi terukur): `pop` = spring overshoot ×1,12–1,24 untuk kata penekanan; `riseBlur`/`dropBlur` = naik/turun + deblur 0,3 dtk untuk kata standar dan sambung; `slideL`/`slideR` = geser horizontal + blur ringan 0,34 dtk; `wipe` = sapuan blok aksen 0,22 dtk mendahului kata (maks. 1 kata kunci per beat; blok `aksen` untuk kata di atas blok gelap, `aksenWadah` untuk sorotan terang); `pudar` = fade 0,4 dtk untuk kata penghubung kecil. `Baris {gap}` = flex wrap rata kiri; `gap` WAJIB diisi sadar dalam px.

### `BlokKinetik {topAktif, kiri=96, lebar=888, serahPada, durSerah=0.85, arahSerah='atas', skalaSerah=0.51, zIndex}` — blok satu kalimat + SERAH-TERIMA batas

Mekanisme baku sejak koreksi Adryan 2026-12-06 (dibuktikan `VideoOpiniPilot3`): **satu bagian narasi = satu frame**; carry-over menyusut-mengabu adalah SERAH-TERIMA pada batas antar bagian, bukan retensi. Resepnya:

- Blok dirender sebagai satu div absolut (`left: kiri`, `top: topAktif`, `width: lebar`, `transformOrigin: '0 0'`). Selama bagiannya aktif: skala 1, warna penuh — aturan tahan baca berlaku penuh, dan blok bagian berikutnya BELUM ada di frame.
- Pada `serahPada` (WAJIB di jeda antar kalimat: akhir kalimat blok ini + jeda tenang ±0,15–0,25 dtk), selama `durSerah` (baku 0,8–0,9 dtk, easing out cubic via `ramp`): `scale` 1 → `skalaSerah` (0,51), translate naik −360 px (ditambah geser ∓150 px untuk `arahSerah` 'atasKiri'/'atasKanan' — rotasikan arah antar batas), filter berjalan ke `saturate(0) brightness(1.35) contrast(0.78) blur(2,5px)`, opacity 1 → 0. Setelah jendela rampung komponen mengembalikan `null`: blok lama DIJAMIN tidak ada pada frame tenang berikutnya.
- Jendela tumpang tindih hanya jeda antar kalimat + masuknya blok baru. QC still WAJIB triplet per batas: frame tenang sebelum, titik tengah serah-terima (blok lama menyusut-mengabu sedang keluar), frame tenang sesudah (TEPAT satu blok) — ditambah frame terpadat tiap bagian untuk membuktikan tidak ada penumpukan (selaras Gerbang Anti-Cacat butir 2).
- Lapisan pendukung bagian yang sama (koin, kartu tangga, motif, pita diagonal) keluar lewat `KeluarSerah {pada, dur=0.85, naik=130}` pada jendela yang sama dengan `serahPada` bloknya: memudar + naik ringan + menyusut ke 0,94× + blur ringan, lalu `null`. Pendukung TIDAK menyusut ke 0,51× dan TIDAK menetap sebagai konteks.
- Penempatan antar bagian bebas: karena blok lama hilang, blok berikutnya memakai posisi panggung penuhnya sendiri di pita tengah (bukan di bawah kaki blok yang dibawa); dasar teks esensial tetap ≤ y 1530 dan tinta tetap di x 90..990.

**MODE WARISAN — DIBATALKAN sebagai standar (koreksi Adryan 2026-12-06):** prop `dibawaPada`/`topDibawa`/`skalaDibawa`/`durDibawa` mereproduksi model KOHABITASI pilot v2: blok lama menyusut ke zona konteks atas (`topDibawa` ±246–262) dan MENETAP di frame bersama blok aktif (filter `saturate(0) brightness(1.45) contrast(0.72)`, opacity 0,9), blok berikutnya ditempatkan di bawah kakinya. Model itu ditolak karena frame terlihat ditumpuk paksa dan lapisan ilustrasi pendukung tersisih. Prop dipertahankan hanya agar `VideoOpiniPilot2` tetap dapat dirender apa adanya sebagai artefak pembanding; JANGAN dipakai untuk produksi baru.

### `KeluarAdegan {mulai, dur=0.45, varian: 'atas'|'kiri'|'susut'}` — keluar level adegan

Blur-wipe yang membungkus SELURUH adegan (semua blok + pendukung). Dipakai HANYA pada pergantian adegan yang sungguhan dalam produksi panjang; pergantian kalimat/bagian selalu serah-terima `BlokKinetik` (prop `serahPada`), tidak pernah pembungkus ini per kalimat. Varian dirotasikan antar adegan mengikuti aturan variasi keluar BRAND.

### Zoom sinematik per bagian (pola `ZoomBagian`, dibuktikan pilot v4)

Pembungkus skala level komposisi per bagian (di pilot v4 berupa komponen lokal `ZoomBagian` di `src/VideoOpiniPilot4.tsx`; jadikan komponen kit bila produksi berikutnya membutuhkannya). Resepnya:

- Bungkus SELURUH isi bagian (blok tipografi + ilustrasi + label pendukungnya) dalam satu div absolut `inset: 0` dengan `transform: scale(s)`, `transformOrigin: '540px 820px'`. Latar, `BrandingAtas`, dan `BatangProgres` TIDAK dibungkus (tetap tetap).
- **Push-in:** selama kalimat terbangun (awal bagian → akhir kalimat), skala berjalan 1,000 → target dengan easing smoothstep. Target = `min(1 + 0,011 × durasi kalimat, 1,030)` (total +1–3% per bagian, laju ±0,9–1,3%/dtk pada bagian pendek; angka terukur di dokumen spesifikasi, bagian "Zoom sinematik").
- **Tahan:** skala bertahan di target pada jeda tenang akhir kalimat.
- **Pull-out:** pada jendela `serahPada` bloknya, skala kembali lembut ke 1,000 (easing out) bersama keluarnya blok — pelepasan, bukan gerak sendiri. Bagian terakhir boleh melepas sebagian saja (pilot v4: ke 1,012) agar frame akhir tidak terasa mundur penuh.
- Karena blok dan ilustrasinya diskala BERSAMA, geometri relatif di dalam bagian tidak berubah; periksa tetap zona larangan teks pada still frame tenang (skala maksimum) — elemen dasar ilustrasi boleh bergeser beberapa piksel, teks esensial tidak boleh keluar zona aman.
- DILARANG: zoom bolak-balik/loop, zoom pada panel statis sebagai satu-satunya gerak, zoom menggantikan gerak subjek (BRAND Format 2 butir (j)).

### Pola perakitan bagian Format 2

1. Satu kalimat narasi = satu bagian = satu frame. JANGAN kelompokkan kalimat menjadi adegan yang berbagi frame (kesalahan pilot v2); pengelompokan busur hanya hidup di storyboard, bukan sebagai retensi visual.
2. **Tipografi:** setiap bagian berdiri sendiri: satu `BlokKinetik` pada posisi panggungnya sendiri. Setiap blok selain yang terakhir memakai `serahPada` di jeda antar kalimat (`durSerah` 0,8–0,9 dtk, `arahSerah` dirotasikan antar batas). Bagian terakhir boleh bertahan sampai akhir segmen.
3. **Ilustrasi kaya (WAJIB, bukan motif):** setiap bagian membawa satu ilustrasi terprogram kelas IlustrasiProgram (multi-elemen, menggambar/merakit diri BERTAHAP mengikuti ketukan narasi kalimatnya, menempati wilayah frame yang nyata, dan memikul klaim inti kalimatnya — uji paham-bisu BRAND #11: tipografi + ilustrasi tanpa suara harus menyampaikan kalimatnya). Pakai ulang komponen `kit/ilustrasi.tsx` bila sungguh cocok; bangun ilustrasi lokal adegan bila tidak, dan promosikan ke kit hanya bila jelas dapat dipakai ulang. Ilustrasi keluar lewat `KeluarSerah` pada jendela yang sama dengan `serahPada` bloknya. Bila blok tipografi yang tinggi menyisakan pita ilustrasi yang sempit, geser posisi blok ke atas (ukuran kata/tangga tipe TIDAK berubah) agar ilustrasi mendapat wilayah yang layak — penyesuaian posisi seperti ini dicatat di komentar komposisi (pilot v4: K1 420→385, K4 566→490).
4. **Zoom sinematik:** bungkus isi bagian dengan pola `ZoomBagian` (push-in selama pembangunan, pull-out pada jendela serah) per sub-bagian di atas.
5. `KeluarAdegan` hanya membungkus pergantian adegan sungguhan dalam produksi panjang (mulai di jeda batas, selaras jeda antaradegan BRAND #8), bukan pergantian bagian biasa.
6. **Audio penuh (WAJIB):** narasi + bed `musik-latar.wav` pada ±0,15 (jalur `sfx/musik-latar.wav`, `loop`, envelope memudar masuk/keluar) + daftar isyarat SFX per gerak: pop/klik per kata kunci dan langkah bangun ilustrasi, naik per koin/tumpukan, tik-koin + ding pada penghitung, geser-kertas pelan pada momen serah-terima, whoosh hanya pada transisi adegan sungguhan (aturan suara: tidak ada gerak yang senyap; zoom kontinu tidak diberi isyarat). Verifikasi campuran dengan pengukuran loudness/puncak dan level bed terukur pada jeda antar kalimat (pilot v4: bed pada jeda murni rata-rata −34,2 dB vs narasi aktif −21,5 dB — bed ±13–16 dB di bawah narasi, narasi selalu jelas di atas).
7. QC stills: triplet per batas bagian (frame tenang sebelum, titik tengah serah-terima, frame tenang sesudah dengan tepat satu blok), frame terpadat tiap bagian, still tahap bangun ilustrasi (awal/tengah/lengkap per bagian), rangkaian lulus-bisu (still bagian lengkap saja, dinilai per kalimat), frame terakhir, dan ukur tinta pahlawan + batas zona aman (x ≤ 990, dasar teks esensial ≤ 1530) dari still, bukan dari perkiraan ukuran font.
8. **Kelengkapan lapisan (BRAND Format 2 butir (k)):** pola ini berlaku utuh untuk produksi DAN pilot/uji. Merakit sebagian lapisan saja (mis. tipografi tanpa ilustrasi kaya, atau visual tanpa audio) BUKAN uji yang sah dan dilarang.

## 7. Alur perakitan baku

1. **Naskah** per kalimat (satu kalimat = satu beat visual). Teks caption berasal dari naskah ini.
2. **Storyboard** per kalimat: pilih arketipe + variannya per adegan, jalankan **Daftar Periksa Variasi** (bagian 8). Data diverifikasi dari basis data (SMtracker) pada langkah ini; angka contoh tidak pernah tampil.
3. **Suara**: render VO Orus expressive (model dan prompt gaya per BRAND), ASR-cek awal render, lalu **sisipkan hening 0,5 dtk di setiap batas adegan** dan geser timing (model `kit/timing.ts`).
4. **Props timing**: turunkan kata/kalimat dari ASR trek final ber-jeda (struktur `{sentences: [{text, start, end, words}], words: [{text, start, end, cap}]}`).
5. **Rakit** komposisi dari komponen kit: bingkai merek (BrandingAtas + CaptionPotongan + BatangProgres) + adegan per Sequence + TutupPotong di batas + daftar Sfx per beat storyboard.
6. **QC stills-first**: render still di tiap pergantian adegan dan titik tengah transisi; periksa zona aman, tahan baca, bangun kumulatif, label tidak tertutup, kontras. Perbaiki dari still, bukan dari render penuh.
7. **Render potongan** (`render-chunks.sh`) lalu verifikasi dekode; daftarkan folder potongan ke `video/chunk-manifest.tsv` saat video terbit (aturan siklus hidup BRAND #9).

## 8. Daftar Periksa Variasi (langkah storyboard, wajib)

- [ ] Latar setiap adegan berbeda dari video sebelumnya; tidak ada latar yang mendominasi dua video berturut-turut. Campur terang/gelap mengikuti busur cerita.
- [ ] Varian grafik dirotasi: video ini tidak memakai jenis grafik utama yang sama dengan video sebelumnya (batang ↔ garis ↔ tumpukan penghitung).
- [ ] Layout perbandingan dirotasi (sejajar ↔ bertumpuk) bila adegan perbandingan dipakai.
- [ ] Varian masuk elemen divariasikan (pop/naik/kiri/kanan/pudar), tidak satu varian untuk semua elemen.
- [ ] Pose maskot dipilih per fungsi adegan (menyambut/menjelaskan/reaksi/detektif) dan ada adegan tanpa maskot; pose yang sama tidak dipakai untuk fungsi yang sama dua video berturut-turut tanpa alasan.
- [ ] Urutan dan jumlah adegan mengikuti bentuk cerita ini, bukan menyalin urutan video sebelumnya.
- [ ] Stempel/banner dipakai hemat dan pada beat yang berbeda jenisnya dari video sebelumnya.
- [ ] Sampul divariasikan mengikuti aturan sampul BRAND (komposisi dan mode terang/gelap bergantian).
- [ ] Bila cerita butuh pola yang belum ada: tambahkan VARIAN BARU ke komponen terkait dan catat di dokumen ini, jangan memaksakan pola lama.

## 9. Bukti (2026-12-06)

- `src/KitBuktiFutr.tsx` (komposisi `KitBuktiFutr`): video FUTR dirakit ulang murni dari kit dengan data/timing identik. Still pada 10 cap waktu QC v2 di `video/kit-proof/paritas/` — selisih piksel rata-rata (MAE) terhadap still referensi v2: 1,7–2,5 (setara derau kompresi JPEG/H.264 pada referensi; pemeriksaan visual pada 1,0 / 36,0 / 44,5 / 57,0 / 90,0 / 125,0 identik, termasuk label legenda grafik batang dan pendaratan penghitung yang persis).
- `src/KitBuktiVarian.tsx` (komposisi `KitBuktiVarian`): tiga kombinasi varian yang TIDAK dipakai FUTR, still di `video/kit-proof/varian/`: (A) gelap bg-19 + GrafikGaris mode gelap + perbandingan bertumpuk + maskot ide + masuk kiri; (B) bg-08 + TumpukanPenghitung 2 baris + DaftarPeriksa + maskot kaget; (C) bg-07 + GrafikBatang 4 kolom + stempel aksen + perbandingan sejajar nada positif.
- Komposisi lama (`ShortUjiF1` dan lainnya) tidak diubah dan tetap terdaftar di `Root.tsx`; `npm run typecheck` bersih.

## 10. Batasan yang diketahui (jujur)

- Elemen ilustrasi khas satu cerita tetap kode lokal adegan, bukan komponen: kaca pembesar dan ikon kerumunan pada adegan "tanpa katalis" FUTR, dan transisi dorong maskot menuju CTA. Kit menggeneralisasi arketipe yang berulang antar cerita; ilustrasi satu-kali pakai digeneralisasi hanya bila cerita berikutnya membutuhkannya (saat itu jadikan varian baru).
- `GrafikBatang` mengasumsikan paling banyak ±5 batang terbaca nyaman; seri lebih panjang gunakan `GrafikGaris`.
- `TumpukanPenghitung` membawa posisi baku adegan tunggal (atas 520); untuk menumpuknya dengan elemen lain dalam satu adegan, bungkus ulang sesuai kebutuhan komposisi.

## 11. Gerbang Anti-Cacat Visual — daftar periksa QC wajib (SEMUA produksi, semua format)

Lahir dari audit tangkapan layar Adryan atas video #7 v2 (2026-12-06): v2 lolos QC agen tetapi gagal di mata pemiliknya, karena cacatnya hidup di frame transisi dan tengah animasi, sementara still QC diambil pada frame yang sudah tenang. Keenam gerbang ini adalah syarat lulus sebelum render final diserahkan; kegagalan satu butir = perbaiki dan QC ulang. Selaras dengan BRAND.md Aturan Produksi #12.

- [ ] **1. Zona larangan teks adalah kendala pembangunan, bukan pemeriksaan akhir.** Setiap blok teks punya bounding box yang tidak boleh dimasuki elemen ilustrasi/kartu/ponsel/lintel/motif pada frame MANA PUN, termasuk selama animasi masuk/keluar dan transisi antar kalimat. Hitung zona dari jangkauan PENUH gerak elemen (posisi akhir + amplitudo layang/goyang/spring). Teks kalimat berikutnya tidak pernah masuk atau terlihat sebelum blok sebelumnya tuntas keluar; bila harus bertumpuk, pisahkan vertikal dengan jelas dan nol tumpang tindih.
- [ ] **2. QC stills WAJIB mengambil frame di titik rawan, bukan hanya frame yang sudah settle.** Titik tengah transisi antar kalimat, titik tengah animasi penghitung (saat frasa angka sedang diucapkan), dan frame terpadat tiap adegan ilustrasi. Cacat yang hanya muncul sesaat di tengah animasi tetap cacat.
- [ ] **3. Cek duplikasi teks.** Tidak ada frasa yang tampil dua kali dalam satu bingkai: judul vs label ilustrasi vs stempel vs teks lintel. Bila frasa yang sama dibutuhkan dua peran, salah satu tampil tanpa teks (elemen dekoratif murni).
- [ ] **4. Cek desain skala diagram.** Perbandingan angka WAJIB satu diagram terpadu: kedua sisi terlihat dalam satu bingkai dengan perbedaan tinggi batang tipis-sedang (skala visual termampat), tanpa diagram kedua/inset/lensa pembesar, dan figur angka persis + menonjol di kedua sisi — kejujuran angka hidup di figurnya, bukan di proporsionalitas harfiah batang. Penghitung mengikuti aturan terkunci (mulai bersamaan frasa angkanya, mendarat tepat di akhir frasa); penghitung yang SEDANG berjalan atau belum mendarat BUKAN cacat dan tidak boleh "diperbaiki" menjadi cacat.
- [ ] **5. Cek isi bingkai per ketukan (bukan per adegan).** Tidak ada ketukan narasi dengan wilayah mati besar: periksa isi bingkai pada tiap ketukan, bukan rata-rata adegan. Perbesar komposisi atau tambah elemen pendukung yang setia pada narasi sampai aturan isi ±80% bingkai terpenuhi di ketukan itu juga (semua teks esensial tetap di atas y=1530).
- [ ] **6. Cek anti-anotasi produksi.** Tidak ada kalimat instruksi, catatan produksi, penjelasan desain, atau label internal QC yang tampil sebagai teks layar di dalam video. Teks layar hanya boleh berisi teks narasi, figur data, dan label yang merupakan bagian dari cerita. Setiap kalimat yang ditujukan kepada pembuat video dan bukan kepada penonton adalah cacat (kasus nyata: catatan "satu diagram · angka persis, tinggi batang dimampatkan" yang terender di video #7 v3, koreksi Adryan 2026-12-06).
