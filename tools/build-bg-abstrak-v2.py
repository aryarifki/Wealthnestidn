#!/usr/bin/env python3
"""Generator pustaka background abstrak Wealthnest v2 (Adryan 2026-12-11).
20 terang + 20 gelap, 1080x1920, Palet Terminal resmi, 20 motif berbeda.
Kontras pola dinaikkan dari v1 (terutama gelap wajib kelihatan), tetapi
luminansi pola dibatasi terukur: gelap L<=0.055, terang L>=0.42, sehingga
teks utama tetap >=7:1 terhadap area pola terburuk. Deterministik per seed.
Keluaran: video/public/bg-abstrak-v2/bg-{terang,gelap}-01..20.jpg + katalog.json
"""
import json, math, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1080, 1920
ROOT = os.path.join(os.path.dirname(__file__), "..", "video", "public", "bg-abstrak-v2")
os.makedirs(ROOT, exist_ok=True)

def hx(c):
    c = c.lstrip('#'); return tuple(int(c[i:i+2], 16) for i in (0, 2, 4))

def lum(rgb):
    def f(v):
        v = v / 255.0
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = rgb
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)

def cap_dark(rgb, base, cap=0.055):
    """Campur warna ke base sampai luminansi <= cap (teks terang tetap >=7:1)."""
    t = 0.0
    while t < 1.0:
        c = tuple(int(rgb[i] + (base[i] - rgb[i]) * t) for i in range(3))
        if lum(c) <= cap: return c
        t += 0.02
    return base

def floor_light(rgb, base, floor=0.42):
    t = 0.0
    while t < 1.0:
        c = tuple(int(rgb[i] + (base[i] - rgb[i]) * t) for i in range(3))
        if lum(c) >= floor: return c
        t += 0.02
    return base

PAL = {
    'terang': dict(base=hx('#F9EDE1'), text=hx('#1E1A17'),
                   raw=['#8C5000', '#166534', '#991B1B', '#E2D1C4', '#D7C2B4', '#FFDCC2', '#84746A']),
    'gelap': dict(base=hx('#141210'), text=hx('#EBE0D9'),
                  raw=['#FFB879', '#10B981', '#F43F5E', '#36302A', '#52443C', '#6B3B00', '#9F8D83']),
}
for mode, p in PAL.items():
    if mode == 'gelap':
        p['cols'] = [cap_dark(hx(c), p['base']) for c in p['raw']]
    else:
        p['cols'] = [floor_light(hx(c), p['base']) for c in p['raw']]

def layer():
    return Image.new('RGBA', (W, H), (0, 0, 0, 0))

