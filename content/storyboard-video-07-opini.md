# Storyboard Video #7 — "Investasi Bukan Mesin Pengubah Nasib" (Format 2 Kinetik)

- **Format:** 2 Kinetik (tipografi dokumenter), 1080×1920, 30 fps. TANPA maskot, TANPA Flow/Veo (nol kredit).
- **Naskah tertulis (caption/teks layar):** `~/workspace/wealthnest-voice/naskah-opini-investasi-v2.txt` (20 kalimat, lolos audit penuh Adryan + agennya 2026-12-06).
- **Teks input TTS:** `~/workspace/wealthnest-voice/naskah-opini-investasi-v2-tts.txt` (6 koma dihapus khusus input Orus; kata tidak berubah).
- **Suara:** Orus expressive, `gemini-2.5-flash-preview-tts`, SATU render penuh standar Take A (prompt gaya global: intonasi sangat bervariasi, pertanyaan naik, pernyataan mendarat beragam, penekanan pada kata kunci/angka tiap kalimat). Master produksi: `~/workspace/wealthnest-voice/narasi-opini-v1.wav` (render mentah 103,13 dtk + jeda sisipan = **106,43 dtk**). ASR terverifikasi: audio membuka langsung di kalimat 1 (teks gaya TIDAK terbaca), 257/257 kata naskah terjajar, 20 kalimat lengkap berurutan.
- **Timing:** semua dari ASR render final pada trek ber-jeda: `~/workspace/wealthnest-voice/timing-opini-v1.json`. Jeda disisipkan sebagai hening (bukan time-stretch): batas segmen sebelum kalimat 3, 5, 8, 10, 16, 19 masing-masing +0,50 dtk (hening akustik terukur 0,82–1,18 dtk); jeda DRAMATIS sebelum kalimat 20 terukur **0,85 dtk** (target audit 0,7–1,0 dtk).
- **Sistem visual:** Palet Warna Resmi Terminal — terang `#F9EDE1` (teks `#1E1A17`, aksen `#8C5000`, aksen-container `#FFDCC2`) dan gelap `#141210` (teks `#EBE0D9`, aksen `#FFB879`). Anton untuk kata besar, Playfair Display Italic untuk kata sambung kecil. Branding TENGAH ATAS (logo hitam di terang / putih di gelap + strip sosial 0,4). Blok teks utama di PITA TENGAH (tepi atas ±26–32%, pusat ±42–48%). Nomor bab DILARANG. Zona Aman: teks esensial x=90..990, tidak ada teks esensial di bawah y=1530, rel aksi kanan bawah bebas.
- **Audio:** bed `musik-latar.wav` ±0,15 di bawah narasi (bed yang sama dengan Format 1); ducking/tarik napas bed tepat sesudah kata "dirimu" (akhir kalimat 19) agar jeda dramatis terasa. SFX mengikuti aturan format: penghitung disertai `tik-koin.wav` dan ditutup ding pada nilai akhir; pop lembut pada reveal besar; thud pelan pada runtuh/kedipan segmen penjual mimpi.
- **Aturan yang mengikat seluruh segmen:** Tahan Baca (blok teks selesai tetap terbaca sampai kalimatnya selesai + jeda tenang; keluar hanya pada transisi segmen), Bangun Kumulatif (elemen yang sudah muncul bertahan di dalam segmen; tidak ada yang menutupi teks), isi bingkai ±80% tinggi (pita bawah tidak mati >±1,5 dtk), variasi keluar (tidak ada dua beat berurutan dalam satu segmen memakai perlakuan keluar yang sama).

## Lapisan Ilustrasi Terprogram (PILOT — keluarga komponen baru)

Video ini adalah pilot **ilustrasi vektor terprogram yang menggambar/membangun dirinya sendiri secara bertahap mengikuti ketukan narasi**, mengikuti dua acuan terkunci (`content/referensi-gaya-kinetik-unio.md`: diagram menggambar diri, elemen pendukung menempati 45–80% bingkai; dan bedah @melekproteksi: elemen terbangun lapis demi lapis). Prinsip eksekusi:

- Setiap ilustrasi digambar dari primitif vektor (garis, batang, kartu, ikon) yang masuk dengan *draw-on*/tumbuh per frasa yang sedang diucapkan, bukan gambar jadi yang ditempel.
- Ilustrasi adalah pembawa metafora segmennya; tipografi kinetik tetap panggung utama, ilustrasi mengisi pita tengah–bawah agar aturan isi bingkai terpenuhi.
- Semua ilustrasi dibangun sebagai komponen parametrik agar sesudah video ini menjadi keluarga komponen kit `IlustrasiProgram` (dipakai ulang lintas format): `BatangBandingModal`, `KurvaMajemuk`, `PonselRetak`, `NotifikasiCuan`, `TigaPilar`.
- DILARANG meniru aset video referensi; referensi hanya arah gaya. Palet selalu Terminal.

