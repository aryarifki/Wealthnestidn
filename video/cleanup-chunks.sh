#!/usr/bin/env bash
# Hapus folder render-chunks-* milik video yang sudah terbit >= 14 hari lalu.
# Daftar folder + tanggal terbit: chunk-manifest.tsv di folder yang sama.
# Folder bertanda "-" tidak pernah dihapus. Output: satu baris per folder yang
# dihapus (kosong bila tidak ada). Log: chunk-cleanup.log.
set -u
cd "$(dirname "$0")"
MANIFEST="chunk-manifest.tsv"
LOG="chunk-cleanup.log"
TODAY=$(date +%F)
while IFS=$'\t' read -r dir pubdate; do
  case "$dir" in ''|'#'*) continue;; esac
  [ "$pubdate" = "-" ] && continue
  [ -d "$dir" ] || continue
  deadline=$(date -d "$pubdate + 14 days" +%F)
  if [[ ! "$TODAY" < "$deadline" ]]; then
    size=$(du -sh "$dir" | cut -f1)
    rm -rf -- "$dir"
    echo "$(date '+%F %T') DELETED $dir (terbit $pubdate, $size)" >> "$LOG"
    echo "DELETED $dir (terbit $pubdate, $size)"
  fi
done < "$MANIFEST"
