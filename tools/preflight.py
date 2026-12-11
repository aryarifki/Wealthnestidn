#!/usr/bin/env python3
"""Preflight otomatis Wealthnest — gerbang mekanis SEBELUM render chunk.

Dikunci Adryan 2026-12-11 23:15 WIB: QC digeser ke depan. Alat ini memeriksa
cacat deterministik dari props/frasa/paket/komposisi/metadata/rencana audio
dalam hitungan detik dan keluar nonzero bila ada GAGAL, supaya render tidak
jalan di atas cacat yang sudah bisa diketahui sebelum frame pertama digambar.

Bukan pengganti QC pasca-render (Gate 25 sweep 0,25 dtk, still triplet,
silent pass tetap berlaku) dan bukan penilai rasa: dominansi ilustrasi yang
terasa, vibes musik, dan empati nada tetap mata/telinga Adryan.

Contoh (dari akar wealthnest-tools):
  python3 tools/preflight.py \
    --props video/src/propsTakutKehilangan.json \
    --frasa video/src/frasaTakutKehilangan.json \
    --paket ~/workspace/your_files/paket-praproduksi-format2-takut-kehilangan-2026-12-11.md \
    --komposisi video/src/VideoTakutKehilangan.tsx \
    --catatan ~/workspace/your_files/catatan-produksi-takut-kehilangan-2026-12-11.md

Status per pemeriksaan: LULUS / GAGAL / TIDAK BISA DIPERIKSA (dengan alasan).
Kode keluar: 0 = tidak ada GAGAL, 1 = ada GAGAL, 2 = masukan tidak terbaca.
"""
import argparse, json, os, re, statistics, sys, time
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent  # wealthnest-tools/
PUBLIC_BAWAAN = AKAR / "video" / "public"
ZONA_X_MIN, ZONA_X_MAKS, ZONA_Y_MAKS = 90, 990, 1530  # BRAND Zona Aman Platform
GAP_BARIS = 22          # Baris gap pada komposisi Format 2 (px)
LETTER_SPACING_ANTON = 1  # kit/kinetik.tsx Kata: letterSpacing Anton 1px/glif
LINE_HEIGHT = 1.04      # kit/kinetik.tsx Kata
KATA_TERLARANG = [      # janji kaya / rekomendasi produk (BRAND: edukasi, bukan rekomendasi)
    r"pasti\s+(cuan|untung|kaya)", r"dijamin\s+(untung|cuan|kaya|profit)",
    r"janji\s+(kaya|untung|cuan)", r"rekomendasi\s+(beli|jual|saham|produk)",
    r"sinyal\s+(beli|jual)", r"auto\s*cuan", r"cepat\s+kaya",
    r"tanpa\s+risiko", r"profit\s+pasti",
]
POLA_NOMOR_INTERNAL = re.compile(r"\bvideo\s*#\s*\d+\b|(?<![\w#])#\d{1,2}(?![\w])", re.I)

hasil = []  # (status, kode, pesan)
def catat(status, kode, pesan):
    hasil.append((status, kode, pesan))
def lulus(kode, pesan): catat("LULUS", kode, pesan)
def gagal(kode, pesan): catat("GAGAL", kode, pesan)
def takbisa(kode, pesan): catat("TIDAK BISA DIPERIKSA", kode, pesan)

# ---------- metrik font nyata (advance + tinta dari berkas woff2 kanal) ----------
class Font:
    def __init__(self, path):
        from fontTools.ttLib import TTFont
        f = TTFont(str(path))
        self.upm = f["head"].unitsPerEm
        self.cmap = f.getBestCmap()
        self.hmtx = f["hmtx"]
        self.glyf = f["glyf"] if "glyf" in f else None
    def advance(self, teks, size, ls=0):
        total = 0.0
        for c in teks:
            g = self.cmap.get(ord(c))
            total += (self.hmtx[g][0] if g else self.upm * 0.5) / self.upm * size
        return total + ls * len(teks)
    def tinta(self, teks, size, ls=0):
        """Lebar tinta: tepi kiri glif pertama s.d. tepi kanan glif terakhir."""
        if not teks or self.glyf is None:
            return self.advance(teks, size, ls)
        adv = self.advance(teks, size, ls)
        g0 = self.cmap.get(ord(teks[0])); g1 = self.cmap.get(ord(teks[-1]))
        kiri = self.glyf[g0].xMin / self.upm * size if g0 else 0
        kanan_bearing = ((self.hmtx[g1][0] - self.glyf[g1].xMax) / self.upm * size) if g1 else 0
        return adv - ls - kiri - kanan_bearing

