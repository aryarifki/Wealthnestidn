# Referensi Formula Hook — untuk pengembangan Shorts/Reels Wealthnest IDN

Disimpan 2026-12-02 atas persetujuan Adryan ("gunakan apa yang bisa digunakan,
untuk sekarang maupun untuk pengembangan kedepannya"). Sumber: repo
`Jakeschincariol/instagram-agent-skill` (Jake Schincariol, lisensi MIT),
berkas `skills/ig-reel/hooks.json` + `hookscore.py`. Ini BANK PENGETAHUAN
untuk saat Wealthnest mengerjakan Shorts/Reels — BUKAN alat produksi aktif
hari ini, dan bukan untuk Gapura (Reels Gapura ditunda oleh keputusan
2026-11-28: fokus carousel dulu).

## Enam aturan global dari sumbernya

1. Kalimat lisan dan teks di layar ditulis TERPISAH. Versi layar lebih pendek
   dan lebih blak-blakan: ≤ 6 kata, tanpa tanda baca yang tidak perlu.
2. Tanpa pemanasan. Video mulai dari kalimat yang biasanya baru muncul di
   detik keenam.
3. Sebutkan angkanya. "Banyak" bukan angka; "lama sekali" juga bukan.
4. Bingkai pertama adalah hook juga — kepala bicara statis di 0:00 tanpa
   gerak dan tanpa teks membuang tiga hook sekaligus.
5. Kalau hook-nya bisa dipakai siapa pun di niche yang sama, itu bukan
   hook-mu. Masukkan hal yang hanya kamu yang bisa mengatakannya.
6. Hook adalah janji. Tepati sebelum titik tengah video, atau retensi yang
   dibeli akan dikembalikan.

## Panel penilaian hook (hookscore) — jujur soal batasnya

Lima properti yang dinilai: FRONTLOAD (kata terkuat di 4 kata pertama),
SPECIFICITY (ada angka/nama yang bisa dicek), STAKES (ada kerugian bila
dilewatkan), ADDRESS (penonton merasa disapa langsung), dan kelima panel
penulisnya. Ukuran penulisnya sendiri: AUC 0,83 untuk menangkap hook yang
sengaja dibuat buruk, tetapi AUC 0,56 (≈ lempar koin) untuk membedakan
video laris vs sepi dari kreator yang sama. Artinya: pakai sebagai saringan
anti-buruk, BUKAN sebagai peramal viral.

## 26 formula (template diterjemahkan; contoh asli bahasa Inggris diganti pola)

1. **Cost Confession** — "{Jumlah spesifik} adalah harga yang kubayar untuk {satu kesalahan}." Terbaik untuk kepercayaan; jebakan: biaya palsu yang bukan angka.
2. **Negative Command** — "Berhenti {kebiasaan umum}. Lakukan {alternatif} saja." Terbaik untuk simpanan & argumen; jebakan: menyuruh berhenti melakukan hal yang tidak dilakukan siapa pun.
3. **Nobody Tells You** — "Tidak ada yang memberitahumu bahwa {kebenaran tidak nyaman}." Untuk penonton baru; jebakan: "kebenaran" yang sudah dikatakan semua orang.
4. **The Replacement** — "{Alat ini} menggantikan {hal mahal} seharga {harga}." Untuk demo; jebakan: melebih-lebihkan porsi yang digantikan.
5. **Time Collapse** — "Dulu ini memakan {waktu lama}. Sekarang {waktu singkat}." Untuk video proses; jebakan: rasio yang tidak masuk akal sehingga terdengar bohong.
6. **The Receipt** — "Aku {melakukan X} selama {N hari}. Ini angka sebenarnya." Untuk eksperimen; jebakan: tidak menunjukkan layar/bukti.
7. **Wrong Way, Right Way** — "Kamu melakukan {hal} dengan cara yang salah, dan itu bukan salahmu. {Perbaikannya}." Untuk mengajar; jebakan: menghilangkan pembebasan "bukan salahmu".
8. **Insider Leak** — "Aku {N tahun} di dalam {industri}. Ini yang tidak pernah kami katakan." Untuk otoritas; jebakan: menjanjikan rahasia, mengantar brosur.
9. **The Steal** — "Curi {artefak ini}. Butuh {waktu} untuk menyempurnakannya." Untuk simpanan & kiriman; jebakan: artefaknya tidak tampil di layar untuk di-screenshot.
10. **If This, Then Watch** — "Kalau kamu {situasi spesifik}, {durasi singkat} ini memperbaikinya." Kualifikasi keras; jebakan: situasi terlalu luas sehingga tidak menyaring siapa pun.
11. **Numbered With A Favourite** — "{N} {hal} yang {hasil}. Nomor {k} yang tidak dipakai siapa pun." Retensi bagian tengah; jebakan: N di atas tujuh.
12. **The Objection** — ""{Keberatan persis kata penonton}." Baik. Ini versi yang tetap jalan." Untuk yang sudah pernah menolak; jebakan: mengarang keberatannya — ambil verbatim dari komentar/DM.
13. **Before And After, On Screen** — "{Tunjukkan yang lama}. {Tunjukkan yang baru}. {Satu kalimat tuasnya}." Untuk apa pun yang visual; jebakan: menyebut tiga tuas sekaligus.
14. **The Callout** — "{Kelompok spesifik}, ini yang selama ini kamu abaikan." Untuk memotong audiens luas; jebakan: kelompoknya terlalu besar untuk disebut callout.
15. **The Flop Record** — "{N} percobaan pertamaku tidak menghasilkan apa-apa. Ini yang berubah di percobaan ke-{N+1}." Untuk penonton pemula; jebakan: membuat perubahan terdengar seperti keberuntungan.
16. **The Verbatim Question** — ""{Pertanyaan persis seperti ditanyakan}" — ini kutanyakan setiap minggu." Untuk pencarian; jebakan: merapikan pertanyaan — nilainya justru pada kata-kata aslinya.
17. **Head To Head** — "{A} versus {B}. Kujalankan keduanya {durasi} dan hasilnya tidak dekat." Untuk komentar; jebakan: menolak memilih pemenang.
18. **Cold Open Demo** — "{Mulai di tengah aksi, sudah melakukan halnya.} Lihat apa yang terjadi." Untuk rekaman layar; jebakan: hasil yang butuh 12 detik untuk muncul.
19. **The Deadline** — "{Hal} berubah pada {tanggal}. Lakukan {aksi} sebelum itu." Urgensi yang NYATA (perubahan platform, jendela musiman, kebijakan); jebakan: urgensi buatan — sekali palsu, semua deadline berikutnya didiskon.
20. **Permission** — "Kamu tidak butuh {hal yang kata semua orang kamu butuhkan}." Tingkat simpan sangat tinggi; jebakan: mencabut penghalang tanpa menggantinya — paruh kedua adalah videonya.
21. **Mid-Sentence Start** — "…dan saat itulah {titik baliknya}." Untuk cerita; jebakan: tidak pernah kembali mengisi celahnya — sampaikan latar sebelum detik kedelapan.
22. **Contrarian Flip** — "{Peribahasa terkenal, dibalik}." Untuk komentar; jebakan: membalik pepatah yang tidak diucapkan siapa pun.
23. **The Statistic** — "{N}% dari {kelompok} {fakta mengejutkan}." Untuk kiriman — angka yang bisa diulang orang saat makan malam akan dikirimkan; jebakan: statistik tanpa sumber.
24. **The Reveal** — "Ini {hal} yang baru." Untuk benda/visual; jebakan: mengangkat bendanya tanpa mengatakan apa yang berubah.
25. **Someone Else's Result** — "Ada satu {orang} yang {hasil} dalam {waktu}." Bukti saat belum punya angka sendiri; jebakan: tanpa nama dan tanpa tautan — keajaiban anonim adalah rumor.
26. **The Superlative** — "Cara {tercepat/terbesar/satu-satunya} untuk {hal} adalah {jawaban}." Untuk video satu klaim; jebakan: superlatif dengan jawaban lunak ("konsistensi" = tidak mengatakan apa-apa).

## Catatan pemakaian untuk Wealthnest

- Paling cocok alami untuk konten edukasi investasi: #23 (Statistik),
  #19 (Deadline — mis. jadwal dividen, perubahan aturan), #7 (Cara salah/
  benar — mis. cara membaca laporan keuangan), #17 (Head to head — mis.
  saham vs reksa dana), #12 (Keberatan — "saham itu judi" verbatim dari
  komentar), #3 (Yang tidak diberitahukan siapa pun).
- Angka di naskah Wealthnest selalu dieja sebagai kata (aturan produksi
  suara) — untuk hook TERTULIS di layar tetap tampilkan digitnya.
- Semua klaim angka wajib bersumber (aturan redaksi Gapura berlaku juga
  di sini: tidak mengarang metrik; placeholder bila angka belum ada).
