# VO Produksi via Gemini API — Panduan

Dokumen ini menjelaskan rute produksi narasi (voice over) yang dipakai
Wealthnest IDN sejak video #12: **satu take penuh via API Gemini**, bukan
potongan per kalimat dan bukan rute web. Aturan suara yang mengikat tetap
di `BRAND.md`; dokumen ini hanya manual mesinnya.

## Skrip

| Berkas | Fungsi |
|---|---|
| `tts_api_penuh.py` | Coba tiap kunci × tiap model sampai satu take penuh berhasil. |
| `tts_api_batch.py` | Satu take per kunci yang dipilih, untuk dipanen lalu dipilih lewat QC. |
| `gemini_tts.py` | Renderer lama (rute awal kanal); dipertahankan sebagai arsip/kerja. |
| `qc.py` | QC suara dasar: pindai energi ekor + cek pengenalan (ASR). |

## Pasang kunci API Gemini SENDIRI

Kunci tidak pernah disimpan di repo. Buat kunci di Google AI Studio dengan
akunmu sendiri, lalu sediakan ke skrip lewat salah satu cara:

```bash
# Cara 1 — variabel lingkungan (satu kunci)
export GEMINI_API_KEY="kunci-milikmu"

# Cara 2 — beberapa kunci untuk failover (pisah koma)
export GEMINI_API_KEYS="kunci1,kunci2,kunci3"

# Cara 3 — berkas lokal yang di-gitignore (pola *.keys dan .env* sudah
# dikecualikan oleh .gitignore repo ini)
export GEMINI_KEYS_FILE="$HOME/.gemini-keys.txt"   # satu kunci per baris
```

Skrip hanya mencetak **indeks** kunci, model, dan status HTTP. Nilai kunci
tidak pernah dicetak, tidak ditulis ke berkas keluaran, dan tidak boleh
ditempel ke berkas apa pun di dalam repo.

## Pakai

Naskah masukan adalah **varian TTS** dari naskah produksi: satu kalimat
bernomor per baris (`1. ...`, `2. ...`, dst.), angka sudah dieja sebagai
kata sesuai aturan varian TTS di `BRAND.md` dan skill
`skills/wealthnest-script-audit/`.

```bash
# Satu take (failover otomatis antar kunci dan model)
GEMINI_API_KEYS="k1,k2" python3 voice/tts_api_penuh.py \
  content/naskah-contoh-tts.txt --outdir output-contoh --expect-sentences 20

# Panen beberapa take sekaligus, lalu pilih lewat QC
GEMINI_API_KEYS="k1,k2,k3" python3 voice/tts_api_batch.py \
  content/naskah-contoh-tts.txt --outdir output-contoh --expect-sentences 20 1 2 3
```

Resep kondisioning yang terbukti dan terkunci di dalam skrip:

- `languageCode: "id-ID"` di dalam `speechConfig`.
- Gaya dibaca model sebagai teks prompt: `### DIRECTOR'S NOTES` + teks gaya
  baku kanal + `### TRANSCRIPT` + narasi. Teks gaya tidak boleh terucap;
  pembukaan setiap take wajib dicek dengan ASR.
- Tanpa pace/temperature eksplisit.
- Suara produksi: **Orus**. Model produksi: `gemini-3.8-flash-lite-tts`
  (cadangan `gemini-2.5-flash-preview-tts`; model 2.5 dijadwalkan berhenti
  paling awal 18 Desember 2026 menurut halaman deprecation Google).

## QC wajib sebelum take dipakai

TTS bersifat stokastik: take yang berhasil diunduh belum tentu lolos.
Setiap take penuh wajib melewati, sesuai `BRAND.md`:

1. **ASR cocok naskah** — transkrip harus sama dengan naskah; kata ekstra
   (mis. ucapan penutup yang bocor dari prior percakapan model) = cacat.
   Catatan pengukuran: ASR dapat menulis angka ejaan sebagai digit;
   hitung tempo berbasis **kata terucap**, bukan token mentah ASR.
2. **Drift tempo antar-pertiga ≤ 10%** (melambat maupun mempercepat).
3. **Kalimat penutup**: lajunya tidak boleh turun lebih dari 8% dari rerata
   take dan tidak boleh di bawah 2,30 kata/detik. Penutup yang terasa
   slow-motion adalah cacat walau drift pertiga lulus.
4. **Satu karakter suara utuh** dari awal sampai akhir. Penyambungan segmen
   hanya bila terpaksa oleh QC tempo, dan setiap sambungan dicek
   (laju/F0/centroid/energi; toleransi laju sambungan ≤ 8%).

Sesudah take lolos: jeda napas ±0,5 detik dijahit ke trek narasi di setiap
batas seksi, dan jeda dramatis 0,7–1,0 detik sebelum kalimat penutup,
**tanpa** time-stretch. Timing kata/kalimat untuk props diambil dari ASR
atas trek final yang sudah berjedah; teks tampil selalu dari naskah.