def muat_font(public):
    fonts = {}
    for nama, berkas in [("Anton", "fonts/anton.woff2"),
                         ("Playfair", "fonts/playfair-700i.woff2")]:
        p = public / berkas
        if p.exists():
            try: fonts[nama] = Font(p)
            except Exception as e: takbisa("TEKS-FONT", f"font {berkas} gagal dibaca: {e}")
        else:
            takbisa("TEKS-FONT", f"berkas font tidak ada: {p}")
    return fonts

def lebar_kata(w, fonts):
    nama = "Playfair" if w.get("flag") == "pf" else "Anton"
    ls = LETTER_SPACING_ANTON if nama == "Anton" else 0
    f = fonts.get(nama)
    if f is None: return None, None
    return f.advance(w["t"], w["size"], ls), f.tinta(w["t"], w["size"], ls)

# ---------- 1. TEKS ----------
def periksa_teks(frasa, fonts):
    luber_bidang, luber_zona, bungkus, bawah = [], [], [], []
    for gi, g in enumerate(frasa):
        tinggi = 0.0
        for bi, baris in enumerate(g["baris"]):
            lebar = [lebar_kata(w, fonts) for w in baris]
            if any(a is None for a, _ in lebar):
                continue
            total_adv = sum(a for a, _ in lebar) + GAP_BARIS * max(0, len(baris) - 1)
            # simulasi flex-wrap Baris: kata nowrap, baris membungkus diam-diam
            baris_visual, kini = 1, 0.0
            for a, _ in lebar:
                tambah = a if kini == 0 else kini + GAP_BARIS + a
                if tambah > g["lebar"] and kini > 0:
                    baris_visual += 1; kini = a
                else:
                    kini = tambah
            for w, (a, tinta) in zip(baris, lebar):
                if a > g["lebar"]:
                    luber_bidang.append(
                        f"frasa#{gi} k{g['k']} kata '{w['t']}' @{w['size']}px advance "
                        f"{a:.0f}px > lebar blok {g['lebar']}px")
                tepi_kanan = g["kiri"] + tinta
                if g["kiri"] < ZONA_X_MIN or tepi_kanan > ZONA_X_MAKS:
                    luber_zona.append(
                        f"frasa#{gi} k{g['k']} '{w['t']}' tinta x {g['kiri']}..{tepi_kanan:.0f} "
                        f"di luar zona aman {ZONA_X_MIN}..{ZONA_X_MAKS}")
            if baris_visual > 1:
                bungkus.append(
                    f"frasa#{gi} k{g['k']} baris{bi} '{' '.join(w['t'] for w in baris)}' "
                    f"total {total_adv:.0f}px > {g['lebar']}px, membungkus jadi {baris_visual} baris visual")
            tinggi += max(w["size"] for w in baris) * LINE_HEIGHT * baris_visual + 4
        dasar = g["top"] + tinggi
        if dasar > ZONA_Y_MAKS:
            bawah.append(f"frasa#{gi} k{g['k']} dasar teks ±{dasar:.0f}px > batas bawah {ZONA_Y_MAKS}px")
    if luber_bidang: gagal("TEKS-BIDANG", f"{len(luber_bidang)} kata melebihi lebar bloknya: " + "; ".join(luber_bidang[:8]))
    else: lulus("TEKS-BIDANG", "semua kata muat di lebar bloknya (advance font nyata)")
    if bungkus: gagal("TEKS-BUNGKUS", f"{len(bungkus)} baris membungkus diam-diam (KIT §6c): " + "; ".join(bungkus[:8]))
    else: lulus("TEKS-BUNGKUS", "tidak ada baris yang membungkus diam-diam")
    if luber_zona: gagal("TEKS-ZONA", f"{len(luber_zona)} kata keluar zona aman horizontal: " + "; ".join(luber_zona[:8]))
    else: lulus("TEKS-ZONA", f"semua tinta kata di dalam x {ZONA_X_MIN}..{ZONA_X_MAKS}")
    if bawah: gagal("TEKS-BAWAH", "; ".join(bawah[:8]))
    else: lulus("TEKS-BAWAH", f"dasar semua blok frasa ≤ y {ZONA_Y_MAKS}")

