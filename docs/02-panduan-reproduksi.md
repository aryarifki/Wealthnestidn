# Panduan Reproduksi Ujung ke Ujung

Langkah membuat satu video Wealthnest yang sama persis dengan produksi di repo ini, dari nol sampai berkas siap unggah.

## Versi alat persis

| Alat | Versi | Peran |
|---|---|---|
| Remotion | 4.0.549 | Komposisi vertikal |
| React / React DOM | 18.3.1 | Komponen kit |
| TypeScript | 5.6.0 | Bahasa komposisi |
| Node.js | 24.x | Runtime Remotion |
| FFmpeg | 8.1.2 | Sambung chunk, mix audio, loudnorm |
| whisper.cpp | github.com/ggml-org/whisper.cpp | Timestamp per kata |
| three.js | 0.187.0 | Ruang 2.5D, shot khusus |
| Cpp 3d | C++20, clang++/g++ | Shot pahlawan sinematik |
| Sculta | DSL model 3D | Aset GLB untuk three.js |
| yt-dlp | 2026.12.12 | Unduhan referensi |
| Gemini TTS | gemini-3.8-flash-lite-tts, suara Orus | Narasi |

## Instalasi

```bash
git clone https://github.com/aryarifki/Wealthnestidn.git
cd Wealthnestidn/video
npm install
npm run typecheck
npm run studio
```

Alat bantu suara dan timing disiapkan dari root repo:

```bash
bash tools/setup.sh
export GEMINI_API_KEY="kunci-anda-sendiri"
```

Kunci API tidak pernah ditulis ke berkas repo dan tidak pernah dicetak.

## Struktur artifacts per video

Setiap produksi memakai folder artifacts bertahap dengan satu manifest pusat kebenaran:

```text
artifacts/<produksi>/
  00_plan/      naskah terkunci, storyboard
  01_aset/      model, ilustrasi, musik, SFX tercatat lisensinya
  02_chunk/     chunk per alat, seragam, tanpa audio
  03_mix/       hasil sambung dan mix pusat
  04_qc/        frame periksa, laporan preflight, loudness
  05_publish/   master final, sampul, metadata terbit
  manifest.json hash chunk, alat, mesin, waktu render
```

## Langkah produksi

1. **Topik dan format.** Pilih topik psikologi uang dari bank topik. Tanyakan format dan rekomendasikan satu dengan alasan; keputusan akhir pemilik kanal. Judul pernyataan hanya untuk konten psikologi uang yang judul alaminya pertanyaan "kenapa".
2. **Pra-produksi.** Setiap paket wajib jangkar konkret terverifikasi: angka, studi, atau peristiwa nyata yang bisa dicek. Yang belum terverifikasi ditandai perlu verifikasi dan tidak tayang sebagai fakta. Semua angka diverifikasi aritmetikanya; data pasar diambil pada hari produksi dan tanggal datanya dikutip di layar.
3. **Naskah.** Satu kalimat per beat visual, kalimat pertama menyatakan klaim itu sendiri, satu takeaway memerintah seluruh naskah, beat empati mendahului kalimat terkeras bila topik menyentuh korban penipuan. Angka ditulis sebagai kata untuk umpan TTS; "broker tep" huruf kecil di umpan TTS, teks layar tetap "JEJAK TAPE". Kalimat penutup ditulis segar.
4. **VO.** Generate satu take Orus, sisipkan jeda universal dari alignment kata sebenarnya dengan titik sisip terverifikasi energi, potong ekor 0,22 detik. Kirim untuk vonis telinga; take yang disetujui terkunci dan tidak pernah di-rebase.
5. **Timing.** Jalankan `python3 tools/caption_timestamps.py <narasi>.wav --out captions.json`. Pengenalan suara hanya memberi timing; teks yang tampil selalu dari naskah.
6. **Storyboard.** Tiap kalimat mendapat rencana visual: arketipe kit, varian, data yang ditampilkan, SFX per gerak, daftar teks layar. Jalankan daftar periksa variasi; pola baru ditambah sebagai varian komponen, bukan memaksa pola lama. Templat di `templates/storyboard.md`.
7. **Perakitan.** Susun komposisi dari kit: bingkai merek, satu adegan per rentang kalimat, transisi cover wipe, lapisan data digambar programatis dari nilai nyata, SFX pada setiap gerak. Shot khusus dipinjam dari three.js, Cpp 3d, atau model Sculta sebagai chunk.
8. **Preflight dan QC.** Jalankan preflight sampai nol gagal, sapu integritas teks tiap 0,25 detik (Gate 25), periksa frame rentan di tengah transisi dan tengah animasi counter, lakukan lulus bisu: urutan still batas kalimat harus terbaca tanpa audio. Daftar periksa di `templates/daftar-periksa-qc.md`.
9. **Render chunk.** Render per chunk 400 frame, verifikasi jumlah frame, sambung dengan FFmpeg, satu mix audio pusat, loudnorm terukur. Chunk video terbit dihapus 14 hari sesudah tanggal terbit lewat manifest chunk; yang disimpan permanen master, komposisi, naskah, props, dan berkas suara.
10. **Sampul dan terbit.** Sampul poster tipografi kinetik tanpa maskot dan tanpa banner "PSIKOLOGI UANG", satu angka hero. Metadata: judul kata-kunci-dulu, deskripsi kaya kata kunci, 3–5 hashtag tertarget. Terbit hanya atas perintah pemilik.

## Perintah render contoh

Dari folder `video/`:

```bash
npm run render
npx remotion render src/index.ts <Komposisi> out/video.mp4 --props src/props.json
bash render-chunks.sh
bash cleanup-chunks.sh
```

## Contoh nyata: intro kanal

Intro Wealthnest IDN yang lolos vonis pemilik 2026-12-15 membuktikan orkestrator penuh dalam 10 detik: signage neon WEALTHNEST dari Cpp 3d, koin dan logo W hasil model Sculta dimuat three.js, tipografi kinetik Anton/Playfair Display Italic/Plus Jakarta Sans dari Remotion, disambung FFmpeg dengan satu mix musik loudnorm −14 LUFS. Intro ditempatkan sesudah pembuka/hook video panjang, bukan di detik pertama.
