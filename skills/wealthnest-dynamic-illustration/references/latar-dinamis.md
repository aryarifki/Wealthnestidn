# Standar Latar Dinamis — Wealthnest

Latar berhenti menjadi gambar diam. Standar ini berlaku untuk kedua format
dan hidup berdampingan dengan perpustakaan latar abstrak tetap BRAND.md
(20 aset `video/public/bg-abstrak/`): aset tetap itu adalah LAPISAN DASAR;
standar ini menambahkan lapisan gerak lambat di atasnya. Aset latar baru di
luar 20 tetap dibuat dengan generator dan palet yang sama (aturan BRAND
tidak berubah).

## Lapisan latar hidup (dari bawah ke atas)

1. **Dasar**: warna/pola palet terminal mode yang sedang tampil (atau aset
   bg-abstrak adegan itu).
2. **Napas gradasi**: blob gradasi radial palet lapisan (`lapis1–lapis4`)
   bergeser sangat lambat dan/atau berdenyut opasitas ±0,04–0,08 — dari pola
   ambient LottieFiles motion-design (napas, parallax) dan iArt
   motion-background (mesh gradient, loop mulus).
3. **Paralaks halus**: 2–3 lapisan motif (titik grid, cincin, siluet batang
   samar) bergerak dengan faktor paralaks berbeda (D1 katalog: faktor
   0,05–0,6 untuk lapisan latar; faktor ≥1 hanya untuk lapisan isi).
4. **Partikel tekstur** (opsional, D2 katalog): jumlah kecil, opasitas
   ≤0,35, kecepatan rendah.

Komponen baku: `LatarAmbienHidup` di `video/src/kit/dinamis.tsx`.

## Angka yang mengikat

- **Periode loop 8–30 detik** (iArt motion-background), mulus tanpa jahitan:
  semua gerak latar adalah fungsi periodik murni dari waktu frame (sinus/
  cosinus dengan frekuensi bilangan bulat per periode), tidak ada loncatan
  di titik sambung loop.
- **Amplitudo kecil**: pergeseran lapisan ≤ ±40 px selama satu periode;
  paralaks mengikuti lapisan kamera tidak ditumpuk di sini (kamera adalah
  lapisan terpisah, BRAND (j) amendemen — jangan menggandakan geraknya).
- **Kontras rendah**: lapisan gerak hanya memakai warna lapisan palet
  (`lapis1–lapis4`, `garisRedup`) dengan opasitas efektif ≤0,5; tidak pernah
  warna aksen penuh, tidak pernah warna positif/negatif (itu warna data).
- **Plafon ketenangan**: pada still mana pun, teks esensial tetap lolos
  kontras palet aslinya; latar tidak boleh menaikkan "kebisingan" piksel di
  zona larangan teks melebihi pola dasar asetnya. Bila ragu, turunkan
  opasitas lapisan gerak, bukan ukuran teks.

## Larangan

- Latar merebut fokus: tidak ada elemen latar yang bergerak lebih cepat,
  lebih kontras, atau lebih besar amplitudonya daripada gerak isi ketukan
  yang sedang berjalan.
- Kaleidoskop/motif menyala penuh (D3 katalog) sebagai latar bawaan.
- Gerak latar yang menyiratkan data (batang yang tumbuh, garis yang naik)
  padahal bukan data — latar tidak boleh berbohong.
- Mengganti aset latar referensi pihak lain: referensi hanya arah gaya
  (aturan perpustakaan latar BRAND tetap berlaku).

## QC latar

- Dua still berjarak satu detik di dalam ketukan mapan harus menunjukkan
  perbedaan latar yang terbaca pada pemeriksaan berdampingan (lapisan sudah
  bergeser/bernapas), TETAPI still bisu tetap dinilai klaimnya dulu: bila
  penilai melihat latar sebelum isi, latarnya terlalu kuat — turunkan.
- Loop diperiksa pada titik sambungnya: still pada detik terakhir dan
  pertama periode harus nyaris identik (tidak ada lompatan).
- Latar TIDAK ikut diskala/digeser oleh lapisan kamera (BRAND (j):
  latar, branding, dan batang progres tidak ikut bergerak bersama kamera).