# --- 20 motif: tiap fungsi menerima (draw, cols, rng, alpha) ---
def m_titik_grid(d, c, r, a):
    step = r.choice([64, 80, 96]); rad = r.randint(9, 15)
    for yi, y in enumerate(range(step//2, H, step)):
        for x in range(step//2, W, step):
            xx = x + (step//2 if yi % 2 else 0)
            d.ellipse([xx-rad, y-rad, xx+rad, y+rad], fill=c[yi % len(c)] + (a,))
def m_diagonal(d, c, r, a):
    step = r.choice([72, 96, 120]); wdt = r.randint(14, 26)
    for i, x in enumerate(range(-H, W+H, step)):
        d.line([x, 0, x+H, H], fill=c[i % len(c)] + (a,), width=wdt)
def m_busur(d, c, r, a):
    cx, cy = r.choice([(-80, H+80), (W+80, -80), (W//2, H+200), (-120, -120)])
    for i, rad in enumerate(range(90, 2600, 96)):
        d.ellipse([cx-rad, cy-rad, cx+rad, cy+rad], outline=c[i % len(c)] + (a,), width=30)
def m_gelombang(d, c, r, a):
    amp, wl, step = r.randint(40, 80), r.choice([420, 560, 720]), r.choice([110, 140])
    for i, y0 in enumerate(range(-60, H+step, step)):
        pts = [(x, y0 + amp*math.sin(2*math.pi*x/wl + y0/90)) for x in range(0, W+8, 8)]
        d.line(pts, fill=c[i % len(c)] + (a,), width=22)
def m_blob(d, c, r, a):
    for i in range(9):
        x, y, rad = r.randint(-150, W), r.randint(-150, H), r.randint(200, 520)
        d.ellipse([x-rad, y-rad, x+rad, y+rad], fill=c[i % len(c)] + (a-40,))
def m_batang(d, c, r, a):
    bw, gap, x = 96, 42, 56
    while x < W:
        h = r.randint(320, 980)
        d.rounded_rectangle([x, H-h, x+bw, H+40], radius=20, fill=c[r.randrange(len(c))] + (a,))
        x += bw + gap
def m_kontur(d, c, r, a):
    cx, cy = r.randint(200, 880), r.randint(300, 1600)
    for k in range(11):
        pts = []
        for ang in range(0, 361, 3):
            rad = 90 + k*105 + 48*math.sin(math.radians(ang*3) + k*1.3)
            pts.append((cx + rad*math.cos(math.radians(ang))*1.45, cy + rad*math.sin(math.radians(ang))))
        d.line(pts, fill=c[k % len(c)] + (a,), width=13)
def m_kotak(d, c, r, a):
    cell = r.choice([120, 150, 180])
    for yi, y in enumerate(range(0, H, cell)):
        for xi, x in enumerate(range(0, W, cell)):
            if (xi + yi) % 2 == 0:
                d.rectangle([x, y, x+cell, y+cell], fill=c[(xi+yi) % len(c)] + (a-30,))
def m_cincin(d, c, r, a):
    for i in range(26):
        x, y, rad = r.randint(0, W), r.randint(0, H), r.randint(50, 210)
        d.ellipse([x-rad, y-rad, x+rad, y+rad], outline=c[i % len(c)] + (a,), width=r.randint(12, 30))
def m_plus(d, c, r, a):
    for i in range(130):
        x, y, s = r.randint(30, W-30), r.randint(30, H-30), r.randint(16, 34)
        col = c[i % len(c)] + (a,)
        d.line([x-s, y, x+s, y], fill=col, width=11); d.line([x, y-s, x, y+s], fill=col, width=11)
def m_segitiga(d, c, r, a):
    for i in range(70):
        x, y, s = r.randint(0, W), r.randint(0, H), r.randint(46, 130)
        d.polygon([(x, y-s), (x-s, y+s), (x+s, y+s)], outline=c[i % len(c)] + (a,), width=12)
def m_heksagon(d, c, r, a):
    rad = r.choice([86, 108]); dx, dy = rad*1.74, rad*1.5
    row = 0; y = 0
    while y < H + rad:
        x = (dx/2 if row % 2 else 0) - rad
        while x < W + rad:
            pts = [(x + rad*math.cos(math.radians(60*k+30)), y + rad*math.sin(math.radians(60*k+30))) for k in range(6)]
            d.polygon(pts, outline=c[(row + int(x//dx)) % len(c)] + (a,), width=11)
            x += dx
        y += dy; row += 1
def m_lengkung_bebas(d, c, r, a):
    for i in range(16):
        y0 = r.randint(0, H); pts = []
        for x in range(0, W+10, 10):
            pts.append((x, y0 + 130*math.sin(x/210 + i) + 60*math.sin(x/83 + i*2)))
        d.line(pts, fill=c[i % len(c)] + (a,), width=r.randint(10, 20))
def m_cincin_putus(d, c, r, a):
    cx, cy = r.randint(200, 880), r.randint(400, 1500)
    for i, rad in enumerate(range(130, 1500, 150)):
        start = r.randint(0, 360)
        for seg in range(3):
            d.arc([cx-rad, cy-rad, cx+rad, cy+rad], start=start+seg*120, end=start+seg*120+78,
                  fill=c[i % len(c)] + (a,), width=34)
def m_arsir_silang(d, c, r, a):
    step = r.choice([84, 108])
    for i, x in enumerate(range(-H, W+H, step)):
        d.line([x, 0, x+H, H], fill=c[i % len(c)] + (a,), width=9)
        d.line([x+H, 0, x, H], fill=c[(i+2) % len(c)] + (a,), width=9)
def m_tangga(d, c, r, a):
    for i in range(7):
        y = 240 + i*240; x = r.choice([0, 200, 420])
        pts = [(x, y)]
        for s in range(5):
            pts += [(x + (s+1)*150, y - s*0), (x + (s+1)*150, y - (s+1)*64)]
        d.line(pts, fill=c[i % len(c)] + (a,), width=26, joint='curve')
def m_lingkaran_tumpang(d, c, r, a):
    for i in range(18):
        x, y, rad = r.randint(-80, W), r.randint(-80, H), r.randint(120, 340)
        d.ellipse([x-rad, y-rad, x+rad, y+rad], fill=c[i % len(c)] + (a-70,))
def m_pita_diagonal(d, c, r, a):
    for i in range(6):
        off = -500 + i*430 + r.randint(-60, 60); wdt = r.randint(90, 190)
        d.polygon([(off, H), (off+wdt, H), (off+wdt+H*0.55, 0), (off+H*0.55, 0)],
                  fill=c[i % len(c)] + (a-50,))
def m_grid_perspektif(d, c, r, a):
    horizon = r.choice([520, 700, 900])
    for i, x in enumerate(range(-W, 2*W, 130)):
        d.line([W//2 + (x-W//2)//6, horizon, x, H], fill=c[i % len(c)] + (a,), width=8)
    y = horizon; step = 26
    while y < H:
        d.line([0, y, W, y], fill=c[1] + (a,), width=8); y += step; step = int(step*1.42)
def m_percikan(d, c, r, a):
    for i in range(900):
        x, y, rad = r.randint(0, W), r.randint(0, H), r.choice([3, 4, 5, 7, 10, 14])
        d.ellipse([x-rad, y-rad, x+rad, y+rad], fill=c[i % len(c)] + (a,))

MOTIF = [
    ('titik-grid', m_titik_grid), ('garis-diagonal', m_diagonal), ('busur-konsentris', m_busur),
    ('gelombang', m_gelombang), ('blob', m_blob), ('siluet-batang', m_batang),
    ('kontur-topografi', m_kontur), ('kotak-catur', m_kotak), ('cincin', m_cincin),
    ('tanda-tambah', m_plus), ('segitiga', m_segitiga), ('heksagon', m_heksagon),
    ('lengkung-bebas', m_lengkung_bebas), ('cincin-putus', m_cincin_putus),
    ('arsir-silang', m_arsir_silang), ('tangga-step', m_tangga),
    ('lingkaran-tumpang', m_lingkaran_tumpang), ('pita-diagonal', m_pita_diagonal),
    ('grid-perspektif', m_grid_perspektif), ('percikan-titik', m_percikan),
]

def grain(img, rng_np, amount=4):
    noise = rng_np.normal(0, amount, (H, W, 1)).repeat(3, axis=2)
    return Image.fromarray(np.clip(np.asarray(img).astype(np.float32) + noise, 0, 255).astype(np.uint8))

def center_dampen(img, base):
    """Redam pola di pita tengah (wilayah teks) 32% menuju base, tepi halus."""
    arr = np.asarray(img).astype(np.float32)
    y = np.arange(H, dtype=np.float32)
    band = np.exp(-((y - H*0.46) / (H*0.30)) ** 2) * 0.32
    base_arr = np.array(base, dtype=np.float32)
    arr = arr * (1 - band[:, None, None]) + base_arr * band[:, None, None]
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

def measure(img, mode):
    arr = np.asarray(img).astype(np.float32) / 255.0
    lin = np.where(arr <= 0.04045, arr/12.92, ((arr+0.055)/1.055)**2.4)
    L = 0.2126*lin[:, :, 0] + 0.7152*lin[:, :, 1] + 0.0722*lin[:, :, 2]
    p1, p5, p50, p95, p99 = [float(np.percentile(L, q)) for q in (1, 5, 50, 95, 99)]
    baseL = lum(PAL[mode]['base']); textL = lum(PAL[mode]['text'])
    if mode == 'gelap':
        pola = (p95 + 0.05) / (baseL + 0.05)
        teks = (textL + 0.05) / (p99 + 0.05)
    else:
        pola = (baseL + 0.05) / (p5 + 0.05)
        teks = (p1 + 0.05) / (textL + 0.05)
    return dict(p1=round(p1,4), p5=round(p5,4), p50=round(p50,4), p95=round(p95,4), p99=round(p99,4),
                kontras_pola=round(pola,2), kontras_teks_terburuk=round(teks,2))

katalog = []
for mode in ('terang', 'gelap'):
    pal = PAL[mode]
    for idx, (nama, fn) in enumerate(MOTIF, 1):
        seed = 20261211 + idx*17 + (0 if mode == 'terang' else 5000)
        rng = random.Random(seed); rng_np = np.random.default_rng(seed)
        cols = pal['cols'][:]; rng.shuffle(cols)
        img = Image.new('RGB', (W, H), pal['base'])
        lay = layer(); d = ImageDraw.Draw(lay)
        fn(d, cols, rng, 235)
        if nama in ('blob', 'lingkaran-tumpang'):
            lay = lay.filter(ImageFilter.GaussianBlur(26))
        img = Image.alpha_composite(img.convert('RGBA'), lay).convert('RGB')
        img = center_dampen(img, pal['base'])
        img = grain(img, rng_np)
        berkas = f'bg-{mode}-{idx:02d}.jpg'
        img.save(os.path.join(ROOT, berkas), quality=92)
        m = measure(img, mode)
        katalog.append(dict(berkas=berkas, mode=mode, motif=nama, seed=seed,
                            warna=[pal['raw'][pal['cols'].index(c)] if c in pal['cols'] else str(c) for c in cols[:3]],
                            **m))
        print(berkas, nama, m)

with open(os.path.join(ROOT, 'katalog.json'), 'w') as f:
    json.dump(dict(versi='bg-abstrak-v2', dibuat='2026-12-11', jumlah=len(katalog), aset=katalog), f, indent=1, ensure_ascii=False)
print('SELESAI', len(katalog), '->', os.path.abspath(ROOT))