## Pemetaan kalimat → beat (waktu pada trek final ber-jeda)

### Segmen A · PREMIS KONTRARIAN (kalimat 1–2) — terang

**K1 · 0,00–3,68 — "Investasi tidak dirancang untuk mengubah orang miskin menjadi kaya."**
Tipografi kinetik kontras tinggi: "INVESTASI" Anton besar masuk per kata; frasa "tidak dirancang" mendapat sapuan coret aksen tipis; kata "miskin → kaya" tampil sebagai pasangan yang GAGAL menyambung (panah patah di tengah, menggambar diri lalu retak). Di atas headline, badge kecil pill aksen-container: **"OPINI TIDAK POPULER"** — label meta hidup di teks layar, bukan di audio (keputusan hook hasil audit). Badge masuk lebih dulu ±0,3 dtk sebelum kata pertama.

**K2 · 4,16–9,38 — "Investasi dirancang untuk membuat orang yang sudah punya modal tetap kaya, dan makin kaya."**
Kalimat 1 menyusut rapi ke baris atas pita tengah (bertahan, bangun kumulatif); di bawahnya kalimat 2 terbangun per frasa, kata "tetap kaya" dan "makin kaya" naik dua tingkat seperti anak tangga kecil (ilustrasi tangga dua tingkat menggambar diri di sisi kanan blok teks, elemen pendukung pertama). Penekanan visual pada "punya modal" dengan sorotan aksen.

### Segmen B · MATEMATIKA SEDERHANA (kalimat 3–4) — terang
*(jeda segmen +0,50 dtk sebelum K3; hening terukur 1,18 dtk)*

**K3 · 10,52–13,02 — "Kedengarannya kejam, tapi matematikanya sederhana."**
Transisi segmen: blok Segmen A keluar dengan geser ke atas + blur ringan. Serif miring "kedengarannya kejam," kecil, lalu "MATEMATIKANYA SEDERHANA" Anton tegas. Ikon kalkulator garis (vektor) menggambar dirinya di bawah blok teks sebagai jangkar segmen angka.

**K4 · 13,52–17,48 — "Imbal hasil dihitung dalam persen, dan persen tidak peduli pada besarnya modalmu."**
Simbol "%" raksasa semi-transparan menjadi properti latar pita tengah; frasa "tidak peduli" mendarat dengan hentakan (pop + thud sangat pelan). Di akhir kalimat, dua kartu modal kosong ("MODAL KECIL" / "MODAL BESAR") meluncur masuk berdampingan dari kiri dan kanan — panggung untuk Segmen C, keduanya bertahan (kumulatif lintas segmen diizinkan khusus properti kartu ini karena segmen C adalah kelanjutan argumen yang sama).

### Segmen C · BUKTI MATEMATIKA (kalimat 5–7) — terang
*(jeda segmen +0,50 dtk sebelum K5; hening terukur 0,84 dtk)*

**K5 · 18,38–22,22 — "Sepuluh persen dari dua ratus ribu rupiah, hanya dua puluh ribu rupiah setahun."**
Ilustrasi terprogram `BatangBandingModal` sisi kiri: batang modal "Rp200 RB" tumbuh dari dasar kartu kiri; panah hasil menggambar diri ke batang hasil yang SANGAT pendek "+Rp20 RB / TAHUN". Penghitung angka berjalan bersamaan dengan frasa angkanya (antisipasi ≤0,3 dtk) dan mendarat tepat di akhir frasa, disertai `tik-koin.wav` + ding pelan (ding sengaja kecil: hasilnya memang kecil).

**K6 · 22,64–26,94 — "Sepuluh persen dari dua miliar rupiah, adalah dua ratus juta rupiah setahun."**
Sisi kanan: batang "Rp2 M" tumbuh jauh lebih tinggi (skala sama dengan sisi kiri — kejujuran skala adalah dramanya), batang hasil "+Rp200 JT / TAHUN" menjulang melewati batang kiri. Penghitung berjalan pada frasanya, ding penuh. Kedua sisi kini berdampingan utuh di bingkai (isi bingkai penuh, pita bawah hidup oleh label skala "skala sama, titik awal berbeda" kecil di dasar diagram).

