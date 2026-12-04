#!/usr/bin/env python3
"""Wealthnest IDN — QC wajib untuk render suara (prosedur baku).

Dua pemeriksaan per segmen:
  1. Tail scan energi: mencari semburan energi (burst) setelah jeda hening
     di ekor segmen — pola khas artefak Chatterbox/Luna.
  2. ASR faster-whisper: transkrip per segmen dibandingkan dengan teks
     naskah; ucapan EKSTRA setelah kata terakhir naskah ditandai sebagai
     ARTEFAK EKOR (kasus nyata: segmen_02 panic selling mengulang
     "sakit fisik, fisik, sakit fisik" setelah kalimat selesai).

WAV dimuat lewat modul `wave` + numpy dan dikirim sebagai array ke
transcribe() — sengaja menghindari dekoder PyAV yang rusak
(bug 'metadata_errors'). Audio 24 kHz di-resample ke 16 kHz dengan np.interp.

Jalankan dengan python dari venv ASR:
  ~/workspace/asr-venv/bin/python qc.py <dir_segmEN> <berkas_naskah>

Berkas naskah yang didukung:
  - manifest.json hasil kernel Luna (segmen[].teks)
  - .md dengan bagian "## Teks narasi" (paragraf = segmen)
  - .txt dengan segmen dipisah baris kosong

Kode keluar: 0 = semua lolos, 1 = ada segmen FAIL.
"""
import argparse
import difflib
import json
import re
import sys
import wave
from pathlib import Path

import numpy as np

ANGKA = {"0": "nol", "1": "satu", "2": "dua", "3": "tiga", "4": "empat",
         "5": "lima", "6": "enam", "7": "tujuh", "8": "delapan",
         "9": "sembilan", "10": "sepuluh", "11": "sebelas", "12": "dua belas",
         "13": "tiga belas", "20": "dua puluh", "100": "seratus"}


def load_wav(path: Path):
    with wave.open(str(path), "rb") as w:
        sr, n, ch, sw = w.getframerate(), w.getnframes(), w.getnchannels(), w.getsampwidth()
        raw = w.readframes(n)
    if sw != 2:
        raise ValueError(f"{path.name}: hanya WAV 16-bit yang didukung (sampwidth={sw})")
    y = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch > 1:
        y = y.reshape(-1, ch).mean(axis=1)
    return y, sr


def resample(y: np.ndarray, sr: int, target: int = 16000) -> np.ndarray:
    if sr == target:
        return y.astype(np.float32)
    n_new = int(round(len(y) * target / sr))
    return np.interp(np.linspace(0, len(y) - 1, n_new),
                     np.arange(len(y)), y).astype(np.float32)


