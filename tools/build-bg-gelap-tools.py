#!/usr/bin/env python3
"""Pustaka background GELAP Wealthnest buatan tools sendiri (Adryan 2026-12-12 01:03 WIB).

Menggantikan background Google Flow: render v4 Flow 26m07 vs v3 prosedural
9m36, jadi background gelap dibuat tools sendiri demi kecepatan render.
Versi blur prosedural sebelumnya (build-bg-gelap-blur.py) dinilai jelek;
generator ini memakai medan cahaya halus: campuran gaussian anisotropik,
pita/ribbon glow, cincin, fbm kabut, tepi highlight kaca dari gradien medan,
blending aditif dalam ruang linear-ish. Tanpa grain kasar (grain memperlambat
encoder video), gradien mulus mengompres cepat.

Dimensi produksi 540x960 (setengah resolusi): background memang blur/redup,
di-upscale halus oleh komposisi ke 1080x1920. Berkas JPEG kecil, decode dan
encode per frame murah. Deterministik per seed.
Keluaran: video/public/bg-abstrak-v2/bg-gelap-01..20.jpg + entri katalog
diperbarui oleh skrip pasang terpisah (qc + katalog + Drive).
"""
import json, math, os, random, time
import numpy as np
from PIL import Image, ImageFilter

W, H = 540, 960
ROOT = os.path.join(os.path.dirname(__file__), "..", "video", "public", "bg-abstrak-v2")
STAGE = os.path.join(os.path.dirname(__file__), "..", "video", "public", "bg-gelap-tools-staging")

def hx(c):
    c = c.lstrip('#'); return np.array([int(c[i:i+2], 16) for i in (0, 2, 4)], dtype=float) / 255.0

BASE = hx('#141210')
AMBER = hx('#FFB879'); EMERALD = hx('#10B981'); CORAL = hx('#F43F5E')
CREAM = hx('#FFDCC2'); BROWN = hx('#6B3B00'); SAGE = hx('#9F8D83')
PALET = [AMBER, EMERALD, CORAL, CREAM, EMERALD, AMBER]

yy, xx = np.mgrid[0:H, 0:W].astype(float)
xn, yn = xx / W, yy / H

def gauss(cx, cy, sx, sy, rot=0.0):
    dx, dy = xn - cx, yn - cy
    if rot:
        c, s = math.cos(rot), math.sin(rot)
        dx, dy = dx * c - dy * s, dx * s + dy * c
    return np.exp(-((dx / sx) ** 2 + (dy / sy) ** 2))