**K7 · 26,94–34,98 — "Persentasenya sama, risikonya sama, ilmunya sama, tapi hasilnya terpaut sepuluh ribu kali lipat, karena titik awalnya berbeda."**
Tiga label "PERSEN SAMA · RISIKO SAMA · ILMU SAMA" terstempel berurutan di atas diagram mengikuti irama koma narasi; lalu angka raksasa **"10.000×"** menghantam tengah bingkai (pop besar + ding tunggal tegas) tepat pada frasa "sepuluh ribu kali lipat". Diagram menyusut proporsional ke latar (tetap terlihat, tidak hilang — tahan baca untuk angka K5–K6 dipertahankan sampai kalimat selesai). Serif penutup kecil: "karena titik awalnya berbeda."

### Segmen D · BUNGA MAJEMUK (kalimat 8–9) — terang, tempo melambat
*(jeda segmen +0,50 dtk sebelum K8; hening terukur 1,02 dtk)*

**K8 · 36,02–40,70 — "Bunga majemuk memang bekerja, hanya saja ia bekerja dengan sabar dan lambat."**
Ilustrasi `KurvaMajemuk`: sumbu menggambar diri kiri→kanan, kurva eksponensial landai merayap PELAN dari sudut kiri bawah, nyaris datar sepanjang kalimat — kecepatan gambar kurva sengaja disetel lambat mengikuti kata "sabar dan lambat" (kurva tidak boleh menyelesaikan lengkungannya di kalimat ini). Kata "bekerja" disorot, kata "lambat" mendarat berat.

**K9 · 41,12–45,44 — "Bagi modal kecil, investasi yang jujur menawarkan pertumbuhan, bukan pelarian."**
Kurva yang sama berbelok naik sedikit di ujung (pertumbuhan itu nyata, hanya landai). Kontras beat "bukan pelarian": ikon pintu darurat/roket kecil yang digambar garis lalu DICORET aksen dan memudar — satu-satunya elemen yang boleh lenyap di tengah segmen, karena ia adalah negasi visual yang disengaja. Serif: "pertumbuhan, bukan pelarian."

### Segmen E · PENJUAL MIMPI (kalimat 10–15) — GELAP
*(jeda segmen +0,50 dtk sebelum K10; hening terukur 1,00 dtk. Mode beralih ke gelap Terminal `#141210` — segmen tergelap video ini, penanda masuk wilayah penipuan.)*

**K10 · 46,48–49,40 — "Di celah kekecewaan itulah penjual mimpi masuk."**
Retakan garis tipis (vektor) menggambar dirinya membelah bagian bawah bingkai; dari celahnya, siluet kartu-kartu janji meluncur masuk satu per satu. Tipografi sempit dan rapat, aksen `#FFB879`.

**K11 · 50,12–56,38 — "Judi online, skema ponzi, dan MLM berkedok syariah, menjual satu barang yang sama: kecepatan."**
Tiga label terstempel berurutan mengikuti daftar narasi: "JUDI ONLINE" → "SKEMA PONZI" → "MLM BERKEDOK SYARIAH" (frasa "judi online" tampil apa adanya di tipografi kinetik sesuai keputusan terkunci; larangan kata hanya berlaku di metadata — lihat bagian Distribusi). Ilustrasi `PonselRetak` mulai terbangun di sisi kanan pita tengah: bingkai ponsel menggambar diri, retakan pertama muncul. Pada kata "kecepatan": garis-garis gerak (speed lines) menyapu dan ketiga label menyatu menjadi satu kata raksasa "KECEPATAN".

**K12 · 56,38–60,78 — "Mereka tidak menjual imbal hasil, mereka menjual harapan berubah nasib dalam semalam."**
Ponsel kini utuh berlayar retak; dari layarnya memancar ilustrasi `NotifikasiCuan`: kartu-kartu notifikasi palsu melayang keluar satu per satu mengikuti ketukan — grafik hijau menanjak curam (palsu: terlalu curam, sengaja tidak realistis), lencana "+999% SEMALAM", gelembung "CUAN INSTAN". Kata "harapan" tampil serif miring besar di antara notifikasi. Musik bed tetap; SFX: bunyi notifikasi digital pelan pada tiap kartu (bukan bunyi aplikasi judi sungguhan).

**K13 · 61,06–65,00 — "Dan harapan itu paling laku di tempat yang paling jarang tersentuh literasi keuangan."**
Puncak segmen: notifikasi makin rapat dan layar ponsel makin terang berlebihan (kilau hijau memenuhi retakan), sementara di sekeliling ponsel bingkai tetap gelap dan sepi — kontras "layar yang bising di tempat yang sunyi". Peta/kisi titik redup samar di latar (menyinggung daerah yang jarang tersentuh) tanpa teks tambahan. Kata "paling laku" disorot aksen.

