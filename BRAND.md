# BRAND.md — Wealthnest IDN (Versi 2, Gaya Maskot Profesor)

Dokumen identitas produksi kanal. Semua video mulai produksi kedua mengikuti dokumen ini.
Disahkan Adryan pada 2026-12-04 malam lewat rangkaian keputusan gaya baru (referensi kanal Saham dari Nol, maskot unggahan Adryan, uji Google Flow). Versi 1 (Pastel Terminal, hook A, sampul A/C lama) berlaku untuk video #1 yang sudah terbit dan menjadi arsip era pertama.

## Identitas

- **Logo master:** huruf W jangka-penggaris emas dengan infinity di tengah, di atas hitam (`video/public/logo.webp`), untuk avatar dan profil.
- **Logo overlay:** versi transparan bergoresan ditebalkan (`video/public/logo-mark.png`), satu satunya bentuk logo di dalam video, selalu di pojok kanan atas, ikon saja tanpa teks nama kanal.
- **Warna:** Tinta hijau gelap `#173F35`, Amber `#F5A623`, Hijau data `#1FA84A`, Merah data `#E5484D`, latar Sage `#DCE8DC`, latar Kertas `#F7F5EF`, krem wajah `#F7EBD7`.
- **Font:** Baloo (banner, judul, angka besar, caption), Plus Jakarta Sans (teks isi dan label).
- **Suara:** Gemini TTS preset **Charon** (model `gemini-2.5-flash-preview-tts` bila memakai style prompt; buka hasil render selalu dicek ASR sebelum dipakai). Angka dalam naskah selalu dieja.

## Maskot: Profesor Burung Hantu

- Karakter orisinal Wealthnest dari referensi yang dipilih Adryan: burung hantu 3D berbulu cokelat krem berbintik, kacamata bundar hitam besar, mata emas, paruh oranye, dasi kupu kupu merah, rompi tweed cokelat, topi toga hitam. **Maskot tidak memegang buku.**
- Aset pose transparan di `video/public/`: `maskot-jelaskan.png` (satu sayap menunjuk ke atas, satu terbuka), `maskot-pikir.png` (sayap di dagu), `maskot-senang.png` (dua sayap terangkat), `maskot-tunjuk.png` (menunjuk ke samping, untuk adegan data). Pose baru dibuat dari referensi yang sama di latar hijau polos lalu dibuang latarnya; jangan mengganti rupa karakter.
- **Animasi tingkat 1 (standar semua adegan):** gerakan berbasis pose di Remotion: meluncur masuk/keluar, melayang lembut, pop membesar, miring ringan, dan potongan ganti pose mengikuti ketukan narasi.
- **Animasi tingkat 2 (khusus pembuka dan penutup):** klip gerak cair dari pose diam lewat Google Flow (akun amadryanrifky@gmail.com), dipakai hemat karena memakan kredit dan rupa bisa bergeser antar klip.
- **Kehadiran selektif (ditetapkan Adryan 2026-12-04):** maskot TIDAK wajib muncul di setiap adegan. Ia tampil hanya pada beat yang membutuhkan presenter, penjelas, atau reaksi (pembuka, transisi bab, penekanan, penutup CTA). Adegan data dan visual isi boleh berdiri sendiri tanpa maskot.

## Alur Produksi Storyboard Flow (dikunci Adryan 2026-12-04)

Alur resmi setiap produksi mulai video kedua, tanpa pengecualian:

1. **Storyboard tertulis oleh GRIM:** naskah dipecah per kalimat; setiap beat diputuskan isi visualnya, perlu maskot atau tidak, data apa yang tampil, dan teks bannernya. Dokumen storyboard disimpan di repo sebelum produksi mulai.
2. **Seluruh panel storyboard dikerjakan Google Flow:** SETIAP adegan dalam storyboard dibuatkan panel ilustrasinya oleh Flow (akun Pro amadryanrifky@gmail.com, mode gambar). Tidak ada adegan yang hanya mengandalkan gambar program buatan GRIM; panel Flow adalah dasar visual semua adegan agar hasilnya maksimal. Prompt tiap panel diturunkan dari storyboard tertulis.
3. **Eksekusi oleh GRIM:** panel Flow dirakit menjadi video bergerak di Remotion: maskot selektif di beat yang perlu, banner dan teks, lapisan data, caption karaoke kecil, transisi khas, dan penutup CTA. Lapisan angka dan grafik data TETAP dibentuk program dari data sungguhan di atas panel Flow, karena Flow tidak bisa menggambar angka akurat (aturan Visual Data tidak berubah).
4. **Klip gerak Flow** untuk pembuka dan penutup (animasi maskot tingkat 2) dibuat pada tahap yang sama.
5. **Cek mutu:** still tiap adegan dibandingkan dengan panel storyboardnya sebelum render final.