def fbm(rng, octaves=(3, 6, 12, 24)):
    out = np.zeros((H, W)); amp = 1.0; tot = 0.0
    for n in octaves:
        small = rng.random((n * 2, n))
        im = Image.fromarray((small * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
        im = im.filter(ImageFilter.GaussianBlur(18))
        out += amp * (np.asarray(im, dtype=float) / 255.0); tot += amp; amp *= 0.55
    return out / tot

def add_glow(img, field, color, strength):
    return img + field[..., None] * color[None, None, :] * strength * 1.85

def rim(img, field, color, strength, width=0.012):
    """Tepi highlight kaca: pita sempit di kontur medan (level ~0.5)."""
    band = np.exp(-((field - 0.5) / width) ** 2)
    return add_glow(img, band, color, strength)

def base_canvas(rng):
    # gradasi vertikal hitam hangat + cahaya sudut sangat lembut
    g = 0.75 + 0.45 * yn
    img = BASE[None, None, :] * g[..., None]
    img = add_glow(img, gauss(rng.uniform(0, 1), rng.uniform(0, 0.4), 0.9, 0.7), BROWN, 0.05)
    return img

def calm_center(img, strength=0.22):
    """Redam pita tengah tipografi supaya ruang tengah tenang."""
    band = gauss(0.5, 0.46, 0.62, 0.30)
    return img * (1 - strength * band[..., None]) + BASE[None, None, :] * (strength * band[..., None])

def finish(img, rng):
    img = calm_center(img)
    # vignette lembut
    d = np.sqrt((xn - 0.5) ** 2 + ((yn - 0.46) * 0.62) ** 2)
    img *= (1 - 0.38 * np.clip((d - 0.45) / 0.75, 0, 1) ** 2)[..., None]
    # tone: angkat bayangan sedikit, jaga hitam hangat
    img = np.clip(img * 1.12, 0, 1) ** 0.90
    return (np.clip(img, 0, 1) * 255).astype(np.uint8)

# ---- 20 motif: tiap fungsi (img, rng) -> img float ----
def m_gumpalan(img, r):
    for i in range(7):
        f = gauss(r.uniform(-0.1, 1.1), r.uniform(-0.05, 1.05), r.uniform(0.16, 0.42), r.uniform(0.12, 0.34), r.uniform(0, 3))
        img = add_glow(img, f, PALET[i % len(PALET)], r.uniform(0.08, 0.16))
        img = rim(img, f, CREAM, 0.10)
    return img

def m_pita(img, r):
    for i in range(4):
        y0, amp, ph = r.uniform(0.05, 0.95), r.uniform(0.05, 0.16), r.uniform(0, 6)
        curve = y0 + amp * np.sin(xn * r.uniform(4, 7) + ph)
        dist = np.abs(yn - curve)
        f = np.exp(-(dist / r.uniform(0.03, 0.075)) ** 2)
        img = add_glow(img, f, PALET[i % len(PALET)], 0.15)
        img = add_glow(img, np.exp(-(dist / 0.012) ** 2), CREAM, 0.10)
    return img

def m_gelembung(img, r):
    for i in range(14):
        cx, cy, rad = r.uniform(0, 1), r.uniform(0, 1), r.uniform(0.03, 0.13)
        d = np.sqrt((xn - cx) ** 2 + ((yn - cy) * 1.78) ** 2)
        ring = np.exp(-((d - rad) / 0.006) ** 2)
        img = add_glow(img, ring, PALET[i % len(PALET)], 0.16)
        img = add_glow(img, gauss(cx - rad * 0.35, cy - rad * 0.2, rad * 0.4, rad * 0.25), CREAM, 0.10)
        img = add_glow(img, np.exp(-(d / rad) ** 2), PALET[i % len(PALET)], 0.035)
    return img

def m_aurora(img, r):
    for i in range(3):
        ph = r.uniform(0, 6)
        curtain = np.exp(-((yn - (0.16 + 0.13 * i + 0.07 * np.sin(xn * 5 + ph))) / 0.16) ** 2)
        rays = 0.65 + 0.35 * np.sin(xn * 46 + ph + 3 * np.sin(xn * 7))
        img = add_glow(img, curtain * rays, [EMERALD, AMBER, EMERALD][i], 0.12)
    return img

def m_sutra(img, r):
    folds = 0.5 + 0.5 * np.sin((xn * 0.8 + yn * 1.6) * 9 + 2.2 * np.sin(xn * 4))
    img = add_glow(img, folds ** 3 * gauss(0.3, 0.35, 0.8, 0.8), AMBER, 0.13)
    img = add_glow(img, (1 - folds) ** 3 * gauss(0.75, 0.7, 0.8, 0.8), EMERALD, 0.11)
    img = add_glow(img, np.exp(-((folds - 0.92) / 0.05) ** 2), CREAM, 0.06)
    return img

def m_kolam(img, r):
    for i in range(6):
        f = gauss(r.uniform(0, 1), r.uniform(0.55, 1.1), r.uniform(0.25, 0.55), r.uniform(0.08, 0.16))
        img = add_glow(img, f, PALET[i % len(PALET)], 0.11)
        img = rim(img, f, CREAM, 0.05, 0.02)
    return img

def m_cincin(img, r):
    cx, cy = r.choice([(0.12, 0.10), (0.88, 0.12), (0.85, 0.88)])
    d = np.sqrt((xn - cx) ** 2 + ((yn - cy) * 1.78) ** 2)
    for i, rad in enumerate([0.22, 0.38, 0.56, 0.78]):
        img = add_glow(img, np.exp(-((d - rad) / 0.028) ** 2), PALET[i % len(PALET)], 0.15)
    img = add_glow(img, gauss(cx, cy, 0.16, 0.10), AMBER, 0.12)
    return img

def m_kristal(img, r, nrng=None):
    pts = (nrng or np.random.default_rng(7)).random((26, 2)); cols = [PALET[i % len(PALET)] for i in range(26)]
    dmin = np.full((H, W), 9.0); d2 = np.full((H, W), 9.0); idx = np.zeros((H, W), int)
    for i, (px, py) in enumerate(pts):
        d = (xn - px) ** 2 + ((yn - py) * 1.4) ** 2
        upd = d < dmin; d2 = np.where(upd, dmin, np.minimum(d2, d)); idx = np.where(upd, i, idx); dmin = np.minimum(dmin, d)
    edge = np.exp(-((np.sqrt(d2) - np.sqrt(dmin)) / 0.012) ** 2)
    shade = 0.55 + 0.45 * np.sin(idx * 2.399)
    for i in range(26):
        img = add_glow(img, (idx == i) * shade * gauss(0.5, 0.5, 0.85, 0.85), cols[i], 0.10)
    img = add_glow(img, edge, CREAM, 0.08)
    return img

def m_kabut(img, r, nrng=None):
    n = fbm(nrng or np.random.default_rng(8))
    img = add_glow(img, np.clip(n - 0.42, 0, None) * 1.6, EMERALD, 0.16)
    img = add_glow(img, np.clip(0.58 - n, 0, None) * 1.4, AMBER, 0.13)
    return img

def m_tetesan(img, r):
    for i in range(9):
        cx, cy, rad = r.uniform(0.05, 0.95), r.uniform(0.05, 0.95), r.uniform(0.05, 0.16)
        d = np.sqrt((xn - cx) ** 2 + ((yn - cy) * 1.78) ** 2)
        body = np.exp(-(d / rad) ** 2)
        img = add_glow(img, body, PALET[i % len(PALET)], 0.10)
        img = rim(img, body, CREAM, 0.14)
        img = add_glow(img, gauss(cx - rad * 0.3, cy - rad * 0.18, rad * 0.22, rad * 0.14), CREAM, 0.20)
    return img

def m_pusaran(img, r):
    cx, cy = 0.5 + r.uniform(-0.15, 0.15), 0.46 + r.uniform(-0.12, 0.12)
    dx, dy = xn - cx, (yn - cy) * 1.78
    rad = np.sqrt(dx ** 2 + dy ** 2); ang = np.arctan2(dy, dx)
    spiral = 0.5 + 0.5 * np.sin(ang * 2 + rad * 14)
    img = add_glow(img, spiral ** 2 * np.exp(-(rad / 0.55) ** 2), AMBER, 0.15)
    img = add_glow(img, (1 - spiral) ** 2 * np.exp(-(rad / 0.55) ** 2), EMERALD, 0.12)
    return img

def m_lapisan(img, r):
    for i in range(5):
        cx, cy = r.uniform(0.15, 0.85), r.uniform(0.08, 0.92)
        w2, h2, rot = r.uniform(0.30, 0.52), r.uniform(0.10, 0.20), r.uniform(-0.5, 0.5)
        dx, dy = xn - cx, yn - cy
        c, s = math.cos(rot), math.sin(rot)
        u, v = dx * c - dy * s, dx * s + dy * c
        box = np.exp(-(np.maximum(np.abs(u) - w2, 0) / 0.03) ** 2) * np.exp(-(np.maximum(np.abs(v) - h2, 0) / 0.03) ** 2)
        img = add_glow(img, box, PALET[i % len(PALET)], 0.075)
        edge = np.exp(-((np.maximum(np.abs(u) / w2, np.abs(v) / h2) - 1) / 0.05) ** 2)
        img = add_glow(img, edge, CREAM, 0.07)
    return img

def m_sungai(img, r):
    ph = r.uniform(0, 6)
    curve = 0.5 + 0.26 * np.sin(yn * 5.2 + ph) + 0.08 * np.sin(yn * 11 + ph)
    dist = np.abs(xn - curve)
    img = add_glow(img, np.exp(-(dist / 0.16) ** 2), EMERALD, 0.07)
    img = add_glow(img, np.exp(-(dist / 0.055) ** 2), AMBER, 0.13)
    img = add_glow(img, np.exp(-(dist / 0.016) ** 2), CREAM, 0.08)
    return img

def m_bola_dalam(img, r):
    for i in range(11):
        cx, cy, rad = r.uniform(0, 1), r.uniform(0, 1), r.uniform(0.035, 0.11)
        d = np.sqrt((xn - cx) ** 2 + ((yn - cy) * 1.78) ** 2)
        img = add_glow(img, np.exp(-(d / rad) ** 2), PALET[i % len(PALET)], 0.13)
        img = add_glow(img, gauss(cx - rad * 0.3, cy - rad * 0.18, rad * 0.3, rad * 0.18), CREAM, 0.16)
    img = add_glow(img, gauss(0.5, -0.1, 0.8, 0.35), EMERALD, 0.08)
    return img

def m_asap(img, r, nrng=None):
    n = fbm(nrng or np.random.default_rng(9))
    for i in range(3):
        y0 = 0.25 + 0.25 * i
        band = np.exp(-((yn - y0 - 0.35 * (n - 0.5)) / 0.09) ** 2)
        img = add_glow(img, band, [AMBER, CORAL, EMERALD][i], 0.15)
    return img

def m_kubah(img, r):
    cx, cy, rad = 0.5, 1.02, r.uniform(0.62, 0.8)
    d = np.sqrt((xn - cx) ** 2 + ((yn - cy) * 1.78) ** 2)
    img = add_glow(img, np.exp(-((d - rad) / 0.02) ** 2), AMBER, 0.20)
    img = add_glow(img, np.clip(1 - d / rad, 0, None) ** 2, EMERALD, 0.10)
    img = add_glow(img, gauss(0.5, 0.86, 0.4, 0.16), AMBER, 0.10)
    return img

def m_danau(img, r):
    horizon = r.uniform(0.52, 0.62)
    water = np.clip((yn - horizon) / 0.4, 0, 1)
    streaks = (0.5 + 0.5 * np.sin(yn * 160 + 6 * np.sin(xn * 9))) ** 3
    for i, cx in enumerate([0.28, 0.55, 0.78]):
        img = add_glow(img, water * streaks * gauss(cx, 0.85, 0.10, 0.4), PALET[i % len(PALET)], 0.16)
    img = add_glow(img, np.exp(-((yn - horizon) / 0.012) ** 2), CREAM, 0.10)
    img = add_glow(img, gauss(0.7, 0.2, 0.5, 0.3), AMBER, 0.08)
    return img

def m_prisma(img, r):
    t = (xn * 0.7 + yn * 0.7)
    for i, col in enumerate([AMBER, CORAL, EMERALD, CREAM]):
        img = add_glow(img, np.exp(-((t - (0.35 + 0.22 * i)) / 0.13) ** 2), col, 0.13)
    return img

def m_bukit(img, r):
    for i in range(4):
        base_y = 0.42 + 0.15 * i
        ridge = base_y + 0.05 * np.sin(xn * (3 + i) + i * 2.1) + 0.03 * np.sin(xn * 9 + i)
        hill = 1 / (1 + np.exp(-(yn - ridge) / 0.012))
        img = img * (1 - 0.16 * hill[..., None]) + add_glow(np.zeros_like(img), hill, [SAGE, EMERALD, AMBER, BROWN][i], 0.05)
        fog = np.exp(-((yn - ridge) / 0.035) ** 2)
        img = add_glow(img, fog, [AMBER, EMERALD, CREAM, AMBER][i], 0.13)
    return img

def m_inti(img, r):
    cx, cy = r.choice([(0.22, 0.24), (0.78, 0.22), (0.8, 0.8), (0.2, 0.82)])
    d = np.sqrt((xn - cx) ** 2 + ((yn - cy) * 1.78) ** 2)
    img = add_glow(img, np.exp(-(d / 0.30) ** 2), AMBER, 0.13)
    img = add_glow(img, np.exp(-(d / 0.13) ** 2), CREAM, 0.13)
    for rad in [0.24, 0.38, 0.54]:
        img = add_glow(img, np.exp(-((d - rad) / 0.018) ** 2), EMERALD, 0.13)
    return img

MOTIF = [
    ("gumpalan-kaca-cair", m_gumpalan), ("pita-cahaya", m_pita),
    ("gelembung-kaca", m_gelembung), ("aurora-lembut", m_aurora),
    ("gelombang-sutra", m_sutra), ("kolam-warna", m_kolam),
    ("cincin-halo", m_cincin), ("kristal-cair", m_kristal),
    ("kabut-berwarna", m_kabut), ("tetesan-kaca", m_tetesan),
    ("pusaran-kaca", m_pusaran), ("lapisan-kaca", m_lapisan),
    ("sungai-cahaya", m_sungai), ("gelembung-dalam", m_bola_dalam),
    ("asap-sutra", m_asap), ("kubah-kaca", m_kubah),
    ("danau-malam", m_danau), ("prisma-lembut", m_prisma),
    ("bukit-kabut", m_bukit), ("inti-energi", m_inti),
]

def generate(out_dir=STAGE):
    os.makedirs(out_dir, exist_ok=True)
    meta = []
    t0 = time.time()
    for i, (nama, fn) in enumerate(MOTIF, 1):
        seed = 20261212 + i * 37
        rng = np.random.default_rng(seed)
        r = random.Random(seed)
        img = fn(base_canvas(r), r, rng) if fn.__code__.co_argcount > 2 else fn(base_canvas(r), r)
        # lapisan kedalaman kedua: cahaya sudut berlawanan, sangat lembut
        img = add_glow(img, gauss(r.uniform(0, 1), r.uniform(0, 1), 0.7, 0.55), PALET[i % len(PALET)], 0.05)
        arr = finish(img, r)
        path = os.path.join(out_dir, f"bg-gelap-{i:02d}.jpg")
        Image.fromarray(arr).save(path, quality=82, optimize=True, progressive=False)
        meta.append({"berkas": f"bg-gelap-{i:02d}.jpg", "motif": nama, "seed": seed,
                     "ukuran_byte": os.path.getsize(path)})
        print(f"{i:02d} {nama} {os.path.getsize(path)}B", flush=True)
    print(f"generate {len(meta)} berkas {time.time()-t0:.1f} dtk -> {out_dir}")
    return meta

if __name__ == "__main__":
    print(json.dumps(generate(), indent=1))
