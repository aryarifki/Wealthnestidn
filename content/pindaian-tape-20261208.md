# Pindaian Tape Jejak Tape — 8 Des 2026 (MALAM, SEBAGIAN: AKSES PUTUS DI TENGAH JALAN)

Status: **BELUM SELESAI.** Pemindaian terputus karena jalur SSH VM → deb-arya mati total mulai ±22:08 WIB. Yang tertulis di bawah adalah (A) fakta skema dan cakupan data yang SUDAH terverifikasi langsung dari DB sebelum putus, dan (B) bukti kegagalan aksesnya. Daftar kandidat dan status cadangan lama **belum bisa disusun** — tidak ada angka yang dikarang.

## A. Yang sudah terverifikasi dari DB `bandarmology` (deb-arya)

### Skema tabel kunci
- `broker_activity` — tape per broker: `date, ticker, broker_code, participant_type, buy_value, sell_value, net_value, buy_lot, sell_lot, frequency, buy_avg_price, sell_avg_price`. 2.587.359 baris, rentang 2025-10-01 s.d. **2026-12-04**.
- `broker_flow` — ringkasan harian per saham: `bandar_signal, bandar_signal_score, foreign_net_broker, local_net_broker, gov_net_broker, foreign_net_flow, domestic_net_flow, total_value` + kesimpulan teks.
- `broker_flow_metrics` — `cr1_ratio, cr3_ratio, cr5_ratio, net_foreign_value, bandar_status` — **tabel ini KOSONG (0 baris)**; rasio konsentrasi harus dihitung langsung dari `broker_activity`.
- `prices` — `open/high/low/close, volume, value, frequency, foreign_buy, foreign_sell`, rentang 2022-07-01 s.d. **2026-12-08**.
- `broker_taxonomy` — kode broker → nama, kategori, tier, `is_foreign`.
- Master emiten: `stocks` / `tickers` (nama, papan, sektor, shares).

### Tanggal data terakhir (eksplisit)
| Tabel | Terakhir | Cakupan hari terakhir |
|---|---|---|
| `broker_activity` (tape per broker) | **Kamis 2026-12-04** | 826 emiten |
| `broker_flow` (agregat asing/lokal) | **Selasa 2026-12-08** | 832 emiten (7 Des: 834; 4 Des: 827) |
| `prices` (OHLCV + foreign buy/sell) | **Selasa 2026-12-08** | 944 emiten |

Artinya: analisis tape per broker hanya bisa berjangkar pada **4 Des 2026** — persis tanggal yang sama dengan pindaian cadangan lama. Data per broker untuk 5, 7, dan 8 Des **belum masuk** ke `broker_activity`; yang tersedia untuk dua hari itu hanya agregat `broker_flow` dan harga. Cadangan lama (ENRG, RAJA, MMIX, PRDL, DKHH) karena itu **wajib dinilai ulang dari angka 4 Des yang sama plus gerak harga/agregat 5–8 Des**, bukan diasumsikan masih berlaku.

### Kueri pindaian utama sudah diluncurkan di server
Kueri agregat per emiten untuk 4 Des (konsentrasi top-3 broker beli/jual, broker dominan bersih harian + akumulasi 5 hari 30 Nov–4 Des, rasio nilai vs rata-rata 10 hari, arus asing, perubahan harga 4 Des dan lanjutan ke 8 Des; filter likuiditas nilai ≥ Rp3 miliar) dijalankan via `nohup` di deb-arya dan hasilnya menunggu di **`/tmp/scan1.out`** di server itu. Begitu SSH pulih, mengambil berkas itu saja sudah melanjutkan pindaian tanpa mengulang kerja.

## B. Kegagalan akses — tahap dan bukti

- Pola SSH yang dipakai persis pola helper Gapura (`run-intake.sh`/`publish-now.sh`): kunci `~/.ssh/id_ed25519`, `ProxyCommand` tsconnect.py ke `root@100.85.146.61`, host key non-strict. Akses DB via `su postgres -c 'psql -d bandarmology'` (role `root` tidak ada di PostgreSQL — itu normal dan teratasi).
- Koneksi **berhasil berulang kali** antara ±21:58–22:06 WIB (daftar database, daftar tabel, skema kolom, tanggal maksimum, dan peluncuran kueri utama semuanya sukses).
- Mulai ±22:08 WIB koneksi **mati total**: lebih dari 20 percobaan selama ±22:08–22:25 WIB semuanya gagal, termasuk probe `echo` sederhana.
- Bukti error mentah dari percobaan terakhir:
  - `proxy closed the connection before CONNECT finished`
  - `Connection closed by UNKNOWN port 65535`
  - exit code SSH 255 tanpa output apa pun pada sebagian besar percobaan.
