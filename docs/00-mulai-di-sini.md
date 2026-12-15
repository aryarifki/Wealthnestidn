# Wealthnest IDN — Mulai di Sini

Panduan reproduksi bertanggal 2026-12-15. Dokumen di folder `docs/` ini adalah lapisan panduan terbaru; bila ada pertentangan dengan dokumen lama di repo, dokumen bertanggal lebih baru yang menang. Aturan produksi yang mengikat tetap `BRAND.md` di root repo dan `video/KIT.md` untuk kit komponen.

## Apa itu Wealthnest IDN

Wealthnest IDN adalah kanal edukasi psikologi uang (behavioural finance): video vertikal sekitar 100 detik yang menjelaskan satu gagasan psikologi uang dengan angka terverifikasi. Produksi ditulis sebagai kode: narasi disintesis, timing diambil dari pengenalan suara pada audio final, dan setiap elemen visual adalah komponen React dalam komposisi Remotion, sehingga video selesai bisa dibangun ulang persis dari berkas di repo ini.

Goal panduan ini: orang lain bisa membuat video yang sama persis dengan video yang dibangun di sini, dari naskah sampai berkas vertikal siap unggah.

## Dua format terkunci

Setiap video diproduksi dalam satu dari dua format resmi. Sebelum produksi apa pun, format wajib ditanyakan dan direkomendasikan satu dengan alasan (kecocokan topik, kekuatan data, variasi terhadap video terakhir, biaya produksi); keputusan akhir pemilik kanal.

- **Format 1 Maskot**: motion graphics di atas latar abstrak tenang dari Palet Warna Resmi Terminal, maskot burung hantu profesor 2D muncul kecil dan selektif, caption potongan CaptionPotongan, segmen khas Jejak Tape untuk data broker.
- **Format 2 Kinetik**: tipografi kinetik sebagai panggung, tanpa maskot, tanpa caption track. Teks narasi tampil utuh sebagai tipografi kinetik yang dibangun kumulatif kata demi kata mengikuti timing audio final.

Detail keduanya di `docs/03-panduan-per-format.md`.

## Identitas brand

- **Tipografi**: Anton untuk kata besar, Playfair Display Italic untuk kata sambung, Plus Jakarta Sans untuk label dan handle, Baloo untuk banner, judul, angka besar, dan caption Format 1.
- **Palet Warna Resmi Terminal**: mode terang dasar `#F9EDE1`, teks `#1E1A17`, aksen `#8C5000`; mode gelap dasar `#141210`, teks `#EBE0D9`, aksen `#FFB879`, positif `#10B981`, negatif `#F43F5E`. Nilai warna tidak disesuaikan lokal.
- **Logo**: mark W hitam-putih saja di dalam video dan sampul (`logo-mark-black.png` latar terang, `logo-mark-white.png` latar gelap). Branding dalam video hanya strip sosial dan handle @wealthnestidn di tengah atas, opacity 0,4.
- **Maskot**: burung hantu profesor vektor flat 2D, outline gelap tebal, warna solid, kacamata hitam bulat besar, mata amber, dasi kupu merah, rompi tweed cokelat, topi wisuda, tidak pernah memegang buku.
- **Sampul**: poster tipografi kinetik tanpa maskot, satu angka hero, tanpa banner teks "PSIKOLOGI UANG".

## Orkestrator dan mesin render

Satu orkestrator untuk semua proyek, yang berbeda hanya resepnya: satu naskah, satu timeline, satu manifest sebagai pusat kebenaran. Remotion adalah kompor utama Wealthnest (komposisi vertikal presisi per frame), three.js panggung ruang, Cpp 3d shot pahlawan sinematik, Sculta bengkel model 3D, HyperFrames rangka bab panjang, whisper.cpp memberi timestamp per kata, CaptionPotongan menampilkan caption, FFmpeg menyambung chunk dan memasang satu mix audio pusat.

Mesin render utama adalah VM untuk seluruh proyek tanpa kecuali; kontainer hanya cadangan atas perintah eksplisit pemilik per produksi. Detail enam tahap di `docs/01-orkestrasi-render.md`, langkah reproduksi ujung ke ujung di `docs/02-panduan-reproduksi.md`.

## Contoh nyata

- Intro kanal Wealthnest IDN lolos vonis pemilik 2026-12-15: 10,0 detik, 1920×1080, 30 fps, dibangun dengan orkestrator penuh (signage neon Cpp 3d, model Sculta dimuat three.js, tipografi kinetik Remotion). Intro ditempatkan sesudah bagian pembuka/hook video, bukan di detik pertama.
- Video terbit terbaru saat panduan ini ditulis: #22 Window Dressing dan #23 Cicilan Kecil Paylater Bukan Berarti Murah, terbit 2026-12-15 di YouTube Shorts, Instagram, dan Facebook.
- Bank Konten: 20 terbit, 2 arsip, belum terbit hanya #14 Pasar Bukan Meja Judi.

## Lisensi

Kode berlisensi Apache 2.0, lihat `LICENSE`. Logo, maskot, dan konten editorial adalah milik kanal Wealthnest IDN; siapa pun yang mengkloning repo ini wajib menggantinya dengan aset dan kontennya sendiri.
