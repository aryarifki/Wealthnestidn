# Storyboard — Video UJI Format 1 BARU: FUTR dan FOMO (2026-12-06)

Video uji (BUKAN video bernomor resmi, tidak diterbitkan tanpa audit Adryan) untuk
menguji Format 1 hasil revisi 2026-12-06: latar abstrak asli dari perpustakaan
`video/public/bg-abstrak/`, Palet Warna Resmi Terminal, motion graphics dominan
(±90–95%), NOL panel Flow dan NOL klip Veo (0 kredit Flow).

- **Komposisi:** `ShortUjiF1` (video/src/ShortUjiF1.tsx)
- **Naskah tampil (caption):** `~/workspace/wealthnest-voice/naskah-futr.txt` (24 kalimat)
- **Naskah ucapan (TTS):** `~/workspace/wealthnest-voice/naskah-futr-ucapan.txt` —
  identik kecuali kata "Tape" ditulis "TEIP" agar VO membacanya gaya Inggris
  "teip" (koreksi Adryan 2026-12-06). Teks layar & caption tetap "TAPE".
- **Suara:** Orus ekspresif, `gemini-2.5-flash-preview-tts`, SATU render utuh
  (kalimat CTA baku menyatu di ujung), ASR dicek pembukanya, timing kata ASR
  menjadi `video/src/propsUji.json`.
- **Data:** SMtracker/bandarmology, query 2026-12-06 (hanya angka terverifikasi
  di bawah; sitiran "Data: SMtracker/IDX" tampil di adegan data).

## Aturan tata letak yang diuji (seragam Format 2)

- Branding TENGAH ATAS di semua adegan: logo mark (hitam di latar terang,
  putih di latar gelap) + strip sosial (ikon IG/TikTok/YouTube + @wealthnestidn)
  tepat di bawahnya, opacity 0,4. TIDAK ada logo kanan atas; TIDAK ada strip
  sosial di bawah caption.
- Blok konten utama di PITA TENGAH: tepi atas ±26–32% tinggi frame
  (y ±500–615), pusat ±42–48% (y ±806–922). Zona Aman: x 90..990, tidak ada
  elemen esensial di bawah y 1530, rel kanan bebas.
- Caption potongan 2–3 kata, Baloo ±47px, pusat vertikal 72% (y ±1382),
  potongan keras; pil kata aktif mengikuti mode: terang `#8C5000` + teks putih,
  gelap `#FFB879` + teks `#4B2800`; kata lain putih solid + halo tinta tipis.
- Musik latar `sfx/musik-latar.wav` ±0,15; SFX di setiap beat (daftar per adegan).
- Transisi penutup-potong dari perpustakaan (Sapuan Amber / Usapan Bulu /
  Geser Papan) diwarnai ulang ke palet Terminal; potongan tepat saat tertutup
  penuh. Dorong Maskot menuju CTA.

## Data terverifikasi (hanya ini yang boleh tampil)

- Sepi berminggu-minggu: penutupan 13–27 Nov di kisaran 105–128; nilai harian
  ±Rp0,9–6,3 miliar; frekuensi ±940–3.749.
- Ledakan: 27 Nov 108 → 30 Nov 118 (nilai Rp3,69 M) → 1 Des 155 (+31% sehari;
  volume 331.984.900; nilai Rp49,41 M; frekuensi 20.905) → 2 Des 155
  (Rp28,03 M) → 3 Des 182 (volume terbesar 579.539.300; nilai Rp106,43 M;
  frekuensi 46.873) → 4 Des 194 (nilai Rp71,08 M; frekuensi 27.156).
  Total 108 → 194 = +79,6% dalam 5 sesi.
- Katalis: TIDAK ada aksi korporasi pada data (satu-satunya yang tercatat
  waran 2025). Naskah hanya boleh menyatakan tidak ada aksi korporasi /
  pengumuman besar pada data. Nama perusahaan/bidang usaha TIDAK disebut
  (selalu "saham FUTR").
- Jejak Tape: 24–26 Nov DISTRIBUSI KUAT ×3, 27 Nov DISTRIBUSI (harga sepi);
  30 Nov AKUMULASI KUAT; 1 Des NETRAL; 2 Des AKUMULASI; 3 Des DISTRIBUSI KUAT
  (top-5 −Rp1,42 M, −28,8%) di hari volume terbesar; 4 Des AKUMULASI KUAT
  (+Rp1,65 M, 30,5%). Arus saham asing bersih NEGATIF di 4 hari ledakan:
  −9,9 jt; −6,2 jt; −26,7 jt; −5,3 jt lembar (total −48,1 jt). Pembeli terbesar
  broker lokal (4 Des: MG +Rp2,09 M, AZ +Rp1,76 M).
  Vonis: "PEMAIN BESAR TIDAK SEPAKAT — KERUMUNAN MENGEJAR".

## Per adegan (latar, visual, maskot, SFX)

