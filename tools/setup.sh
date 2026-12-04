#!/usr/bin/env bash
# Wealthnest IDN — cek & siapkan perkakas proses di folder tools/.
# Aman dijalankan berulang (idempoten): hanya membangun/mengunduh yang belum ada.
set -u
cd "$(dirname "$0")"
FAIL=0

echo "== FFmpeg (proses: potong, gabung, olah audio) =="
if command -v ffmpeg >/dev/null 2>&1; then
  ffmpeg -version 2>/dev/null | head -1
else
  echo "BELUM ADA. Pasang: sudo apt install ffmpeg  (atau unduh build statis dari johnvansickle.com/ffmpeg)"
  FAIL=1
fi

echo
echo "== whisper.cpp (timestamp caption) =="
BIN="whisper.cpp/build/bin/whisper-cli"
if [ -x "$BIN" ]; then
  echo "biner: $BIN (ada)"
else
  echo "membangun whisper.cpp..."
  if [ ! -d whisper.cpp ]; then
    git clone --depth 1 https://github.com/ggml-org/whisper.cpp.git whisper.cpp || FAIL=1
  fi
  (cd whisper.cpp && cmake -B build -DCMAKE_BUILD_TYPE=Release >/dev/null && cmake --build build -j --config Release) || FAIL=1
fi
MODEL="whisper.cpp/models/ggml-base.bin"
if [ -f "$MODEL" ]; then
  echo "model: $MODEL (ada)"
else
  echo "mengunduh model ggml-base (~142 MB)..."
  (cd whisper.cpp && bash ./models/download-ggml-model.sh base) || FAIL=1
fi

echo
echo "== yt-dlp (unduh video referensi) =="
if [ -x "bin/yt-dlp" ]; then
  echo "versi: $(bin/yt-dlp --version)"
else
  echo "mengunduh biner mandiri yt-dlp..."
  mkdir -p bin
  curl -sL -o bin/yt-dlp https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp \
    && chmod +x bin/yt-dlp && echo "versi: $(bin/yt-dlp --version)" || FAIL=1
fi

echo
if [ "$FAIL" -eq 0 ]; then echo "SETUP OK — semua perkakas siap."; else echo "SETUP SELESAI DENGAN CATATAN (lihat di atas)."; fi
exit "$FAIL"
