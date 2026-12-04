#!/usr/bin/env python3
"""Wealthnest IDN — render narasi dengan Gemini TTS (API).

Membaca naskah dari berkas teks/Markdown, merender satu berkas WAV
(24 kHz, mono, 16-bit) memakai model TTS Gemini lewat REST API.

API key (TIDAK PERNAH dicetak atau ditulis ke berkas mana pun):
  1. env GEMINI_API_KEY, atau
  2. diekstrak programatis dari ~/telegram_bot.py (pola lama yang teruji).

Contoh:
  python3 gemini_tts.py naskah.txt --voice Charon --out output/narasi.wav
  python3 gemini_tts.py ../content/naskah-video-01-panic-selling-2026-12-04.md \
      --voice Orus --out output/panic-selling-orus.wav

Untuk naskah .md yang memiliki bagian "## Teks narasi", hanya bagian itu
yang dibacakan. Berkas teks biasa dibacakan apa adanya.
"""
import argparse
import base64
import json
import os
import re
import struct
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_STYLE = (
    "Bacakan sebagai narator edukasi keuangan berbahasa Indonesia untuk "
    "penonton muda. Nada tegas, tenang, dan percaya diri, seperti mentor yang "
    "sedang membongkar kesalahan berpikir. Tempo sedang, artikulasi jelas, "
    "beri jeda singkat di setiap akhir kalimat."
)
FALLBACK_MODELS = ["gemini-3.8-flash-tts", "gemini-2.5-flash-preview-tts",
                   "gemini-3.1-flash-tts-preview"]
SAMPLE_RATE = 24000


def get_api_key() -> str:
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if key:
        return key
    bot = Path.home() / "telegram_bot.py"
    if bot.exists():
        m = re.search(r"GEMINI_API_KEY\s*=\s*[\"']([^\"']+)[\"']", bot.read_text())
        if m:
            return m.group(1)
    sys.exit("ERROR: GEMINI_API_KEY tidak ditemukan (env kosong dan "
             "~/telegram_bot.py tidak terbaca).")


def read_script(path: Path) -> str:
    raw = path.read_text(encoding="utf-8")
    if path.suffix.lower() == ".md":
        m = re.search(r"^##\s*Teks narasi\s*$(.*?)(?=^##\s|\Z)", raw,
                      flags=re.M | re.S)
        if m:
            raw = m.group(1)
        else:  # buang baris judul markdown bila tidak ada bagian khusus
            raw = "\n".join(l for l in raw.splitlines()
                            if not l.lstrip().startswith("#"))
    text = re.sub(r"\s+", " ", raw).strip()
    if not text:
        sys.exit(f"ERROR: naskah kosong setelah dibaca dari {path}")
    return text


def call_tts(model: str, voice: str, lang: str, text: str, key: str) -> bytes:
    url = (f"https://generativelanguage.googleapis.com/v1beta/models/"
           f"{model}:generateContent")
    body = {
        "contents": [{"parts": [{"text": text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}},
                "languageCode": lang,
            },
        },
    }
    req = urllib.request.Request(
        url, data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": key})
    with urllib.request.urlopen(req, timeout=180) as r:
        data = json.load(r)
    part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
    return base64.b64decode(part["data"])


def wav_wrap(pcm: bytes, path: Path, rate: int = SAMPLE_RATE) -> None:
    hdr = (b"RIFF" + struct.pack("<I", 36 + len(pcm)) + b"WAVEfmt " +
           struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16) +
           b"data" + struct.pack("<I", len(pcm)))
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(hdr + pcm)


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Render naskah menjadi WAV dengan Gemini TTS.")
    ap.add_argument("script", type=Path, help="berkas naskah (.txt atau .md)")
    ap.add_argument("--voice", default="Charon",
                    help="suara preset Gemini (default: Charon)")
    ap.add_argument("--style", default=DEFAULT_STYLE,
                    help="prompt gaya yang mendahului naskah")
    ap.add_argument("--model", default="gemini-3.8-flash-tts",
                    help="model TTS (default: gemini-3.8-flash-tts)")
    ap.add_argument("--lang", default="id-ID", help="kode bahasa (default: id-ID)")
    ap.add_argument("--out", type=Path, default=Path("output/narasi-gemini.wav"),
                    help="berkas WAV keluaran")
    ap.add_argument("--no-fallback", action="store_true",
                    help="jangan coba model cadangan bila model utama gagal")
    args = ap.parse_args()

    script = read_script(args.script)
    n_words = len(script.split())
    # Prompt gaya WAJIB dibungkus blok DIRECTOR'S NOTES: terbukti lewat uji
    # ASR bahwa gemini-3.8-flash-tts MEMBACA TEKS GAYA mentah dengan lantang
    # bila hanya ditempel di depan naskah. Format blok ini diikuti sebagai
    # instruksi, TAPI tidak deterministik: teks yang sama pernah bersih
    # (3,7 dtk) dan pernah terbaca lantang (20,5 dtk). Karena itu ada cek
    # durasi di akhir render. Di 2.5-flash gaya terbukti patuh konsisten.
    if args.style.strip():
        script = (f"### DIRECTOR'S NOTES\n{args.style.strip()}\n\n"
                  f"### TRANSCRIPT\n{script}")
    key = get_api_key()
    models = [args.model] if args.no_fallback else \
        [args.model] + [m for m in FALLBACK_MODELS if m != args.model]

    last_err = None
    for model in models:
        try:
            pcm = call_tts(model, args.voice, args.lang, script, key)
        except urllib.error.HTTPError as e:
            last_err = f"http {e.code}: {e.read()[:160].decode(errors='replace')}"
            print(f"FAIL model={model} {last_err}", file=sys.stderr)
            continue
        except Exception as e:  # noqa: BLE001 - laporkan apa adanya lalu coba model lain
            last_err = f"{type(e).__name__}: {str(e)[:120]}"
            print(f"FAIL model={model} {last_err}", file=sys.stderr)
            continue
        wav_wrap(pcm, args.out)
        secs = len(pcm) / 2 / SAMPLE_RATE
        print(f"OK voice={args.voice} model={model} seconds={secs:.1f} "
              f"file={args.out}")
        # Cek kewajaran durasi: laju bicara TTS Indonesia ~2,0-2,8 kata/dtk.
        # Durasi yang jauh melampaui perkiraan = kemungkinan teks gaya ikut
        # terbaca (mode gagal non-deterministik gemini-3.8) — minta periksa.
        if args.style.strip() and secs > (n_words / 2.0) * 1.6 + 2:
            print("PERINGATAN: durasi jauh di atas perkiraan jumlah kata "
                  "naskah. Kemungkinan teks gaya ikut terbaca — periksa "
                  "dengan ASR (voice/qc.py) atau render ulang; untuk gaya "
                  "yang patuh konsisten gunakan --model "
                  "gemini-2.5-flash-preview-tts.", file=sys.stderr)
        return 0
    print(f"ERROR: semua model gagal. Terakhir: {last_err}", file=sys.stderr)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