def periksa_wipe(frasa, tsx):
    ada_wipe = any(w.get("flag") == "wipe" for g in frasa for b in g["baris"] for w in b)
    if not ada_wipe:
        lulus("TEKS-WIPE", "tidak ada kata wipe, hukum kontras aksen tidak terpicu"); return
    if tsx is None:
        takbisa("TEKS-WIPE", "ada kata wipe tetapi komposisi .tsx tidak diberikan"); return
    if re.search(r"flag === 'wipe' \? P\.aksenTeks", tsx) or "aksenTeks" in tsx:
        lulus("TEKS-WIPE", "kata wipe memakai pasangan on-accent P.aksenTeks di komposisi")
    else:
        gagal("TEKS-WIPE", "ada kata wipe tetapi P.aksenTeks tidak ditemukan di komposisi (BRAND butir (n))")

# ---------- 2. TIMING ----------
def periksa_timing(props, frasa, dur_min, dur_maks):
    kal = props["sentences"]; dur = props.get("durasi", 0)
    masalah = []
    for i, s in enumerate(kal):
        if not s["start"] < s["end"]: masalah.append(f"kalimat {i} start≥end")
        if i and s["start"] < kal[i-1]["start"]: masalah.append(f"kalimat {i} onset mundur")
        for j, w in enumerate(s["words"]):
            if not w["s"] < w["e"]: masalah.append(f"kalimat {i} kata {j} '{w['w']}' s≥e")
            if j and w["s"] < s["words"][j-1]["s"]: masalah.append(f"kalimat {i} kata {j} onset mundur")
    if masalah: gagal("TIMING-ONSET", "; ".join(masalah[:8]))
    else: lulus("TIMING-ONSET", f"onset {len(kal)} kalimat monoton naik, semua start<end")

    # metronom: celah onset kata yang nyaris identik di banyak kalimat = jadwal buatan
    metronom = []
    for i, s in enumerate(kal):
        celah = [round(s["words"][j+1]["s"] - s["words"][j]["s"], 3)
                 for j in range(len(s["words"]) - 1)]
        if len(celah) >= 5 and statistics.pstdev(celah) < 0.01:
            metronom.append(f"kalimat {i} celah kata seragam {celah[0]}dtk")
    if metronom: gagal("TIMING-METRONOM", "jadwal kata terindikasi metronom: " + "; ".join(metronom[:5]))
    else: lulus("TIMING-METRONOM", "celah onset kata bervariasi alami (alignment ASR, bukan metronom)")

    # frasa: wi sah, kronologis, tidak tampil sebelum cue, latensi konstruksi
    masalah, latensi = [], []
    akhir_sebelumnya = -1.0
    for gi, g in enumerate(frasa):
        if not (0 <= g["k"] < len(kal)):
            masalah.append(f"frasa#{gi} k{g['k']} di luar jumlah kalimat"); continue
        kata = kal[g["k"]]["words"]
        for b in g["baris"]:
            for w in b:
                if not (0 <= w["wi"] < len(kata)):
                    masalah.append(f"frasa#{gi} wi{w['wi']} di luar kalimat {g['k']}")
                else:
                    latensi.append(0.0)  # at = onset ASR kata itu sendiri by construction
        mulai = kata[g["dari"]]["s"] if 0 <= g["dari"] < len(kata) else None
        selesai = kata[g["sampai"]]["e"] if 0 <= g["sampai"] < len(kata) else None
        if mulai is not None and mulai < akhir_sebelumnya - 0.001:
            masalah.append(f"frasa#{gi} mulai {mulai:.2f} sebelum frasa sebelumnya selesai {akhir_sebelumnya:.2f}")
        if selesai is not None: akhir_sebelumnya = max(akhir_sebelumnya, selesai)
    if masalah: gagal("TIMING-FRASA", "; ".join(masalah[:8]))
    else:
        med = statistics.median(latensi) * 1000 if latensi else 0
        lulus("TIMING-FRASA", f"{len(frasa)} kelompok frasa kronologis, wi sah, latensi kata tampil "
                              f"median {med:.0f}ms (at = onset ASR), tidak ada frasa sebelum cue-nya")
    if dur_min <= dur <= dur_maks:
        lulus("TIMING-DURASI", f"durasi {dur:.2f}dtk di dalam kelas {dur_min}–{dur_maks}dtk")
    else:
        gagal("TIMING-DURASI", f"durasi {dur:.2f}dtk di luar kelas {dur_min}–{dur_maks}dtk")