**K14 · 65,66–70,22 — "Bukan karena orangnya bodoh, tapi karena tidak ada yang pernah menjelaskan matematika tadi kepada mereka."**
KETUKAN EMPATI — pivot emosional: ponsel MEREDUP (kecerahan layar turun bertahap ke abu gelap, notifikasi berhenti dan memudar keluar dengan perlakuan turun perlahan, berbeda dari semua keluar sebelumnya), tipografi beralih dari Anton keras ke serif miring yang lebih lembut dan lebih besar jarak bacanya. Tidak ada stempel, tidak ada hentakan. Angka kecil "10.000×" dari Segmen C muncul kembali sangat redup di sudut sebagai gema ("matematika tadi" memang tidak pernah dijelaskan). Beat paling senyap di segmen ini; tahan baca diperpanjang penuh.

**K15 · 70,72–74,94 — "Selama kebenaran terasa terlalu lambat, kebohongan yang cepat akan selalu punya pembeli."**
AFORISME layar penuh di atas gelap: tipografi kinetik kata demi kata, dua baris kontras — "KEBENARAN terasa terlalu LAMBAT" (masuk lambat, huruf berjarak) melawan "KEBOHONGAN yang CEPAT selalu punya PEMBELI" (masuk cepat, rapat). Ponsel yang redup tetap terlihat kecil di bawah blok teks (bertahan, kumulatif). Tidak ada ilustrasi baru; ini beat kutipan yang dirancang untuk ditangkap layar.

### Segmen F · JAWABAN JUJUR (kalimat 16–18) — terang, irama stabil
*(jeda segmen +0,50 dtk sebelum K16; hening terukur 0,89 dtk. Kembali ke mode terang; palet dan gerak menenangkan — tidak ada lagi hentakan keras.)*

**K16 · 75,88–80,06 — "Lalu, apakah orang bermodal kecil tidak usah berinvestasi? Justru tetap harus."**
Tipografi tanya mendarat dengan intonasi visual naik (baris melengkung naik ringan pada tanda tanya), lalu jawaban tampil persis teks naskah: "JUSTRU TETAP HARUS" Anton mantap dengan stempel kecil aksen pada "TETAP HARUS" sebagai penegasan. Gerak masuk memakai naik (rise), bukan pop.

**K17 · 80,44–84,88 — "Tapi sadari peran aslinya: investasi adalah penjaga dan penumbuh, bukan lotere."**
Dua lencana peran terbangun berdampingan: perisai garis (PENJAGA) dan tunas garis (PENUMBUH), keduanya menggambar diri; kata "lotere" tampil sebagai bola undian garis yang dicoret aksen lalu diturunkan keluar bingkai (perlakuan keluar: turun, belum dipakai di segmen ini). Serif penjelas kecil di bawah lencana.

**K18 · 85,44–90,82 — "Mesin pengubah nasib yang sebenarnya adalah penghasilan yang naik, setoran yang konsisten, dan waktu yang panjang."**
Ilustrasi `TigaPilar`: tiga pilar vektor terbangun SATU PER SATU dari dasar mengikuti urutan narasi — pilar 1 "PENGHASILAN NAIK" (dengan anak tangga naik di kapitelnya), pilar 2 "SETORAN KONSISTEN" (tumpukan koin berlapis rapi masuk lapis demi lapis), pilar 3 "WAKTU PANJANG" (garis waktu horizontal memanjang pelan di kapitelnya). Di akhir kalimat, balok lintel "MESIN PENGUBAH NASIB" mendarat di atas ketiga pilar. Ini ilustrasi penutup argumen: kokoh, simetris, tenang.

### Segmen G · KLIMAKS (kalimat 19) — terang ke gelap sesaat
*(jeda segmen +0,50 dtk sebelum K19; hening terukur 0,82 dtk)*

**K19 · 91,82–97,28 — "Siapa pun yang menjanjikanmu kaya mendadak dari modal kecil, sedang menjual sesuatu, dan sesuatu itu biasanya adalah dirimu."**
Kalimat terbangun cepat per frasa di pita tengah; pada kata terakhir, semua elemen lain meredup keluar dan kata **"DIRIMU"** mengambil SELURUH layar (Anton terbesar di video ini, satu kata memenuhi lebar zona aman), dihantam masuk dengan pop tunggal + thud rendah. Sesudahnya: **jeda dramatis terukur 0,85 dtk** — layar menahan "DIRIMU" diam, bed musik di-ducking, sebelum Segmen H masuk. Tidak ada elemen lain yang bergerak selama jeda ini.

