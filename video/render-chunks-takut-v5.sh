#!/bin/bash
set -u
cd ~/workspace/wealthnest-tools/video
export TMPDIR=$PWD/.tmp-render
mkdir -p "$TMPDIR"
DIR=~/workspace/wealthnest-tools/video/render-chunks-takut-v5
mkdir -p "$DIR"
TOTAL=3733
SIZE=400
render_chunk () {
  local start=$1 end=$2 out=$3 expect=$4
  if [ -f "$out" ]; then
    local got
    got=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$out" 2>/dev/null)
    if [ "$got" = "$expect" ]; then echo "$(date '+%T') LEWATI $start-$end ($got)"; return 0; fi
    rm -f "$out"
  fi
  echo "$(date '+%T') Render $start-$end ..."
  npx remotion render src/index.ts VideoTakutKehilangan "$out" --frames=$start-$end >> "$DIR/render.log" 2>&1
  local got2
  got2=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$out" 2>/dev/null)
  echo "$(date '+%T') Selesai $start-$end: $got2/$expect"
  [ "$got2" = "$expect" ]
}
echo "RENDER_MULAI $(date '+%F %T %Z') epoch=$(date +%s)"
start=0
while [ $start -lt $TOTAL ]; do
  end=$((start + SIZE - 1)); [ $end -ge $TOTAL ] && end=$((TOTAL - 1))
  expect=$((end - start + 1))
  render_chunk $start $end "$DIR/chunk-$start.mp4" $expect || { echo "GAGAL $start-$end"; exit 1; }
  start=$((end + 1))
done
echo "RENDER_SELESAI $(date '+%F %T %Z') epoch=$(date +%s)"
LIST="$DIR/list.txt"; : > "$LIST"
s=0; while [ $s -lt $TOTAL ]; do echo "file '$DIR/chunk-$s.mp4'" >> "$LIST"; s=$((s + SIZE)); done
echo "GABUNG_MULAI epoch=$(date +%s)"
ffmpeg -v error -f concat -safe 0 -i "$LIST" -map 0:v:0 -c:v copy /tmp/video-takut-visual-v5.mp4 -y || exit 1
ffmpeg -v error -i /tmp/video-takut-visual-v5.mp4 -i ~/workspace/your_files/video-takut-kehilangan-v4.mp4 -map 0:v:0 -map 1:a:0 -c copy -shortest ~/workspace/your_files/video-takut-kehilangan-v5.mp4 -y || exit 1
echo "GABUNG_SELESAI epoch=$(date +%s)"
ls -la ~/workspace/your_files/video-takut-kehilangan-v5.mp4
ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 ~/workspace/your_files/video-takut-kehilangan-v5.mp4