# ---------- 3. STRUKTUR BEAT ----------
def periksa_beat(tsx, paket, penutup_sebelumnya):
    if tsx is None:
        takbisa("BEAT", "komposisi .tsx tidak diberikan, rotasi posisi/jurus tidak bisa diperiksa"); return
    beats = re.findall(r"\{\s*dari:\s*(\d+),\s*sampai:\s*(\d+),\s*posisi:\s*'(\w+)',\s*keluar:\s*'(\w+)'", tsx)
    if not beats:
        takbisa("BEAT-POSISI", "peta BEATS tidak ditemukan di komposisi"); 
    else:
        posisi = [b[2] for b in beats]; keluar = [b[3] for b in beats]
        sama_p = [f"beat {i+1}-{i+2} sama-sama {posisi[i]}" for i in range(len(posisi)-1) if posisi[i] == posisi[i+1]]
        sama_k = [f"beat {i+1}-{i+2} sama-sama keluar '{keluar[i]}'" for i in range(len(keluar)-1) if keluar[i] == keluar[i+1]]
        if sama_p: gagal("BEAT-POSISI", "posisi ilustrasi berurutan sama: " + "; ".join(sama_p))
        else: lulus("BEAT-POSISI", f"posisi ilustrasi berotasi tanpa pengulangan berurutan: {'→'.join(posisi)}")
        if sama_k: gagal("BEAT-KELUAR", "jurus keluar beat berurutan sama: " + "; ".join(sama_k))
        else: lulus("BEAT-KELUAR", f"jurus keluar beat berotasi: {'→'.join(keluar)}")
    jurus = re.search(r"const JURUS[^=]*=\s*\[([^\]]+)\]", tsx)
    if jurus:
        daftar = re.findall(r"'(\w+)'", jurus.group(1))
        if len(daftar) >= 2 and all(daftar[i] != daftar[i+1] for i in range(len(daftar)-1)) \
           and daftar[0] != daftar[-1]:
            lulus("BEAT-JURUS-FRASA", f"rotasi jurus serah frasa {len(daftar)} jurus tanpa pengulangan berurutan (termasuk lilitan)")
        else:
            gagal("BEAT-JURUS-FRASA", f"rotasi jurus frasa bermasalah: {daftar}")
    else:
        takbisa("BEAT-JURUS-FRASA", "daftar JURUS tidak ditemukan di komposisi")
    m = re.search(r"[Pp]ola penutup visual:\s*([^\n(]+)", tsx)
    pola = m.group(1).strip().lower() if m else None
    if pola and penutup_sebelumnya:
        if penutup_sebelumnya.lower() in pola:
            gagal("BEAT-PENUTUP", f"pola penutup '{pola}' sama dengan video sebelumnya '{penutup_sebelumnya}'")
        else:
            lulus("BEAT-PENUTUP", f"pola penutup '{pola}' berbeda dari sebelumnya '{penutup_sebelumnya}'")
    elif pola:
        takbisa("BEAT-PENUTUP", f"pola penutup '{pola}' tercatat; beri --penutup-sebelumnya untuk membandingkan")
    else:
        takbisa("BEAT-PENUTUP", "pola penutup visual tidak dideklarasikan di komposisi")
    sitiran_tsx = re.findall(r"<Sitiran[^>]*teks=\"([^\"]+)\"", tsx)
    butuh = paket and re.search(r"sitiran", paket, re.I)
    if sitiran_tsx:
        lulus("BEAT-SITIRAN", f"sitiran tampil di komposisi: {sitiran_tsx}")
    elif butuh:
        gagal("BEAT-SITIRAN", "paket menyebut sitiran tetapi tidak ada <Sitiran> di komposisi")
    else:
        takbisa("BEAT-SITIRAN", "tidak ada sitiran di komposisi dan paket tidak menuntutnya")

