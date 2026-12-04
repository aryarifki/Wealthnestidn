#!/usr/bin/env python3
"""Wealthnest IDN — timestamp per kata untuk caption, memakai whisper.cpp.

Membungkus biner whisper.cpp (tools/whisper.cpp/build/bin/whisper-cli)
dan mengubah keluaran JSON-nya menjadi format ringkas yang siap
dikonsumsi Remotion:

  {"words": [{"text": "kamu", "start": 0.12, "end": 0.38}, ...],
   "sentences": [{"text": "Kamu tidak rugi ...", "start": ..., "end": ...}]}

whisper.cpp mewajibkan audio 16 kHz; WAV lain di-resample dulu via FFmpeg
ke berkas sementara. Ini pipeline CAPTION (timing) — QC suara tetap
memakai faster-whisper di voice/qc.py, dua hal yang berbeda.

Contoh:
  python3 caption_timestamps.py narasi.wav --out captions.json
  python3 caption_timestamps.py narasi.wav --lang id --model base
"""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

TOOLS_DIR = Path(__file__).resolve().parent
WHISPER_BIN = TOOLS_DIR / "whisper.cpp" / "build" / "bin" / "whisper-cli"
MODELS_DIR = TOOLS_DIR / "whisper.cpp" / "models"
SENTENCE_END = ".!?"


def ensure_16k(wav: Path) -> Path:
    """Kembalikan path WAV 16 kHz mono; konversi via ffmpeg bila perlu."""
    import wave
    with wave.open(str(wav), "rb") as w:
        if w.getframerate() == 16000 and w.getnchannels() == 1:
            return wav
    tmp = Path(tempfile.mkstemp(suffix=".wav")[1])
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(wav),
                    "-ar", "16000", "-ac", "1", str(tmp)], check=True)
    return tmp


def run_whisper(wav16k: Path, model: Path, lang: str) -> dict:
    out_base = Path(tempfile.mkstemp()[1])
    # -ojf = JSON full: satu-satunya mode yang menyertakan token per kata.
    cmd = [str(WHISPER_BIN), "-m", str(model), "-f", str(wav16k),
           "-l", lang, "-ojf", "-of", str(out_base)]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        sys.exit(f"ERROR: whisper-cli gagal:\n{proc.stderr[-800:]}")
    return json.loads(Path(str(out_base) + ".json").read_text())


def to_words(data: dict) -> list[dict]:
    """Gabung token subword whisper menjadi kata utuh.

    Token yang teksnya diawali spasi memulai kata baru; token lanjutan
    (termasuk tanda baca) menempel ke kata yang sedang berjalan.
    """
    words: list[dict] = []
    cur: dict | None = None
    for seg in data.get("transcription", []):
        for tok in seg.get("tokens", []):
            raw = tok.get("text", "")
            offsets = tok.get("offsets") or {}
            if raw.startswith("[_") or "from" not in offsets:
                continue  # token khusus ([_BEG_], [_TT_], ...)
            start = round(offsets["from"] / 1000.0, 3)
            end = round(offsets["to"] / 1000.0, 3)
            if raw.startswith(" ") or cur is None:
                if cur and cur["text"]:
                    words.append(cur)
                cur = {"text": raw.strip(), "start": start, "end": end}
            else:
                cur["text"] += raw
                cur["end"] = end
    if cur and cur["text"]:
        words.append(cur)
    return [w for w in words if w["text"].strip()]


def to_sentences(words: list[dict]) -> list[dict]:
    sentences, cur = [], []
    for w in words:
        cur.append(w)
        if w["text"] and w["text"][-1] in SENTENCE_END:
            sentences.append(_sentence(cur))
            cur = []
    if cur:
        sentences.append(_sentence(cur))
    return sentences


def _sentence(ws: list[dict]) -> dict:
    return {"text": " ".join(w["text"] for w in ws).strip(),
            "start": ws[0]["start"], "end": ws[-1]["end"]}


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Timestamp per kata dari WAV via whisper.cpp (untuk caption Remotion).")
    ap.add_argument("wav", type=Path, help="berkas WAV narasi")
    ap.add_argument("--out", type=Path, default=Path("captions.json"),
                    help="berkas JSON keluaran")
    ap.add_argument("--model", default="base",
                    help="nama model ggml (default: base)")
    ap.add_argument("--lang", default="id", help="bahasa (default: id)")
    args = ap.parse_args()

    if not WHISPER_BIN.exists():
        sys.exit(f"ERROR: {WHISPER_BIN} tidak ada. Jalankan tools/setup.sh dulu.")
    model = MODELS_DIR / f"ggml-{args.model}.bin"
    if not model.exists():
        sys.exit(f"ERROR: model {model} tidak ada. Unduh: "
                 f"bash tools/whisper.cpp/models/download-ggml-model.sh {args.model}")

    wav16k = ensure_16k(args.wav)
    data = run_whisper(wav16k, model, args.lang)
    words = to_words(data)
    result = {"source": str(args.wav), "model": args.model, "lang": args.lang,
              "words": words, "sentences": to_sentences(words)}
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(result, ensure_ascii=False, indent=1))
    print(f"OK {len(words)} kata, {len(result['sentences'])} kalimat -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
