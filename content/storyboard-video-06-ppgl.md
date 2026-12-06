# Storyboard Video #6 — PPGL (Format 1 Maskot)

Topik: saham bonus PPGL dan jebakan mental accounting / house-money effect.
Data terverifikasi dari SMtracker (deb-arya, DB bandarmology, query 2026-12-06):

- Harga: 280 datar, volume 0, sampai 23 Nov 2026. Jatuh 9 sesi beruntun: 24 Nov 252 → 25 Nov 228 → 26 Nov 206 → 27 Nov 186 → 30 Nov 168 → 1 Des 152 → 2 Des 137 → 3 Des 124 → 4 Des 114 (−54,8% dari 252; tanpa satu hari hijau).
- Aksi korporasi: 25 Nov 2026, ca_type `sahamBonus`, deskripsi "Saham Bonus" (rasio tidak tercatat di DB — TIDAK ditampilkan di layar).
- 4 Des 2026: volume 141.315.400 lembar (36,2× rata-rata volume harian nonzero sepanjang 2026 = 3.907.797), nilai Rp15.977.001.600, frekuensi 11.150, harga −8,1% hari itu.
- Jejak Tape (broker_flow, 9 sesi kejatuhan): DISTRIBUTION (24 Nov), NEUTRAL, STRONG_DISTRIBUTION (26 Nov), NEUTRAL, ACCUMULATION (30 Nov), STRONG_DISTRIBUTION (1 Des), DISTRIBUTION (2 Des), NEUTRAL (3 Des), DISTRIBUTION (4 Des) — flip-flop, condong distribusi, tidak rapi. 4 Des: pemain besar top-5 terflag distribusi −Rp378,49 jt (−8,3% nilai transaksi); 25 broker membeli vs 17 menjual. broker_activity 4 Des: penjual bersih terbesar CP (Asing) −Rp1,91 M; pembeli bersih terbesar XL (Lokal) +Rp2,40 M.
- master_emiten TIDAK punya baris PPGL: nama perusahaan/bidang usaha TIDAK disebut; selalu "saham PPGL".
- Vonis Jejak Tape (chip final): **"DISTRIBUSI BERULANG, SINYAL TIDAK RAPI"**.

Suara: Orus ekspresif, gemini-2.5-flash-preview-tts, SATU render utuh termasuk kalimat CTA baku di ujung. Musik: musik-latar.wav ±0,15. Semua timing dari ASR render final.

## Per kalimat

### Adegan 1 — Pembuka (panel Flow ppgl-s1; Veo: YA, kerumunan/lampu papan bergerak, kamera diam)
1. "Saham ini membagikan saham bonus, lalu harganya jatuh sembilan sesi beruntun tanpa satu hari pun hijau." — Visual: ticker "PPGL" terbentuk huruf demi huruf raksasa sejak detik 0 + garis harga menggambar dirinya menurun; maskot sambut meluncur masuk. Banner: "SAHAM BONUS, LALU AMBRUK". SFX: whoosh-bulu, pop per huruf, turun di ujung garis.
2. "Namanya PPGL, dan ceritanya adalah pelajaran mahal tentang uang gratisan." — Visual: chip ticker PPGL + label "PELAJARAN MAHAL"; maskot kaget. SFX: pop, ding.

### Adegan 2 — Datar dan Bonus (panel Flow ppgl-s2; Veo: TIDAK, panel diam)
3. "Sampai dua puluh empat November, saham ini bahkan tidak bergerak: dua ratus delapan puluh rupiah, volume nol, berhari-hari." — Visual: garis datar 280 berdenyut pelan + label "VOLUME: 0"; sitiran sumber kecil "Data: SMtracker/IDX". SFX: pop pelan.
4. "Lalu pada dua puluh lima November, tercatat aksi korporasi saham bonus." — Visual: kartu pengumuman "SAHAM BONUS · 25 NOV 2026" terangkat seperti cap dokumen. SFX: geser-kertas, pop.
5. "Pemegang saham menerima saham tambahan tanpa membayar sepeser pun." — Visual: sertifikat saham berlipat ganda (ikon lembar bertambah) + label "Rp0". Maskot jelaskan. SFX: koin, pop.

### Adegan 3 — Kue yang Sama (panel Flow ppgl-s3 papan tulis; Veo: TIDAK)
6. "Kedengarannya seperti rezeki. Siapa yang tidak suka gratisan?" — Visual: banner tanya "GRATISAN = REZEKI?"; maskot ide. SFX: pop, ding.
7. "Tapi dengarkan baik-baik: saham bonus tidak menciptakan nilai apa pun." — Visual: kata "NILAI: TIDAK BERTAMBAH" ditekan banner merah tinta; maskot tunjuk. SFX: pop tegas.
8. "Kue perusahaan tetap sama, hanya dipotong menjadi lebih banyak bagian." — Visual: diagram kue program: 1 kue utuh → potongan bertambah, ukuran total sama persis (data layer program). SFX: geser-kertas per potongan.

### Adegan 4 — Sembilan Hari Merah (panel Flow ppgl-s4 tangga menurun; Veo: TIDAK; data scene, tanpa maskot)
9. "Dan sejak dua puluh empat November, harganya turun terus: 252, 228, 206, 186." — Visual: garis harga DataViz menggambar diri menurun, label angka muncul per kata; sitiran "Data: SMtracker/IDX · Nov–Des 2026". SFX: turun per titik, tik-koin pelan.
10. "Lanjut ke 168, 152, 137, 124, sampai 114 rupiah pada empat Desember." — Visual: garis menyelesaikan turunan ke 114; 9 titik merah berurutan. SFX: turun per titik, ding rendah di 114.
11. "Totalnya jatuh sekitar lima puluh lima persen dalam sembilan sesi perdagangan." — Visual: penghitung angka berjalan ke "−55%" raksasa + chip "9 SESI". SFX: tik-koin + ding.
12. "Tidak ada satu hari pun untuk bernapas. Semua hari merah." — Visual: kalender 9 kotak semuanya merah terisi satu per satu. SFX: pop ×9 pelan, turun.