- Pola ini sama dengan konflik VLESS yang sudah dikenal: saat proxy VLESS di ponsel aktif, TCP kontainer deb-arya mati di lapisan proxy CONNECT Tailscale, sementara servernya sendiri tidak terbukti rusak (semua kueri sebelum putus menjawab normal). Tidak ada kredensial yang dicetak atau disimpan dalam proses ini.

## Yang belum dikerjakan (menunggu SSH pulih)
1. Ambil `/tmp/scan1.out`, susun maksimal 8 kandidat dengan angka tape konkret.
2. Nilai ulang ENRG, RAJA, MMIX, PRDL, DKHH (angka 4 Des + harga/agregat 5–8 Des).
3. Bila `broker_activity` tetap berhenti di 4 Des pada percobaan berikut, catat sebagai temuan data: pipeline per-broker tertinggal 2 hari perdagangan dari `broker_flow`/`prices`.

Catatan kejujuran tape: dokumen ini riset data saja. Tidak ada sinyal beli/jual, target harga, atau prediksi di dalamnya.

---

# LANJUTAN PINDAIAN — 8 Des 2026 ±22:36–22:50 WIB (SELESAI)

Adryan memerintahkan lanjut pada 22:35 WIB. Percobaan SSH pertama masih gagal dengan error yang sama (`proxy closed the connection before CONNECT finished`), percobaan kedua ±45 detik kemudian **berhasil**. `/tmp/scan1.out` masih utuh di server (8.127 byte, selesai ditulis 22:09) dan sudah diambil; angka-angkanya cocok persis dengan kueri ulang berlabel yang dijalankan malam ini juga, jadi seluruh angka di bawah berasal dari kueri terverifikasi, bukan tebakan kolom.

## Tanggal data terakhir per tabel (diverifikasi ulang malam ini)

| Tabel | Terakhir | Catatan |
|---|---|---|
| `broker_activity` (tape per broker) | **Kamis 2026-12-04** | TIDAK bertambah sejak pindaian sore — temuan data: pipeline per-broker tertinggal 2 hari perdagangan (7 & 8 Des) dari tabel agregat |
| `broker_flow` (agregat) | **Selasa 2026-12-08** | Baris 7 & 8 Des untuk kelima saham cadangan berisi nol semua (asing/lokal/total 0,00, sinyal NEUTRAL) — tampak seperti baris penampung kosong; konteks 7–8 Des di bawah hanya dari `prices` |
| `prices` (OHLCV + foreign) | **Selasa 2026-12-08** | Tidak ada baris 5 Des di seluruh pasar (0 emiten di `prices` maupun `broker_flow`) — tanggal data melompat 4 → 7 Des |

Definisi angka: CR3 = porsi nilai 3 broker terbesar pada sisi beli/jual hari itu (dari `broker_activity` 4 Des). "Broker dominan" = broker dengan net absolut terbesar pada 4 Des; "5 hari" = akumulasi net broker yang sama 30 Nov–4 Des. Rasio nilai = nilai transaksi 4 Des ÷ rata-rata nilai 10 hari perdagangan sebelumnya (dari `prices`). Arus asing dalam juta saham dari `prices` (foreign_buy − foreign_sell) 4 Des.

## Kandidat menarik untuk dibahas (jangkar tape 4 Des 2026)

