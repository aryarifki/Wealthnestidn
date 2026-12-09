#!/bin/bash
# Polling status kernel Kaggle sampai SEMUA selesai.
#
# PELAJARAN PRODUKSI (jangan diulang): status dari Kaggle CLI berbentuk
# "KernelWorkerStatus.COMPLETE" — pencocokan WAJIB peka huruf besar dan
# mencari substring "COMPLETE". Skrip polling awal proyek ini mencari
# "complete" huruf kecil, tidak pernah cocok, dan menggantung ±152 detik
# sia-sia pada uji 4 kernel 2026-12-09.
#
# Pakai: bash poll-kernels.sh user/kernel-1 user/kernel-2 ...
set -u
KAGGLE_BIN="${KAGGLE_BIN:-kaggle}"
MAX_ROUNDS="${MAX_ROUNDS:-90}"
SLEEP_S="${SLEEP_S:-20}"
[ $# -ge 1 ] || { echo "beri minimal satu slug kernel"; exit 2; }

for i in $(seq 1 "$MAX_ROUNDS"); do
  ALL_DONE=1
  LINE="$(date +%s)"
  for s in "$@"; do
    ST=$("$KAGGLE_BIN" kernels status "$s" 2>&1 | tail -1 | tr -d '\r')
    LINE="$LINE | ${s} => $ST"
    case "$ST" in
      *COMPLETE*|*ERROR*|*CANCEL*) ;;
      *) ALL_DONE=0 ;;
    esac
  done
  echo "$LINE"
  [ "$ALL_DONE" -eq 1 ] && { echo "POLL DONE $(date +%s)"; exit 0; }
  sleep "$SLEEP_S"
done
echo "POLL TIMEOUT setelah $MAX_ROUNDS putaran"
exit 1
