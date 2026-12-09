# Katalog Primitif Gerak — Wealthnest Dynamic Illustration

Format tiap primitif mengikuti templat motion-prompt: **nama + nomor elemen
sumber → makna satu baris → fase masuk/tahan/keluar (detik) → rumus easing →
overshoot/stagger → pola slot (loop / tahan di `uHold` / exit) → pasangan SFX
→ larangan**. Semua angka adalah angka sumbernya (kepala spesifikasi lengkap
dipin di `pin-motion-prompt/`); skala piksel elemen sumber (kartu 539×208)
disesuaikan ke bingkai 1080×1920, angka waktunya tidak berubah.

Pasangan SFX merujuk perpustakaan resmi BRAND.md (`video/public/sfx/`):
whoosh, whoosh-bulu, geser-kertas, pop, ding, koin, tik-koin, naik, turun,
klik, lonceng. Gerak tanpa SFX adalah cacat produksi; gerak kontinu yang
halus (napas latar, paralaks) tidak diberi isyarat per frame — isyaratnya
cukup pada momen masuk/keluar lapisan.

---

## A. Masuk & teks

### A1. Stagger Bertingkat — motion-prompt #002 (pack motion)
- **Makna:** beberapa item (batang, baris, kartu) berdiri satu demi satu dari
  kiri, memimpin mata melintasi daftarnya.
- **Fase:** masuk per item mulai 0,15 + 0,12·i dtk, tumbuh 0,5 dtk; titik
  penanda di atas item menyusul 0,34 dtk setelah itemnya; keluar menyusut
  mulai 1,78 + 0,045·i dtk selama 0,26 dtk.
- **Easing:** tumbuh backOut s=2,6; titik penanda spring `1 − e^(−7t)·cos(16t)`;
  keluar cubic ease-in.
- **Slot:** main-sekali-lalu-tahan (tahan sesudah item terakhir mapan);
  perpanjang tahan, jangan regangkan stagger.
- **SFX:** pop per item, ding pada item terakhir.
- **Larangan:** jangan untuk satu item tunggal (itu bukan stagger); jumlah
  item >7 membuat mata kehilangan urutan — pecah jadi dua ketukan.

### A2. Gambar Garis (Line Draw) — motion-prompt #004 (pack motion)
- **Makna:** garis/kurva menggambar dirinya; goresannya adalah isi klaimnya
  (kurva harga, garis tren, garis bawah penekanan).
- **Fase:** sumbu menggambar 0,08–0,70 dtk; garis utama 0,40–1,95 dtk; ujung
  panah membuka 1,90–2,20 dtk; lingkaran penanda puncak 2,20–2,80 dtk; hapus
  (bila dipakai) dari ujung awal: penanda 3,50–4,00, garis 3,65–4,45, sumbu
  3,85–4,55 dtk. Titik penunggang menaiki ujung garis selama menggambar.
- **Easing:** cubic ease-in-out untuk sumbu dan garis; panah backOut s=2,5.
- **Slot:** main-sekali-lalu-tahan untuk chart yang menetap; varian hapus
  hanya untuk transisi keluar diagram.
- **SFX:** geser-kertas pelan selama menggambar, ding saat panah membuka.
- **Larangan:** garis tidak pernah tampil utuh sejak frame pertama
  (visibilitas prematur); label angka tidak ikut terhapus oleh varian hapus
  sebelum frasanya selesai. Komponen kit: `KurvaGambarDiri`.

### A3. Ungkap Topeng (Mask Reveal) — motion-prompt #005 (pack motion)
- **Makna:** judul menyeruak dari balik tepi tak terlihat yang ditandai satu
  garis — masuk yang bersih dan tersusun.
- **Fase:** garis pembagi tumbuh dari tengah 0,10–0,50 dtk; teks atas naik ke
  tempatnya 0,35–1,00 dtk (dari 120 px di bawah garis); teks bawah turun
  0,55–1,15 dtk; keluar: atas naik 150 px 1,70–2,05 dtk, bawah turun
  1,75–2,05 dtk, garis menyusut 2,05–2,30 dtk. Opasitas tidak berubah;
  teks tersembunyi hanya oleh clip.
- **Easing:** garis cubic ease-in-out; teks quintic ease-out; keluar atas
  backIn s=1,2, keluar bawah cubic ease-in.
- **Slot:** main-sekali-dengan-exit pada kecepatan rancangan; selaras resep
  mask/clip iArt kinetic-typography.
- **SFX:** whoosh-bulu pada masuk, geser-kertas pada keluar.
- **Larangan:** jangan digabung sapuan blok aksen pada kata yang sama
  (dua mekanisme penekanan bertumpuk = ramai).

### A4. Mesin Ketik (Typewriter) — motion-prompt #006 (pack motion)
- **Makna:** teks diketik karakter demi karakter — untuk kutipan, istilah
  yang "sedang dicari", atau pertanyaan penonton.
