# Storyboard Video #3 — POLA: Meledak 32% Sehari

Topik dipilih Adryan 2026-12-05 dari draf berbasis data (mengalahkan FUTR, PPGL, waran).
Naskah: ~/workspace/wealthnest-voice/naskah-pola.txt (20 kalimat + kalimat CTA tetap yang dirender MENYATU dalam satu render suara, aturan BRAND.md). Estimasi durasi ±100 detik.
SEGMENT PEMBEDA (perintah Adryan 2026-12-05): "Jejak Tape", pembacaan detektif atas data SMtracker sendiri (sinyal bandar broker_flow + aktivitas broker). Aturan kejujuran segmen: laporkan tape apa adanya, termasuk saat berantakan dan tidak ada dalang tunggal; jangan pernah mengarang narasi bandar yang bersih.
Format: Short vertikal 9:16. Suara: Gemini TTS Charon (gemini-2.5-flash-preview-tts + style prompt; ASR-check awal render wajib).

## Data asli (sumber: basis data perdagangan SMtracker/lazytrader, harga & volume BEI)

POLA, penutupan harian:
- 26 Nov: 100, volume 14,8 jt lembar
- 27 Nov: 101, volume 18,0 jt
- 30 Nov: 101, volume 9,2 jt
- 1 Des: 94, volume 21,0 jt
- 2 Des: 94, volume 14,4 jt
- 3 Des: 95, volume 13,1 jt
- 4 Des: 125 (+31,6% dalam sehari), volume 262,6 jt (±20x hari sebelumnya)

Sitiran di layar pada adegan data: "Data perdagangan BEI, 26 Nov–4 Des 2026".

## Jejak Tape POLA (broker_flow + broker_activity, basis data SMtracker)

Sinyal bandar harian selama masa tidur (flip-flop, BUKAN akumulasi bersih):
- 24 Nov: AKUMULASI KUAT · 25 Nov: DISTRIBUSI · 26 Nov: DISTRIBUSI · 27 Nov: DISTRIBUSI KUAT
- 30 Nov: AKUMULASI KUAT · 1 Des: NETRAL · 2 Des: DISTRIBUSI KUAT · 3 Des: AKUMULASI · 4 Des: AKUMULASI KUAT

Hari ledakan (4 Des), aktivitas broker terbesar nyaris seimbang:
- Pembeli bersih teratas: QA (Lokal) +Rp1,25 miliar, NI (Pemerintah) +Rp0,77 miliar, AK (Asing) +Rp0,29 miliar
- Penjual bersih teratas: XL (Lokal) −Rp1,24 miliar, YP (Asing) −Rp0,63 miliar
Kesimpulan detektif yang jujur: tidak ada dalang tunggal; mesin ledakannya adalah kerumunan itu sendiri.

## Adegan

### S1 — Kalimat 1–2 (hook)
- Panel Flow: suasana lantai bursa pagi yang tenang, grafik harga datar panjang di layar besar lalu ujungnya melonjak tajam; palet sage/krem brand.
- Maskot: tunjuk, masuk meluncur di kalimat 2.
- Banner: "MELEDAK 32% DALAM SEHARI".
- Lapisan gerak: garis grafik menggambar dirinya, lonjakan terakhir berdenyut.
- SFX: pop (awal), naik (saat lonjakan), musik latar masuk.

### S2 — Kalimat 3–4 (masa tidur)
- Panel Flow: ruang perdagangan sepi, jam dinding, grafik datar membosankan.
- Maskot: tidak.
- Lapisan data: LineData harga asli 6 titik pertama (100, 101, 101, 94, 94, 95) menggambar perlahan + label volume sepi.
- Lapisan Jejak Tape: strip chip sinyal bandar per hari muncul satu-satu di bawah grafik (AKUMULASI KUAT, DISTRIBUSI, DISTRIBUSI, DISTRIBUSI KUAT, AKUMULASI KUAT, NETRAL), disiapkan untuk adegan detektif.
- SFX: geser-kertas.