def tail_scan(y: np.ndarray, sr: int) -> dict:
    """Deteksi burst energi setelah hening di paruh akhir segmen."""
    win = max(1, int(sr * 0.03))  # jendela 30 ms
    n = len(y) // win
    if n < 10:
        return {"burst": False, "trailing_silence_s": 0.0, "durasi_s": len(y) / sr}
    frames = y[: n * win].reshape(n, win)
    rms = np.sqrt(np.mean(frames ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms + 1e-9)
    loud = db > -45.0
    last_loud = int(np.max(np.nonzero(loud)[0])) if loud.any() else 0
    trailing_silence = (n - 1 - last_loud) * 0.03
    burst = False
    run_silence = 0
    for i in range(n // 2, n):
        if not loud[i]:
            run_silence += 1
        else:
            if run_silence >= 13:  # >= 0,39 s hening lalu bicara lagi
                burst = True
                break
            run_silence = 0
    return {"burst": burst, "trailing_silence_s": round(trailing_silence, 2),
            "durasi_s": round(len(y) / sr, 2)}


def normalize_words(text: str) -> list[str]:
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    words = []
    for tok in text.split():
        words.extend(ANGKA.get(tok, tok).split())
    return words


def read_script_segments(path: Path) -> list[str]:
    if path.suffix.lower() == ".json":
        data = json.loads(path.read_text(encoding="utf-8"))
        return [s["teks"] for s in data["segmen"]]
    raw = path.read_text(encoding="utf-8")
    if path.suffix.lower() == ".md":
        m = re.search(r"^##\s*Teks narasi\s*$(.*?)(?=^##\s|\Z)", raw,
                      flags=re.M | re.S)
        if m:
            raw = m.group(1)
    return [p.strip() for p in re.split(r"\n\s*\n", raw) if p.strip()]


def tail_extra_words(script_words: list[str], asr_words: list[str]) -> list[str]:
    """Kata ASR yang muncul SETELAH kata terakhir naskah berhasil dicocokkan."""
    if not script_words or not asr_words:
        return []
    sm = difflib.SequenceMatcher(a=script_words, b=asr_words, autojunk=False)
    end_in_asr = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal" and i2 >= len(script_words) - 1:
            end_in_asr = max(end_in_asr, j2)
    if end_in_asr == 0:
        return []
    extra = asr_words[end_in_asr:]
    # Toleransi tokenisasi ASR: whisper-base kerap memecah kata terakhir
    # ("jarimu" -> "jari mu") sehingga tampak seperti kata ekstra. Bila
    # gabungan kata ekstra (tanpa spasi) mirip kata(-kata) terakhir naskah,
    # itu derau tokenisasi, bukan artefak.
    joined_extra = "".join(extra)
    for k in (1, 2, 3):
        tail = "".join(script_words[-k:])
        if difflib.SequenceMatcher(a=joined_extra, b=tail).ratio() > 0.8:
            return []
    return extra


def main() -> int:
    ap = argparse.ArgumentParser(description="QC render suara Wealthnest (tail scan + ASR).")
    ap.add_argument("segment_dir", type=Path, help="direktori berisi segmen_*.wav")
    ap.add_argument("script", type=Path, help="manifest.json / naskah .md / .txt")
    ap.add_argument("--model", default="base", help="model faster-whisper (default: base)")
    ap.add_argument("--lang", default="id", help="bahasa ASR (default: id)")
    args = ap.parse_args()

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("ERROR: faster_whisper tidak ada. Jalankan dengan "
                 "~/workspace/asr-venv/bin/python qc.py ...")

    seg_files = sorted(args.segment_dir.glob("segmen_*.wav"))
    if not seg_files:
        sys.exit(f"ERROR: tidak ada segmen_*.wav di {args.segment_dir}")
    script_segs = read_script_segments(args.script)
    if len(script_segs) != len(seg_files):
        print(f"PERINGATAN: jumlah segmen naskah ({len(script_segs)}) != "
              f"berkas WAV ({len(seg_files)}); dipasangkan menurut urutan "
              f"sebanyak yang ada.")

    print(f"Memuat model faster-whisper '{args.model}'...")
    model = WhisperModel(args.model, device="cpu", compute_type="int8")

    n_fail = 0
    for idx, wav_path in enumerate(seg_files):
        label = wav_path.name
        y, sr = load_wav(wav_path)
        scan = tail_scan(y, sr)
        segs, _ = model.transcribe(resample(y, sr), language=args.lang)
        asr_text = " ".join(s.text for s in segs).strip()
        script_text = script_segs[idx] if idx < len(script_segs) else ""
        sw, aw = normalize_words(script_text), normalize_words(asr_text)
        ratio = difflib.SequenceMatcher(a=sw, b=aw, autojunk=False).ratio() if sw and aw else 0.0
        extra = tail_extra_words(sw, aw)

        verdict = "PASS"
        notes = []
        if len(extra) >= 2:
            verdict = "FAIL"
            notes.append(f"ARTEFAK EKOR: {len(extra)} kata ekstra setelah naskah selesai: "
                         f"\"{' '.join(extra)}\"")
        if scan["burst"]:
            notes.append("tail scan: dugaan burst energi setelah hening di ekor segmen")
            if verdict == "PASS":
                verdict = "WARN"
        if ratio < 0.75:
            notes.append(f"kemiripan ASR rendah ({ratio:.2f}) — dengarkan manual "
                         f"(whisper-base memang berisik untuk Bahasa Indonesia)")
            if verdict == "PASS":
                verdict = "WARN"
        if verdict == "FAIL":
            n_fail += 1
        print(f"\n[{verdict}] {label}  durasi={scan['durasi_s']}s "
              f"hening_ekor={scan['trailing_silence_s']}s kemiripan={ratio:.2f}")
        print(f"  naskah : {script_text[:110]}")
        print(f"  ASR    : {asr_text[:160]}")
        for note in notes:
            print(f"  ! {note}")

    print(f"\nRingkasan: {len(seg_files)} segmen, {n_fail} FAIL.")
    print("QC SELESAI — " + ("ADA ARTEFAK, perbaiki/potong ekor segmen yang FAIL."
                             if n_fail else "semua segmen lolos."))
    return 1 if n_fail else 0


if __name__ == "__main__":
    raise SystemExit(main())