- **Fase:** mulai 0,30 dtk, satu karakter per 0,24 dtk; karakter baru
  mengecil dari skala 1,35 → 1 mengikuti `1 + 0,35·e^(−16t)`; kursor solid
  selama mengetik, berkedip periode 0,94 dtk (nyala 0,5 dtk) sesudahnya.
- **Slot:** main-sekali-lalu-tahan di akhir ketikan.
- **SFX:** klik per karakter (pelan, di bawah narasi), ding di akhir.
- **Larangan:** BUKAN sistem caption — caption Format 1 tetap chunk 2–3 kata
  hard-cut dan Format 2 tetap tipografi kinetik per kelompok frasa. Primitif
  ini hanya untuk elemen cerita di dalam ilustrasi (mis. teks di layar
  ponsel ilustrasi), tidak pernah untuk teks narasi.

### A5. Hitung Naik (Count-Up) — motion-prompt #007 (pack motion)
- **Makna:** angka berlari naik dan mengunci di nilai akhirnya — angka terasa
  besar dan bertumbuh.
- **Fase:** pudar masuk 0,10–0,40 dtk; hitung 0,45–2,90 dtk; mendarat di
  2,90 dtk; pudar keluar (bila dipakai) 4,00–4,40 dtk.
- **Easing:** nilai = target × (1 − (1 − p)^4) — cepat di awal, melambat di
  akhir (quartic ease-out); TIDAK linear untuk angka yang dibaca penonton
  (aturan iArt data-animation: linear terasa robotik; pengecualian hanya
  sumbu waktu yang memang stabil). Pendaratan: skala
  `1 + 0,07·e^(−7t)·cos(15t)` dan warna beralih ke warna penekanan.
- **Slot:** durasi hitung mengikuti frasa angkanya (aturan BRAND (c):
  mulai bersamaan frasa angka, antisipasi ≤0,3 dtk, mendarat tepat di akhir
  frasa) — sesuaikan jendela hitung ke frasa, rumus easingnya tetap.
- **SFX:** tik-koin selama menghitung, ding pada nilai akhir (wajib, BRAND).
- **Larangan:** penghitung tidak pernah diam di angka 0 menunggu frasanya;
  digit harus lebar tetap/rata kanan agar tidak bergoyang menyamping.
  Komponen kit: `TumpukanTumbuh` (varian tumpukan) dan penghitung di
  `KurvaGambarDiri`.
- **Nuansa langkah (kalibrasi motionmaxxing, `kalibrasi-gerak.md` §7):**
  angka pahlawan yang dibaca sebagai klaim sebaiknya MELANGKAH per frame
  dengan langkah yang meluruh (15–23 langkah dalam 0,5–0,9 dtk; tiga
  frame terakhir nyaris diam) sehingga nilai terasa mendarat, bukan
  berhenti; nilai boleh dilompati dan ditahan 1–3 f per nilai. Angka
  yang hanya tekstur bukti (bukan klaim yang sedang dibacakan) tampil
  utuh sejak awal TANPA hitung naik. Peran menentukan nilai akhir:
  klaim berakhir di angka bulat, data nyata di figur persis tak-bulat —
  di rumah kita figur persis selalu menang.

### A6. Tipografi Kinetik Semantik — motion-prompt #008 (pack motion)
- **Makna:** kata bergerak sesuai artinya: meregang, memantul, berputar,
  menghantam. Untuk kata kunci beat Format 2, di dalam tangga tipe dan
  kosakata masuk BRAND (f)/(h) yang tetap mengikat lebih dulu.
- **Fase & angka (per kata 1,175 dtk; keluar 0,2 dtk terakhir, pudar + naik
  46 px cubic ease-in):**
  - *Meregang:* skala-x 0,3 → 1 dengan spring `1 − e^(−4,2t)·cos(12t)`;
    skala-y = 1/√skala-x (volume terjaga).
  - *Memantul:* karakter stagger 0,10 dtk; tinggi pantul
    78 px × |sin(πt/0,4)| × e^(−2,6t); squash vertikal sampai 16% saat
    menyentuh tanah.
  - *Berputar:* karakter stagger 0,12 dtk; rotasi −360° → 0° dalam 0,62 dtk
    backOut s=1,3; skala 0 → 1 dalam 0,25 dtk cubic ease-out.
  - *Menghantam (slam):* skala 3,4 → 1 dalam 0,18 dtk cubic ease-in; sesudah
    benturan guncangan horizontal `10px × e^(−9t) × sin(38t)`, squash
    vertikal `20% × e^(−11t)`, 8 garis radial selama 0,4 dtk.
- **Slot:** main-sekali per kata sesuai awal kata ASR-nya.
- **SFX:** pop untuk memantul/meregang, whoosh pendek + ding tumpul untuk
  slam (selaras aturan stempel BRAND: menghantam ±0,25 dtk, maks 1× per
  adegan).
