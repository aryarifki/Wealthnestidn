# Wealthnest Tools

Perkakas produksi kanal **Wealthnest IDN** (edukasi investasi & finansial,
@Wealthnestidn): dari naskah sampai video Shorts siap unggah.
Repo ini lokal dulu — belum terhubung ke GitHub.

## Peta pipeline

```
content/  naskah + bank topik
   │
   ▼
SUARA — pilih salah satu:
   ├─ voice/gemini_tts.py   Gemini TTS (preset, via API) → WAV
   └─ voice/luna/           suara asli Adryan, Chatterbox Luna di Kaggle GPU → segmen WAV
   │
   ▼
voice/qc.py  QC wajib: tail scan energi + ASR faster-whisper
             (artefak ekor dipotong di titik hening, narasi dirakit ulang)
   │
   ▼
tools/caption_timestamps.py  whisper.cpp → JSON timestamp per kata/kalimat
   │
   ▼
video/  Remotion merakit Shorts 1080×1920 → MP4
        (+ klip efek HyperFrames sebagai lapisan latar, prop fxClip)
   │
   ▼
unggah YouTube (manual; penanda konten AI wajib — suara sintetis)
```

## Stack video resmi

| Tool | Peran |
|---|---|
| **Remotion** (`video/`) | Editor utama — edit ditulis sebagai kode React |
| **HyperFrames** (`video/hyperframes/`) | Lapisan efek — 3D, liquid glass, transisi shader; dirender jadi klip MP4 lalu ditempel Remotion |
| **FFmpeg** (sistem) | Proses — potong, gabung, olah audio (dipakai juga whisper wrapper untuk resample 16 kHz) |
| **whisper.cpp** (`tools/`) | Timestamp per kata untuk caption Remotion |
| **yt-dlp** (`tools/bin/`) | Unduh video referensi/riset |

## Cara pakai per tool

### Suara — Gemini TTS

```bash
python3 voice/gemini_tts.py content/naskah-video-01-panic-selling-2026-12-04.md \
    --voice Charon --out output/narasi-gemini.wav
```

Opsi: `--voice` (default Charon), `--style` (prompt gaya), `--model`
(default gemini-3.8-flash-tts), `--lang`, `--out`. API key dibaca dari env
`GEMINI_API_KEY` atau diekstrak programatis dari `~/telegram_bot.py`;
nilainya tidak pernah dicetak atau ditulis ke berkas.

### Suara — Luna (suara asli Adryan)

Lihat `voice/luna/README.md`: edit sel naskah di notebook, push ke Kaggle
dengan `~/workspace/kaggle-venv/bin/kaggle`, pantau status, unduh hasil.
Parameter terkunci Gaya B (exaggeration 0,8 · cfg_weight 0,35).

### QC suara (wajib sebelum video)

```bash
~/workspace/asr-venv/bin/python voice/qc.py <dir_segmEN> <manifest.json|naskah.md>
```

Menandai artefak ekor (ucapan ekstra setelah kata terakhir naskah) dan
burst energi setelah hening. Kode keluar 1 bila ada segmen FAIL.

### Caption (whisper.cpp)

```bash
tools/setup.sh   # sekali saja: cek FFmpeg, build whisper.cpp, unduh model + yt-dlp
python3 tools/caption_timestamps.py narasi-bersih.wav --out captions.json
```

### Video (Remotion + HyperFrames)

Lihat `video/README.md` dan `video/hyperframes/README.md`.

### Unduh referensi (yt-dlp)

```bash
tools/bin/yt-dlp --version
tools/bin/yt-dlp <url-video>   # untuk riset/referensi internal
```

## Sengaja TIDAK masuk repo

- **API key Gemini** dan kredensial apa pun (`.env`, nilai key di berkas).
- **`kaggle.json`** (kredensial Kaggle).
- **Audio referensi suara Adryan** (`ref*.wav`, dataset `wealthnest-voice-ref`
  tetap privat di Kaggle).
- **Berkas WAV hasil render** dan folder `output/` (artefak produksi,
  selalu bisa dibuat ulang dari naskah).
- **Biner & sumber eksternal**: `tools/whisper.cpp/`, `tools/bin/`
  (dibangun/diunduh ulang oleh `tools/setup.sh`), `video/node_modules/`.

Semua pengecualian ini ditegakkan oleh `.gitignore`.

## Struktur

```
wealthnest-tools/
├─ README.md
├─ .gitignore
├─ content/     naskah video #1 (panic selling), bank 20 topik psikologi uang, bank formula hook
├─ voice/
│  ├─ gemini_tts.py
│  ├─ qc.py
│  └─ luna/     notebook produksi + kernel-metadata.json + README alur Kaggle
├─ tools/
│  ├─ setup.sh               cek/siapkan FFmpeg, whisper.cpp, yt-dlp
│  ├─ caption_timestamps.py  pembungkus whisper.cpp → JSON caption
│  ├─ bin/yt-dlp             (tidak di-commit; unduh ulang via setup.sh)
│  └─ whisper.cpp/           (tidak di-commit; clone+build via setup.sh)
└─ video/
   ├─ package.json, remotion.config.ts, tsconfig.json
   ├─ src/        Root.tsx (komposisi), Short.tsx, index.ts
   ├─ public/     logo.webp (+ narration.wav & captions.json saat produksi)
   ├─ hyperframes/  README integrasi + contoh komposisi efek hook-intro/
   └─ README.md
```