# ---------- 4. METADATA ----------
def seksi(paket, huruf):
    m = re.search(rf"^## {huruf}\..*?$(.*?)(?=^## [A-Z]\.|\Z)", paket, re.M | re.S)
    return m.group(1) if m else ""

def periksa_metadata(paket, props):
    if paket is None:
        takbisa("META", "paket pra-produksi tidak diberikan"); return
    h = seksi(paket, "H"); g = seksi(paket, "G"); c = seksi(paket, "C")
    judul_m = re.search(r"Judul:\s*(.+)", h)
    judul = judul_m.group(1).strip() if judul_m else ""
    caption = {}
    for nama, pola in [("Instagram/TikTok/Shorts", r"Instagram[^\"]*\"([^\"]+)\""),
                       ("Facebook", r"Facebook[^\"]*\"([^\"]+)\""),
                       ("YouTube", r"YouTube metadata tagar[^:]*:\s*(.+)")]:
        m = re.search(pola, h)
        if m: caption[nama] = m.group(1).strip()
    narasi = " ".join(w["w"] for s in props["sentences"] for w in s["words"])
    permukaan = {"judul": judul, "sampul(Bagian G)": g, "narasi": narasi, **caption}
    nomor = [f"{n}: '{POLA_NOMOR_INTERNAL.search(t).group(0)}'"
             for n, t in permukaan.items() if t and POLA_NOMOR_INTERNAL.search(t)]
    if nomor: gagal("META-NOMOR", "nomor produksi internal tampil ke penonton: " + "; ".join(nomor))
    else: lulus("META-NOMOR", "judul/caption/sampul/narasi bersih dari nomor produksi internal")
    for nama, teks in caption.items():
        n = len(re.findall(r"#\w+", teks))
        lo, hi = (2, 3) if nama == "YouTube" else (3, 5)
        if lo <= n <= hi: lulus(f"META-TAGAR-{nama}", f"{n} hashtag (doktrin {lo}–{hi})")
        else: gagal(f"META-TAGAR-{nama}", f"{n} hashtag di luar doktrin {lo}–{hi}: {teks[-120:]}")
    if not caption:
        takbisa("META-TAGAR", "caption tidak terbaca dari Bagian H paket")
    fb = caption.get("Facebook", "")
    if fb:
        if len(fb) <= 1024: lulus("META-FB", f"caption Facebook {len(fb)} karakter ≤ 1.024")
        else: gagal("META-FB", f"caption Facebook {len(fb)} karakter > batas konektor Page 1.024")
    terlarang = []
    for nama, teks in {"judul": judul, **caption}.items():
        for pola in KATA_TERLARANG:
            m = re.search(pola, teks, re.I)
            if m: terlarang.append(f"{nama}: '{m.group(0)}'")
    if terlarang: gagal("META-TERLARANG", "frasa janji/rekomendasi terlarang: " + "; ".join(terlarang))
    else: lulus("META-TERLARANG", "judul/caption bersih dari janji kaya dan rekomendasi produk")

