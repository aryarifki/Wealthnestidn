#!/usr/bin/env python3
"""Satu take VO utuh via Gemini API (rute produksi API Wealthnest).

Menghasilkan SATU take narasi penuh dari naskah varian TTS (satu kalimat
bernomor per baris). Mencoba tiap kunci x tiap model sampai satu take
berhasil. Nilai kunci TIDAK pernah dicetak; hanya indeks kunci + model +
status HTTP.

Kunci API Gemini MILIK SENDIRI, dibaca dari (urutan prioritas):
  1. Variabel lingkungan GEMINI_API_KEYS  (beberapa kunci, pisah koma/spasi)
  2. Variabel lingkungan GEMINI_API_KEY   (satu kunci)
  3. --keys-file BERKAS  (berkas lokal yang DI-GITIGNORE; tiap baris satu
     kunci, atau baris berbentuk GEMINI_API_KEY_N=<kunci>)

Contoh:
  GEMINI_API_KEYS="kunci1,kunci2" python3 voice/tts_api_penuh.py \
      naskah-tts.txt --outdir output-contoh --expect-sentences 20

Resep kondisioning yang terbukti (jangan diubah sembarangan):
  - languageCode "id-ID" di speechConfig
  - gaya di dalam teks prompt: "### DIRECTOR'S NOTES" + gaya baku + "### TRANSCRIPT"
  - tanpa pace/temperature eksplisit
  - suara bawaan: Orus; model bawaan: gemini-3.8-flash-lite-tts lalu
    gemini-2.5-flash-preview-tts sebagai cadangan
"""
import argparse, base64, json, os, re, sys, urllib.request, urllib.error, wave

STYLE = ("Bacakan sebagai narator edukasi keuangan berbahasa Indonesia untuk penonton muda. "
         "Nada tegas, tenang, dan percaya diri, seperti mentor yang sedang membongkar kesalahan berpikir. "
         "Tempo sedang, artikulasi jelas, beri jeda singkat di setiap akhir kalimat.")
DEFAULT_MODELS = ["gemini-3.8-flash-lite-tts", "gemini-2.5-flash-preview-tts"]


def load_keys(args):
    keys = {}
    raw_env = os.environ.get("GEMINI_API_KEYS", "") or os.environ.get("GEMINI_API_KEY", "")
    vals = [v.strip().strip("`") for v in re.split(r"[,\s]+", raw_env) if v.strip()]
    for i, v in enumerate(vals, 1):
        keys[i] = v
    if not keys and args.keys_file:
        raw = open(args.keys_file, encoding="utf-8").read()
        found = {}
        for m in re.finditer(r"GEMINI_API_KEY_(\d)\s*=\s*(\S+)", raw):
            found[int(m.group(1))] = m.group(2).strip().strip("`")
        if not found:
            for i, ln in enumerate(raw.splitlines(), 1):
                ln = ln.strip().strip("`")
                if ln and not ln.startswith("#"):
                    found[i] = ln
        keys = found
    return keys


def read_script(path):
    lines = []
    for ln in open(path, encoding="utf-8"):
        m = re.match(r"^(\d+)[\.\)]\s*(.+)$", ln.strip())
        if m:  # hanya kalimat bernomor; header/catatan produksi dilewati
            lines.append(m.group(2).strip())
    return lines


def attempt(key, model, prompt, voice):
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}},
                "languageCode": "id-ID",
            },
        },
    }
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": key},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return r.status, json.loads(r.read())
    except urllib.error.HTTPError as e:
        try:
            msg = json.loads(e.read()).get("error", {}).get("message", "")[:160]
        except Exception:
            msg = ""
        return e.code, {"error": msg}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("script", help="berkas naskah varian TTS (kalimat bernomor)")
    ap.add_argument("--outdir", default="output-tts", help="folder keluaran WAV")
    ap.add_argument("--expect-sentences", type=int, default=0,
                    help="jumlah kalimat yang wajib terbaca (0 = tanpa cek ketat)")
    ap.add_argument("--voice", default="Orus")
    ap.add_argument("--model", action="append", dest="models",
                    help="model TTS (boleh diulang); bawaan: 3.8 lite lalu 2.5 flash")
    ap.add_argument("--keys-file", default=os.environ.get("GEMINI_KEYS_FILE", ""),
                    help="berkas kunci lokal (di-gitignore)")
    args = ap.parse_args()

    keys = load_keys(args)
    print(f"kunci ditemukan: {sorted(keys)}", flush=True)
    if not keys:
        sys.exit("tidak ada kunci Gemini: set GEMINI_API_KEY(S) atau --keys-file")

    lines = read_script(args.script)
    if args.expect_sentences and len(lines) != args.expect_sentences:
        sys.exit(f"jumlah kalimat {len(lines)} != {args.expect_sentences}")
    text = " ".join(lines)
    print(f"kalimat: {len(lines)}, kata: {len(text.split())}", flush=True)

    prompt = f"### DIRECTOR'S NOTES\n{STYLE}\n\n### TRANSCRIPT\n{text}"
    os.makedirs(args.outdir, exist_ok=True)
    for idx in sorted(keys):
        for model in (args.models or DEFAULT_MODELS):
            status, resp = attempt(keys[idx], model, prompt, args.voice)
            print(f"kunci #{idx} model {model}: HTTP {status}", flush=True)
            if status == 200:
                audio_b64 = None
                for p in resp["candidates"][0]["content"]["parts"]:
                    if "inlineData" in p:
                        audio_b64 = p["inlineData"]["data"]
                        break
                if not audio_b64:
                    print("  respons 200 tanpa data audio, lanjut", flush=True)
                    continue
                pcm = base64.b64decode(audio_b64)
                short = "38lite" if "3.8" in model else "25flash"
                out = f"{args.outdir}/penuh-api-{short}-k{idx}.wav"
                with wave.open(out, "wb") as w:
                    w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000)
                    w.writeframes(pcm)
                print(f"  SUKSES -> {out} ({len(pcm)} byte PCM)", flush=True)
                print("  WAJIB lanjut QC tempo/ASR sebelum take dipakai (lihat README-TTS-API.md)", flush=True)
                return 0
            print(f"  error: {resp.get('error','')}", flush=True)
    print("SEMUA kunci x model gagal", flush=True)
    return 1


if __name__ == "__main__":
    sys.exit(main())
