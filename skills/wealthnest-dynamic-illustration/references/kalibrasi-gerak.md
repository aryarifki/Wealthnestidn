# Lampiran Kalibrasi Gerak Terukur — dari motionmaxxing `motion.md` §1–2

Ekstraksi batch-2 (2026-12-08). Sumber: korpus statistik gerak terukur
motionmaxxing — ±4.288 gerakan berbeda yang disampel per frame dari 50 momen
film profesional (semua angka pada 30 fps). Isi berkas ini adalah
**parafrase dan penataan ulang** tabel §1–2 sumbernya, BUKAN salinan teks;
atribusi: motionmaxxing oleh Tejas Makwana, Apache License 2.0. Runtime,
skrip, berkas selera (`taste/`), dan jalur ElevenLabs sumbernya TIDAK
diambil — hanya lapisan angkanya.

**Fungsi berkas ini:** katalog primitif (`katalog-primitif.md`) memuat spek
per primitif dari resep sumbernya. Berkas ini adalah **distribusi
populasinya** — angka pembanding untuk mengkalibrasi primitif baru dan
menajamkan gerbang anti-PPT (KIT.md §11 butir 16): bila sebuah produksi
menyimpang jauh dari distribusi ini tanpa alasan yang bisa dinyatakan,
itu bau templat mesin, bukan gaya.

---

## 1. Durasi median per properti (§1.1–1.2 sumber)

| Properti | n | Median masuk | Median keluar | Median gabungan (p25/p75) |
|---|---|---|---|---|
| Geser x | 1.121 | 12 f | 14 f | 12 f (6/24) |
| Geser y | 1.023 | 12 f | 13 f | 12 f (6/22) |
| Skala | 626 | 11 f | 10 f | 10 f (5/22) |
| Rotasi | 271 | 10 f | 10 f | 11 f (6/21) |
| Opasitas | 360 | 6 f | 7 f | 6 f (4/12) |
| Blur | 391 | 8 f | 7 f | 7 f (4/10) |
| Ukuran (w/h) | 175 | — | — | 8 f (4/16) |

- Semua gerakan digabung: median **10 f (0,33 dtk)**; 13% adalah snap
  2–3 f; hanya 12% yang berjalan lebih dari 1 detik.
- **Aturan pakai:** tanpa informasi lain, pakai geser/skala 12 f,
  opasitas 6 f, blur 7 f; 6 f dan 24 f adalah tepi p25/p75 yang wajar.
  Film yang semua geraknya ease-out 20–30 f lebih lambat dari seluruh
  sampel profesional.
- **Peran ketukan:** penutup/CTA masuk jauh lebih cepat (median 6 f,
  kurva snap dominan); ketukan belokan (turn) punya keluar terpanjang
  (14–16 f) dan paling banyak ease-in. Di rumah kita: kalimat penutup
  boleh masuk lebih tegas dan pendek; jangan memperlambatnya demi
  "sinematik".

## 2. Arah easing: mendarat melambat, pergi mempercepat (§1.3 sumber)

| Arah gerak | Ease-out | Linear | In-out | Ease-in |
|---|---|---|---|---|
| Mendarat (menuju netral) | **58%** | 14% | 10% | 16% |
| Pergi (menjauhi netral) | 35% | 17% | 11% | **37%** |
| Skala pergi | 33% | 15% | 9% | **42%** |
| Blur pergi | 3% | 19% | 15% | **63%** |

Bentuk khas, persen perjalanan selesai pada 10/25/50% waktu: snap
50/86/95 · firm 26/60/85 · soft 9/35/73 · linear 9/24/50 · kurva-S
2/11/41 · akselerasi lembut 2/7/23 · akselerasi keras 0/2/8.
Konsekuensi praktis: jurus keluar yang ease-out di mana-mana adalah
penyimpangan populasi — keluar yang menyeberang frame atau menuju potong
seharusnya **berakhir pada kecepatan puncak** (selaras R2 shotcraft di
`ekstraksi-sumber.md`).

