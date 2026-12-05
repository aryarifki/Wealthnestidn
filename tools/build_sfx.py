#!/usr/bin/env python3
"""Pembangkit efek suara Wealthnest IDN: semua efek disintesis program (numpy),
bebas lisensi, disimpan sebagai WAV 44.1kHz di video/public/sfx/."""
import numpy as np
from pathlib import Path
import wave

SR = 44100
OUT = Path(__file__).resolve().parent.parent / "video" / "public" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def save(name, x, peak=0.85):
    x = np.asarray(x, dtype=np.float64)
    m = np.max(np.abs(x)) or 1.0
    x = x / m * peak
    pcm = (x * 32767).astype(np.int16)
    with wave.open(str(OUT / name), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f"{name}: {len(x)/SR:.2f}s")


def t(dur):
    return np.arange(int(SR * dur)) / SR


def env_ad(n, attack=0.01, decay_tau=0.08):
    tt = np.arange(n) / SR
    return (1 - np.exp(-tt / max(attack, 1e-4))) * np.exp(-tt / decay_tau)


def sweep_noise(dur, f0, f1, swell=0.5):
    """Noise dengan pusat spektrum menyapu f0->f1 (whoosh)."""
    n = int(SR * dur)
    noise = rng.standard_normal(n)
    block = 1024
    out = np.zeros(n)
    freqs = np.fft.rfftfreq(block, 1 / SR)
    for i in range(0, n - block, block // 2):
        tt = i / n
        fc = f0 * (f1 / f0) ** tt
        spec = np.fft.rfft(noise[i:i + block] * np.hanning(block))
        g = np.exp(-0.5 * ((freqs - fc) / (fc * 0.6 + 60)) ** 2)
        out[i:i + block] += np.fft.irfft(spec * g, block)
    tt = np.arange(n) / SR
    env = np.sin(np.pi * tt / dur) ** swell
    return out * env


def tone(freq, dur, tau=0.15, harmonics=(1.0,)):
    tt = t(dur)
    x = np.zeros_like(tt)
    for i, h in enumerate(harmonics):
        x += h * np.sin(2 * np.pi * freq * (i + 1) * tt) * np.exp(-tt / (tau / (i + 1)))
    return x


# 1. Whoosh untuk transisi Sapuan Amber
save("whoosh.wav", sweep_noise(0.45, 500, 2600))
# 2. Whoosh lembut untuk Usapan Bulu
save("whoosh-bulu.wav", sweep_noise(0.65, 350, 1300, swell=0.8), peak=0.7)
# 3. Pop untuk banner dan teks
tt = t(0.13)
f = 480 * np.exp(-tt / 0.045) + 130
ph = np.cumsum(f) / SR
save("pop.wav", np.sin(2 * np.pi * ph) * env_ad(len(tt), 0.004, 0.045))
# 4. Ding untuk sorotan dan angka
save("ding.wav", tone(1318, 0.9, tau=0.35, harmonics=(1.0, 0.45, 0.2)))
# 5. Koin untuk momen uang
n1, n2 = int(SR * 0.07), int(SR * 0.32)
coin = np.concatenate([
    np.sign(np.sin(2 * np.pi * 988 * t(0.07))) * np.linspace(1, 0.7, n1),
    np.sign(np.sin(2 * np.pi * 1319 * t(0.32))) * np.exp(-t(0.32) / 0.12),
])
save("koin.wav", coin * 0.5)
# 6. Klik untuk tombol CTA
tt = t(0.06)
save("klik.wav", (np.sin(2 * np.pi * 1750 * tt) + 0.6 * rng.standard_normal(len(tt))) * env_ad(len(tt), 0.002, 0.014))
# 7. Geser kertas untuk Geser Papan
save("geser-kertas.wav", sweep_noise(0.3, 900, 1500, swell=0.35), peak=0.6)
# 8. Naik: arpeggio positif untuk data baik
x = np.zeros(int(SR * 0.55))
for i, fq in enumerate([659, 784, 988, 1318]):
    s = int(i * SR * 0.07)
    seg = tone(fq, 0.34, tau=0.16, harmonics=(1.0, 0.3))
    x[s:s + len(seg)] += seg
save("naik.wav", x)
# 9. Turun: glisando turun untuk data buruk
tt = t(0.5)
f = 620 * np.exp(-tt / 0.28) + 150
ph = np.cumsum(f) / SR
save("turun.wav", np.sin(2 * np.pi * ph) * env_ad(len(tt), 0.008, 0.22))
# 10. Lonceng notifikasi untuk CTA follow
x = np.zeros(int(SR * 1.0))
for s0 in (0, int(SR * 0.18)):
    seg = tone(1568, 0.6, tau=0.22, harmonics=(1.0, 0.4))
    x[s0:s0 + len(seg)] += seg * 0.8
save("lonceng.wav", x)

# 11. Musik latar: pad akor tenang + petik pentatonik, 16 detik, bisa di-loop.
chords = [
    [110.0, 164.8, 196.0, 261.6],   # Am7
    [87.3, 130.8, 164.8, 220.0],    # Fmaj7
    [130.8, 196.0, 246.9, 329.6],   # Cmaj7
    [98.0, 146.8, 174.6, 246.9],    # G
]
seg_dur = 4.0
music = np.zeros(int(SR * seg_dur * 4))
for ci, chord in enumerate(chords):
    s0 = int(ci * seg_dur * SR)
    tt = t(seg_dur)
    pad = np.zeros_like(tt)
    for fq in chord:
        pad += np.sin(2 * np.pi * fq * tt) + 0.35 * np.sin(2 * np.pi * fq * 2 * tt)
    a = np.minimum(1, tt / 0.9) * np.minimum(1, (seg_dur - tt) / 0.9)
    music[s0:s0 + len(tt)] += pad * a * 0.16
penta = [440.0, 523.25, 587.33, 659.25, 783.99, 880.0]
idx = 2
for beat in range(32):
    if beat % 2 == 0 or rng.random() < 0.3:
        idx = int(np.clip(idx + rng.integers(-2, 3), 0, len(penta) - 1))
        s0 = int(beat * 0.5 * SR)
        seg = tone(penta[idx], 0.5, tau=0.18, harmonics=(1.0, 0.25))
        music[s0:s0 + len(seg)] += seg * 0.20
fade = int(SR * 0.4)
music[:fade] *= np.linspace(0, 1, fade)
music[-fade:] *= np.linspace(1, 0, fade)
save("musik-latar.wav", music, peak=0.5)

# 12. Tik koin menghitung: rentetan tik metalik makin cepat + desis uang kertas
#    lembut di bawahnya, untuk penghitung angka (Format 2: $15 JUTA, 160 JUTA).
#    Durasi ±1,2 dtk; dipasang membentang selama angka menghitung, diakhiri ding.
def koin_tik(dur=0.05):
    tt = t(dur)
    x = (np.sin(2 * np.pi * 2350 * tt) + 0.6 * np.sin(2 * np.pi * 3550 * tt)) * np.exp(-tt / 0.011)
    return x


tik = np.zeros(int(SR * 1.2))
waktu_tik = 0.02
jarak = 0.115
while waktu_tik < 1.08:
    s0 = int(waktu_tik * SR)
    seg = koin_tik()
    tik[s0:s0 + len(seg)] += seg * (0.55 + 0.45 * (waktu_tik / 1.08))
    waktu_tik += jarak
    jarak = max(0.038, jarak * 0.90)
s0 = int(1.10 * SR)
seg = koin_tik(0.09)
tik[s0:s0 + len(seg)] += seg * 1.15
desis = sweep_noise(1.2, 3200, 1700, swell=0.4) * 0.16
tik = tik * 0.8 + desis[:len(tik)]
save("tik-koin.wav", tik, peak=0.8)
print("selesai")