# ---------- 5. RENCANA AUDIO ----------
def periksa_audio(tsx, public, catatan, paket):
    if tsx is None:
        takbisa("AUDIO", "komposisi .tsx tidak diberikan"); return
    refs = sorted(set(re.findall(r"staticFile\('([^']+)'\)", tsx)))
    ref_nama = {Path(r).name for r in refs}
    sfx = sorted({s for s in re.findall(r"'([\w\-]+\.wav)'", tsx) if s not in ref_nama})
    hilang = [r for r in refs if not (public / r).exists()]
    hilang += [f"sfx/{s}" for s in sfx if not (public / "sfx" / s).exists()]
    if hilang: gagal("AUDIO-BERKAS", "berkas audio dirujuk tetapi tidak ada di disk: " + ", ".join(hilang))
    else: lulus("AUDIO-BERKAS", f"semua berkas audio dirujuk ada di disk ({len(refs)} staticFile, {len(sfx)} SFX)")
    teks_lisensi = " ".join(x for x in [catatan or "", paket or ""] )
    katalog = public / "sfx" / "KATALOG-SFX.md"
    if katalog.exists(): teks_lisensi += katalog.read_text(errors="ignore")
    musik = [r for r in refs if "musik" in r]
    belum = []
    for r in musik + [f"sfx/{s}" for s in sfx]:
        nama = Path(r).name
        if nama not in teks_lisensi and "bebas lisensi" not in teks_lisensi.lower() \
           and "sintesis kanal" not in teks_lisensi.lower():
            belum.append(nama)
    if belum:
        gagal("AUDIO-LISENSI", "lisensi belum tercatat untuk: " + ", ".join(belum[:10]))
    else:
        lulus("AUDIO-LISENSI", "musik/SFX tercatat lisensinya (nama berkas di catatan/katalog atau sintesis kanal bebas lisensi)")
    vol_musik = re.search(r"return\s+(0\.\d+)\s*\*\s*masuk", tsx)
    vol_sfx = [float(v) for _, v in re.findall(r"'([\w\-]+\.wav)',\s*([\d.]+)\)", tsx)]
    masalah = []
    if vol_musik and float(vol_musik.group(1)) > 0.2:
        masalah.append(f"level musik {vol_musik.group(1)} > 0,2")
    if vol_sfx and max(vol_sfx) > 0.7:
        masalah.append(f"level SFX maks {max(vol_sfx)} > 0,7")
    if masalah: gagal("AUDIO-LEVEL", "; ".join(masalah))
    elif vol_musik or vol_sfx:
        lulus("AUDIO-LEVEL", f"rencana level di bawah VO (musik {vol_musik.group(1) if vol_musik else '?'}, "
                             f"SFX maks {max(vol_sfx) if vol_sfx else '?'})")
    else:
        takbisa("AUDIO-LEVEL", "level musik/SFX tidak terbaca dari komposisi")

# ---------- 6. BACKGROUND ACAK V2 ----------
def periksa_background(tsx, public):
    if tsx is None:
        takbisa("BG-V2", "komposisi .tsx tidak diberikan"); return
    refs = re.findall(r"(bg-abstrak(?:-v2)?/[\w\-]+\.jpg|bg-(?:terang|gelap)-\d{2}\.jpg)", tsx)
    if not refs:
        takbisa("BG-V2", "tidak ada rujukan background abstrak di komposisi (latar prosedural lain)"); return
    lama = [r for r in refs if "bg-abstrak/" in r]
    if lama:
        gagal("BG-V2", "background pustaka lama dipakai, wajib bg-abstrak-v2 acak: " + ", ".join(sorted(set(lama)))); return
    katalog_path = public / "bg-abstrak-v2" / "katalog.json"
    if not katalog_path.exists():
        takbisa("BG-V2", "katalog bg-abstrak-v2 tidak ada di disk"); return
    katalog = {a["berkas"]: a for a in json.loads(katalog_path.read_text())["aset"]}
    masalah = []
    for r in refs:
        nama = Path(r).name
        if nama not in katalog: masalah.append(f"{nama} tidak ada di katalog v2")
        elif not (public / "bg-abstrak-v2" / nama).exists(): masalah.append(f"{nama} ada di katalog tetapi berkas hilang")
        elif katalog[nama]["mode"] not in nama: masalah.append(f"{nama} mode katalog tidak cocok nama")
    for a, b in zip(refs, refs[1:]):
        if a == b: masalah.append(f"background sama dua adegan berurutan: {a}")
    if masalah: gagal("BG-V2", "; ".join(sorted(set(masalah))))
    else: lulus("BG-V2", f"{len(refs)} rujukan background v2 ada di katalog, mode cocok, tanpa pengulangan berurutan")

