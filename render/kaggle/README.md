# Render Paralel Kaggle (OPSIONAL)

Jalur render alternatif memakai CPU Kaggle: satu video dibagi menjadi
beberapa shard frame, tiap shard dirender satu kernel CPU secara paralel,
lalu chunk digabung di mesin lokal.

> **Kedudukan jalur ini, jujur sejak awal:**
> Render **lokal adalah jalur bawaan** repo ini dan satu-satunya yang
> menghasilkan berkas **bit-identik** dengan produksi kanal. Hasil Kaggle
> **setara secara visual** (terukur SSIM keseluruhan ±0,999 terhadap render
> lokal; frame pertama dan terakhir identik) tetapi **tidak bit-identik**,
> karena pembagian thread encoder x264 berbeda antar mesin. Selisihnya
> berada jauh di bawah ambang pandang dan tertimbun kompresi platform,
> tetapi bila standarmu identik bit, pakai render lokal.

## Syarat

- **Akun Kaggle milikmu sendiri** + Kaggle CLI (`pip install kaggle`) +
  kredensial akunmu di `~/.kaggle/kaggle.json` (unduh dari halaman
  pengaturan akun Kaggle; berkas ini di-gitignore dan tidak pernah masuk
  repo). Kuota, dataset, dan kernel berjalan di bawah akun pemiliknya:
  tidak ada akun bersama.
- Dataset dan kernel dibuat **privat** di bawah akunmu oleh skrip.
- FFmpeg + ffprobe di mesin lokal untuk verifikasi dan penggabungan.

## Pakai

```bash
# dari akar repo
KAGGLE_USER=usernamekamu COMPOSITION=VideoContoh TOTAL_FRAMES=3600 \
  PROPS=src/propsContoh.json bash render/kaggle/render-kaggle.sh
```

Skrip melakukan enam langkah: memaketkan `video/` menjadi arsip dataset,
membuat/memperbarui dataset privat, membangun 4 kernel shard (rentang
frame seimbang), push semuanya, polling sampai selesai, mengunduh chunk,
memverifikasi jumlah frame per chunk, lalu menggabungkan.

Variabel: `SHARDS` (bawaan 4), `DATASET` (bawaan
`wealthnest-video-project`), `WORKDIR` (bawaan `/tmp/wealthnest-kaggle-render`).

Untuk menjalankan satu shard secara manual, salin `render-kernel.ipynb` +
`kernel-metadata.json`, sesuaikan sel CONFIG di notebook (komposisi,
rentang frame, props, nama chunk) dan ganti `USERNAME_KAMU` di metadata,
lalu `kaggle kernels push`.

## Angka terukur (produksi kanal, Desember 2026)

- Video 3.854 frame: lokal ±12,0 menit; 4 kernel paralel ±5,0 menit
  ujung-ke-ujung (2,39×). Video 3.599 frame: ±7,5 menit ujung-ke-ujung.
- Laju per kernel sangat bergantung lotre mesin Kaggle (terukur
  0,074–0,13 detik/frame antara AMD EPYC dan Intel Xeon); shard paling
  lambat menentukan waktu dinding.
- Overhead tetap per kernel ±60 detik (antre, salin proyek, `npm ci`,
  instal dependensi Chromium).

## Pelajaran produksi yang terkunci di skrip

1. **Polling status wajib mencocokkan `COMPLETE`.** Status CLI berbentuk
   `KernelWorkerStatus.COMPLETE`. Pencocokan huruf kecil `complete` tidak
   pernah cocok dan pernah menggantung pemantauan ±152 detik.
   `poll-kernels.sh` di folder ini sudah benar.
2. **Proyek di luar folder output.** Kernel menyalin proyek ke `/tmp`,
   bukan ke `/kaggle/working`, supaya unduhan output ramping (hanya chunk,
   log, dan timing ±6 MB per shard, bukan ±950 MB berisi `node_modules`).
3. **Dataset dipasang sebagai arsip.** Kaggle memasang dataset di
   `/kaggle/input/datasets/<user>/<slug>` dan mengekstrak `.tar.gz`
   otomatis; notebook mencari `package.json` proyek dari sana.
4. **Ubuntu noble memakai `libasound2t64`**, bukan `libasound2`, untuk
   dependensi Chromium headless.
5. **Concat: video stream copy, audio encode-ulang sekali.** Penggabungan
   stream-copy polos membuat offset audio menumpuk dari priming AAC tiap
   chunk (terukur +43 ms di awal menjadi +219 ms pada detik 100 di video
   #15). Meng-encode ulang audio satu kali saat concat menahan offset
   akhir pada kisaran ≤ ±2 frame, sementara frame video tetap utuh.
6. **Verifikasi frame per chunk wajib** sebelum gabung; jumlah frame
   total hasil gabungan harus sama persis dengan target komposisi.

## Sesudah render

Berkas gabungan dari jalur mana pun tetap wajib melewati seluruh gerbang
QC di `video/KIT.md` (gerbang 1–25, termasuk sapuan integritas teks
gerbang 25 dan silent pass) sebelum dinyatakan selesai. Jalur Kaggle
tidak mengubah satu pun gerbang.
