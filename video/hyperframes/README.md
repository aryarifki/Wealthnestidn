# HyperFrames — lapisan efek

HyperFrames (HeyGen, open source Apache-2.0, npm `hyperframes`) merender
komposisi HTML/CSS/animasi menjadi MP4 lewat Chrome headless + FFmpeg.
Di pipeline Wealthnest ia BUKAN editor utama — ia lapisan efek:
efek 3D, liquid glass, dan transisi shader yang sulit/tidak praktis
ditulis di Remotion.

## Pola integrasi dengan Remotion

1. Tulis komposisi efek sebagai folder berisi `index.html`
   (contoh: `hook-intro/` di folder ini — kartu liquid glass dengan
   kemiringan 3D untuk 3 detik pembuka Shorts).
2. Render komposisi menjadi klip MP4 mandiri dengan CLI HyperFrames.
3. Salin klip ke `../public/` (mis. `public/fx-hook.mp4`) dan isi prop
   `fxClip` pada komposisi Remotion `Short`. Remotion menempelnya sebagai
   lapisan latar lewat `OffthreadVideo` (di balik overlay emerald),
   sementara teks, caption, dan audio tetap diatur Remotion.

Kontrak komposisi (sesuai dokumentasi HyperFrames):

- Elemen akar membawa `data-composition-id`, `data-width`, `data-height`,
  `data-start`, `data-duration`.
- Animasi digerakkan SATU timeline GSAP yang dijeda (`paused: true`) dan
  didaftarkan ke `window.__timelines["<composition-id>"]`.
- Deterministik: tanpa `Date.now()` / `Math.random()` tanpa seed.

## Perintah

```bash
cd ~/workspace/wealthnest-tools/video
npx hyperframes doctor                       # cek Node 22+ & FFmpeg
npx hyperframes telemetry disable            # matikan telemetri (sekali saja)
npx hyperframes preview hyperframes/hook-intro   # pratinjau di browser
npx hyperframes render hyperframes/hook-intro    # render ke MP4
```

Paket `hyperframes` dipin ke 0.9.70 di `../package.json` (versi yang
terdokumentasi teruji; proyek ini bergerak cepat, naikkan versi dengan sadar).

Prasyarat render: Node.js 22+, FFmpeg, dan Chrome headless (diunduh
Puppeteer saat render pertama). Di VM ini Node v24 dan FFmpeg 8.1 tersedia.

**Khusus VM ini — resep render yang terbukti jalan (4 Des 2026):**
render sempat gagal tiga kali sebelum berhasil; ketiganya batas nyata VM,
bukan komposisi:

1. `/tmp` adalah tmpfs 512 MB → render ditolak ("Low disk space at /tmp").
2. `~/.cache` group-writable → HyperFrames menolak memasang Chrome di sana,
   dan `HYPERFRAMES_CACHE_DIR` di bawah `$HOME` ikut ditolak karena direktori
   induknya group-writable juga.
3. Chrome headless tidak mewarisi proxy egress → GSAP dari CDN gagal dimuat
   (`ERR_TUNNEL_CONNECTION_FAILED`). Solusinya GSAP di-vendor lokal:
   `hook-intro/gsap.min.js` (sudah termasuk di repo ini).

Resep yang berhasil — cache dan TMPDIR di `/var/tmp` (disk overlay, induk
tidak group-writable, ±7 GB bebas):

```bash
mkdir -p /var/tmp/hf-cache /var/tmp/hf-tmp && chmod 700 /var/tmp/hf-cache
export HYPERFRAMES_CACHE_DIR=/var/tmp/hf-cache TMPDIR=/var/tmp/hf-tmp
npx hyperframes browser ensure     # unduh Chrome ~283 MB, sekali saja
npx hyperframes lint hyperframes/hook-intro
npx hyperframes render hyperframes/hook-intro   # 3 detik ≈ 30 detik render
```

Hasil render masuk ke `hyperframes/hook-intro/renders/` (tidak di-commit).
Salin ke `../public/fx-hook.mp4` untuk dipakai prop `fxClip` Remotion.
