# Storyboard — Video CONTOH Format 1: "Dua Saham, Dua Jejak" (2026-12-07)

Video CONTOH (bukan video bernomor, TIDAK diterbitkan) untuk menguji TUJUH kandidat
adaptasi dari bedah video Saham dari Nol (`content/analisis-video-90detik-yt-0CXeth9hl8E.md`)
di dalam Format 1. Perangkat yang diuji berstatus KANDIDAT — dokumen ini dan video ini
tidak mengubah BRAND.md/KIT.md.

**Tujuan utama (kata Adryan):** isi konten tersampaikan SEPENUHNYA TANPA SUARA.
Seperti Format 2, tetapi pembawa ceritanya adalah lapisan VISUAL (ilustrasi, grafik
data, balon maskot, label, pil rantai), bukan tipografi. Caption potongan tetap ada
sebagai pendukung sesuai sistem terkunci, bukan pembawa.

- **Komposisi:** `ContohF1` (video/src/ContohF1.tsx), props `video/src/propsContohF1.json`.
- **Naskah tampil:** `~/workspace/wealthnest-voice/naskah-contoh-f1.txt` (27 kalimat).
- **Naskah TTS:** `~/workspace/wealthnest-voice/naskah-contoh-f1-tts.txt` ("TEIP", 7 koma napas dihapus, 1 koma retoris kal 6 dipertahankan).
- **Suara:** Orus ekspresif, `gemini-2.5-flash-preview-tts`, satu tarikan; QC tempo per kalimat (drift sepertiga akhir ≤ +10%); jeda 0,5 dtk disisipkan di 7 batas adegan + jeda dramatis (target celah total 0,90 dtk) sebelum CTA.
- **Data:** SMtracker/bandarmology, query 2026-12-07 (basis data deb-arya). Periode 27 Nov–4 Des 2026. Angka terverifikasi tercantum di header naskah; sitiran layar: "Data: SMtracker/IDX · 27 Nov–4 Des 2026".
- **Kejujuran tape:** sinyal PIPA yang NETRAL (1/12, 3/12) tampil sebagai NETRAL apa adanya; klaim narasi "jual bersih di semua enam sesi" merujuk pada nilai net top-5 yang memang negatif di keenam sesi (−17 jt dan −124 jt pada dua hari "netral" itu). Tidak ada sinyal beli/jual; vonis disambungkan ke pelajaran.

## Peta tujuh adaptasi → adegan

1. **Balon bicara maskot** — Adegan 1 (kal 3, burung hantu bingung: "Mana yang dibeli, mana yang dilepas?") dan Adegan 5 (kal 17, burung hantu detektif: "Siapa yang menjual?"). Teks balon adalah pertanyaan naif, BUKAN duplikasi kalimat narasi (gerbang anti-duplikasi).
2. **Penunggang ujung garis** — Adegan 2 (grafik A: maskot detektif mini menunggangi ujung garis yang menggambar) dan Adegan 4 (grafik ledakan B: penunggang yang sama menaiki lonjakan).
3. **Transisi iris lingkaran + objek persisten** — batas Adegan 3 → 4 (kal 12→13): iris lingkaran menutup papan A, lencana kaca pembesar (objek persisten) menyeberang di tengah iris dan mendarat di adegan B.
4. **Struktur kartu misteri A/B** — Adegan 1: kartu "SAHAM A +15,8%" / "SAHAM B +19,5%" beremblem "?"; identitas dibuka di Adegan 7 (kal 24–25) sebagai wordmark ticker + nama perusahaan + lencana tape.
5. **Sitiran persisten + pil legenda** — semua adegan data (2, 3, 4, 5): sitiran "Data: SMtracker/IDX · 27 Nov–4 Des 2026" selalu tampil selama adegan; setiap grafik membawa pil legenda ("HARGA PENUTUPAN (Rp)", "NILAI TRANSAKSI (Rp M)", "VOLUME (JT LEMBAR)", "SINYAL TAPE HARIAN").
6. **Sting huruf-berurutan** — pembuka 0–1,0 dtk: huruf "WEALTHNEST" terakit satu per satu (adaptasi proporsional dari sting 0–2,5 dtk video 16:9 referensi ke kelas ±1 dtk bentuk pendek vertikal; dinyatakan sebagai adaptasi di laporan).
7. **Pil rantai sebab-akibat "X → Y"** — Adegan 6: kal 21 rantai sangkalan "HARGA NAIK ≠ PEMAIN BESAR MASUK"; kal 22 rantai penuh terbangun mata rantai demi mata rantai: "PEMAIN BESAR JUAL → KERUMUNAN MENAMPUNG → HARGA NAIK SESAAT".