- **Larangan:** maksimal satu kata semantik berat (slam) per beat; jangan
  menimpa kata sambung Playfair (kata sambung tetap rise+deblur tenang).

### A7. Acak Teks (Text Scramble) — motion-prompt #129 (pack motion2)
- **Makna:** karakter acak berputar lalu mengunci menjadi kata yang benar
  dari kiri ke kanan — nuansa dekode/data.
- **Fase:** slot mengunci pada 0,45 + 0,18·i dtk; huruf yang baru mengunci
  berwarna penekanan 0,22 dtk lalu normal, mengecil dengan
  `1 + 0,2·e^(−14t)`; karakter belum terkunci berganti ±setiap 0,062 dtk.
- **Slot:** main-sekali-lalu-tahan.
- **SFX:** klik sangat pelan per kunci, ding pada kata utuh.
- **Larangan:** hanya untuk istilah/ticker/kode pendek (≤ ±8 karakter);
  jangan untuk kalimat narasi. Di Remotion, "acak" WAJIB deterministik dari
  nomor frame (hash frame+indeks), bukan `Math.random()` — render harus
  dapat direproduksi frame demi frame.

### A8. Teks Bergelombang (Wave Text) — motion-prompt #130 (pack motion2)
- **Makna:** huruf naik-turun berurutan seperti gelombang — ringan, ritmis.
- **Fase:** gelombang penuh 1,567 dtk (3 gelombang per siklus 4,7 dtk);
  offset vertikal huruf i = −28·sin(φ − 0,62·i), φ = 2π × 3 × t / 4,7;
  huruf yang naik meregang vertikal 1 + 0,06·s.
- **Slot:** loop selama beat berjalan.
- **SFX:** tanpa isyarat per huruf; pop pada masuknya baris.
- **Larangan:** jangan untuk kata penekanan serius/angka; maksimal satu baris
  pendek per video (mudah terasa seperti hiasan bila berulang).

## B. Fisika & kehidupan ilustrasi

### B1. Antisipasi (Anticipation) — motion-prompt #121 (pack motion2)
- **Makna:** elemen menarik diri melawan arah geraknya dan memampat sebelum
  melesat — gerak terasa berbobot dan disengaja.
- **Fase:** ancang-ancang 0,20–0,95 dtk (mundur 44 px melawan arah, squash
  1,22 lebar × 0,76 tinggi, miring mundur 0,18 rad, quadratic ease-in-out);
  lesatan 0,95–1,38 dtk (backOut s=1,1, overshoot ringan; regangan sampai
  1,55 × 0,72 pada 60% pertama lesatan, miring maju 0,08 rad); pendaratan:
  goyangan lebar/tinggi berlawanan `0,13·e^(−7t)·sin(17t)`.
- **Slot:** main-sekali, dipasang tepat sebelum gerak utama elemennya.
- **SFX:** geser-kertas pada ancang-ancang, whoosh pada lesatan.
- **Larangan:** jangan untuk elemen yang memang harus terasa instan
  (stempel, angka mendarat) — antisipasi di sana terasa seperti jeda.

### B2. Susulan Gerak (Follow-Through) — motion-prompt #122 (pack motion2)
- **Makna:** tubuh utama berhenti, bagian yang menempel padanya (timbangan
  pan, panah penanda, ekor, label gantung) terus berayun lalu tenang.
- **Angka:** pegas bagian menempel dimodelkan sebagai osilator teredam —
  frekuensi alami ±11 rad/s untuk bagian ringan (peredam rendah, mis.
  koefisien redam ±5,5 pada persamaan sumber), ±7,5 rad/s untuk bagian lebih
  berat; jejak geraknya tertinggal ±0,037 dtk per segmen pada rantai
  bersegmen. Lenyapkan ayunan ke 0 dengan smoothstep pada 0,3 dtk terakhir
  slot agar sambungan loop tidak berjahit.
- **Implementasi kit:** ayunan sudut `A·e^(−λt)·sin(ωt)` dengan λ ±2,8–3,5
  dan ω ±7–11 rad/s adalah padanan praktisnya di Remotion (lihat
  `TimbanganBerayun`).
- **SFX:** klik pelan saat tubuh berhenti; ayunannya sendiri tanpa suara.
- **Larangan:** amplitudo susulan tidak boleh menggeser elemen keluar zona
  larangan teks — hitung jangkauan penuh ayunan saat menata komposisi
  (KIT.md §11 butir 1).

### B3. Jongkok–Regang (Squash & Stretch) — motion-prompt #011 (pack motion)
- **Makna:** elemen memampat saat mendarat dan meregang saat lepas landas —
  berat dan kelenturan.