### S3 — Kalimat 5–7 (ledakan)
- Panel Flow: kerumunan investor menatap layar yang melonjak, energi berubah total dari S2.
- Maskot: tidak.
- Lapisan data: grafik penuh 7 titik, batang volume per hari, batang terakhir meledak keluar bingkai, lencana pop "VOLUME 20x LIPAT".
- SFX: whoosh, naik, ding pada lencana.

### S-DET — Kalimat 8–10 (JEJAK TAPE, segmen pembeda)
- Panel Flow: profesor burung hantu sebagai detektif dengan kaca pembesar memeriksa papan bukti berisi pita grafik dan pin.
- Maskot: pikir, besar di sisi panel, melayang pelan (pemeriksa bukti).
- Banner: "JEJAK TAPE".
- Lapisan data (program, dari data asli): papan bukti digital: chip sinyal 9 hari berderet (berantakan, warna bergantian akumulasi/distribusi), lalu neraca broker 4 Des: batang QA +1,25 M vs XL −1,24 M nyaris sama panjang, chip vonis muncul terakhir: "DALANG TUNGGAL: TIDAK ADA".
- Kalimat 10 ("Mesinnya adalah kerumunan itu sendiri") menjadi jembatan ke adegan psikologi.
- SFX: pop per chip, ding pada chip vonis.

### S4 — Kalimat 11–12 (otak mengarang cerita)
- Panel Flow: investor dengan gelembung pikiran berisi potongan koran dan tanda tanya besar.
- Maskot: pikir, melayang pelan.
- Banner: "CERITA vs FAKTA".
- SFX: pop pada gelembung.

### S5 — Kalimat 13–14 (lingkaran umpan balik)
- Tanpa panel Flow: diagram program di atas paper. Panah melingkar "HARGA NAIK → ORANG DATANG → HARGA MAKIN NAIK" menggambar dirinya mengikuti narasi, lalu sebuah pintu bertuliskan "PINTU KELUAR" menyala di akhir kalimat 11.
- Maskot: tidak.
- SFX: whoosh-bulu, klik pada pintu.

### S6 — Kalimat 15–16 (dua pembeli)
- Panel Flow: layar terbelah dua, sisi kiri investor santai membeli di hari sepi, sisi kanan kerumunan berebut di hari ledakan.
- Maskot: jelaskan di tengah bawah, kecil.
- SFX: turun pelan di sisi kanan.

### S7 — Kalimat 17–19 (tiga pertanyaan)
- Panel Flow: papan tulis kelas.
- Lapisan gerak: checklist papan tulis terbangun baris per baris mengikuti urutan narasi kalimat 18: (1) "Berapa lama ia tidur?" (2) "Volume hari ini vs hari sepi?" (3) "Siapa yang menjual kepadamu?" Centang per baris; kalimat 19 menutup dengan garis bawah merah pada kata "likuiditas".
- Maskot: tunjuk di samping papan.
- SFX: pop (papan), ding per centang.

### S8 — Kalimat 20 (frame aturan)
- Tanpa panel: paper bersih, teks terbangun tiga baris mengikuti kata narasi: "Ledakan harga adalah informasi" / "tentang KERUMUNAN," / "bukan tentang perusahaan."
- SFX: pop.

### CTA — Kalimat penutup tetap
- PenutupCTA916 standar: maskot senang, banner "SUPPORT KANAL INI", pil FOLLOW + BAGIKAN, klik SFX tepat pada kata "follow" dari trek suara yang sama (bukan render terpisah).

## Sampul v2
- Judul Archivo Black: "TIDUR 6 HARI, MELEDAK 32%"
- Maskot tunjuk besar terangkat, banner "PSIKOLOGI UANG", pil seri "DATA BEI", logo-mark kanan atas.

## Kepatuhan
- Edukasi pola psikologi kerumunan; tanpa prediksi arah harga POLA; tanpa ajakan beli/jual; tanpa tuduhan manipulasi terhadap emiten mana pun.
- Semua angka dari data perdagangan BEI di basis data sendiri; tidak ada angka contoh.