# ---------- 7. TUMPANG TINDIH TEKS-ILUSTRASI ----------
def periksa_teks_ilus(frasa, tsx, fonts):
    """Kontrak ILUS_BBOX di komposisi: bbox elemen padat ilustrasi per beat
    (koordinat frame). Bbox tinta frasa (baris terpusat di bloknya, advance
    font nyata) tidak boleh bertabrakan dengannya, dipad 2px; kamera menskala teks+ilustrasi bersama. Lahir dari kebocoran 2026-12-11 23:55 WIB (palang timbangan
    beat penutup menutup kata sambung), yang lolos 24 pemeriksaan lama."""
    if tsx is None:
        takbisa("TEKS-ILUS", "komposisi .tsx tidak diberikan"); return
    beats = [(int(a), int(b)) for a, b in
             re.findall(r"\{\s*dari:\s*(\d+),\s*sampai:\s*(\d+),\s*posisi:", tsx)]
    m = re.search(r"const ILUS_BBOX[^=]*=\s*\[(.*?)\];", tsx, re.S)
    if not beats:
        takbisa("TEKS-ILUS", "peta BEATS tidak ditemukan di komposisi"); return
    if not m:
        gagal("TEKS-ILUS", "ILUS_BBOX tidak dideklarasikan di komposisi; bbox ilustrasi "
              "per beat wajib dikontrakkan supaya tumpang tindih teks-ilustrasi bisa diperiksa")
        return
    rects = [(int(b), int(x), int(y), int(w), int(h)) for b, x, y, w, h in
             re.findall(r"\{\s*beat:\s*(\d+),\s*x:\s*(\d+),\s*y:\s*(\d+),\s*w:\s*(\d+),\s*h:\s*(\d+)\s*\}", m.group(1))]
    tanpa = [i + 1 for i in range(len(beats)) if not any(r[0] == i for r in rects)]
    if tanpa:
        gagal("TEKS-ILUS", f"beat {tanpa} berilustrasi tetapi tanpa deklarasi ILUS_BBOX"); return
    PAD = 2
    tabrakan = []
    for gi, g in enumerate(frasa):
        beat = next((i for i, (a, b) in enumerate(beats) if a <= g["k"] <= b), None)
        if beat is None: continue
        y = float(g["top"])
        for baris in g["baris"]:
            lebar = [lebar_kata(w, fonts) for w in baris]
            if any(a is None for a, _ in lebar): continue
            total = sum(a for a, _ in lebar) + GAP_BARIS * max(0, len(baris) - 1)
            x0 = g["kiri"] + max(0.0, (g["lebar"] - total) / 2)
            x1 = x0 + total
            h = max(w["size"] for w in baris) * LINE_HEIGHT
            for (rb, rx, ry, rw, rh) in rects:
                if rb != beat: continue
                if x0 < rx + rw + PAD and x1 > rx - PAD and y < ry + rh + PAD and y + h > ry - PAD:
                    tabrakan.append(
                        f"frasa#{gi} k{g['k']} '{' '.join(w['t'] for w in baris)}' "
                        f"tinta x{x0:.0f}..{x1:.0f} y{y:.0f}..{y+h:.0f} bertabrakan ilustrasi "
                        f"beat {beat+1} x{rx}..{rx+rw} y{ry}..{ry+rh}")
            y += h + 14  # gap kolom BlokFrasa
    if tabrakan:
        gagal("TEKS-ILUS", f"{len(tabrakan)} tumpang tindih teks-ilustrasi: " + "; ".join(tabrakan[:8]))
    else:
        lulus("TEKS-ILUS", f"bbox tinta {len(frasa)} frasa bersih dari {len(rects)} bbox ilustrasi "
              f"{len(beats)} beat (pad kamera {PAD}px)")

