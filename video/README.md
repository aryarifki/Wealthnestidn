# Video — perakit Shorts Wealthnest IDN

**Remotion adalah editor utama**: seluruh edit ditulis sebagai kode React
di `src/`. Komposisi `Short` berukuran 1080×1920 (9:16) @30fps; durasinya
mengikuti panjang narasi secara otomatis.

Lapisan efek (3D, liquid glass, transisi shader) memakai **HyperFrames** —
lihat `hyperframes/README.md`. Klip efek yang sudah dirender ditempel
sebagai latar lewat prop `fxClip`.

## Alur pakai

```bash
cd ~/workspace/wealthnest-tools/video
npm install                 # sekali saja (Remotion + HyperFrames)
npm run studio              # pratinjau interaktif di browser

# 1. Salin narasi bersih (lolos QC) ke public/
cp <narasi-bersih.wav> public/narration.wav

# 2. Buat timestamp caption dari narasi yang sama
python3 ../tools/caption_timestamps.py public/narration.wav --out public/captions.json
#    CATATAN: whisper hanya untuk TIMING. Teks kalimat di captions.json
#    adalah transkrip ASR (model base berisik untuk Bahasa Indonesia) —
#    ganti teksnya dengan teks naskah asli, pertahankan start/end-nya.

# 3. Isi props (narration, hookText, title, captions dari captions.json
#    bagian "sentences", fxClip opsional) lewat Studio atau --props:
npx remotion render src/index.ts Short out/short.mp4 --props props.json
```

Contoh `props.json`:

```json
{
  "narration": "narration.wav",
  "hookText": "Jarimu lebih cepat dari otakmu",
  "title": "Panic selling: 3 menit yang menghapus 3 bulan cuan",
  "captions": [
    {"text": "Kamu tidak rugi karena sahamnya turun.", "start": 0.1, "end": 2.9}
  ],
  "fxClip": "fx-hook.mp4"
}
```

## Yang tampil di layar

- Header: logo (`public/logo.webp`) + nama Wealthnest IDN (emerald/gold).
- Hook besar di tengah selama ±3 detik pertama.
- Judul video di bawah header.
- Caption per kalimat di sepertiga bawah, sinkron dengan timestamp
  whisper.cpp.
- Bilah progres emas di tepi bawah.
- Audio: berkas narasi dari prop `narration`.

Branding: emerald `#0b3d2e` / `#05231b`, emas `#d4af37`, krem `#f5efe0`.