### Adegan 1 — Pembuka (kalimat 1–2) — bg-04 (gelombang, terang)
- Judul "FUTR" huruf demi huruf (Archivo Black ±200px) sejak detik 0 di pita
  tengah atas; garis harga mini menggambar diri 108 → 194 di kartu putih.
- Chip aksen: "+79,6% · 5 SESI"; banner "TIDUR → MELEDAK" di kalimat 2.
- Maskot: sambut, kecil (±230px), sisi kanan kartu. SFX: whoosh-bulu 0,05;
  pop per huruf; naik di ujung garis; ding di chip.

### Adegan 2 — Tidur berminggu-minggu (kalimat 3–4) — bg-01 (titik grid, terang)
- Kartu grafik garis datar berdenyut di kisaran 105–128, label "13–27 NOV".
- Dua chip statistik: "NILAI ±Rp1–6 M/HARI" dan "FREKUENSI < 4.000×".
- Sitiran kecil "Data: SMtracker/IDX". Tanpa maskot.
- SFX: pop pada kartu; pop pada tiap chip.

### Adegan 3 — Ledakan dimulai (kalimat 5–7) — bg-06 (siluet batang, terang)
- Grafik batang nilai harian tumbuh: 3,69 → 49,41 (→ 28,03 sebagai konteks
  redup); garis harga 108 → 118 → 155.
- Stempel miring "+31% DALAM SEHARI" (aksen) di kalimat 6.
- Penghitung volume berhenti di 331.984.900 di kalimat 7 (tik-koin + ding).
- Sitiran "Data: SMtracker/IDX". Tanpa maskot. SFX: naik, pop, tik-koin, ding.

### Adegan 4 — Hari tergila (kalimat 8–11) — bg-02 (diagonal, terang)
- Tiga penghitung besar bertumpuk di pita tengah: VOLUME 579.539.300;
  NILAI Rp106,43 M; FREKUENSI 46.873 — masing-masing mulai bersamaan frasa
  angkanya (aturan penghitung Format 2), tik-koin di bawahnya, ding di akhir.
- Kalimat 10–11: garis harga lengkap 108→118→155→155→182→194 menggambar
  diri; chip "+79,6% DALAM 5 SESI". Sitiran "Data: SMtracker/IDX".
- SFX: tik-koin ×3, ding ×3, naik di garis, pop di chip.

### Adegan 5 — Tanpa katalis (kalimat 12–13) — bg-03 (busur, terang)
- Kartu dokumen pengumuman KOSONG dengan ikon kaca pembesar menyapu;
  stempel besar "TIDAK ADA AKSI KORPORASI" menghantam (kalimat 12).
- Kalimat 13: panah harga kecil terus naik + titik-titik kerumunan berdatangan.
- Maskot: bingung, kecil, sisi kanan. SFX: geser-kertas, pop, cap (pop berat),
  naik pelan.

### Adegan 6 — Jejak Tape (kalimat 14–20) — bg-16 (batang, GELAP)
- Mode gelap palet Terminal; banner map "JEJAK TAPE" masuk lewat Sapuan.
- Papan bukti: 9 chip sinyal menyala berurutan sesuai urutan data:
  24/11 DISTRIBUSI KUAT, 25/11 DISTRIBUSI KUAT, 26/11 DISTRIBUSI KUAT,
  27/11 DISTRIBUSI, 30/11 AKUMULASI KUAT, 1/12 NETRAL, 2/12 AKUMULASI,
  3/12 DISTRIBUSI KUAT, 4/12 AKUMULASI KUAT (kalimat 15–17).
- Kartu bukti kalimat 17: "3 DES — TOP-5 MELEPAS −Rp1,42 M".
- Kartu asing kalimat 18: "ASING: JUAL BERSIH 4 HARI — −48,1 JT LEMBAR".
- Kartu lokal kalimat 19: "PEMBELI TERBESAR 4 DES (LOKAL): MG +Rp2,09 M ·
  AZ +Rp1,76 M".
- Chip vonis emas-aksen kalimat 20: "PEMAIN BESAR TIDAK SEPAKAT —
  KERUMUNAN MENGEJAR". Sitiran "Sumber: SMtracker (broker_flow &
  broker_activity), 24 Nov–4 Des 2026".
- Maskot: detektif, kecil, sisi kanan papan. Logo PUTIH; caption pil gelap.
- SFX: geser-kertas per chip, pop per kartu, ding di vonis.

### Adegan 7 — Pelajaran FOMO (kalimat 21–23) — bg-05 (blob lembut, terang)
- Banner aksen besar "FOMO" (kalimat 21) + definisi singkat di kartu:
  "membeli karena harga naik & semua ikut masuk".
- Kalimat 22: dua kartu kontras — "HARGA NAIK" (dicoret sebagai bukti) vs
  "NILAI" (tanda tanya besar); teks "bukan bukti nilai".
- Kalimat 23: diagram antrean: deretan siluet lingkaran mengantre ke satu
  pintu "BELI"; banner penutup "KAMU SEDANG IKUT AN
...[truncated 1007 chars]