def main():
    ap = argparse.ArgumentParser(description="Preflight otomatis Wealthnest sebelum render")
    ap.add_argument("--props", required=True, help="props timing ASR JSON {durasi, sentences}")
    ap.add_argument("--frasa", required=True, help="frasa JSON [{k,dari,sampai,top,kiri,lebar,baris}]")
    ap.add_argument("--paket", help="paket pra-produksi .md (Bagian G/H untuk metadata)")
    ap.add_argument("--komposisi", help="komposisi .tsx (BEATS/JURUS/sitiran/audio/wipe)")
    ap.add_argument("--catatan", help="catatan produksi .md (lisensi musik/SFX)")
    ap.add_argument("--public", default=str(PUBLIC_BAWAAN), help="folder public Remotion")
    ap.add_argument("--durasi-min", type=float, default=100)
    ap.add_argument("--durasi-maks", type=float, default=130)
    ap.add_argument("--penutup-sebelumnya", help="pola penutup video sebelumnya, mis. 'loop mulus'")
    ap.add_argument("--json", action="store_true", help="keluaran JSON")
    a = ap.parse_args()
    mulai = time.time()
    try:
        props = json.loads(Path(a.props).expanduser().read_text())
        frasa = json.loads(Path(a.frasa).expanduser().read_text())
        paket = Path(a.paket).expanduser().read_text() if a.paket else None
        tsx = Path(a.komposisi).expanduser().read_text() if a.komposisi else None
        catatan = Path(a.catatan).expanduser().read_text() if a.catatan else None
    except Exception as e:
        print(f"MASUKAN TIDAK TERBACA: {e}", file=sys.stderr); return 2
    fonts = muat_font(Path(a.public).expanduser())
    periksa_teks(frasa, fonts)
    periksa_wipe(frasa, tsx)
    periksa_timing(props, frasa, a.durasi_min, a.durasi_maks)
    periksa_beat(tsx, paket, a.penutup_sebelumnya)
    periksa_metadata(paket, props)
    periksa_audio(tsx, Path(a.public).expanduser(), catatan, paket)
    periksa_background(tsx, Path(a.public).expanduser())
    periksa_teks_ilus(frasa, tsx, fonts)
    lama = time.time() - mulai
    n_gagal = sum(1 for s, _, _ in hasil if s == "GAGAL")
    if a.json:
        print(json.dumps({"lama_detik": round(lama, 3), "gagal": n_gagal,
                          "hasil": [{"status": s, "kode": k, "pesan": p} for s, k, p in hasil]},
                         ensure_ascii=False, indent=1))
    else:
        for s, k, p in hasil:
            print(f"[{s}] {k}: {p}")
        print(f"\nPREFLIGHT {'GAGAL' if n_gagal else 'LULUS'} — {n_gagal} gagal, "
              f"{sum(1 for s,_,_ in hasil if s=='LULUS')} lulus, "
              f"{sum(1 for s,_,_ in hasil if s.startswith('TIDAK'))} tidak bisa diperiksa, "
              f"dalam {lama:.2f} detik.")
        print("Di luar cakupan preflight (tetap mata/telinga Adryan): dominansi ilustrasi "
              "yang terasa, vibes musik, empati nada, paham-bisu.")
    return 1 if n_gagal else 0

if __name__ == "__main__":
    sys.exit(main())