## Bahasa Visual Adegan

- **Panel ilustrasi kaya** dibuat lewat Google Flow untuk SELURUH adegan (lihat Alur Produksi Storyboard Flow), palet sage dan krem hangat, nuansa Indonesia, disimpan sebagai aset repo, lalu maskot, banner, dan lapisan data ditumpuk di atasnya secara program.
- **Banner judul:** strip amber sedikit miring, teks Baloo tinta hijau gelap, frasa kunci satu sampai dua baris. Banner putih sekunder untuk subjudul.
- **Adegan papan tulis:** panel putih dengan baki spidol (tinta, hijau, merah), kartu daftar centang hijau, maskot berpikir di sisi kanan.
- **Aturan storyboard penuh tetap berlaku:** setiap kalimat/beat wajib direncanakan visualnya dalam dokumen storyboard sebelum produksi; tidak boleh ada segmen berlatar kosong; tidak ada label teks penjelasan di dalam visual, semua penjelasan adalah tugas caption.

## Visual Data (di-generate dari angka)

Kanal ini kanal data: grafik, statistik, dan diagram **dibentuk dari nilai data sungguhan**, bukan hiasan yang digambar bebas.

- Komponen menerima data (deret, kategori, nilai) dan membentuk dirinya: batang tumbuh sebanding nilai, garis tergambar mengikuti deret, angka berjalan menghitung, proporsi diagram dihitung dari data.
- **Sumber data:** infrastruktur data milik Adryan (data IDX/lazytrader di deb-arya) sebagai sumber utama, dan **https://transparency.idx.co.id/** (keterbukaan informasi BEI: laporan keuangan, aksi korporasi, pengumuman emiten) sebagai pelengkap dan verifikasi.
- Setiap adegan data mencantumkan sumbernya kecil di layar, mengikuti etika kanal referensi.
- Angka contoh untuk contoh gaya tidak boleh tampil di video terbit; video terbit hanya memakai data yang sumbernya bisa ditunjuk.

## Tata Letak Bingkai (semua format)

- Logo transparan ikon saja, pojok kanan atas.
- **Caption karaoke kata per kata versi kecil:** satu kata bergantian tersinkron suara, pil tinta hijau gelap seukuran kata, Baloo krem, kata kunci amber. Timing dari props.words (teks naskah + timing whisper).
- **Blok sosial media mungil di BAWAH caption:** ikon Instagram, TikTok, YouTube + `@wealthnestidn` dalam pil putih kecil.
- Batang progres amber di tepi bawah.
- Berlaku untuk 9:16 (Shorts) dan 16:9 (video panjang); komposisi menyesuaikan rasio, urutan lapisan tidak berubah.

## Penutup: Ajakan Follow dan Share (wajib, ditetapkan Adryan 2026-12-04)

Setiap video ditutup dengan adegan ajakan interaktif untuk mendukung kanal: maskot pose **senang**, banner "SUPPORT KANAL INI", kalimat ajakan "Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.", lalu dua tombol bergaya antarmuka platform: pil **FOLLOW** amber dengan ikon lonceng dan pil **BAGIKAN** putih dengan ikon panah berbagi, keduanya beranimasi seolah ditekan (maskot menunjuk, tombol memantul). Blok sosial media tetap tampil di bawah. Ajakan bersifat undangan, bukan paksaan atau clickbait; tidak ada janji imbalan.