## 3. Jeda stagger terukur (§1.5 sumber; 97 grup stagger, 25 momen)

Distribusi jeda antar awal saudara (onset ke onset):

| Jeda | 1 f | 2 f | 3 f | 4 f | 5 f | 6 f | 7–9 f | 10–14 f | 15–24 f |
|---|---|---|---|---|---|---|---|---|---|
| Pangsa | **56%** | 13% | 8% | 6% | 7% | 2% | 3% | 1% | 4% |

- Median jeda per grup 3 f (p25–p75: 1–5 f). Rasio tumpang-tindih
  (jeda ÷ durasi gerak) median **0,5** — ekor tiap saudara berjalan di
  bawah masuknya saudara berikut; gelombang utuh di bawah ±0,6 dtk
  terbaca sebagai satu gestur.
- Yang berjeda 1 f: huruf, ubin kaskade, baris. **Kata utuh berjalan
  lebih lambat: 2–5 f** (8–12 f bila dipimpin suara) — relevan langsung
  ke model frasa Format 2 kita.
- Jeda metronomis sempurna hanya 45%; 55% tidak rata (mis. 3,2,2,2,2,2).
  Stagger yang terlalu rata terbaca sebagai daftar memuat.
- Kalibrasi terhadap katalog: stagger blok C2 (0,12 dtk ≈ 3,6 f) berada
  di dalam pita wajar untuk balok besar; stagger huruf/ubin sebaiknya
  1–3 f, bukan 0,12 dtk.

## 4. Overshoot: langka, kecil, terlambat (§1.6 sumber)

- Hanya **8,8%** gerakan (durasi ≥4 f) yang overshoot >3%: geser-x 9%,
  geser-y 12%, skala 9%, rotasi 15%, opasitas/blur ±1%.
- Besaran median overshoot = 19% dari perjalanan gerak itu sendiri.
- **88% overshoot >5% mencapai puncak SETELAH 35% durasi** (median
  puncak di t ≈ 0,65–0,70): mencondong pelan melewati tanda lalu kembali
  selama 15–24 f, BUKAN pegas cepat di awal. Puncak dini (sebelum 35%)
  hanya ±1% gerakan.
- Pangsa per peran: hook 12,3%, belokan 11,3%, bukti 5,7%, penutup 4,3%.
- **Aturan pakai:** overshoot adalah bumbu langka — maksimal ±1 gerakan
  ber-overshoot terbaca per ketukan, bentuknya condongan terlambat
  (padanan terukur: puncak 1,08 di t 0,72, ±15 f), bukan spring di semua
  elemen. Ini mengkalibrasi B1/B2/A6 katalog: spring `1 − e^(−4,2t)·cos`
  tetap sah sebagai resep elemen sumber, tetapi frekuensi pakainya di
  seluruh film dijaga di pita populasi ini.

## 5. Pita gerak luma & napas terancang (§1.7 sumber)

- Film utuh buatan manusia: rata-rata gerak luma antar frame bermedian
  **6,8 (IQR 4,4–9,8)**. Ini **angka gerbang anti-PPT kita** (KIT.md §11
  butir 16): di bawah ±3 film terbaca mati; di atas ±10 periksa apakah
  filmnya masih bernapas di suatu tempat. Angka ini pertanyaan ukur,
  bukan target yang dikejar per frame.
- Gerak hadir pada ±99% frame di momen pendek 3–7 detik — itu konteks
  momen padat, BUKAN target film utuh; film utuh yang tenang dan terbaca
  justru yang dipilih penonton dalam sampel sumber.
- Tahanan panjang yang sah semuanya adalah imbalan baca: daftar terbaca
  0,8 dtk, headline 0,67 dtk, angka tunggal 0,47 dtk; hanya imbalan yang
  wajib dibaca boleh diam sempurna, dan itu pun di bawah ±1 dtk (figur
  pahlawan sampai 1,2 dtk).
