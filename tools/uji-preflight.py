#!/usr/bin/env python3
"""Uji negatif preflight Wealthnest: cacat sengaja wajib tertangkap.

Membuat salinan masukan nyata di folder sementara (masukan asli tidak
disentuh), menyuntikkan satu cacat per jalan, dan memastikan preflight
keluar nonzero dengan kode pemeriksaan yang tepat berstatus GAGAL.
Jalankan: python3 tools/uji-preflight.py  (dari akar wealthnest-tools)
"""
import copy, json, subprocess, sys, tempfile
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
PROPS = AKAR / "video/src/propsTakutKehilangan.json"
FRASA = AKAR / "video/src/frasaTakutKehilangan.json"
TSX = AKAR / "video/src/VideoTakutKehilangan.tsx"
PAKET = Path.home() / "workspace/your_files/paket-praproduksi-format2-takut-kehilangan-2026-12-11.md"
CATATAN = Path.home() / "workspace/your_files/catatan-produksi-takut-kehilangan-2026-12-11.md"

def jalan(tmp, frasa, tsx, paket):
    (tmp / "frasa.json").write_text(json.dumps(frasa))
    (tmp / "komposisi.tsx").write_text(tsx)
    (tmp / "paket.md").write_text(paket)
    r = subprocess.run(
        [sys.executable, str(AKAR / "tools/preflight.py"),
         "--props", str(PROPS), "--frasa", str(tmp / "frasa.json"),
         "--paket", str(tmp / "paket.md"), "--komposisi", str(tmp / "komposisi.tsx"),
         "--catatan", str(CATATAN), "--penutup-sebelumnya", "loop mulus"],
        capture_output=True, text=True)
    return r.returncode, r.stdout

def main():
    frasa0 = json.loads(FRASA.read_text())
    tsx0 = TSX.read_text(); paket0 = PAKET.read_text()
    kasus = []

    f = copy.deepcopy(frasa0)
    f[0]["baris"][1][0]["size"] = 400  # KEHILANGAN raksasa
    kasus.append(("frasa kepanjangan (kata 400px di blok 888px)", f, tsx0, paket0, "TEKS-BIDANG"))

    tsx = tsx0.replace("posisi: 'KANAN'", "posisi: 'TENGAH'", 1)
    kasus.append(("posisi ilustrasi beat 1-2 sama-sama TENGAH", frasa0, tsx, paket0, "BEAT-POSISI"))

    paket = paket0.replace("#mindsetuang\"", "#mindsetuang #a #b #c #d\"", 1)
    kasus.append(("hashtag caption utama jadi 8", frasa0, tsx0, paket, "META-TAGAR-Instagram"))

    paket = paket0.replace("Kelonggaran kecil memberi jarak",
                           "Kelonggaran kecil memberi jarak " + "yang sangat panjang " * 60, 1)
    kasus.append(("caption Facebook >1.024 karakter", frasa0, tsx0, paket, "META-FB"))

    paket = paket0.replace("Simpan untuk hari", "Simpan video #20 untuk hari", 1)
    kasus.append(("nomor internal 'video #20' di caption", frasa0, tsx0, paket, "META-NOMOR"))

    # Kebocoran 2026-12-11 23:55 WIB: timbangan beat penutup digeser naik
    # ke y700 (posisi lama) menabrak blok teks frasa penutup.
    tsx = tsx0.replace("{ beat: 8, x: 216, y: 970, w: 648, h: 436 }",
                       "{ beat: 8, x: 60, y: 700, w: 960, h: 700 }", 1)
    kasus.append(("tumpang tindih teks-ilustrasi beat penutup (kebocoran 23:55)",
                  frasa0, tsx, paket0, "TEKS-ILUS"))

    gagal_uji = 0
    with tempfile.TemporaryDirectory(prefix="uji-preflight-") as td:
        tmp = Path(td)
        for nama, frasa, tsx, paket, kode in kasus:
            rc, out = jalan(tmp, frasa, tsx, paket)
            tertangkap = rc != 0 and f"[GAGAL] {kode}" in out
            print(f"{'TERTANGKAP' if tertangkap else 'LOLOS (!!)'}: {nama} "
                  f"-> kode keluar {rc}, pemeriksaan {kode}")
            if not tertangkap:
                gagal_uji += 1
                print(out[-1500:])
    print(f"\nUji negatif: {len(kasus)-gagal_uji}/{len(kasus)} cacat sengaja tertangkap.")
    return 1 if gagal_uji else 0

if __name__ == "__main__":
    sys.exit(main())