## Per adegan

### Sting (tanpa narasi, 0–1,0 dtk) — bg-04
Huruf WEALTHNEST (Archivo Black) masuk berurutan dengan tik per huruf; garis aksen kecil + "IDN" menyusul; SFX: klik/pop per huruf.

### Adegan 1 — Misteri A/B (kal 1–4) — bg-04 terang
- Kal 1: dua kartu misteri naik berdampingan: "SAHAM A" + emblem "?" + lencana "+15,8%" dan "SAHAM B" + "?" + "+19,5%"; chip bersama "6 SESI PERDAGANGAN".
- Kal 2: di antara kartu, dua panah berlawanan menyala: panah hijau "BELI" menunjuk ke tumpukan koin, panah merah "LEPAS" menunjuk keluar — tanpa menyebut kartu mana (misteri dijaga).
- Kal 3: maskot bingung kecil di sisi bawah kartu + **balon bicara**: "Mana yang dibeli, mana yang dilepas?"
- Kal 4: maskot berganti detektif, banner kecil "JEJAK TAPE" menghantam; kartu menyusut ke latar.
- SFX: pop per kartu, naik (panah beli), turun (panah lepas), pop balon, ding banner.

### Adegan 2 — Grafik A (kal 5–8) — bg-06 terang
- Kartu grafik garis A (deret 380, 394, 392, 414, 416, 440; label tanggal 27/11–4/12), garis menggambar diri, **penunggang detektif mini di ujung garis**, label nilai per titik, pil legenda "HARGA PENUTUPAN (Rp)", sitiran persisten.
- Kal 6: anak tangga menggambar di bawah garis + ikon roket dicoret; label "TANGGA, BUKAN ROKET".
- Kal 7: grafik batang nilai harian (3,37 / 4,32 / 4,31 / 10,03 / 7,17 / 5,96 Rp M) tumbuh; pil legenda "NILAI TRANSAKSI (Rp M)"; sorot batang 2/12 "Rp10,03 M".
- Kal 8: stempel garis "TIDAK ADA AKSI KORPORASI" menghantam di atas kartu grafik (grafik tetap terlihat).
- SFX: naik saat garis menggambar, pop per batang, tik-koin+ding pada sorot nilai, stempel.

### Adegan 3 — Jejak Tape A (kal 9–12) — bg-14 GELAP (masuk lewat TutupPotong 'gelap')
- PapanJejakTape: 6 chip sinyal SUPA menyala mengikuti kal 10–11 (27/11 NETRAL; 30/11 AKUMULASI KUAT; 1/12 AKUMULASI; 2/12 AKUMULASI; 3/12 AKUMULASI KUAT disorot; 4/12 AKUMULASI KUAT disorot), pil legenda "SINYAL TAPE HARIAN", sitiran persisten (baris sumber papan).
- Kal 12: KartuBuktiTape: penghitung total beli bersih top-5 "+Rp1,97 M" (tik-koin + ding), chip vonis "A: DIBELI KONSISTEN".
- SFX: pop per chip, tik-koin + ding penghitung.

