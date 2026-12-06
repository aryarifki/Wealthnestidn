#!/usr/bin/env python3
"""Generator 20 latar abstrak ASLI Wealthnest (Format 1) — Palet Warna Resmi Terminal.
Tidak meniru aset referensi mana pun: semua pola digambar prosedural dari palet sendiri.
Keluaran: video/public/bg-abstrak/bg-01.jpg .. bg-20.jpg (1080x1920).
Pola sengaja rendah kontras (hanya nada lapisan permukaan) agar teks di atasnya selalu jelas.
"""
import math, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1080, 1920
OUT = os.path.join(os.path.dirname(__file__), "..", "video", "public", "bg-abstrak")
os.makedirs(OUT, exist_ok=True)
random.seed(20261206)
np.random.seed(20261206)

def hx(c):
    c = c.lstrip('#')
    return tuple(int(c[i:i+2], 16) for i in (0, 2, 4))

LIGHT = dict(base='#F9EDE1', tones=['#F3E7DB', '#EDDFD3', '#E7D8CB', '#E2D1C4'],
             accent='#FFDCC2', line='#D7C2B4')
DARK = dict(base='#141210', tones=['#1C1916', '#211D1A', '#2B2622', '#36302A'],
            accent='#6B3B00', line='#52443C')

def canvas(pal):
    return Image.new('RGB', (W, H), hx(pal['base']))

def grain(img, amount=5):
    noise = np.random.normal(0, amount, (H, W, 1)).repeat(3, axis=2)
    arr = np.clip(np.asarray(img).astype(np.float32) + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr)

def blobs(img, pal, n=7, rmin=260, rmax=620):
    layer = Image.new('RGB', (W, H), hx(pal['base']))
    d = ImageDraw.Draw(layer)
    for _ in range(n):
        x, y = random.randint(-200, W), random.randint(-200, H)
        r = random.randint(rmin, rmax)
        d.ellipse([x-r, y-r, x+r, y+r], fill=hx(random.choice(pal['tones'])))
    return layer.filter(ImageFilter.GaussianBlur(180))

