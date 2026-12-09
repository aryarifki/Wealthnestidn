#!/usr/bin/env python3
"""Take VO utuh per kunci tertentu (satu take per kunci) via Gemini API.

Dipakai saat produksi butuh beberapa take sekaligus untuk dipilih lewat QC
tempo (TTS bersifat stokastik; take terbaik dipilih, bukan disambung).
Nilai kunci TIDAK pernah dicetak.

Kunci dibaca sama seperti tts_api_penuh.py: GEMINI_API_KEYS / GEMINI_API_KEY
/ --keys-file. Indeks kunci pada argumen merujuk urutan kunci itu.

Contoh:
  GEMINI_API_KEYS="kunci1,kunci2,kunci3" python3 voice/tts_api_batch.py \
      naskah-tts.txt --outdir output-contoh --expect-sentences 20 2 3
"""
import argparse, base64, json, os, re, sys, urllib.request, urllib.error, wave
from tts_api_penuh import STYLE, load_keys, read_script

MODEL = "gemini-3.8-flash-lite-tts"


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("script", help="berkas naskah varian TTS (kalimat bernomor)")
    ap.add_argument("key_indices", nargs="*", type=int,
                    help="indeks kunci yang dipakai (bawaan: 2 3 bila ada)")
    ap.add_argument("--outdir", default="output-tts")
    ap.add_argument("--expect-sentences", type=int, default=0)
    ap.add_argument("--voice", default="Orus")
    ap.add_argument("--model", default=MODEL)
    ap.add_argument("--keys-file", default=os.environ.get("GEMINI_KEYS_FILE", ""))
    args = ap.parse_args()

    keys = load_keys(args)
    if not keys:
        sys.exit("tidak ada kunci Gemini: set GEMINI_API_KEY(S) atau --keys-file")
    lines = read_script(args.script)
    if args.expect_sentences and len(lines) != args.expect_sentences:
        sys.exit(f"jumlah kalimat {len(lines)} != {args.expect_sentences}")
    text = " ".join(lines)
    prompt = f"### DIRECTOR'S NOTES\n{STYLE}\n\n### TRANSCRIPT\n{text}"
    os.makedirs(args.outdir, exist_ok=True)

    want = args.key_indices or [i for i in (2, 3) if i in keys] or sorted(keys)
    for idx in want:
        if idx not in keys:
            print(f"kunci #{idx}: tidak ada", flush=True)
            continue
        body = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {
                    "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": args.voice}},
                    "languageCode": "id-ID",
                },
            },
        }
        req = urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/models/{args.model}:generateContent",
            data=json.dumps(body).encode(),
            headers={"Content-Type": "application/json", "x-goog-api-key": keys[idx]},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=600) as r:
                resp = json.loads(r.read())
            audio_b64 = None
            for p in resp["candidates"][0]["content"]["parts"]:
                if "inlineData" in p:
                    audio_b64 = p["inlineData"]["data"]
                    break
            if not audio_b64:
                print(f"kunci #{idx}: 200 tanpa audio", flush=True)
                continue
            pcm = base64.b64decode(audio_b64)
            out = f"{args.outdir}/penuh-api-38lite-k{idx}.wav"
            with wave.open(out, "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000)
                w.writeframes(pcm)
            print(f"kunci #{idx}: SUKSES -> {out} ({len(pcm)} byte PCM)", flush=True)
        except urllib.error.HTTPError as e:
            try:
                msg = json.loads(e.read()).get("error", {}).get("message", "")[:140]
            except Exception:
                msg = ""
            print(f"kunci #{idx}: HTTP {e.code} {msg}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
