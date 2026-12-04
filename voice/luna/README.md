# Luna — produksi suara Adryan (kloning, Kaggle GPU)

Suara asli Adryan dirender di Kaggle GPU memakai Chatterbox dengan checkpoint
**dhyield/chatterbox-luna-id** dan referensi suara dari dataset privat Kaggle
`aryarifky/wealthnest-voice-ref` (v2: rekaman bersih 26,0–55,0 detik,
loudnorm −16 LUFS). Referensi audio TIDAK masuk repo ini.

## Isi folder

- `wealthnest-voice-produce.ipynb` — notebook kernel produksi
  (`aryarifky/wealthnest-voice-produce`). Sel naskah berisi daftar segmen;
  ganti isi sel itu untuk video baru.
- `kernel-metadata.json` — metadata kernel (GPU aktif, internet aktif,
  dataset `wealthnest-voice-ref` terlampir).

## Parameter terkunci

- **Gaya B**: exaggeration 0,8 · cfg_weight 0,35 · temperature 0,8.
  Jangan menyapu parameter untuk memperbaiki aksen — aksen bukan tuas parameter.
- Jeda antar segmen saat perakitan: 0,35 detik.
- Keluaran kernel: `segmen_XX.wav` per segmen + `narasi_utuh.wav` +
  `manifest.json` (teks per segmen tercatat di manifest, dipakai qc.py).

## Alur kerja

CLI Kaggle memakai venv khusus VM:

```bash
KAGGLE=~/workspace/kaggle-venv/bin/kaggle

# 1. Dorong versi baru (setelah mengedit sel naskah di notebook)
$KAGGLE kernels push -p ~/workspace/wealthnest-tools/voice/luna

# 2. Pantau status
$KAGGLE kernels status aryarifky/wealthnest-voice-produce

# 3. Unduh hasil
$KAGGLE kernels output aryarifky/wealthnest-voice-produce -p output-luna/
```

Catatan antrean Kaggle (terbukti berulang): versi yang didorong lewat CLI
bisa lama duduk di QUEUED, sedangkan klik **Save Version** di editor web
Kaggle langsung jalan. Jalur tercepat: push lewat CLI sampai kode mendarat,
lalu klik Save Version di editor — hanya SETELAH push selesai.

## Setelah unduh: QC wajib

```bash
~/workspace/asr-venv/bin/python ../qc.py output-luna/output output-luna/output/manifest.json
```

Jangan pernah mengirim narasi Luna tanpa QC: Chatterbox bisa mengeluarkan
semburan kata asing di ekor segmen setelah kalimat selesai. Artefak dipotong
di titik hening (tanpa render ulang), lalu narasi dirakit ulang dari segmen
bersih — contoh hasil: `narasi-panic-selling-luna-bersih.wav` (60,60 detik).
