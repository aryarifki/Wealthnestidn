#!/usr/bin/env python3
"""QC background gelap Flow Wealthnest: dimensi + kontras teks terburuk.
Teks utama #EBE0D9 wajib >=7:1 terhadap area pola terterang (persentil
luminansi tinggi pada pita tengah + seluruh frame). Keluar nonzero bila gagal.
Pakai: python3 tools/qc-bg-flow.py <folder> [pola glob]"""
import sys, glob, os
import numpy as np
from PIL import Image

def lum(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]

TEXT_L = float(lum(np.array([[[0xEB, 0xE0, 0xD9]]], dtype=float))[0, 0])

def contrast(l1, l2):
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)

def check(path):
    im = Image.open(path).convert('RGB')
    w, h = im.size
    a = np.asarray(im.resize((270, 480)), dtype=float)
    L = lum(a)
    center = L[120:360, 30:240]          # pita tengah tipografi
    worst_center = float(np.percentile(center, 99))
    worst_all = float(np.percentile(L, 99.5))
    median = float(np.median(L))
    return dict(file=os.path.basename(path), w=w, h=h,
                ratio=w / h, median_l=round(median, 4),
                kontras_teks_tengah=round(contrast(TEXT_L, worst_center), 2),
                kontras_teks_frame=round(contrast(TEXT_L, worst_all), 2))

if __name__ == '__main__':
    folder = sys.argv[1]
    pat = sys.argv[2] if len(sys.argv) > 2 else 'bg-gelap-*.jpg'
    files = sorted(glob.glob(os.path.join(folder, pat)))
    gagal = 0
    for f in files:
        r = check(f)
        ok = r['kontras_teks_tengah'] >= 7.0 and 0.5 < r['ratio'] < 0.62
        gagal += 0 if ok else 1
        print(('LULUS' if ok else 'GAGAL'), r)
    print(f"{len(files)} berkas, {gagal} gagal")
    sys.exit(1 if gagal or not files else 0)
