# Skill Gemini "wealthnestidn" — Paket Pra-Produksi

Pra-produksi Wealthnest (ide → paket produksi: naskah, storyboard, paket
terbit) dikerjakan dengan bantuan **Gemini web/app** memakai skill kustom
bernama `wealthnestidn`. Folder ini memuat paket skill persis seperti yang
terpasang, supaya siapa pun bisa memasang ulang skill yang sama:

```
gemini-skill/
└─ wealthnestidn/
   ├─ SKILL.md          instruksi inti skill
   └─ references/       template paket produksi, salinan BRAND, salinan KIT,
                        salinan dua skill pengatur, bank konten, dan
                        contoh paket terbit + storyboard video #12 dan #13
```

## Cara memasang (Gemini web/app, akun pribadi)

1. Buka Gemini → **Customize → Skills → Create manually**.
   (Gem untuk akun pribadi sudah dialihkan menjadi Skills sejak
   17 November 2026; wadah yang benar adalah Skill, bukan Gem.)
2. Buat skill bernama `wealthnestidn`.
3. Isi instruksi skill dengan isi `wealthnestidn/SKILL.md` di folder ini.
4. Unggah seluruh berkas di `wealthnestidn/references/` sebagai berkas
   pendukung skill (total paket jauh di bawah batas 100 MB).
5. Panggil skill di percakapan dengan `/wealthnestidn`, lalu minta paket
   produksi seperti biasa (topik/format mengikuti aturan di bawah).

Tidak ada kredensial apa pun di dalam paket ini; yang dibutuhkan hanya
akun Gemini milikmu sendiri.

## Kedudukan paket ini

- Skill ini hanya mengatur **pra-produksi** (naskah, audit naskah, paket).
  Produksi (VO, komposisi, render, QC, sampul, terbit) mengikuti
  `BRAND.md` + `video/KIT.md` di repo ini secara langsung.
- Berkas `references/03-BRAND-wealthnest.md` dan
  `references/04-KIT-produksi-video.md` adalah **salinan** dari
  `BRAND.md` dan `video/KIT.md` di akar repo. Bila aturan di repo berubah,
  salinan di paket ini wajib disegarkan, kalau tidak skill Gemini akan
  bekerja dengan aturan lama.
- Bila skill dan `BRAND.md` repo bertentangan, `BRAND.md` repo yang menang.