**Voice over penutup (dikunci dari produksi #2, 2026-12-05):** adegan penutup WAJIB bersuara dengan kalimat baku "Kalau video ini bermanfaat, follow akun ini dan bagikan ke temanmu." Kalimat ini TIDAK dirender sebagai klip terpisah: ia ditulis menyatu di ujung naskah utama dan dirender dalam SATU tarikan bersama seluruh narasi, lalu segmen ekornya dipotong untuk adegan penutup, supaya suara dan intonasinya identik dengan narasi utama (render terpisah terbukti mengubah intonasi dan tempo). Efek klik dipaskan ke kata "follow" di dalam kalimat itu.

## Desain Suara (dikunci Adryan 2026-12-04)

Video tidak boleh terasa datar: setiap video memakai musik latar dan efek suara pada titik titik gerak. Perpustakaan efek resmi ada di `video/public/sfx/` (disintesis program oleh `tools/build_sfx.py`, bebas lisensi):

| Efek | Berkas | Dipakai pada |
|---|---|---|
| Whoosh | `whoosh.wav` | transisi Sapuan Amber |
| Whoosh Bulu | `whoosh-bulu.wav` | transisi Usapan Bulu |
| Geser Kertas | `geser-kertas.wav` | transisi Geser Papan |
| Pop | `pop.wav` | banner dan teks yang muncul |
| Ding | `ding.wav` | sorotan angka dan poin penting |
| Koin | `koin.wav` | momen uang, dividen, cuan |
| Naik | `naik.wav` | data baik, grafik naik |
| Turun | `turun.wav` | data buruk, grafik jatuh |
| Klik | `klik.wav` | tombol dan elemen antarmuka |
| Lonceng | `lonceng.wav` | penutup CTA (follow) |
| Musik Latar | `musik-latar.wav` | bed musik tenang 16 detik, di-loop, volume rendah di bawah narasi (±0,15) |

Aturan: storyboard tertulis wajib mencantumkan isyarat efek suara per beat (gerak tanpa suara adalah cacat produksi); efek tidak boleh menutupi narasi; musik latar selalu hadir kecuali beat hening yang disengaja untuk penekanan.

## Transisi Khas (aset brand)

Perpustakaan transisi tersimpan di repo sebagai komponen resmi dan dipakai ulang di semua video: **Sapuan Amber** (strip banner menyapu layar), **Usapan Bulu** (sapuan berbentuk bulu maskot), **Geser Papan** (panel papan tulis bergeser), **Dorong Maskot** (zoom lembut mengikuti maskot). Setiap transisi baru harus lolos penilaian Adryan sebelum masuk perpustakaan.

## Sampul / Thumbnail

Setiap video wajib punya sampul rancangan sebelum diunggah; sampul otomatis platform tidak dipakai. Template sampul mengikuti gaya versi 2 (maskot profesor + banner amber + teks raksasa tinta hijau), kanvas 1080x1920 untuk vertikal dan 1280x720 untuk video panjang, teks maksimal ±7 kata, satu elemen dominan. **Judul sampul memakai Archivo Black ukuran raksasa agar benar benar tebal terbaca; maskot tampil besar dan terangkat mengisi bidang bawah sampai tengah bingkai; dilarang menyisakan ruang kosong besar yang mengganggu di tengah sampul.** Penerapan per platform mengikuti aturan versi 1 (Instagram diunggah saat publish, YouTube Shorts dan TikTok dipilih dari bingkai di aplikasi, Facebook dari bingkai awal).

## Standar Gerak (dikunci dari produksi #2, 2026-12-05)

Panel Flow adalah PANGGUNG, bukan video itu sendiri. Video yang hanya memajang panel diam dengan zoom lambat adalah cacat produksi (slideshow), bukan gaya channel ini. Yang membuat video hidup adalah lapisan gerak penjelas di atas panel, meniru bahasa dua referensi yang ditetapkan Adryan (Saham dari Nol di YouTube dan @galihry.id di TikTok):

1. **Kamera berarah** di setiap panel: dorongan masuk atau geser menuju titik fokus adegan dengan easing, bukan zoom datar satu arah.
2. **Elemen penjelas beranimasi per beat narasi**: panah yang menggambar dirinya, koin atau confetti yang jatuh, lencana angka yang muncul di kalimatnya, daftar centang bergaya papan tulis yang terbangun baris demi baris, garis data yang terbentuk, titik ujung yang berdenyut. Setiap kalimat punya gerak penjelasnya sendiri.
3. **Maskot hidup**: meluncur masuk dengan spring, lalu melayang dan miring halus selama tampil. Maskot diam sebagai gambar tempel tidak diterima.
4. **Transisi penutup potong**: perpindahan adegan besar memakai bahasa perpustakaan transisi (Usapan Bulu, Sapuan Amber, Geser Papan, Dorong Maskot) dalam bentuk penutup yang meluncur menutupi layar; potongan adegan terjadi tepat saat layar tertutup penuh, lalu penutup meluncur keluar. Strip tipis yang melesat tanpa menutup potongan tidak diterima. Lapisan transisi harus dirender DI ATAS kedua adegan yang disambungnya.
5. **Sinkronisasi dari timing kata asli**: semua timing adegan dan elemen diambil dari timing kata ASR atas render narasi FINAL, bukan dari perkiraan jumlah kata (penyelarasan hitung kata terbukti bergeser ±1 detik di ekor naskah). Elemen penjelas bertahan sampai kalimat yang dijelaskannya selesai diucapkan; urutan kemunculan elemen mengikuti urutan narasi persis.

## Aturan Produksi

1. Tidak ada segmen dengan latar kosong; setiap beat punya visual isi.
2. Caption tidak menutupi maskot atau subjek data utama.
3. Adegan berjalan seirama kalimat yang diucapkan (pemetaan per kalimat dari timing caption).
4. Sebelum render final: cek still di tiap pergantian adegan DAN di titik tengah setiap transisi (penutup harus menutupi layar penuh di titik potong). Sebelum unggah: dengarkan dan ASR-cek narasi.
5. Konten edukasi, bukan rekomendasi. Topik sensitif dibahas dengan empati dan mekanisme, tanpa menghakimi.
6. Sampul rancangan dibuat dan diperiksa still-nya sebelum unggah ke platform mana pun.
7. Adegan data hanya dari data bersumber (aturan Visual Data); bila data belum tersedia, adegan ditunda, bukan diisi angka karangan.

## Segmen Pembeda: Jejak Tape (ditetapkan Adryan 2026-12-05)

Pembeda Wealthnest dari kanal saham lain: segmen detektif "Jejak Tape" yang membaca data infrastruktur sendiri (basis data SMtracker/lazytrader: sinyal bandar broker_flow, aktivitas broker per kode, aliran asing/lokal) untuk emiten yang sedang dibahas, divisualkan sebagai papan bukti dengan maskot profesor sebagai pemeriksa.

Aturan segmen:
1. Semua chip sinyal, angka broker, dan vonis berasal dari query basis data pada hari produksi; tanggal data disebut di sitiran layar.
2. KEJUJURAN TAPE: laporkan tape apa adanya. Sinyal yang flip-flop dilaporkan berantakan; ketiadaan dalang tunggal adalah temuan yang sah dan sering kali justru intinya. Dilarang mengarang narasi akumulasi/distribusi yang bersih demi cerita.
3. Vonis segmen berbentuk chip pendek (mis. "DALANG TUNGGAL: TIDAK ADA") dan selalu disambungkan ke pelajaran psikologinya, bukan berhenti sebagai ramalan.
4. Segmen ini tidak pernah memberi sinyal beli/jual dan tidak memprediksi arah harga emiten yang dibahas.

## Variasi Sampul (koreksi Adryan 2026-12-05)

Sampul TIDAK selalu memakai formula maskot raksasa. Variasikan komposisi antar video agar kanal terlihat hidup: misalnya variasi dominan-grafik (panel ledakan/grafik sebagai pahlawan visual, judul Archivo Black, chip ticker emiten, maskot kecil di pojok sebagai aksen), variasi papan bukti Jejak Tape, atau formula maskot besar. Yang tetap: judul Archivo Black yang terbaca dalam sekejap, logo-mark kanan atas, dan satu elemen angka paling tajam dari cerita videonya.

## Aturan dari Koreksi Produksi (dikunci Adryan 2026-12-05, berlaku semua video berikutnya)

1. PEMBUKA WAJIB HIDUP: motion graphic berjalan sejak detik pertama; nama emiten atau topik utama muncul besar dalam 2 detik pertama (judul ticker huruf demi huruf + garis data yang menggambar dirinya adalah pola baku). Adegan pembuka yang hanya berisi panel diam dengan kamera zoom perlahan DITOLAK, berapa pun bagusnya panelnya.
2. SUARA NARATOR YANG SUDAH DISETUJUI ADALAH FINAL: file render yang sudah disetujui pemilik kanal tidak pernah diubah, diganti, atau dijadikan dasar render ulang. Perbaikan suara hanya mengganti SEGMEN yang cacat, dan take pengganti dipilih lewat pengukuran timbre terhadap take yang disetujui (nada dasar F0, centroid spektrum, rasio energi rendah; jarak ternormalisasi terkecil menang), lalu diverifikasi telinga pemilik kanal sebelum unggahan diganti. Pelajaran asal: v4 penutupnya lebih berat (F0 85,1, rasio 0,418) dibanding narator (97,0, 0,334); v5 yang mengganti seluruh render DITOLAK karena mengubah narator; v6 yang hanya mengganti segmen dengan take terukur (94,1, 0,337) DITERIMA.
3. SAMPUL: tipografi ekstra tebal dengan outline tegas, terbaca dalam sekejap pada ukuran kecil; TANPA teks banner "PSIKOLOGI UANG" di sampul; pose maskot harus dinamis dan bervariasi antar video (pose aksi hasil gambar dari referensi karakter boleh dibuat per video), tidak memakai pose berdiri yang sama berulang-ulang.
4. TERBIT: berbagi otomatis Instagram ke Facebook TIDAK menyala untuk unggahan lewat konektor, jadi Facebook tetap diunggah manual lalu diverifikasi tidak dobel; keterangan otomatis TikTok tidak bisa diatur dari jalur kotak masuk, teks karaoke terbakar di video adalah lapisan teks utama penonton.
