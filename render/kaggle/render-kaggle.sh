#!/bin/bash
# Render satu komposisi Wealthnest di Kaggle: paket proyek -> dataset privat
# -> N kernel shard paralel -> unduh -> verifikasi frame -> gabung.
#
# Jalur ini OPSIONAL. Render lokal (render-chunks*.sh di video/) adalah
# jalur bawaan dan satu-satunya yang bit-identik. Baca render/kaggle/README.md
# sebelum memakai: hasil Kaggle setara visual (SSIM ±0,999) tetapi TIDAK
# bit-identik dengan render lokal.
#
# Prasyarat: Kaggle CLI terpasang + kredensial akun SENDIRI di
# ~/.kaggle/kaggle.json (di-gitignore; jangan pernah masuk repo).
#
# Pakai (dari akar repo):
#   KAGGLE_USER=usernamekamu COMPOSITION=VideoContoh TOTAL_FRAMES=3600 \
#     PROPS=src/propsContoh.json bash render/kaggle/render-kaggle.sh
#
# Variabel: SHARDS (bawaan 4), DATASET (bawaan wealthnest-video-project),
# WORKDIR (bawaan /tmp/wealthnest-kaggle-render).
set -eu
KAGGLE_BIN="${KAGGLE_BIN:-kaggle}"
: "${KAGGLE_USER:?set KAGGLE_USER ke username Kaggle milikmu}"
: "${COMPOSITION:?set COMPOSITION ke id komposisi Remotion}"
: "${TOTAL_FRAMES:?set TOTAL_FRAMES ke jumlah frame komposisi}"
PROPS="${PROPS:-}"
SHARDS="${SHARDS:-4}"
DATASET="${DATASET:-wealthnest-video-project}"
WORKDIR="${WORKDIR:-/tmp/wealthnest-kaggle-render}"
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$HERE/../.." && pwd)"

rm -rf "$WORKDIR"; mkdir -p "$WORKDIR/pkg/project" "$WORKDIR/kernels" "$WORKDIR/out"

echo "== 1/6 Paket proyek video/ (tanpa node_modules/out/chunk/.tmp) =="
tar -C "$REPO_ROOT/video" \
  --exclude=node_modules --exclude=out --exclude='render-chunks*' \
  --exclude=.tmp-render --exclude='.tmp-*' --exclude='*.log' \
  -czf "$WORKDIR/pkg/project.tar.gz" .
cp "$WORKDIR/pkg/project.tar.gz" "$WORKDIR/pkg/project/project.tar.gz"
sed "s/USERNAME_KAMU/$KAGGLE_USER/" "$HERE/dataset-metadata.json" > "$WORKDIR/pkg/dataset-metadata.json"

echo "== 2/6 Buat/perbarui dataset privat $KAGGLE_USER/$DATASET =="
if "$KAGGLE_BIN" datasets status "$KAGGLE_USER/$DATASET" >/dev/null 2>&1; then
  "$KAGGLE_BIN" datasets version -p "$WORKDIR/pkg" -m "render $COMPOSITION $(date +%F-%H%M)" --dir-mode zip
else
  "$KAGGLE_BIN" datasets create -p "$WORKDIR/pkg" --dir-mode zip
fi

echo "== 3/6 Bangun $SHARDS kernel shard =="
python3 - "$WORKDIR" "$TOTAL_FRAMES" "$SHARDS" "$COMPOSITION" "$PROPS" "$KAGGLE_USER" "$DATASET" "$HERE" <<'PYEOF'
import json, math, os, sys
workdir, total, shards, comp, props, user, dataset, here = sys.argv[1:9]
total, shards = int(total), int(shards)
nb_src = open(os.path.join(here, "render-kernel.ipynb")).read()
per = math.ceil(total / shards)
slugs = []
for i in range(shards):
    start = i * per
    end = min(total - 1, (i + 1) * per - 1)
    if start > end: break
    nb = json.loads(nb_src)
    cfg = nb["cells"][1]["source"]
    nb["cells"][1]["source"] = [
        "# ===== CONFIG — sesuaikan per shard =====\n",
        f"COMPOSITION = \"{comp}\"\n",
        f"FRAME_START = {start}\n",
        f"FRAME_END = {end}\n",
        f"PROPS = \"{props}\"\n",
        f"CHUNK_NAME = \"chunk-{i}.mp4\"\n",
        "PROJECT_DIRNAME = \"project\"\n",
    ]
    d = os.path.join(workdir, "kernels", f"shard-{i+1}")
    os.makedirs(d, exist_ok=True)
    json.dump(nb, open(os.path.join(d, "render-kernel.ipynb"), "w"), indent=1)
    meta = {
        "id": f"{user}/wealthnest-render-{comp.lower()}-shard-{i+1}",
        "title": f"Wealthnest Render {comp} Shard {i+1}",
        "code_file": "render-kernel.ipynb", "language": "python",
        "kernel_type": "notebook", "is_private": True,
        "enable_gpu": False, "enable_tpu": False, "enable_internet": True,
        "dataset_sources": [f"{user}/{dataset}"],
        "competition_sources": [], "kernel_sources": [],
    }
    json.dump(meta, open(os.path.join(d, "kernel-metadata.json"), "w"), indent=1)
    slugs.append(meta["id"])
    print(f"shard {i+1}: frame {start}-{end} -> {meta['id']}")
open(os.path.join(workdir, "slugs.txt"), "w").write("\n".join(slugs) + "\n")
PYEOF

echo "== 4/6 Push semua kernel =="
while read -r slug; do
  d="$WORKDIR/kernels/shard-$(echo "$slug" | sed -E 's/.*shard-([0-9]+)$/\1/')"
  "$KAGGLE_BIN" kernels push -p "$d"
done < "$WORKDIR/slugs.txt"

echo "== 5/6 Polling sampai semua COMPLETE =="
bash "$HERE/poll-kernels.sh" $(cat "$WORKDIR/slugs.txt")

echo "== 6/6 Unduh, verifikasi frame, gabung =="
i=0
while read -r slug; do
  mkdir -p "$WORKDIR/out/shard-$((i+1))"
  "$KAGGLE_BIN" kernels output "$slug" -p "$WORKDIR/out/shard-$((i+1))" --force
  i=$((i+1))
done < "$WORKDIR/slugs.txt"

: > "$WORKDIR/concat-list.txt"
i=0
while read -r slug; do
  f="$WORKDIR/out/shard-$((i+1))/chunk-$i.mp4"
  [ -f "$f" ] || { echo "chunk hilang: $f"; exit 1; }
  n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$f")
  echo "chunk-$i: $n frame"
  echo "file '$f'" >> "$WORKDIR/concat-list.txt"
  i=$((i+1))
done < "$WORKDIR/slugs.txt"

# GABUNG — pelajaran produksi video #15 (2026-12-09): concat stream-copy
# polos membuat offset audio menumpuk (+43 ms -> +219 ms di detik 100)
# karena priming AAC per chunk. Video tetap stream copy (frame Kaggle
# utuh), audio di-encode ulang SATU kali di sini.
ffmpeg -y -v error -f concat -safe 0 -i "$WORKDIR/concat-list.txt" \
  -c:v copy -c:a aac -b:a 192k "$WORKDIR/merged.mp4"
TOTAL_OUT=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$WORKDIR/merged.mp4")
echo "SELESAI: $WORKDIR/merged.mp4 — $TOTAL_OUT frame (target $TOTAL_FRAMES)"
[ "$TOTAL_OUT" = "$TOTAL_FRAMES" ] || { echo "JUMLAH FRAME TIDAK COCOK"; exit 1; }
