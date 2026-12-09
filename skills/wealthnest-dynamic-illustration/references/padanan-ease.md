# Padanan Ease: GSAP kanonik → fungsi Remotion

Ekstraksi batch-2 (2026-12-08) dari `gsap-skills` (resmi GreenSock, MIT,
Copyright GreenSock) — hanya **definisi angka keluarga ease** dan **pola
distribusi stagger** dari `skills/gsap-core/SKILL.md`. Runtime GSAP
(tween hidup, timeline, ScrollTrigger) TIDAK diambil: gerak kita fungsi
murni dari `useCurrentFrame()`; tabel ini memberi nama dan rumus baku
pada kurva yang selama ini ditulis ad-hoc di katalog, supaya storyboard
dan katalog menyebut kurva yang sama dengan nama yang sama.

## 1. Keluarga power (polinomial)

GSAP: power1 = kuadratik (derajat 2), power2 = kubik (3), power3 =
kuartik (4), power4 = kuintik (5). `t` adalah progres ternormalisasi
0..1. Bentuk `.out` adalah bawaan GSAP bila varian tidak disebut.

| Ease GSAP | Rumus `.in` | Rumus `.out` | Rumus `.inOut` | Padanan Remotion |
|---|---|---|---|---|
| power1 | t² | 1 − (1−t)² | t<½ ? 2t² : 1 − (−2t+2)²/2 | `Easing.quad` |
| power2 | t³ | 1 − (1−t)³ | t<½ ? 4t³ : 1 − (−2t+2)³/2 | `Easing.cubic` |
| power3 | t⁴ | 1 − (1−t)⁴ | t<½ ? 8t⁴ : 1 − (−2t+2)⁴/2 | `Easing.poly(4)` |
| power4 | t⁵ | 1 − (1−t)⁵ | t<½ ? 16t⁵ : 1 − (−2t+2)⁵/2 | `Easing.poly(5)` |

Pemakaian: `interpolate(frame, [f0, f1], [a, b], {easing: Easing.out(Easing.cubic)})`
untuk power2.out, `Easing.in(...)` untuk `.in`, `Easing.inOut(...)` untuk
`.inOut`. Catatan silang katalog: penghitung A5/C2 memakai power3.out
(quartic, `quartikKeluar` di kit) — kini namanya baku.

## 2. back (overshoot terparameter)

Parameter `s` = besar overshoot; bawaan GSAP s = 1,70158.

- `back.out(s)`: f(t) = 1 + (s+1)·(t−1)³ + s·(t−1)²
- `back.in(s)`: f(t) = (s+1)·t³ − s·t²
- `back.inOut(s)`: dengan s′ = s × 1,525 —
  t<½ ? ((2t)² · ((s′+1)·2t − s′)) / 2 : ((2t−2)² · ((s′+1)·(2t−2) + s′) + 2) / 2

Di Remotion tulis sebagai fungsi murni sendiri (kit: pola `pegasCos`
adalah sepupunya, bukan padanannya — pegas cos adalah osilator teredam,
back adalah polinomial satu lengkung). Nilai s yang hidup di katalog
kita: 1,1 (B1 lesatan), 1,3 (A6 berputar), 1,6 (B4 morph), 2,5 (A2
panah), 2,6 (A1/C2 stagger blok). Kalibrasi populasi
(`kalibrasi-gerak.md` §4) tetap mengikat frekuensi pakainya: overshoot
itu langka dan terlambat, berapa pun enaknya rumus ini ditulis.

## 3. elastic (osilasi teredam terparameter)

`elastic.out(amplitudo a, periode p)` — bawaan GSAP `elastic.out(1, 0.3)`:

```
bila a < 1: a = 1 dan s = p/4
bila a ≥ 1: s = (p / 2π) · asin(1/a)
f(t) = a · 2^(−10t) · sin((t − s) · 2π/p) + 1      (0 < t < 1; f(0)=0, f(1)=1)
```

Padanan konsep di kit: `pegasCos(t, a, b) = 1 − e^(−a·t)·cos(b·t)` —
bentuk osilasi teredam yang sama keluarganya; elastic memakai
peluruhan basis-2 dan sinus berfase s. Pakai elastic bila storyboard
menyebut periode osilasi secara eksplisit (mis. "bergetar 3 kali dalam
0,9 dtk" → p = 0,3); pakai pegasCos untuk pendaratan pegas katalog
(#008/#002) yang resepnya memang cos.

## 4. Pola distribusi stagger `from`

GSAP menggeser awal tiap item menurut jaraknya dari titik asal pola.
`jeda` = jeda antar langkah (detik/frame — di Remotion: frame). Untuk
item ke-i dari n item, penundaan awalnya:

| `from` | Penundaan item ke-i | Watak |
|---|---|---|
| `"start"` | jeda × i | gelombang menyapu dari awal (stagger katalog selama ini) |
| `"end"` | jeda × (n−1−i) | menyapu dari akhir |
| `"center"` | jeda × \|i − (n−1)/2\| | mekar dari tengah ke luar; dua item tengah mulai bersamaan |
| `"edges"` | jeda × min(i, n−1−i) | menutup dari kedua tepi ke tengah |
| `"random"` | jeda × urutan acak tetap | di Remotion WAJIB acak deterministik dari nomor frame/hash (`hashTetap` di kit), tidak pernah `Math.random()` |

Pemakaian yang disarankan di rumah kita: tumpukan C2 yang klaimnya
"menyebar dari inti" memakai `from: "center"`; daftar yang ditutup dari
dua sisi (perbandingan yang mengerucut) memakai `from: "edges"`.
Kalibrasi jedanya tetap dari `kalibrasi-gerak.md` §3 (saudara kecil
1–3 f; kata utuh 2–5 f; blok besar ±0,12 dtk).

## 5. Kurva kustom sebagai path ternormalisasi

GSAP CustomEase merepresentasikan kurva bebas sebagai path SVG
ternormalisasi (koordinat 0..1). Format itu kita adopsi sebagai **format
pin kurva kustom di katalog**: bila sebuah primitif butuh kurva yang
tidak bernama di tabel ini, pin path-nya di entri katalog (bukan
deskripsi verbal), dan implementasikan di Remotion dengan
`Easing.bezier(...)` bila kubik cukup, atau evaluasi path-nya sebagai
fungsi murni t → nilai.
