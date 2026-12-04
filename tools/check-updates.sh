#!/usr/bin/env bash
# check-updates.sh — laporkan versi terpasang vs versi terbaru untuk semua
# komponen Wealthnest Tools. Skrip ini HANYA melaporkan; tidak menerapkan
# update apa pun. Kegagalan jaringan dilaporkan sebagai pesan, bukan crash.
set -u

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Ambil tag_name rilis terbaru dari GitHub API. $1 = "owner/repo".
# Mencetak tag, atau string kosong bila gagal (jaringan/API).
gh_latest_tag() {
  curl -fsSL --max-time 20 "https://api.github.com/repos/$1/releases/latest" 2>/dev/null \
    | python3 -c 'import json, sys
try:
    print(json.load(sys.stdin).get("tag_name", ""))
except Exception:
    print("")' 2>/dev/null
}

echo "=== Wealthnest Tools — cek update (laporan saja, tidak menerapkan) ==="
echo

echo "── npm (video/) ─────────────────────────────"
if [ -d "$ROOT/video/node_modules" ]; then
  OUT="$(cd "$ROOT/video" && npm outdated --json 2>/dev/null)"
  if [ -n "$OUT" ]; then
    printf '%s' "$OUT" | python3 -c 'import json, sys
try:
    data = json.load(sys.stdin)
except Exception:
    print("Gagal memeriksa npm (registry tidak terjangkau?). Coba lagi saat online.")
    sys.exit(0)
if not data:
    print("Semua paket npm sudah pada versi terbaru yang diizinkan package.json.")
else:
    print("%-28s %-14s %-14s %s" % ("Paket", "Terpasang", "Diinginkan", "Terbaru"))
    for name, info in sorted(data.items()):
        print("%-28s %-14s %-14s %s" % (name, info.get("current", "?"), info.get("wanted", "?"), info.get("latest", "?")))'
  else
    echo "Gagal memeriksa npm (registry tidak terjangkau?). Coba lagi saat online."
  fi
else
  echo "node_modules belum ada — jalankan dulu: cd video && npm install"
fi
echo

echo "── yt-dlp (tools/bin/) ──────────────────────"
YTDLP="$ROOT/tools/bin/yt-dlp"
if [ -x "$YTDLP" ]; then
  LOCAL_YTDLP="$("$YTDLP" --version 2>/dev/null)"
  LATEST_YTDLP="$(gh_latest_tag "yt-dlp/yt-dlp")"
  echo "Terpasang : ${LOCAL_YTDLP:-tidak diketahui}"
  if [ -n "$LATEST_YTDLP" ]; then
    echo "Terbaru   : $LATEST_YTDLP"
    if [ "$LOCAL_YTDLP" = "$LATEST_YTDLP" ]; then
      echo "Status    : sudah terbaru."
    else
      echo "Status    : ada versi lebih baru (update manual: jalankan ulang tools/setup.sh setelah menghapus tools/bin/yt-dlp, atau yt-dlp -U)."
    fi
  else
    echo "Terbaru   : gagal memeriksa (jaringan/API GitHub tidak terjangkau)."
  fi
else
  echo "yt-dlp belum terpasang — jalankan tools/setup.sh."
fi
echo

echo "── whisper.cpp (tools/whisper.cpp/) ─────────"
WDIR="$ROOT/tools/whisper.cpp"
if [ -d "$WDIR/.git" ]; then
  LOCAL_WC="$(git -C "$WDIR" rev-parse --short HEAD 2>/dev/null)"
  LOCAL_WC_TAG="$(git -C "$WDIR" describe --tags --abbrev=0 2>/dev/null)"
  LATEST_WC="$(gh_latest_tag "ggml-org/whisper.cpp")"
  echo "Clone lokal : commit ${LOCAL_WC:-tidak diketahui}${LOCAL_WC_TAG:+ (tag terdekat: $LOCAL_WC_TAG)}"
  if [ -n "$LATEST_WC" ]; then
    echo "Rilis terbaru: $LATEST_WC"
    if [ -n "$LOCAL_WC_TAG" ] && [ "$LOCAL_WC_TAG" = "$LATEST_WC" ]; then
      echo "Status       : clone berada di rilis terbaru."
    else
      echo "Status       : rilis terbaru berbeda dari clone lokal (update manual: git pull di tools/whisper.cpp lalu build ulang via tools/setup.sh)."
    fi
  else
    echo "Rilis terbaru: gagal memeriksa (jaringan/API GitHub tidak terjangkau)."
  fi
else
  echo "whisper.cpp belum di-clone — jalankan tools/setup.sh."
fi
echo

echo "── FFmpeg (sistem) ──────────────────────────"
if command -v ffmpeg >/dev/null 2>&1; then
  ffmpeg -version 2>/dev/null | head -1
  echo "Catatan: FFmpeg adalah paket sistem; updatenya mengikuti update OS (mis. apt upgrade), bukan repo ini."
else
  echo "FFmpeg tidak ditemukan di sistem ini."
fi
echo

echo "Selesai. Tidak ada update yang diterapkan oleh skrip ini."
echo "Untuk npm, update masuk lewat PR Dependabot (.github/dependabot.yml) yang ditinjau dulu."