1. **BREN** — Konsentrasi beli paling ekstrem di pasar: CR3 beli **99,9%**. NI (BNI Sekuritas) net beli **+Rp53,50 M** dalam sehari dan **+Rp179,74 M** dalam 5 hari; harga +2,86% pada 4 Des, lalu −4,86% ke 8 Des. Ceritanya: hampir seluruh sisi beli hanya dipegang tiga broker dan satu broker menumpuk terus selama sepekan, tetapi harga setelahnya justru melemah. *(Catatan: BREN sudah pernah dibahas sebagai video #4.)*
2. **SMIL** — Harga naik **+15,03%** dalam sehari, tetapi broker dominan OD (BRI Danareksa Sekuritas) justru net jual **−Rp10,35 M** dan CR3 jual 89,9%; dua sesi berikutnya harga −13,07%. Ceritanya: kenaikan harga terbesar hari itu terjadi saat broker terbesarnya melepas, bukan menampung.
3. **BBCA** — Akumulasi asing terbesar: YU (CGS International Sekuritas, asing) net beli **+Rp287,55 M** sehari dan **+Rp516,90 M** dalam 5 hari; asing net beli +54,2 juta saham; CR3 beli 77,0%; harga hanya +2,52% lalu −0,82%. Ceritanya: uang asing masuk setengah triliun rupiah dalam sepekan ke satu saham tanpa menggerakkan harga jauh.
4. **DKFT** — Nilai transaksi **6,48×** rata-rata 10 hari (Rp16,57 M), CR3 beli **96,2%**, ZP (Maybank Sekuritas) net beli **+Rp7,00 M**, asing net beli +8,6 juta saham; harga +2,10% lalu lanjut +3,42% ke 8 Des. Ceritanya: saham sepi yang tiba-tiba ramai dengan sisi beli yang hampir seluruhnya terkonsentrasi.
5. **PPGL** — Nilai **12,20×** rata-rata 10 hari (Rp15,98 M) justru pada hari harga jatuh **−8,06%**; broker dominan XL (Stockbit Sekuritas Digital, ritel) net beli **+Rp2,40 M**; lanjut −2,63% ke 8 Des. Ceritanya: kerumunan ritel menampung di hari kejatuhan terbesar saham itu. *(Catatan: PPGL pernah diproduksi dalam Format 1 lama dan tidak diterbitkan.)*
6. **JECX** — Kedua sisi dikuasai segelintir broker: CR3 beli **93,9%** dan CR3 jual **98,7%**; LG (Trimegah Sekuritas) net jual **−Rp6,52 M**, akumulasi 5 hari −Rp15,36 M; nilai 4,82× rata-rata. Ceritanya: tape yang nyaris seluruhnya ditulis oleh maksimal tiga broker di masing-masing sisi.
7. **BUMI** — Arus asing keluar terbesar: asing net jual **−493,5 juta saham**; AK (UBS Sekuritas, asing) net jual **−Rp55,38 M**, 5 hari −Rp119,30 M; CR3 jual 88,3%; harga −3,31%. Ceritanya: dua kanal asing berbeda (arus saham dan broker dominan) sama-sama keluar dalam skala terbesar hari itu.
8. **ASII** — Akumulasi institusi asing raksasa di bawah harga diam: AK (UBS Sekuritas) net beli **+Rp76,64 M** sehari dan **+Rp419,56 M** dalam 5 hari, CR3 beli 85,8%, tetapi harga hanya +2,24% pada 4 Des dan −0,44% ke 8 Des. Ceritanya: pembelian sepekan lebih dari Rp400 M yang hampir tidak meninggalkan jejak di harga.

## Status cadangan lama (ENRG, RAJA, MMIX, PRDL, DKHH)

Angka tape per broker dari `broker_activity` 4 Des; gerak lanjutan dari `prices` 1–8 Des (sumber dilabeli per baris).

- **ENRG — BERUBAH (tape terbelah, harga melemah).** 4 Des: penjual terbesar MG (Semesta Indovest) net **−Rp4,67 M** berhadapan dengan pembeli XC (Ajaib) **+Rp3,22 M** dan LG **+Rp3,17 M** — tidak satu arah; `broker_flow` 4 Des NEUTRAL. Harga turun enam sesi beruntun 695 → 675 (−2,9%) dengan nilai menyusut Rp196 M → Rp44 M dan asing net jual hampir tiap sesi *(prices)*.
- **RAJA — MASIH DISTRIBUSI.** `broker_flow` 4 Des: DISTRIBUTION (skor −1). Tape 4 Des: AZ (Sucor) net jual **−Rp2,17 M**, CP −Rp1,72 M, CC −Rp1,59 M, melawan OD +Rp1,86 M. Harga 515 → 470 (−8,7% dalam sepekan) dan asing net jual −30,8 / −25,4 / −46,7 juta saham pada 1–3 Des *(prices)*.
- **MMIX — BERUBAH, distribusi mengeras dan harga jatuh setelahnya.** `broker_flow` 4 Des: STRONG_DISTRIBUTION (skor −2). ZP net jual **−Rp3,18 M** dan CC **−Rp2,65 M** melawan XL +Rp2,61 M; nilai meledak **8,46×** rata-rata (Rp41,69 M) dengan asing net jual −27,2 juta saham; harga kemudian 238 → 208 (**−12,6%** ke 8 Des) *(prices)*.
- **PRDL — DATAR.** Label DISTRIBUTION (−1) pada 4 Des berskala sangat kecil (total `broker_flow` hanya Rp1,17 M); broker terbesar CP net hanya **+Rp0,39 M**. Harga memang liar (107 → 144 → 122) tetapi nilai harian cuma Rp0,25–13,99 M — tidak ada tape yang cukup besar untuk diceritakan *(broker_activity + prices)*.
- **DKHH — BERUBAH (label lama tidak cocok lagi dengan harga).** Label STRONG_DISTRIBUTION (−2) pada 4 Des berskala kecil: BK net jual **−Rp0,35 M**, XL −Rp0,29 M. Harga justru menguat 104 → 116 (**+11,5%**, 1–8 Des) dengan lonjakan nilai Rp23,19 M pada 3 Des *(broker_activity + prices)*.

Catatan kejujuran tape tetap berlaku untuk lanjutan ini: riset data saja, tanpa sinyal beli/jual, target harga, atau prediksi. Semua angka adalah rekaman tape dan harga sebagaimana tercatat di basis data Adryan sendiri.