- **Angka:** pada 10% awal/akhir pantulan, skala vertikal bergerak antara
  0,52 (benturan) dan 1,28 (lepas); di udara skala vertikal =
  1 + 0,28·s³ (s = offset waktu ternormalisasi dari puncak); skala
  horizontal selalu 1 ÷ vertikal (volume terjaga); transformasi berjangkar
  di kaki elemen.
- **Slot:** mengikuti gerak pantul elemennya.
- **SFX:** pop tumpul pada benturan.
- **Larangan:** jangan pada tipografi Anton (huruf tidak boleh berubah
  proporsi kecuali primitif A6 meregang yang memang dirancang untuk itu).

### B4. Ubah Bentuk (Shape Morph) — motion-prompt #012 (pack motion)
- **Makna:** satu bentuk berubah mulus menjadi bentuk lain tanpa potongan —
  transformasi konsep (uang → aset, kebiasaan → hasil).
- **Fase:** tiap bentuk tahan dulu, lalu morph 0,58 dtk pada jendela
  0,62 dtk terakhir sebelum akhir segmennya; skala membengkak
  `1 + 0,07·sin(π × progres)` selama morph.
- **Easing:** interpolasi titik-ke-titik linear dengan progres backOut
  s=1,6 (overshoot ringan); warna berbaur quadratic ease-in-out.
- **Slot:** main-sekali per pasangan bentuk.
- **SFX:** whoosh-bulu selama morph, ding saat bentuk baru mapan.
- **Larangan:** kedua bentuk harus digambar dari jumlah titik/segmen yang
  sebanding; morph teks → bentuk dilarang (teks tidak pernah berubah jadi
  gambar di tengah frasanya).

### B5. Denyut (Pulse) — motion-prompt #125 (pack motion2)
- **Makna:** elemen berdenyut seperti detak — indikator hidup, penanda
  "sedang berjalan", titik ujung kurva.
- **Angka:** satu detak per 1,175 dtk, detak ganda (lub-dub): skala =
  1 + 0,26·G(0,20; 0,065) + 0,15·G(0,44; 0,07), G = gaussian
  e^(−((t−pusat)/lebar)²); cincin menyebar dari 0,16 dan 0,40 dtk, skala
  1,2 → 2,4 dalam 0,8 dtk cubic ease-out, opasitas 0,75 → 0.
- **Slot:** loop selama elemennya aktif.
- **SFX:** tanpa isyarat berulang (denyut adalah gerak latar elemen);
  ding hanya saat elemen pertama muncul.
- **Larangan:** denyut BUKAN untuk angka/data yang sedang dibaca persis;
  amplitudo pada penanda kurva Jejak Tape dikecilkan agar tidak menggeser
  bacaan ujung garis.

### B6. Goyang Gelisah (Wiggle) — motion-prompt #124 (pack motion2)
- **Makna:** elemen bergoyang kecil tak beraturan dan tidak pernah berhenti —
  gelisah, mendesak, menarik mata.
- **Angka:** sudut = jumlah 4 gelombang sinus 23/31/43/59 siklus per
  4,7 dtk, amplitudo 0,085/0,065/0,05/0,035 rad; jitter posisi x 29/47/61
  siklus (4/3/2 px), y 37/53 siklus (2,4/1,8 px). Semua frekuensi bilangan
  bulat per siklus → loop menyambung mulus.
- **Slot:** loop.
- **SFX:** lonceng hanya pada kemunculan pertama (elemen notifikasi);
  goyangannya tanpa suara.
- **Larangan:** satu elemen wiggle per frame maksimal; jangan pada elemen
  yang memikul angka persis.

### B7. Loop Ping-Pong — motion-prompt #127 (pack motion2)
- **Makna:** gerak berjalan ke ujung lalu kembali menyusuri jalur yang sama
  seperti diputar balik — siklus dua arah (beli ↔ jual, naik ↔ turun).
- **Angka:** satu putaran penuh 4,7 dtk (2,35 maju + 2,35 mundur, progres
  g: 0 → 1 → 0 linear); bayangan ekor 4 salinan berjarak 0,045 dtk,
  opasitas 0,1–0,4.
- **Slot:** loop murni, tanpa jahitan.
- **SFX:** naik pada arah maju, turun pada arah mundur, hanya pada titik
  balik pertama.
- **Larangan:** jangan untuk proses satu arah yang bermakna (akumulasi tidak
  boleh ping-pong — akumulasi tidak mundur).

### B8. Gerak Cair (Liquid Motion) — motion-prompt #013 (pack motion)
- **Makna:** gumpalan lunak meregang, pecah menjadi tetes, menyatu lagi —
  aliran yang organik (arus uang yang "cair", likuiditas).
- **Angka:** lingkaran pemimpin bergerak 300 px dalam 1,10 dtk dengan
  cubic-bezier(0,7; 0; 0,2; 1); 7 lingkaran pengikut menyusul berjeda
  0,065 dtk, radius menyusut 44 → 15, goyangan vertikal ±6 px; tampilan
  menyatu dicapai lewat blur + ambang alpha.