### Adegan 5 — Ledakan Volume (panel Flow ppgl-s5 lantai bursa ramai; Veo: YA, kerumunan bergerak, kamera diam)
13. "Puncaknya empat Desember: seratus empat puluh satu juta lembar saham berpindah tangan dalam sehari." — Visual: batang volume DataViz: hari-hari kecil lalu batang 4 Des menjulang; angka berjalan 141.315.400. SFX: naik cepat + tik-koin, ding.
14. "Itu sekitar tiga puluh enam kali lipat rata-rata volume harian saham ini sepanjang tahun, senilai hampir enam belas miliar rupiah." — Visual: chip "36× RATA-RATA 2026" + "±Rp16 MILIAR"; sitiran sumber. SFX: pop, koin.
15. "Harganya? Justru jatuh lagi delapan persen hari itu." — Visual: panah harga −8,1% menukik di samping batang volume (volume naik, harga turun). SFX: turun tajam.

### Adegan 6 — Jejak Tape (panel Flow ppgl-sdet papan bukti gelap; mode gelap; transisi Sapuan Amber masuk)
16. "Di Jejak Tape, sinyal pemain besar berantakan: distribusi muncul berulang, diselingi netral dan satu hari akumulasi." — Visual: banner "JEJAK TAPE"; papan bukti: 9 chip sinyal per tanggal terpasang dengan pin (DISTRIBUSI ×4, DISTRIBUSI KUAT ×2, NETRAL ×3... urutan persis data); maskot detektif memeriksa dengan kaca pembesar. SFX: geser-kertas, pop per chip.
17. "Pada empat Desember, penjual terbesar melepas hampir dua miliar rupiah, sementara pembeli terbesar menyerap lebih dari dua miliar. Kerumunan bertarung melawan kerumunan." — Visual: dua kartu bukti berhadapan: "JUAL TERBESAR −Rp1,9 M (CP · Asing)" vs "BELI TERBESAR +Rp2,4 M (XL · Lokal)" + chip "25 broker beli vs 17 broker jual". SFX: pop, klik.
18. "Tidak ada satu dalang rapi di balik kejatuhan ini." — Visual: chip vonis emas: "DISTRIBUSI BERULANG, SINYAL TIDAK RAPI". SFX: ding emas.

### Adegan 7 — Pelajaran (panel Flow ppgl-s6; Veo: TIDAK)
19. "Inilah jebakan mental accounting: otak kita memperlakukan saham gratisan sebagai uang rumah judi, boleh hilang, bukan uang sungguhan." — Visual: banner "MENTAL ACCOUNTING"; dua label dompet otak: "UANG SENDIRI" vs "GRATISAN" dengan perlakuan berbeda; maskot pikir. SFX: pop, whoosh-bulu.
20. "Padahal rupiah dari saham bonus sama berharganya dengan rupiah yang kamu beli memakai gajimu sendiri." — Visual: dua koin identik menyatu jadi satu tumpukan "RUPIAH = RUPIAH". SFX: koin.
21. "Bonus tidak menambah nilai. Ia hanya menambah jumlah lembar, dan rasa aman palsu." — Visual: daftar centang papan tulis: "Nilai bertambah ✗ / Lembar bertambah ✓ / Rasa aman palsu ✓". SFX: geser-kertas, pop.
22. "Kalau kamu tidak mau membeli sebuah saham dengan uangmu sendiri, jangan tahan saham gratisannya hanya karena terasa gratis." — Visual: kalimat kunci sebagai banner besar penutup isi; maskot jelaskan menunjuk. SFX: ding.

### Adegan 8 — Penutup CTA (panel ppgl-s6 berlanjut; komponen PenutupCTA916 baku)
23. "Kalau video ini bermanfaat, follow akun ini dan bagikan ke temanmu." — Visual: maskot senang (2D), banner "SUPPORT KANAL INI", pil FOLLOW + BAGIKAN memantul; klik dipaskan ke kata "follow". SFX: klik di "follow", lonceng.

## Panel Flow yang dibutuhkan (akun amadryanrifky@gmail.com, Pro, gambar 0 kredit)
- ppgl-s1: aula bursa Indonesia ramai, papan ticker elektronik hijau-merah, cahaya bergerak — prompt Veo: kerumunan dan lampu papan bergerak alami, kamera diam.
- ppgl-s2: meja kerja sepi, sertifikat saham kertas dan amplop pengumuman, nuansa sage/krem, datar dan sunyi.
- ppgl-s3: ruang papan tulis putih bersih dengan baki spidol (mengikuti adegan papan tulis BREN).
- ppgl-s4: tangga batu menurun curam ke ruang bawah tanah kemerahan, dramatis, tanpa teks.
- ppgl-s5: lantai perdagangan padat, orang berlalu-lalang membawa berkas, energi tinggi — prompt Veo: kerumunan bergerak, kamera diam.
- ppgl-sdet: papan bukti detektif gelap emerald, foto dan kartu kosong berpin emas (mengikuti bren-sdet).
- ppgl-s6: panggung penutup hangat sage dengan cahaya lembut (mengikuti bren-s6).
Klip Veo: hanya s1 dan s5 (2 klip × 10 kredit = 20 kredit).