### Segmen H · PENUTUP (kalimat 20) — terang bersih

**K20 · 98,18–106,18 — "Simpan kalimat ini sebelum menyentuh aplikasi apa pun yang menjanjikan cuan instan, dan ikuti Wealthnest IDN untuk psikologi uang yang jujur, tanpa janji manis."**
Kartu akhir bersih pola CTA terkunci kanal: ajakan gabungan SIMPAN + IKUTI dalam satu adegan penutup (satu kalimat, satu adegan — bukan dua CTA terpisah), logo hitam-putih tengah atas + strip sosial 0,4, baris serif "psikologi uang yang jujur, tanpa janji manis" sebagai tanda tangan. Trek berakhir 106,43 dtk (ekor hening ±0,25 dtk sesudah kata terakhir untuk napas kartu akhir).

## Cek variasi (wajib sebelum komposisi dibangun)

**Vs Ponzi (video #5, Format 2 pendahulu):** Ponzi memakai foto B&W domain publik + diagram aliran kupon/uang di palet lama dan mengandalkan tipografi sebagai hampir satu-satunya pembawa gambar; video #7 TIDAK memakai foto sama sekali — seluruh gambar adalah ilustrasi vektor terprogram yang menggambar diri (ponsel retak, batang banding skala jujur, kurva majemuk, tiga pilar), di Palet Terminal. Struktur argumen juga berbeda: Ponzi naratif-kronologis (tokoh → mesin → runtuh), #7 argumentatif (premis → bukti angka → mekanisme → jawaban). Segmen gelap Ponzi berada di tengah-akhir (masalah/mesin); #7 menaruh gelap pada segmen penjual mimpi dan kembali terang untuk jawaban — busur terang→gelap→terang yang belum pernah dipakai.

**Vs FUTR (video #6, Format 1 terakhir):** FUTR bertumpu pada data emiten nyata + Jejak Tape + kit Format 1; #7 tanpa data tape, tanpa maskot, tanpa kartu data emiten — grafiknya adalah ilustrasi matematika konseptual, bukan data pasar. Tidak ada arketipe FUTR yang diulang bentuknya; satu-satunya kesinambungan adalah identitas bingkai (branding tengah atas, caption potongan, palet).

**Di dalam video sendiri:** tidak ada dua segmen berurutan dengan ilustrasi yang sama; perlakuan keluar bervariasi per segmen (geser atas+blur, susut ke latar, coret-pudar, redup bertahap, turun keluar, redup total); mode berganti terang→gelap→terang→gelap sesaat→terang.

## Distribusi & metadata (ATURAN TERKUNCI — keputusan Adryan 2026-12-06)

- Frasa **"judi online" DIPERTAHANKAN** di audio Orus dan tipografi kinetik dalam video (jangkar ilustrasi ponsel retak). Ini TIDAK berubah.
- **Cover/thumbnail: DILARANG** memuat kata "judi" atau "judol".
- **Caption & hashtag: BERSIH TOTAL** dari kata judi, judol, slot, gacor. Kata kunci metadata diarahkan ke: psikologi uang, matematika modal, investasi modal kecil, bunga majemuk, risiko investasi instan, skema ponzi (di caption hanya bila diperlukan konteks edukasi anti-penipuan; hashtag mengikuti pakem 8 tag kanal tanpa satu pun kata terlarang di atas).
- Judul publik memakai kail matematika/premis ("Investasi Bukan Mesin Pengubah Nasib" / angka 10.000×), bukan kail judi.

## Cek mutu (sebelum render penuh)

1. Still di awal tiap segmen + still K7 (10.000×), K13 (puncak ponsel), K15 (aforisme), K19 (DIRIMU layar penuh): ejaan persis naskah tertulis, badge K1 terbaca, strip sosial 0,4 terlihat, logo sesuai mode latar, tidak ada teks di luar Zona Aman / di bawah y=1530.
2. Skala batang K5–K6 wajib jujur (skala sama kedua sisi) — cek piksel tinggi batang terhadap nilai.
3. Penghitung K5, K6, K7 mendarat tepat pada nilai narasinya di akhir frasa (cek frame pada akhir frasa ASR) + `tik-koin.wav` sinkron, ding menutup.
4. Jeda dramatis sesudah "dirimu" terverifikasi pada trek (0,85 dtk) dan ducking bed terdengar.
5. Decode penuh + ffprobe sebelum lapor; QC kecil sampul pada 270×480.
