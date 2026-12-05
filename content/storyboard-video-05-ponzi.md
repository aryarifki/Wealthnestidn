# Storyboard Video #5 — Skema Ponzi (Format 2 Kinetik)

- **Format:** 2 Kinetik (tipografi dokumenter), 1080×1920, 30 fps.
- **Naskah:** `~/workspace/wealthnest-voice/naskah-ponzi.txt` (25 kalimat).
- **Suara:** Orus + style prompt ekspresif dokumenter, `gemini-2.5-flash-preview-tts`, satu render → `narasi-ponzi.wav`.
- **Sistem visual:** kertas `#F4F2EC` + vignette (bab masalah/mesin boleh gelap `#101410`), tinta hitam, SATU aksen lime `#BFF747`, Anton (kata besar), Playfair Display Italic (kata sambung), penanda bab kiri atas, logo Wealthnest kanan atas (hitam di terang, putih di gelap), SocialStrip opacity 0,4 bawah-tengah sepanjang video.
- **Timing:** semua dari timing kata ASR render final (`propsPonzi.json`). Elemen bertahan sampai kalimatnya selesai; urutan muncul mengikuti urutan narasi.
- **Audio:** bed `musik-latar.wav` ±0,15; SFX hemat: pop pada reveal besar, ding pada penghitung $15 juta, thud rendah (turun.wav pelan) pada RUNTUH.

## Pemetaan kalimat → beat

### Bab 01 · JANJI (kalimat 1–2) — terang
Komposisi `PembukaPonzi` yang sudah disetujui, dianimasikan: serif "satu orang menjanjikan" masuk, lalu UANGMU / NAIK [50%] / DALAM 45 HARI terbangun per frasa mengikuti kata ASR; motif perangko pos senyap; kalimat 2 = baris serif "dan ribuan orang percaya." SFX: pop lembut pada blok 50%.

### Bab 02 · TOKOH (kalimat 3–4) — terang
Foto hitam putih Charles Ponzi (domain publik, Wikimedia Commons; kredit kecil di dalam frame) masuk dari kiri dengan bingkai tipis; nama raksasa CHARLES PONZI terbangun; label "BOSTON · 1920" di bawahnya. Kalimat 4 menguatkan label tahun.

### Bab 03 · KEDOK (kalimat 5–7) — terang
Diagram kupon: kartu kupon bergaya perangko "EROPA — MURAH" → panah menggambar dirinya → kartu "AMERIKA — MAHAL"; pada kalimat 7 strip sorotan lime "SELISIH = UNTUNG" dengan catatan serif "(kata Ponzi)". SFX: pop pada strip selisih.

### Bab 04 · DEMAM (kalimat 8–11) — terang
Kata kinetik ANTRE / CERITA / FOMO terbangun per kalimat (8: antre + ikon kerumunan sederhana; 9: gelembung cerita; 10: "TIDAK MAU KETINGGALAN" besar). Kalimat 11: penghitung uang berjalan naik ke "$15 JUTA" raksasa + "8 BULAN" besar. SFX: ding saat penghitung berhenti.

### Bab 05 · MASALAH (kalimat 12–14) — GELAP
Serif "tapi ada satu masalah kecil." hening sesaat. Lalu kontras angka: "160 JUTA" kupon dibutuhkan (batang/angka besar) melawan "27 RIBU" yang benar-benar ada (batang sangat pendek) — jurangnya adalah dramanya. Label kecil: "kupon yang dibutuhkan" vs "kupon yang ada". Tanpa SFX kecuali pop pelan pada 27 RIBU.

### Bab 06 · MESIN (kalimat 15–18) — GELAP
Pertanyaan serif kalimat 15. Diagram aliran: kartu PENDATANG BARU → panah berisi koin bergerak → kartu ORANG LAMA ("dibayar"). Kalimat 18: garis aliran terus mengalir selama arus masuk > keluar, lalu peringatan berkedip pelan "MESIN MACET KALAU ARUS BERHENTI".

### Bab 07 · RUNTUH (kalimat 19–21) — terang
Judul koran bergaya headline "BOSTON POST" + "MEMBONGKAR MASA LALU". Kalimat 20: kata PANIK besar bergetar ringan, antrean runtuh (elemen miring/jatuh). Kalimat 21: garis waktu mini: 1920 RUNTUH → PENJARA → DEPORTASI → 1949 BRASIL. SFX: turun.wav pelan pada RUNTUH.

### Bab 08 · PELAJARAN (kalimat 22–25) — terang
Kalimat 22: cap definisi "SKEMA PONZI" terstempel (rotasi ringan, border tebal) di atas serif penjelas. Kalimat 23: pembangunan tenang menuju kalimat 24 = beat terbesar dan paling senyap: teks besar dua baris "KALAU KAMU TIDAK TAHU UANGNYA DATANG DARI MANA…" lalu "…KEMUNGKINAN BESAR DARI ORANG SEPERTI KAMU." Kalimat 25: kartu CTA komentar (gelembung komentar + teks pertanyaan), SocialStrip tetap 0,4. SFX: pop pada cap; klik pada kartu CTA.

## Cek mutu
Still di awal tiap bab + kartu CTA: ejaan, tumpang tindih, strip 0,4 terlihat, logo sesuai latar, kredit foto terbaca. Decode penuh + ffprobe sebelum lapor.