- **Napas terancang** 0,6–1,5 dtk (alasan yang bisa dinyatakan, tepat
  sebelum imbalan atau sesudah potong sejajar) memang diinginkan — dengan
  satu hal yang tetap hidup di frame-nya. Ini selaras klausul ritme
  napas Format 2 kita: napas bukan frame mati, ia frame yang tenang
  dengan satu kehidupan.

## 6. Dua belas ease terukur (§2 sumber)

Persen perjalanan selesai pada 10/25/50/75% waktu; durasi frame median
@30; pangsa = gerakan terukur terdekat ke ease ini (n = 3.573). Nama
dipertahankan dari sumbernya sebagai nama kalibrasi; padanan
implementasinya di Remotion ada di `padanan-ease.md`.

| Ease kalibrasi | 10/25/50/75% | Frame (p25/med/p75) | Pangsa | Dipakai manusia untuk |
|---|---|---|---|---|
| cruise (linear) | 10/25/50/75 | 6/9/16 | 18% | fade, drift, creep kamera, penghitung, gerak ambien |
| glide | 16/39/69/91 | 7/10/18 | 14% | pendaratan serbaguna x/y/skala/blur |
| softInOut (S) | 4/17/50/83 | 6/9/16 | 14% | opasitas, blur, rampa warna/latar |
| softLand | 30/59/85/95 | 6/12/21 | 9% | teks naik, panel geser, skala masuk; 85% adalah masuk |
| gentleIn | 1/6/24/55 | 6/9/17 | 9% | keluar, blur-out, fade-out, push-in menuju potong |
| snapSettle | 54/84/96/98 | 6/11/29 | 6% | masuk pahlawan; 23% gerakan penutup |
| whip | 23/52/83/97 | 8/13/21 | 6% | gerak besar cepat; whip sejati median 7–8 f |
| accelExit | 0/3/16/47 | 9/13/19 | 5% | kurva pergi: keluar skala, pan keluar frame |
| crashOut | 0/0/6/32 | 11/17/31 | 4% | kamera lepas dan keluar yang berakhir potong keras |
| popOver | 10/46/96/**108** | 11/15/27 | 2% | condongan terlambat melewati tanda (puncak 1,08 @ t 0,72) |
| crashIn | 91/**118**/110/103 | 9/10/27 | 1% | slam: menyentuh tanda hampir seketika, melewatinya, surut (puncak 1,18 @ t 0,27) |
| bounceHard | 13/62/**138**/139 | 11/22/28 | <1% | overshoot besar; 1,5% gerakan — sangat hemat |

Pemetaan cepat ke kebutuhan kita: kata utuh tiba = softLand 12–15 f;
penghitung = nilai melangkah per frame dengan langkah meluruh (bukan
tween halus; lihat nuansa A5 di katalog); drift/ambien = cruise 26 f+;
keluar menyeberang = accelExit 13 f; imbalan fisik tunggal per film =
popOver 15 f.

## 7. Nuansa penghitung (dari `type.md` §8 sumber yang sama)

- Angka pahlawan **melangkah satu nilai per frame dengan langkah yang
  meluruh** menuju akhir (15–23 langkah dalam 0,5–0,9 dtk); tiga frame
  terakhir nyaris tidak bergerak sehingga nilai terasa MENDARAT, bukan
  berhenti. Tween halus terbaca sebagai preset.
- Nilai boleh dilompati dan ditahan 1–3 f per nilai; penghitung final
  melambat, boleh parkir sesaat di 99 sebelum 100 tanpa kilat.
- **Peran menentukan nilai akhir:** klaim pahlawan berakhir di angka
  BULAT; data produk/nyata berakhir di angka TIDAK bulat yang persis.
  Di rumah kita ini sudah hukum (figur persis BRAND) — kalibrasi ini
  menambah sisi langkahnya ke A5 katalog.
- Angka yang hanya tekstur bukti (bukan klaim) tampil utuh sejak awal,
  TANPA hitung naik — menghitung memanggil perhatian ke angka yang tidak
  diminta dibaca siapa pun.