- **Slot:** loop atau main-sekali-lalu-tahan pada keadaan menyatu.
- **SFX:** whoosh-bulu sangat pelan pada regangan utama.
- **Larangan:** di Remotion kita, tiru ANGKA dan ritmenya dengan bentuk SVG
  palet terminal — jangan memakai gradasi warna sumber (mint→biru→violet);
  palet terminal selalu menang.

## C. Komposit khas Wealthnest (gabungan primitif + doktrin)

### C1. Antrean Mengalir (arus uang / order book)
- **Sumber:** #015 Partikel + #016 Paralaks + tata bahasa grafik keuangan
  huashu (sumbu dulu, lalu data, label satu hal).
- **Makna:** aliran tidak pernah berhenti selama ketukan: chip antrean
  bid/ask dan titik arus bergerak terus menyusuri jalurnya.
- **Angka partikel sumber (#015):** 84 partikel, kecepatan awal horizontal
  ±190 px/dtk, ke atas 250–400 px/dtk, gravitasi 470 px/dtk², umur ≤1,5 dtk
  (pudar masuk 0,06 dtk, pudar keluar 30% terakhir), skala 1,15 → 0,7,
  periode ulang 2,35 atau ±1,57 dtk, seed tetap (deterministik). Di kit,
  bentuknya disederhanakan menjadi arus titik + chip menyusuri jalur
  horizontal/vertikal dengan kecepatan konstan dan wrap mulus
  (`AntreanMengalir`).
- **Slot:** loop selama ketukan berjalan.
- **SFX:** tik-koin sangat pelan hanya bila arus itu arus uang yang sedang
  dihitung; selain itu tanpa isyarat berulang.
- **Larangan:** kecepatan arus tidak boleh berubah mengikuti emosi narator —
  arus yang mempercepat diri tanpa data adalah klaim palsu.

### C2. Tumpukan Tumbuh (akumulasi / pertumbuhan)
- **Sumber:** #007 Hitung Naik + #002 Stagger + tata bahasa chart iArt.
- **Makna:** balok/koin/batang bertambah satu demi satu dan penghitungnya
  berjalan bersamaan — akumulasi terlihat, bukan diceritakan.
- **Angka:** blok ke-i masuk pada stagger 0,12 dtk (backOut s=2,6, tumbuh
  0,5 dtk); penghitung quartic ease-out (A5) mendarat di akhir frasa;
  tumpukan TIDAK pernah menyusut di dalam ketukan yang sama.
- **Slot:** main-sekali-lalu-tahan. Komponen kit: `TumpukanTumbuh`.
- **SFX:** koin per blok (pelan), tik-koin di bawah penghitung, ding akhir.
- **Larangan:** tinggi tumpukan mengikuti data/figur persisnya (aturan
  Visual Data BRAND); jangan menumpuk melebihi figur demi efek.

### C3. Timbangan Berayun (perbandingan dua sisi)
- **Sumber:** #121 Antisipasi + #122 Susulan Gerak, diterjemahkan ke fisika
  ayunan teredam.
- **Makna:** dua sisi dibandingkan oleh timbangan yang BERAYUN FISIK selama
  ketukan — miring, melewati setimbang, kembali, mengecil — bukan diam
  setelah miring pertama (kasus beku video #11).
- **Angka:** sudut lengan θ(t) = θ0 · e^(−λt) · cos(ωt) dengan λ ±0,9–1,4
  dan ω ±2,6–3,4 rad/s untuk ayunan besar yang terbaca (periode ±1,9–2,4
  dtk, meluruh ke <5% dalam ±2,5–3,5 dtk), lalu ayunan sisa mikro
  ±0,4° berperiode sama selama ketukan berjalan; panci dan isinya
  counter-rotate agar tetap tegak, talinya mengikuti sudut lengan. Sisi
  yang lebih berat menentukan θ0 dan arah miring awal; selisih berat dari
  data menentukan θ0 (maks ±9°).
- **Slot:** main-sekali (ayunan besar) → loop mikro selama ketukan.
  Komponen kit: `TimbanganBerayun`.
- **SFX:** klik pada titik balik pertama, geser-kertas pelan pada ayunan
  besar pertama; ayunan mikro tanpa suara.
- **Larangan:** timbangan tidak boleh berhenti total di tengah ketukan;
  vonis perbandingan tetap dibaca dari figur/label persisnya, bukan dari
  sudut akhir ayunan.

### C4. Retakan Menyebar (risiko / tekanan)
- **Sumber:** tata bahasa tekanan huashu + #012 (progres bentuk) + draw-on
  #004 untuk jalur retaknya.
- **Makna:** tekanan menumpuk terlihat (jarum/indikator naik), lalu retakan
  menyebar cabang demi cabang dari titik benturan selama ketukan berjalan.
- **Angka:** fase tekanan 0,8–1,5 dtk (indikator naik quartic ease-out);
  retak utama menggambar 0,5–0,8 dtk (trim-path ease-in-out); cabang
  menyusul stagger 0,09–0,14 dtk per cabang, masing-masing 0,3–0,5 dtk;
  serpihan jatuh dengan gravitasi semu sesudah cabangnya selesai; denyut
  mikro pada titik benturan (B5, amplitudo separuh) selama sisa ketukan.
- **Slot:** main-sekali-lalu-tahan (retakan tidak menyembuh sendiri).
  Komponen kit: `RetakanMenyebar`.
- **SFX:** naik pelan selama fase tekanan, bunyi retak = klik beruntun
  pelan per cabang (atau geser-kertas kasar), ding TIDAK dipakai (ding
  berkonotasi positif).
- **Larangan:** retakan tidak boleh memasuki zona larangan teks pada
  jangkauan penuh cabangnya; jangan memakai primitif ini untuk kabar baik
  yang "membuka jalan" — itu klaim lain (pakai A2/A3).

### C5. Diagram Bertahap (build-up → tahan → bersihkan)
- **Sumber:** pack diagram motion-prompt #217–240 + iArt diagram-animation
  (urutan ungkap: simpul → tepi → label; fokus + konteks; tahan tiap langkah
  0,5–1,5 dtk).
- **Makna:** diagram sebab-akibat/proses terbangun bagian demi bagian
  mengikuti urutan narasi, menahan, lalu membersihkan diri untuk bagian
  berikutnya.
- **Angka:** langkah bangun mengikuti ketukan kata ASR elemennya; tiap
  langkah selesai ditahan ≥0,5 dtk sebelum langkah berikut; elemen aktif
  beropasitas penuh, konteks yang sudah lewat 55–70%; bersihkan memakai
  jurus keluar yang sama dengan rotasi bagian itu.
- **Slot:** main-sekali-dengan-exit per bagian.
- **SFX:** pop per simpul, geser-kertas per tepi/konektor, ding per label
  kunci.
- **Larangan:** tidak pernah menampilkan diagram utuh sejak awal lalu
  menyorotinya — itu poster, bukan animasi (dan melanggar visibilitas
  prematur). Jenis diagram dari pack sumber yang relevan ke Wealthnest:
  pohon logika #219, piramida #220, matriks 2×2 #218, Venn #217, corong
  (funnel), pengukur (gauge) — spesifikasi per elemennya ada di repo
  motion-prompt dan dipin lokal hanya bila benar-benar dipakai produksi.

### C6. Kamera: Dolly vs Zoom (kosakata pack camera/camera2)
- **Dolly-in:** kamera (bingkai pandang) bergerak mendekat — paralaks antar
  lapisan berubah. **Zoom-in:** kamera diam, panjang fokal berubah — tanpa
  paralaks. Keduanya gerak yang berbeda; storyboard WAJIB menyebut yang
  mana.
- Di Wealthnest, lapisan kamera berdiri BRAND (j) amendemen adalah
  padanannya: push-in terukur +1–3% per bagian (laju ±0,9–1,3%/dtk) +
  pan lambat mengikuti posisi ilustrasi, easing smoothstep, pull-out lembut
  pada serah-terima. **Rack focus** (fokus berpindah antar lapisan, blur
  12 px → 0 pada sasaran) hanya untuk memindahkan perhatian antar dua
  jangkar visual dalam satu bagian; **whip pan** hanya untuk transisi
  adegan sungguhan, bukan antar frasa.
- **Larangan:** zoom bolak-balik/loop, zoom sebagai satu-satunya gerak pada
  panel statis, kamera menggantikan gerak subjek (BRAND (j)).

### C7. Aliran Osiloskop (Oscilloscope Stream) — video-shotcraft `chart-live-moves` A
- **Sumber:** kartu data video-shotcraft (Apache-2.0, Vincent Wei),
  ekstraksi batch-2 2026-12-08. Komponen kit: `AliranOsiloskop`.
- **Makna:** kurva ditulis real-time di tepi kanan dan data lama mengalir
  keluar ke kiri — sistem yang "hidup"; di tengah jalan satu lonjakan
  peristiwa memuncak dan terbaca sebagai kejadian, bukan dekorasi.
- **Angka sumber:** jendela sampel bergeser **8 px/f** (5,5 px/f sudah
  terasa, 8 lebih tegas); gelombang adalah **fungsi murni** dari posisi
  dunia (larangan keras: acak per frame); lonjakan berbentuk pulsa
  gaussian dengan **prakursor kecil + puncak amplitudo 2,2× gelombang
  dasar + gempa susulan meluruh**; pada lonjakan, bacaan angka melompat
  besar dan beralih ke warna penekanan; sesudah peristiwa: **rem berhenti
  sejati** (aliran berhenti total) lalu kamera **mendorong pelan ke arah
  lonjakan**; ekor sesudah peristiwa **≥36 f diam sejati**.
- **Slot:** main-sekali (aliran → peristiwa → rem → tahan); total gaya
  sumber 165–192 f. Perpanjang tahan di ekor, jangan perlambat aliran.
- **SFX:** satu tick peringatan pada lonjakan; aliran dasarnya tanpa
  isyarat berulang.
- **Larangan:** lonjakan peristiwa hanya SATU kali per pemakaian (dan
  primitif ini maksimal satu kali per film, lihat C9); konteks wajib
  grafik sungguhan (sumbu/bacaan/figur persis) — gelombang abstrak tanpa
  bacaan adalah latar, bukan primitif ini; jangan untuk data yang
  sebenarnya stabil (aliran yang bergerak demi bergerak = klaim palsu,
  selaras larangan C1).

### C8. Kawanan Titik Berkumpul Ulang (Unit-Dot Swarm Regroup) — video-shotcraft `chart-live-moves` B
- **Sumber:** kartu data video-shotcraft (Apache-2.0, Vincent Wei),
  ekstraksi batch-2 2026-12-08. Komponen kit: `TitikBerkumpul`.
- **Makna:** ratusan titik — masing-masing satu unit/orang — bermigrasi
  dalam tiga babak dan akhirnya membentuk angka: "setiap titik adalah
  satu orang" dibuat harfiah. Penonton bisa mengikuti satu titik pulang
  ke kelompoknya.
- **Angka sumber:** **320 titik, diameter 20 px** (pada panggung sumber;
  sesuaikan ke 1080 lebar kita dengan menjaga keterbacaan individu);
  migrasi memakai spring **stiffness 150, damping 13** dengan **stagger
  8 f** antar titik; selama migrasi titik meregang menjadi kapsul
  mengikuti kecepatannya, **terbatas +20 px** (lebih dari itu melebur
  jadi kabur); klaster menata diri dengan **spiral bunga matahari**
  (sudut emas ±137,5°, r = c·√k) agar rapat tanpa tumpang tindih; babak:
  tersebar → berklaster berlabel sejati → berbaris menjadi kolom di atas
  sumbu sejati → berkumpul menjadi angka matriks-titik (glif titiknya
  dihitung lebih dulu; jumlah titik dipakai penuh agar angka rapi).
- **Slot:** main-sekali-lalu-tahan di angka akhir; total gaya sumber
  165–192 f; ekor angka akhir ditahan penuh (angka ini imbalan baca).
- **SFX:** satu whoosh per babak migrasi (tiga babak = tiga whoosh,
  bukan per titik — ingat gerbang anti-senapan-mesin KIT §11 butir 23).
- **Larangan:** jumlah titik dan angka yang dibentuknya harus jujur
  terhadap klaimnya (titik adalah unit data; jangan membentuk angka
  yang bukan figur persisnya); label klaster adalah label data sejati,
  bukan label hiasan; titik tidak boleh saling menumpuk acak — keteracakan
  awal pun deterministik (hash tetap).

### C9. Sumbu Meledak Lalu Men-skala Ulang (Axis Rescale Shock) — video-shotcraft `chart-live-moves` C
- **Sumber:** kartu data video-shotcraft (Apache-2.0, Vincent Wei),
  ekstraksi batch-2 2026-12-08. Komponen kit: `SumbuMeledak`.
- **Makna:** nilai baru menembus langit-langit sumbu sampai sumbunya
  terpaksa men-skala ulang — "off the charts" diliteralisasi. Pertumbuhan
  yang tidak muat di kerangka lama adalah plotnya.
- **Angka sumber:** nilai menembus **226 px keluar** melewati garis
  langit-langit (garisnya retak + serpihan) sampai masuk wilayah judul;
  berhenti **setengah ketukan**; lalu pen-skalaan ulang bertiga serentak:
  **tanda lama terbang keluar / tanda baru meluncur masuk, kisi
  mengerapat, garis lama tertekan rata menjadi cakrawala**; guncangan
  **10 px** pada momen skala ulang; nilai baru mendarat kembali dengan
  label nilai sejati; ekor **≥36 f diam sejati**.
- **Slot:** main-sekali-lalu-tahan; total gaya sumber 165–192 f.
- **SFX:** satu riser saat menembus, satu bunyi skala-ulang ("wah")
  pada pen-skalaan; tidak ada isyarat lain di antaranya.
- **Larangan:** **KEJUJURAN (mengikat, dari audit):** sumbu hanya boleh
  meledak untuk data yang memang menembus skala awalnya — jangan
  mengecilkan skala awal secara artifisial demi memproduksi ledakan
  (itu dramatisasi karangan, melanggar kejujuran data BRAND; pada Jejak
  Tape: laporkan tape apa adanya). Peristiwa ini hanya SATU kali per
  film; primitif data C7/C8/C9 tidak ditumpuk dalam satu bagian, dan
  dua di antaranya dalam satu film harus berjauhan bagiannya.

## D. Latar (loop murni)

### D1. Paralaks Latar — #016
Lapisan offset = pan kamera × faktor, dari belakang ke depan: 0,05 / 0,10 /
0,28 / 0,60 / 1,25 / 2,10; pan ±108 px satu putaran per 4,7 dtk pada elemen
sumber — untuk latar Wealthnest perlambat ke periode 16–30 dtk dan amplitudo
kecil (lihat `latar-dinamis.md`). Setiap lapisan digambar melebar ≥200 px
melewati kedua tepi agar ujungnya tidak pernah terlihat.

### D2. Partikel Latar — #015
Angka sama dengan C1; untuk latar, turunkan jumlah (±24–40), kecepatan
(×0,3–0,5), dan opasitas (≤0,35) — partikel latar adalah tekstur, bukan isi.

### D3. Kaleidoskop Terkendali — #135
Simetri 8 arah, pola berputar 90° per siklus. Untuk Wealthnest: hanya motif
titik/grid palet terminal yang sangat redup, periode ≥20 dtk, opasitas
≤0,18 — atau tidak dipakai sama sekali. Ini primitif paling berisiko merebut
fokus; bawaan amannya adalah JANGAN, kecuali beat memang tentang pola.

---

## Tabel pemetaan klaim → gerak (titik mulai storyboard)

| Jenis klaim | Gerak isi (terus bergerak selama ketukan) | Primitif |
|---|---|---|
| Arus uang / order book (mengalir, mengantre) | Aliran partikel/antrean terus mengalir; antrean bid/ask bergerak | C1 (#015, #016; huashu grafik keuangan) |
| Akumulasi / pertumbuhan | Menumpuk dan tumbuh; penghitung berjalan | C2 (#007, #002) |
| Risiko / tekanan | Tekanan menumpuk lalu retak menyebar | C4 (huashu; #012, #004) |
| Perbandingan dua sisi | Timbangan berayun fisik, tidak diam setelah miring | C3 (#121, #122) |
| Kebiasaan berulang / siklus | Siklus berputar mulus tanpa lompatan di titik sambung | B7 (#127), B5 (#125), B6 (#124) |
| Kurva / tren data (Jejak Tape) | Kurva menggambar diri sambil angkanya berubah; sumbu dulu, lalu data, label satu hal | A2 (#004), A5 (#007); C5 (#217–240); iArt chart-animation |
| Perhatian / sorotan | Sorotan dan tatapan: rack focus + elemen penanda berdenyut | C6 (pack camera), B5 (#125) |
| Judul / kata kunci | Reveal kinetik terukur sesuai makna kata | A6 (#008), A3 (#005), A1 (#002), A4 (#006), A7 (#129), A8 (#130); iArt kinetic-typography |
| Transisi antar seksi | Mask/shape/push/blinds dirotasi, mendukung rotasi jurus keluar | A3 (#005), B4 (#012); iArt beat-sync-editing |
| Transformasi konsep (X menjadi Y) | Bentuk berubah mulus tanpa potongan | B4 (#012) |
| Proses / sebab-akibat | Diagram terbangun simpul → tepi → label, tahan, bersihkan | C5 (pack diagram; iArt diagram-animation) |
| Mendesak / gelisah | Goyangan kecil tak beraturan yang tidak berhenti | B6 (#124) |
| Hidup / sedang berjalan | Denyut detak ganda + cincin menyebar | B5 (#125) |
| Data real-time / pemantauan (Jejak Tape berjalan) | Kurva ditulis di tepi kanan, data lama mengalir keluar, satu lonjakan peristiwa, lalu rem + dorong kamera | C7 (shotcraft chart-live-moves A) |
| Jumlah orang/unit yang bermigrasi jadi total | Ratusan titik berklaster berlabel, berbaris jadi kolom, lalu membentuk angka akhir | C8 (shotcraft chart-live-moves B) |
| Pertumbuhan menembus skala | Nilai menembus langit-langit sumbu 226 px, sumbu men-skala ulang bertiga serentak | C9 (shotcraft chart-live-moves C) |

**Lampiran yang mengikat katalog ini:** `kalibrasi-gerak.md` (distribusi
populasi terukur motionmaxxing — durasi median per properti, jeda stagger,
anggaran overshoot, pita luma gerbang anti-PPT, 12 ease terukur) dan
`padanan-ease.md` (nama + rumus baku keluarga ease GSAP → fungsi Remotion,
pola stagger `from: "center"/"edges"`). Spek per primitif di katalog ini
tetap yang berlaku per elemen; lampiran adalah pemeriksa kewajarannya.