### Adegan 4 — B tidur lalu meledak (kal 13–16) — bg-16 GELAP (masuk lewat IRIS + objek persisten)
- Kal 13–14: GrafikDatar kisaran 77–81 dengan label "±Rp1 M / HARI" dan penunggang tertidur di titik awal ("Zzz" kecil); chip "BERMINGGU-MINGGU SEPI".
- Kal 15: grafik B menggambar: datar lalu lonjakan 78 → 87 → 92, penunggang menaiki lonjakan; label nilai per titik.
- Kal 16: batang volume meledak (26 / 29 / 23 / 20 / 616 / 240 jt lembar), penghitung "616 JT LEMBAR", pil legenda "VOLUME (JT LEMBAR)", sitiran persisten.
- SFX: pop pelan (tidur), naik tajam (lonjakan), tik-koin + ding penghitung volume.

### Adegan 5 — Jejak Tape B (kal 17–20) — bg-19 GELAP
- Kal 17: maskot detektif + **balon bicara**: "Siapa yang menjual?"
- PapanJejakTape: 6 chip sinyal PIPA (27/11 DISTRIBUSI KUAT; 30/11 DISTRIBUSI KUAT; 1/12 NETRAL; 2/12 DISTRIBUSI; 3/12 NETRAL; 4/12 DISTRIBUSI KUAT disorot) menyala kal 18.
- Kal 19: KartuBuktiTape: penghitung "−Rp845 JT" total lepas top-5.
- Kal 20: kartu bukti asing: panah keluar besar + "ASING JUAL BERSIH 46,6 JT LEMBAR · 3 DES"; chip vonis "B: PEMAIN BESAR KELUAR".
- SFX: pop balon, pop per chip, turun, ding vonis.

### Adegan 6 — Pelajaran & rantai sebab-akibat (kal 21–22) — bg-02 terang (kembali lewat TutupPotong 'bulu')
- Kal 21: pil rantai sangkalan terbangun: "HARGA NAIK" → panah → "PEMAIN BESAR MASUK" dicoret silang merah besar; kata "TIDAK SELALU" menghantam di atas.
- Kal 22: rantai penuh terbangun mata rantai demi mata rantai: "PEMAIN BESAR JUAL" → "KERUMUNAN MENAMPUNG" → "HARGA NAIK SESAAT" (mata rantai terakhir berwarna aksen, dengan jam kecil "sesaat").
- SFX: pop per pil, coret (geser-kertas), ding akhir rantai.

### Adegan 7 — Buka kartu + pelajaran (kal 23–26) — bg-08 terang
- Kal 23: dua kartu misteri kembali, bergetar ringan, emblem "?" menyala.
- Kal 24: kartu A berbalik: wordmark "SUPA" + "PT Super Bank Indonesia Tbk" + lencana hijau "AKUMULASI".
- Kal 25: kartu B berbalik: wordmark "PIPA" + "PT Oxala Energy International Tbk" + lencana merah "DISTRIBUSI".
- Kal 26: DaftarPeriksa dua baris: "Nilai dari harganya saja" (tidak) / "Lihat siapa membeli, siapa melepas" (ya).
- SFX: pop per kartu, naik (ungkap A), turun (ungkap B), ding daftar.

### Adegan 8 — CTA (kal 27) — bg-05 terang
- PenutupCTA kit baku: maskot senang, banner "SUPPORT KANAL INI", kalimat ajakan, tombol FOLLOW/BAGIKAN ditekan mengikuti kata ASR "follow"/"bagikan"; SFX klik + lonceng.

## Catatan variasi (Daftar Periksa Variasi KIT §8)
- Latar: bg-04/06 terang → bg-14/16/19 gelap → bg-02/08/05 terang; tidak menyalin urutan FUTR (bg-04/01/06/…).
- Varian grafik utama: garis (dengan penunggang) + batang; FUTR memakai batang sebagai utama — video ini garis yang memimpin.
- Perbandingan: kartu misteri A/B (perangkat baru kandidat), bukan layout KartuBandingkan video sebelumnya.
- Pose maskot: bingung (balon), detektif (Jejak Tape + penunggang), senang (CTA); ada adegan data yang berdiri tanpa maskot besar.
