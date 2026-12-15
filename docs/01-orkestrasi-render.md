# Orkestrasi Render Wealthnest

Satu orkestrator, banyak resep. Lima alat render utama tidak dilebur jadi satu mesin; mereka bekerja dengan satu naskah, satu timeline, dan satu manifest sebagai pusat kebenaran tiap video. Setiap alat menerima pesanan adegan dari timeline dan mengembalikan chunk MP4 seragam.

## Pembagian tugas alat

| Alat | Tugas | Bukan tugasnya |
|---|---|---|
| Sculta | Bengkel model: objek 3D diekspor sebagai aset untuk three.js dan Cpp 3d | Merender video akhir |
| Cpp 3d (C++) | Shot pahlawan sinematik hemat: jalan basah, kabut, refleksi, signage neon | Video utuh, tipografi, caption |
| Three.js | Panggung ruang 2.5D, kamera terbang, objek Sculta | Tipografi data presisi |
| Remotion (TypeScript/React) | Komposisi vertikal 1080×1920 presisi per frame: ilustrasi, maskot, tipografi kinetik, angka, grafik, sampul | Caption, bab panjang |
| HyperFrames (HTML/CSS/GSAP) | Rangka bab video panjang | Komposisi vertikal pendek padat data |
| whisper.cpp | Timestamp per kata dari VO lewat `tools/caption_timestamps.py` | Menampilkan caption |
| CaptionPotongan | Caption potongan 2–3 kata, Baloo 800 47px, pil aksen `#8C5000`, pusat vertikal 77%, hard cut | Timing kata, komposisi |
| FFmpeg | Menyambung chunk, satu mix audio pusat | Mengarang timing |

Caption bukan fungsi Remotion: whisper.cpp memberi timing katanya, CaptionPotongan menampilkan caption-nya, Remotion hanya rumah komponennya. Format 2 Kinetik tanpa caption track.

## Mesin render

VM adalah mesin render utama seluruh proyek tanpa kecuali. Kontainer hanya cadangan atas perintah eksplisit pemilik per produksi; bila dipakai, worker Chromium maksimal 2, batas waktu per render, dan proses yatim dibunuh sesudah render. Folder proyek persisten dipakai untuk berkas kerja; folder sementara hanya cache sesaat.

## Enam tahap

1. **Naskah dan VO.** Naskah dikunci, VO digenerate sekali tanpa audit (lihat di bawah), jeda universal disisipkan dari alignment kata sebenarnya. Alignment menjadi jam utama seluruh video.
2. **Storyboard.** Naskah dipecah menjadi adegan; tiap adegan diberi label alat dan arketipe kit. Sampel arah mendahului render penuh; sisa kekurangan sampel ditutup di produksi penuh atau diangkat eksplisit sebelum render penuh.
3. **Aset.** Model, ilustrasi, musik, dan SFX disiapkan sekali, bertag, dan dipakai ulang lintas video. SFX yang tayang wajib berlisensi bersih dan tercatat sumbernya per berkas, CC0 diutamakan. Musik baru digenerate lewat Flow Music.
4. **Chunk.** Tiap alat merender chunk-nya dalam format antara seragam: resolusi dan frame rate sesuai resep, ruang warna sama, tanpa audio. Chunk Remotion berjalan 400 frame per potong dan bisa dilanjutkan; chunk selesai diverifikasi jumlah frame-nya dan dilewati saat render ulang.
5. **Mix pusat.** FFmpeg menyambung chunk mengikuti timeline dan memasang satu mix: VO berjeda universal, musik bed sekitar 0,15 di bawah narasi, SFX per gerak, dan CaptionPotongan dari alignment yang sama. Audio tidak pernah lahir per chunk.
6. **QC dan vonis.** Gerbang QC menyapu hasil, preflight nol gagal, lalu vonis mata dan telinga pemilik sebelum terbit. Persetujuan terbit adalah perintah terpisah.

## VO tanpa audit dan jeda universal

VO digenerate satu kali dan langsung dikirim untuk vonis telinga pemilik: disetujui berarti terkunci, ditolak berarti generate satu lagi. Tanpa batch, tanpa perburuan take, tanpa pengukuran drift atau fidelitas sebelum kirim. Resep: `gemini-3.8-flash-lite-tts`, suara Orus, gaya terkunci di `BRAND.md`; API saat kuota sehat, AI Studio cadangan resmi saat kuota habis.

Sebelum vonis telinga dan render, jeda universal wajib disisipkan dari alignment kata sebenarnya, di atas jeda alami take, tanpa time-stretch dan tanpa generate ulang:

- sesudah kalimat pembuka: +0,70 detik
- batas kalimat/bagian biasa: +0,45 detik
- sebelum kalimat penutup: +0,65 detik

Titik sisip menempel ke ujung ucapan sebenarnya dari energi suara dan diverifikasi mesin: energi 150 ms sesudah titik potong harus hening, total hening antar kalimat diukur. Timing sesudahnya digeser dan perencanaan durasi menghitung tambahan ini. Take mentah tanpa jeda bukan kandidat final. Ekor artefak TTS dipotong 0,22 detik terakhir di mix.

## Aturan layar yang mengikat

- Teks layar hanya teks penonton. Label beat, nama adegan, nama berkas, dan istilah produksi dilarang tampil di frame, termasuk keterangan transisi. Daftar teks layar diaudit mata sebelum render penuh.
- Zona aman 1080×1920: kotak konten x 90..990, tanpa teks esensial di bawah y=1530, rel aksi kanan bawah bebas teks esensial.
- Pembuka hidup dari detik 0: klaim atau nama topik besar dalam 2 detik pertama, tanpa meta-pengantar.
- Tahan baca dan bangun kumulatif: blok teks selesai tetap terbaca sampai kalimat narasinya berakhir; dalam satu adegan tipografi yang sudah muncul tidak hilang saat berikutnya masuk; elemen visual tidak menimpa teks.
- Satu penyebutan visual per angka atau frasa; tidak ada frasa yang tampil dua kali dalam satu frame.
- Motionmaxxing: tidak ada frame mati, mendarat melambat, pergi mempercepat, tidak ada elemen tumbuh dari nol, potong saat bergerak, tanpa page chrome, ilustrasi dan data mendominasi.
- Penutup narasi ditulis segar tiap video; hanya struktur save+follow dan frasa "ikuti akun ini" yang terkunci. Pola penutup visual dipilih dari enam pola di `BRAND.md` dan tidak mengulang video sebelumnya.
- Intro kanal ditempatkan sesudah bagian pembuka/hook, bukan di detik pertama.
- Hashtag 3–5 tertarget per postingan, disesuaikan platform.

## Disiplin manifest

Setiap chunk tercatat di manifest dengan hash; adegan yang tidak berubah tidak dirender ulang. Tidak ada alat yang mengarang timing sendiri; semuanya tunduk pada alignment VO. Templat manifest ada di `templates/manifest-chunk.json`.
