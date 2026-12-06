#!/bin/bash
# Render ShortUjiF1 per potongan 400 frame agar tahan reset VM.
# Potongan yang sudah jadi (terverifikasi jumlah framenya) dilewati.
# Setelah semua potongan lengkap, digabung ulang dengan ffmpeg.
set -u
cd ~/workspace/wealthnest-tools/video
DIR=~/workspace/wealthnest-tools/video/render-chunks-uji
mkdir -p "$DIR"
TOTAL=3800
SIZE=400
FINAL=~/workspace/user/files/video-uji-format1-futr-v2.mp4

render_chunk () {
  local start=$1 end=$2 out=$3 expect=$4
  if [ -f "$out" ]; then
    local got
    got=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$out" 2>/dev/null)
    if [ "$got" = "$expect" ]; then
      echo "LEWATI potongan $start-$end (sudah $got frame)"
      return 0
    fi
    echo "Potongan $start-$end tidak lengkap ($got/$expect), render ulang"
    rm -f "$out"
  fi
  echo "Render potongan $start-$end ..."
  npx remotion render src/index.ts ShortUjiF1 "$out" --frames=$start-$end >> "$DIR/render-chunks.log" 2>&1
  local got2
  got2=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$out" 2>/dev/null)
  echo "Potongan $start-$end selesai: $got2/$expect frame"
  [ "$got2" = "$expect" ]
}

start=0
while [ $start -lt $TOTAL ]; do
  end=$((start + SIZE - 1))
  if [ $end -ge $TOTAL ]; then end=$((TOTAL - 1)); fi
  expect=$((end - start + 1))
  render_chunk $start $end "$DIR/chunk-$start.mp4" $expect || { echo "GAGAL di potongan $start-$end"; exit 1; }
  start=$((end + 1))
done

echo "Semua potongan lengkap. Menggabungkan..."
LIST="$DIR/list.txt"
: > "$LIST"
for f in "$DIR"/chunk-*.mp4; do echo "file '$f'" >> "$LIST"; done
# urutan leksikal chunk-0, chunk-1200, ... tidak aman; susun ulang numerik
: > "$LIST"
s=0
while [ $s -lt $TOTAL ]; do echo "file '$DIR/chunk-$s.mp4'" >> "$LIST"; s=$((s + SIZE)); done
ffmpeg -v error -f concat -safe 0 -i "$LIST" -c:v libx264 -pix_fmt yuv420p -c:a aac -b:a 192k "$FINAL" -y
echo "GABUNG selesai:"
ls -la "$FINAL"
ffprobe -v error -show_entries format=duration -of csv "$FINAL"