def dot_grid(img, pal, step=72, r=7, tone=3, offset=False):
    d = ImageDraw.Draw(img)
    for yi, y in enumerate(range(step//2, H, step)):
        for xi, x in enumerate(range(step//2, W, step)):
            xx = x + (step//2 if offset and yi % 2 else 0)
            d.ellipse([xx-r, y-r, xx+r, y+r], fill=hx(pal['tones'][tone]))
    return img

def diag_lines(img, pal, step=64, width=10, tone=2):
    d = ImageDraw.Draw(img)
    for x in range(-H, W+H, step):
        d.line([x, 0, x+H, H], fill=hx(pal['tones'][tone]), width=width)
    return img

def arcs(img, pal, cx, cy, step=86, width=22, tones=(1, 2, 3)):
    d = ImageDraw.Draw(img)
    for i, r in enumerate(range(step, 2400, step)):
        d.ellipse([cx-r, cy-r, cx+r, cy+r], outline=hx(pal['tones'][tones[i % len(tones)]]), width=width)
    return img

def waves(img, pal, amp=46, wl=520, step=120, width=16, tone=2):
    d = ImageDraw.Draw(img)
    for y0 in range(-60, H+step, step):
        pts = [(x, y0 + amp*math.sin(2*math.pi*x/wl + y0)) for x in range(0, W+8, 8)]
        d.line(pts, fill=hx(pal['tones'][tone]), width=width)
    return img

def bars(img, pal, tone=1):
    d = ImageDraw.Draw(img)
    bw, gap, base_y = 92, 46, H
    heights = [300, 460, 380, 620, 520, 760, 660]
    x = 60
    for h in heights:
        d.rounded_rectangle([x, base_y-h, x+bw, base_y+40], radius=18, fill=hx(pal['tones'][tone]))
        x += bw + gap
    return img

def topo(img, pal, tone=2, width=9):
    d = ImageDraw.Draw(img)
    for k in range(9):
        cx, cy = 300 + k*40, 420 + k*150
        pts = []
        for a in range(0, 361, 4):
            r = 120 + k*95 + 42*math.sin(math.radians(a*3) + k)
            pts.append((cx + r*math.cos(math.radians(a))*1.6, cy + r*math.sin(math.radians(a))))
        d.line(pts, fill=hx(pal['tones'][tone]), width=width)
    return img

def grid(img, pal, step=90, width=5, tone=0):
    d = ImageDraw.Draw(img)
    for x in range(0, W+1, step):
        d.line([x, 0, x, H], fill=hx(pal['tones'][tone]), width=width)
    for y in range(0, H+1, step):
        d.line([0, y, W, y], fill=hx(pal['tones'][tone]), width=width)
    return img

def rings_bottom(img, pal):
    d = ImageDraw.Draw(img)
    for i, r in enumerate(range(120, 1500, 130)):
        d.arc([-r+W//2, H-r, W//2+r, H+r], start=180, end=360,
              fill=hx(pal['tones'][[1, 2, 3][i % 3]]), width=26)
    return img

def plus_field(img, pal, n=90, s=16, tone=3):
    d = ImageDraw.Draw(img)
    for _ in range(n):
        x, y = random.randint(30, W-30), random.randint(30, H-30)
        c = hx(pal['tones'][tone])
        d.line([x-s, y, x+s, y], fill=c, width=7)
        d.line([x, y-s, x, y+s], fill=c, width=7)
    return img

def checker_fade(img, pal, cell=135, tone=1):
    d = ImageDraw.Draw(img)
    for yi, y in enumerate(range(0, H, cell)):
        for xi, x in enumerate(range(0, W, cell)):
            if (xi + yi) % 2 == 0:
                d.rectangle([x, y, x+cell, y+cell], fill=hx(pal['tones'][tone]))
    return img.filter(ImageFilter.GaussianBlur(2))

def accent_orb(img, pal, x, y, r):
    layer = Image.new('RGB', (W, H), (0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse([x-r, y-r, x+r, y+r], fill=(60, 60, 60))
    layer = layer.filter(ImageFilter.GaussianBlur(120))
    base = np.asarray(img).astype(np.int16)
    glow = np.asarray(layer).astype(np.int16)[:, :, :1] / 255.0
    acc = np.array(hx(pal['accent']), dtype=np.int16)
    out = np.clip(base + glow * (acc - base) * 0.55, 0, 255).astype(np.uint8)
    return Image.fromarray(out)

def vignette(img, strength=0.16):
    y, x = np.mgrid[0:H, 0:W]
    cx, cy = W/2, H/2
    dist = np.sqrt(((x-cx)/(W*0.72))**2 + ((y-cy)/(H*0.72))**2)
    mask = np.clip(1 - strength*np.clip(dist-0.55, 0, None)**2 * 2.2, 0.82, 1.0)
    arr = np.asarray(img).astype(np.float32) * mask[:, :, None]
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

L, D = LIGHT, DARK
jobs = [
    ('bg-01', L, lambda im: grain(dot_grid(im, L))),
    ('bg-02', L, lambda im: grain(diag_lines(im, L))),
    ('bg-03', L, lambda im: grain(arcs(im, L, -60, H+60))),
    ('bg-04', L, lambda im: grain(waves(im, L))),
    ('bg-05', L, lambda im: accent_orb(grain(blobs(im, L)), L, 830, 300, 300)),
    ('bg-06', L, lambda im: grain(bars(im, L))),
    ('bg-07', L, lambda im: grain(arcs(im, L, W+80, -80))),
    ('bg-08', L, lambda im: grain(topo(im, L))),
    ('bg-09', L, lambda im: grain(checker_fade(im, L))),
    ('bg-10', L, lambda im: grain(rings_bottom(im, L))),
    ('bg-11', D, lambda im: vignette(grain(dot_grid(im, D, tone=2)))),
    ('bg-12', D, lambda im: vignette(grain(diag_lines(im, D, tone=1)))),
    ('bg-13', D, lambda im: vignette(grain(arcs(im, D, W+80, -80, tones=(0, 1, 2))))),
    ('bg-14', D, lambda im: vignette(grain(waves(im, D, tone=1)))),
    ('bg-15', D, lambda im: vignette(accent_orb(grain(blobs(im, D)), D, 250, 320, 300))),
    ('bg-16', D, lambda im: vignette(grain(bars(im, D, tone=0)))),
    ('bg-17', D, lambda im: vignette(grain(arcs(im, D, -60, H+60, tones=(0, 1, 2))))),
    ('bg-18', D, lambda im: vignette(grain(topo(im, D, tone=1)))),
    ('bg-19', D, lambda im: vignette(grain(grid(im, D)))),
    ('bg-20', D, lambda im: vignette(grain(plus_field(im, D, tone=2)))),
]
for name, pal, fn in jobs:
    img = fn(canvas(pal))
    path = os.path.join(OUT, name + '.jpg')
    img.save(path, quality=90)
    print(name, os.path.getsize(path)//1024, 'KB')
print('SELESAI ->', os.path.abspath(OUT))
