# Daftar Periksa QC Wealthnest

Semua butir wajib lulus sebelum render penuh dan sebelum terbit. Satu kegagalan mengembalikan video untuk perbaikan dan putaran QC baru.

## Naskah dan VO

- [ ] Jangkar konkret terverifikasi, angka dicek aritmetikanya, data pasar hari produksi
- [ ] Kalimat pertama menyatakan klaim, satu takeaway, beat empati bila perlu
- [ ] VO satu generate Orus, vonis telinga pemilik tercatat
- [ ] Jeda universal +0,70 / +0,45 / +0,65 detik terverifikasi energi, ekor 0,22 detik dipotong
- [ ] Penutup ditulis segar, struktur save+follow dan frasa "ikuti akun ini"

## Visual

- [ ] Preflight nol gagal
- [ ] Gate 25: integritas teks disapu tiap 0,25 detik, nol glif terpotong atau tertumpuk
- [ ] Zona aman x 90..990, tanpa teks esensial di bawah y=1530
- [ ] Teks layar hanya teks penonton, daftarnya diaudit mata
- [ ] Satu penyebutan visual per angka atau frasa, tidak ada frasa tampil dua kali
- [ ] Tahan baca dan bangun kumulatif, elemen tidak menimpa teks
- [ ] Frame rentan diperiksa: tengah transisi, tengah animasi counter, frame terpadat
- [ ] Lulus bisu: urutan still batas kalimat terbaca tanpa audio
- [ ] Motionmaxxing: tanpa frame mati, tanpa page chrome, potong saat bergerak
- [ ] Sampul poster kinetik tanpa maskot, tanpa banner "PSIKOLOGI UANG"

## Audio dan berkas

- [ ] Satu mix pusat, musik bed sekitar 0,15 di bawah narasi, SFX pada setiap gerak
- [ ] SFX berlisensi bersih dan tercatat sumbernya per berkas
- [ ] Loudness dan true peak terukur
- [ ] ffprobe: resolusi, fps, durasi, codec sesuai resep
- [ ] Manifest chunk dan hash lengkap, chunk tidak berubah tidak dirender ulang
- [ ] Vonis mata dan telinga pemilik sebelum perintah terbit
