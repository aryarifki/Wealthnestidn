import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Loop, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import { Banner, SocialStrip } from './StyleLab';
import props from './props6cap.json';

// Video #6 — PPGL: Saham Bonus dan Jebakan Mental Accounting (Format 1).
// Produksi HIBRIDA SELEKTIF (aturan gerak dinamis Adryan 2026-12-05):
// - ppgl-s1-anim.mp4 DITOLAK oleh aturan keputusan produksi ini: ekstraksi
//   frame menunjukkan gugus cahaya papan ticker membentuk angka yang TERBACA
//   ("..443" pada 3,5 dtk, "..647" dan ".799" pada 4,5 dtk) — Veo tidak boleh
//   menghasilkan teks/angka/data. Adegan 1 memakai panel DIAM ppgl-s1.jpg
//   TANPA gerak kamera; seluruh gerak dibawa lapisan Remotion.
// - ppgl-s5-anim.mp4 LOLOS (layar-layarnya blok UI abstrak, tidak ada angka
//   terbaca) dan dipakai sebagai panggung animasi adegan 5.
// Panel lain (s2, s3, s4, sdet, s6) diam tanpa gerak kamera program.
// Maskot memakai set RESMI 2D (maskot2d-*) — debut di video terbit.
// SATU trek narasi utuh (narasi-ppgl-full.wav, Orus ekspresif, 124,45 dtk);
// kalimat CTA adalah ekor render yang sama. Semua timing dari ASR final
// (props6cap.json: teks caption dari naskah, timing dari ASR ter-align).
// Caption SISTEM BARU: potongan 2–3 kata, kata aktif = tinta di pil amber,
// kata lain putih solid + halo tinta (TANPA stroke hollow), Baloo ±47px,
// pusat vertikal 72%, potongan keras. Semua teks/elemen esensial di dalam
// Zona Aman: kotak isi x 90..990, tidak ada yang esensial di bawah y 1530.

const INK = '#173F35';
const AMBER = '#F5A623';
const RED = '#E5484D';
const GREEN = '#1FA84A';
const SAGE = '#DCE8DC';
const PAPER = '#F7F5EF';
const EMERALD = '#05231B';
const EMERALD2 = '#0B3D2E';
const GOLD = '#E3B341';
const CREAM = '#F5EFE0';
const FPS = 30;
export const SHORT6_FRAMES = 3761; // 124,45 dtk narasi + 0,9 ekor = 125,37 dtk
const S = (sec: number) => Math.round(sec * FPS);
const EASE = Easing.bezier(0.45, 0, 0.2, 1);
const fmtID = (n: number) => n.toLocaleString('id-ID');

// Batas kalimat (detik, dari props6.json)
const T = {
  s2: 8.46, s3: 15.04, s4: 22.48, s5: 27.66, s6: 31.78, s7: 35.64, s8: 41.66,
  s9: 44.46, s10: 54.06, s11: 62.36, s12: 66.38, s13: 70.3, s14: 75.06,
  s15: 81.56, s16: 84.68, s17: 90.72, s18: 99.18, s19: 101.64, s20: 108.42,
  s21: 112.86, s22: 116.46, cta: 121.86,
};

// Deret harga terverifikasi (SMtracker): penutupan 24 Nov – 4 Des 2026.
const TUTUP = [252, 228, 206, 186, 168, 152, 137, 124, 114];
const TANGGAL = ['24/11', '25/11', '26/11', '27/11', '30/11', '1/12', '2/12', '3/12', '4/12'];

// ---------- Primitif bersama (pola Short4) ----------

const PanelVeo: React.FC<{ src: string; bg?: string }> = ({ src, bg = SAGE }) => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: bg }}>
    <Loop durationInFrames={238}>
      <OffthreadVideo src={staticFile(src)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </Loop>
  </AbsoluteFill>
);

// Panggung DIAM: panel Flow sebagai gambar diam full-bleed, TANPA gerak
// kamera program sama sekali (aturan gerak dinamis).
const PanelDiam: React.FC<{ src: string; bg?: string }> = ({ src, bg = SAGE }) => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: bg }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </AbsoluteFill>
);

const MaskotHidup: React.FC<{ src: string; width: number; style?: React.CSSProperties; delay?: number; outAt?: number }> = ({ src, width, style, delay = 0, outAt }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - delay, fps: FPS, config: { damping: 14, stiffness: 110 } });
  const keluar = outAt === undefined ? 0 : interpolate(frame, [outAt, outAt + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const bob = Math.sin((frame - delay) / 16) * 9;
  const tilt = Math.sin((frame - delay) / 34) * 1.6;
  return (
    <div style={{ position: 'absolute', opacity: masuk * (1 - keluar), ...style }}>
      <Img src={staticFile(src)} style={{ width, transform: `translateY(${(1 - masuk) * 190 + bob + keluar * 150}px) rotate(${tilt}deg) scale(${0.75 + masuk * 0.25})` }} />
    </div>
  );
};

const Muncul: React.FC<{ children: React.ReactNode; delay?: number; style?: React.CSSProperties }> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - delay, fps: FPS, config: { damping: 12, stiffness: 200 } });
  return <div style={{ transform: `scale(${pop})`, opacity: pop, ...style }}>{children}</div>;
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.9 }) => (
  <Sequence from={S(at)} durationInFrames={FPS * 2}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);

const LogoHitam: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 40 }}>
    <Img src={staticFile('logo-mark-black.png')} style={{ width: 108, height: 108 }} />
  </div>
);

const LogoPutih: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 40 }}>
    <Img src={staticFile('logo-mark-white.png')} style={{ width: 108, height: 108 }} />
  </div>
);

// Transisi penutup-potong (pola Short4): potongan tepat saat tertutup penuh.
const TutupPotong: React.FC<{ kind: 'amber' | 'bulu' | 'papan' }> = ({ kind }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 9, 18], [-115, 0, 115], { easing: EASE });
  if (kind === 'papan') {
    return (
      <div style={{ position: 'absolute', top: 90, bottom: 90, width: '112%', left: `${x}%`, backgroundColor: '#FFFFFF', borderRadius: 28, border: `6px solid ${INK}`, boxShadow: '0 24px 60px rgba(23,63,53,0.35)' }}>
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18 }}>
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: INK }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: GREEN }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: RED }} />
        </div>
      </div>
    );
  }
  return (
    <>
      <div style={{ position: 'absolute', top: -80, bottom: -80, width: '118%', left: `${x}%`, backgroundColor: kind === 'amber' ? AMBER : SAGE, transform: 'rotate(2deg)', boxShadow: '0 0 70px rgba(23,63,53,0.35)' }} />
      {kind === 'bulu' && (
        <svg style={{ position: 'absolute', top: '16%', left: `calc(${x + 90}% )`, transform: 'rotate(24deg)' }} width="340" height="760" viewBox="0 0 340 760">
          <path d="M170 10 C 300 160, 320 420, 170 750 C 20 420, 40 160, 170 10 Z" fill="#B5762E" />
          <path d="M170 60 L170 700" stroke="#8A5A20" strokeWidth="10" />
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M170 ${130 + i * 66} q ${i % 2 ? 66 : -66} 26 ${i % 2 ? 118 : -118} 8`} stroke="#8A5A20" strokeWidth="7" fill="none" />
          ))}
        </svg>
      )}
    </>
  );
};

// ---------- Caption SISTEM BARU: potongan 2–3 kata ----------

type KataASR = { text: string; start: number; end: number; cap: number };
type Kalimat = { text: string; start: number; end: number };

const ukuranPotongan = (n: number): number[] => {
  const s: number[] = [];
  let r = n;
  while (r > 0) {
    if (r === 4) { s.push(2, 2); r = 0; }
    else if (r <= 3) { s.push(r); r = 0; }
    else { s.push(3); r -= 3; }
  }
  return s;
};

type Potongan = { kalimat: number; kata: { tampil: string; mulai: number }[] };
const POTONGAN: Potongan[] = (() => {
  const words = props.words as KataASR[];
  const sentences = props.sentences as Kalimat[];
  const hasil: Potongan[] = [];
  for (let cap = 0; cap < 22; cap++) { // kalimat 23 (CTA) memakai tata letak penutup sendiri
    const asr = words.filter((w) => w.cap === cap);
    const naskah = sentences[cap].text.split(' ');
    let idx = 0;
    for (const uk of ukuranPotongan(asr.length)) {
      const kata = [];
      for (let k = 0; k < uk; k++) {
        kata.push({ tampil: naskah[idx], mulai: asr[idx].start });
        idx++;
      }
      hasil.push({ kalimat: cap, kata });
    }
  }
  return hasil;
})();

const CaptionChunk: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t >= T.cta) return null;
  const sentences = props.sentences as Kalimat[];
  let cap = -1;
  for (let i = 0; i < 22; i++) if (t >= sentences[i].start) cap = i;
  if (cap < 0) return null;
  const asr = (props.words as KataASR[]).filter((w) => w.cap === cap);
  let aktif = 0;
  asr.forEach((w, j) => { if (t >= w.start - 0.001) aktif = j; });
  const potongan = POTONGAN.filter((p) => p.kalimat === cap);
  let kumulatif = 0;
  let target: Potongan | undefined;
  let indeksAktif = 0;
  for (const p of potongan) {
    if (aktif < kumulatif + p.kata.length) { target = p; indeksAktif = aktif - kumulatif; break; }
    kumulatif += p.kata.length;
  }
  if (!target) { target = potongan[potongan.length - 1]; indeksAktif = target.kata.length - 1; }
  const gayaBiasa: React.CSSProperties = {
    fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, lineHeight: 1.15,
    color: '#FFFFFF',
    textShadow: `2px 0 0 ${INK}, -2px 0 0 ${INK}, 0 2px 0 ${INK}, 0 -2px 0 ${INK}, 2px 2px 0 ${INK}, -2px 2px 0 ${INK}, 2px -2px 0 ${INK}, -2px -2px 0 ${INK}, 0 6px 18px rgba(23,63,53,0.55)`,
  };
  return (
    <div style={{ position: 'absolute', top: '72%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 15, flexWrap: 'wrap', padding: '0 40px' }}>
      {target.kata.map((k, i) => i === indeksAktif ? (
        <span key={i} style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, lineHeight: 1.15, color: INK, backgroundColor: AMBER, borderRadius: 12, padding: '3px 12px 5px', boxShadow: '0 8px 20px rgba(23,63,53,0.3)' }}>{k.tampil}</span>
      ) : (
        <span key={i} style={gayaBiasa}>{k.tampil}</span>
      ))}
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, S(T.cta)], [0, 1080], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: w, backgroundColor: AMBER }} />;
};

// ---------- Adegan 1: pembuka (panel DIAM s1 — klip Veo DITOLAK) ----------

const JudulPPGL: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex' }}>
        {'PPGL'.split('').map((huruf, i) => {
          const pop = spring({ frame: frame - S(0.05 + i * 0.16), fps: FPS, config: { damping: 11, stiffness: 240 } });
          return (
            <span key={i} style={{ display: 'inline-block', transform: `scale(${pop}) translateY(${(1 - pop) * 30}px)`, opacity: pop, fontFamily: "'Archivo Black', sans-serif", fontSize: 215, lineHeight: 1, color: INK, textShadow: '0 6px 30px rgba(247,245,239,0.95)' }}>
              {huruf}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Garis harga mini pembuka: deret TUTUP menggambar dirinya (0,7–2,4 dtk).
const GarisPembuka: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 900; const H = 300;
  const padL = 30; const padR = 190; const padT = 46; const padB = 30;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const min = Math.min(...TUTUP); const max = Math.max(...TUTUP); const range = max - min || 1;
  const stepX = plotW / (TUTUP.length - 1);
  const coords = TUTUP.map((p, i) => [padL + i * stepX, padT + (1 - (p - min) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(frame, [S(0.7), S(2.4)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headT = interpolate(frame, [S(0.7), S(2.4)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headIdx = headT * (TUTUP.length - 1);
  const hi = Math.min(TUTUP.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 13 + Math.sin(frame / 5) * 3;
  const last = coords[coords.length - 1];
  return (
    <div style={{ position: 'absolute', top: 430, left: 90, width: W, height: H, backgroundColor: 'rgba(247,245,239,0.92)', borderRadius: 24, padding: 0, boxShadow: '0 18px 44px rgba(23,63,53,0.28)' }}>
      <svg width={W} height={H}>
        <path d={dAttr} fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
        {coords.map((c, i) => (
          <circle key={i} cx={c[0]} cy={c[1]} r="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" opacity={headIdx >= i - 0.05 ? 1 : 0} />
        ))}
        <circle cx={head[0]} cy={head[1]} r={pulse} fill={RED} stroke="#FFFFFF" strokeWidth="5" opacity={headT > 0.01 && headT < 0.999 ? 1 : 0} />
        <text x={coords[0][0] + 2} y={coords[0][1] - 18} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="38" fill={INK} opacity={headIdx > 0.05 ? 1 : 0}>252</text>
        <text x={last[0] - 8} y={last[1] + 48} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="42" fill={RED} opacity={headT > 0.97 ? 1 : 0}>114 · −54,8%</text>
      </svg>
    </div>
  );
};

// ---------- Adegan 2: datar 280 + saham bonus ----------

// Garis datar 280 berdenyut pelan di dalam kartu putih.
const GarisDatar: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 900; const H = 300;
  const dotX = interpolate(frame % 150, [0, 150], [70, W - 70]);
  const alpha = 0.55 + Math.sin(frame / 14) * 0.25;
  return (
    <svg width={W} height={H}>
      <line x1={50} y1={140} x2={W - 50} y2={140} stroke={INK} strokeWidth="9" strokeLinecap="round" opacity={alpha} />
      <circle cx={dotX} cy={140} r="15" fill={AMBER} stroke={INK} strokeWidth="5" />
      <text x={W / 2} y={86} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="72" fill={INK}>Rp280</text>
      <text x={W - 56} y={92} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="34" fill={RED}>VOLUME: 0</text>
      <text x={W / 2} y={228} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={700} fontSize="36" fill="#5A6B60">datar berhari-hari, sampai 24 November</text>
    </svg>
  );
};

// Ikon lembar sertifikat yang berlipat ganda (kalimat 5). delay dalam detik
// LOKAL terhadap Sequence kalimat 5 (mulai T.s5).
const Sertifikat: React.FC<{ delay: number; x: number }> = ({ delay, x }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(delay), fps: FPS, config: { damping: 12, stiffness: 210 } });
  return (
    <div style={{ position: 'absolute', left: x, top: 0, transform: `scale(${pop}) rotate(${(x % 3) - 4}deg)`, opacity: pop }}>
      <svg width="120" height="150" viewBox="0 0 120 150">
        <rect x="6" y="6" width="108" height="138" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="6" />
        <circle cx="60" cy="52" r="22" fill="none" stroke={AMBER} strokeWidth="7" />
        <line x1="26" y1="96" x2="94" y2="96" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity={0.55} />
        <line x1="26" y1="118" x2="76" y2="118" stroke={INK} strokeWidth="6" strokeLinecap="round" opacity={0.55} />
      </svg>
    </div>
  );
};

// ---------- Adegan 3: kue yang sama (papan tulis) ----------

// Diagram kue program: lingkaran yang sama, potongan bertambah 1→2→4→8.
const DiagramKue: React.FC = () => {
  const frame = useCurrentFrame(); // lokal Sequence kalimat 8 (mulai T.s8)
  const t = frame / FPS + T.s8;
  const potongan = t >= T.s8 + 1.7 ? 8 : t >= T.s8 + 0.8 ? 4 : t >= T.s8 ? 2 : 1;
  const cx = 230; const cy = 230; const r = 195;
  const garis: React.ReactNode[] = [];
  for (let i = 0; i < potongan; i++) {
    const a = (i / potongan) * Math.PI * 2 - Math.PI / 2;
    garis.push(<line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={INK} strokeWidth="7" strokeLinecap="round" />);
  }
  return (
    <svg width="460" height="460">
      <circle cx={cx} cy={cy} r={r} fill={AMBER} stroke={INK} strokeWidth="8" />
      {garis}
      <circle cx={cx} cy={cy} r="13" fill={INK} />
    </svg>
  );
};

// ---------- Adegan 4: sembilan hari merah (data) ----------

// Garis harga utama: titik 0–3 tergambar selama kalimat 9, titik 4–8 selama
// kalimat 10. Komponen menerima frame lokal adegan 4 (mulai T.s9).
const GarisPPGL: React.FC = () => {
  const frame = useCurrentFrame();
  const absT = frame / FPS + T.s9;
  const W = 900; const H = 430;
  const padL = 36; const padR = 130; const padT = 58; const padB = 56;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const min = Math.min(...TUTUP); const max = Math.max(...TUTUP); const range = max - min || 1;
  const stepX = plotW / (TUTUP.length - 1);
  const coords = TUTUP.map((p, i) => [padL + i * stepX, padT + (1 - (p - min) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const seg1 = interpolate(absT, [46.8, 53.2], [0, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const seg2 = interpolate(absT, [55.2, 61.2], [3, 8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headIdx = Math.max(seg1, seg2);
  const frac = headIdx / (TUTUP.length - 1);
  const hi = Math.min(TUTUP.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 13 + Math.sin(frame / 5) * 3;
  return (
    <svg width={W} height={H}>
      <line x1={padL - 10} y1={H - 30} x2={W - padR + 46} y2={H - 30} stroke={INK} strokeWidth="4" opacity={0.3} />
      <path d={dAttr} fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - frac * 1000} />
      {coords.map((c, i) => (
        <g key={i} opacity={headIdx >= i - 0.05 ? 1 : 0}>
          <circle cx={c[0]} cy={c[1]} r="10" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          <text x={c[0]} y={c[1] - 24} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="36" fill={INK}>{TUTUP[i]}</text>
          <text x={c[0]} y={H - 4} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={700} fontSize="25" fill="#5A6B60">{TANGGAL[i]}</text>
        </g>
      ))}
      <circle cx={head[0]} cy={head[1]} r={pulse} fill={RED} stroke="#FFFFFF" strokeWidth="5" opacity={frac > 0.005 && frac < 0.999 ? 1 : 0} />
    </svg>
  );
};

// Penghitung persen berjalan (kalimat 11): 0 → −54,8%.
const HitungPersen: React.FC = () => {
  const frame = useCurrentFrame(); // lokal Sequence kalimat 11 (mulai T.s11)
  const absT = frame / FPS + T.s11;
  const t = interpolate(absT, [T.s11 + 0.35, T.s11 + 3.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = 1 - Math.pow(1 - t, 3);
  const v = 54.8 * eased;
  return (
    <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 132, color: RED, textShadow: '0 8px 30px rgba(247,245,239,0.9)' }}>
      −{v.toFixed(1).replace('.', ',')}%
    </span>
  );
};

// Kalender 9 kotak merah (kalimat 12).
const KalenderMerah: React.FC = () => {
  const frame = useCurrentFrame(); // lokal Sequence kalimat 12 (mulai T.s12)
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      {TUTUP.map((_, i) => {
        const pop = spring({ frame: frame - S(0.3 + i * 0.28), fps: FPS, config: { damping: 12, stiffness: 230 } });
        return (
          <div key={i} style={{ width: 76, height: 76, borderRadius: 14, backgroundColor: RED, border: `4px solid ${INK}`, transform: `scale(${pop})`, opacity: pop, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 27, color: '#FFFFFF' }}>{TANGGAL[i]}</span>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Adegan 5: ledakan volume (panggung Veo s5) ----------

// Dua batang jujur dari data: rata-rata harian 2026 vs 4 Des 2026.
const BatangVolume: React.FC = () => {
  const frame = useCurrentFrame(); // lokal adegan 5 (mulai T.s13)
  const growA = spring({ frame: frame - S(0.5), fps: FPS, config: { damping: 16, stiffness: 90 } });
  const growB = spring({ frame: frame - S(1.1), fps: FPS, config: { damping: 15, stiffness: 80 } });
  const HMAX = 520;
  const hA = Math.max(20, (3907797 / 141315400) * HMAX);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 90, height: HMAX + 130 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: INK, opacity: growA, marginBottom: 10, backgroundColor: 'rgba(247,245,239,0.9)', padding: '2px 14px', borderRadius: 10 }}>3,9 JT</div>
        <div style={{ width: 190, height: hA * growA, backgroundColor: '#8C7A5B', borderRadius: '14px 14px 0 0' }} />
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 32, color: INK, marginTop: 12, backgroundColor: 'rgba(247,245,239,0.9)', padding: '2px 12px', borderRadius: 10 }}>RATA-RATA 2026</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: '#FFFFFF', opacity: growB, marginBottom: 10, backgroundColor: RED, padding: '2px 14px', borderRadius: 10 }}>141,3 JT</div>
        <div style={{ width: 190, height: HMAX * growB, backgroundColor: RED, borderRadius: '14px 14px 0 0', boxShadow: '0 16px 40px rgba(23,63,53,0.35)' }} />
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 32, color: INK, marginTop: 12, backgroundColor: 'rgba(247,245,239,0.9)', padding: '2px 12px', borderRadius: 10 }}>4 DES 2026</div>
      </div>
    </div>
  );
};

// Angka berjalan volume 4 Des (kalimat 13).
const HitungVolume: React.FC = () => {
  const frame = useCurrentFrame(); // lokal adegan 5
  const t = interpolate(frame, [S(0.4), S(4.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = 1 - Math.pow(1 - t, 3);
  const v = Math.round(141315400 * eased);
  return (
    <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 92, color: INK, textShadow: '0 6px 26px rgba(247,245,239,0.95)' }}>
      {fmtID(v)}
    </span>
  );
};

// ---------- Adegan 6: Jejak Tape (MODE GELAP) ----------
// Sub-komponen memakai frame LOKAL adegan (mulai T.s16); waktu absolut
// dikonversi lewat selisih terhadap T.s16.

const MapDetektif6: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(84.95 - T.s16), fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <div style={{ position: 'absolute', top: 128, left: 90, transform: `scale(${pop})`, opacity: pop, transformOrigin: '0 0' }}>
      <div style={{ width: 130, height: 30, backgroundColor: EMERALD2, border: `3px solid ${GOLD}`, borderBottom: 'none', borderRadius: '12px 12px 0 0', marginLeft: 26 }} />
      <div style={{ backgroundColor: EMERALD, border: `3px solid ${GOLD}`, borderRadius: 14, padding: '16px 30px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color: GOLD, letterSpacing: 1 }}>JEJAK TAPE — PPGL</span>
      </div>
    </div>
  );
};

// 9 chip sinyal PERSIS urutan data broker_flow (24 Nov – 4 Des 2026).
const SINYAL: { tgl: string; label: string; tone: 'dist' | 'kuat' | 'netral' | 'akum' }[] = [
  { tgl: '24 NOV', label: 'DISTRIBUSI', tone: 'dist' },
  { tgl: '25 NOV', label: 'NETRAL', tone: 'netral' },
  { tgl: '26 NOV', label: 'DISTRIBUSI KUAT', tone: 'kuat' },
  { tgl: '27 NOV', label: 'NETRAL', tone: 'netral' },
  { tgl: '30 NOV', label: 'AKUMULASI', tone: 'akum' },
  { tgl: '1 DES', label: 'DISTRIBUSI KUAT', tone: 'kuat' },
  { tgl: '2 DES', label: 'DISTRIBUSI', tone: 'dist' },
  { tgl: '3 DES', label: 'NETRAL', tone: 'netral' },
  { tgl: '4 DES', label: 'DISTRIBUSI', tone: 'dist' },
];
const WARNA_SINYAL = { dist: '#FF8A80', kuat: GOLD, netral: '#93A398', akum: '#7ED491' };

const ChipSinyal: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top: 300, left: 90, right: 90 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        {SINYAL.map((s, i) => {
          const nyala = spring({ frame: frame - S(85.3 + i * 0.55 - T.s16), fps: FPS, config: { damping: 12, stiffness: 220 } });
          const warna = WARNA_SINYAL[s.tone];
          return (
            <div key={i} style={{ width: 288, backgroundColor: EMERALD2, border: `3px solid ${nyala > 0.5 ? warna : 'rgba(227,179,65,0.25)'}`, borderRadius: 14, padding: '12px 6px 10px', textAlign: 'center', transform: `scale(${0.8 + nyala * 0.2})`, opacity: 0.3 + nyala * 0.7, boxShadow: nyala > 0.5 ? '0 10px 26px rgba(0,0,0,0.45)' : 'none' }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: warna, margin: '0 auto 8px', boxShadow: nyala > 0.5 ? `0 0 14px ${warna}` : 'none' }} />
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 26, color: CREAM }}>{s.tgl}</div>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 21, color: warna }}>{s.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: 'center', marginTop: 18, opacity: interpolate(frame, [S(90.05 - T.s16), S(90.55 - T.s16)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 33, color: GOLD }}>DISTRIBUSI ×3 · KUAT ×2 · NETRAL ×3 · AKUMULASI ×1</span>
      </div>
    </div>
  );
};

// Dua kartu bukti berhadapan (kalimat 17) + chip hitungan broker.
const KartuBukti: React.FC = () => {
  const frame = useCurrentFrame();
  const popJ = spring({ frame: frame - S(91.3 - T.s16), fps: FPS, config: { damping: 12, stiffness: 200 } });
  const popB = spring({ frame: frame - S(94.6 - T.s16), fps: FPS, config: { damping: 12, stiffness: 200 } });
  const popC = spring({ frame: frame - S(97.4 - T.s16), fps: FPS, config: { damping: 12, stiffness: 210 } });
  const kartu: React.CSSProperties = { width: 434, borderRadius: 20, padding: '20px 22px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)' };
  return (
    <>
      <div style={{ position: 'absolute', top: 795, left: 90, right: 90, display: 'flex', gap: 20 }}>
        <div style={{ ...kartu, transform: `scale(${popJ})`, opacity: popJ, backgroundColor: 'rgba(90,22,26,0.94)', border: '3px solid rgba(255,138,128,0.6)' }}>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 30, color: '#FF8A80' }}>JUAL TERBESAR</div>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 56, color: CREAM }}>−Rp1,9 M</div>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 27, color: '#FFC4BC' }}>CP · ASING</div>
        </div>
        <div style={{ ...kartu, transform: `scale(${popB})`, opacity: popB, backgroundColor: 'rgba(16,66,38,0.94)', border: '3px solid rgba(126,212,145,0.6)' }}>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 30, color: '#7ED491' }}>BELI TERBESAR</div>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 56, color: CREAM }}>+Rp2,4 M</div>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 27, color: '#BDEBC6' }}>XL · LOKAL</div>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 1015, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${popC})`, opacity: popC, backgroundColor: EMERALD, border: `3px solid ${GOLD}`, borderRadius: 999, padding: '12px 32px' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 38, color: GOLD }}>25 BROKER BELI vs 17 BROKER JUAL</span>
        </div>
      </div>
    </>
  );
};

// Peredup isi papan saat vonis terpasang (kalimat 18).
const RedupVonis6: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [S(T.s18 - T.s16), S(T.s18 - T.s16) + 14], [1, 0.4], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ opacity: op }}>{children}</div>;
};

// Chip vonis emas (teks persis storyboard).
const ChipVonis6: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(99.5 - T.s16), fps: FPS, config: { damping: 10, stiffness: 170 } });
  return (
    <div style={{ position: 'absolute', top: 430, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${pop}) rotate(-1.5deg)`, opacity: pop, background: `linear-gradient(135deg, ${GOLD}, #C9932B)`, borderRadius: 24, padding: '30px 44px', boxShadow: '0 26px 64px rgba(0,0,0,0.65)', textAlign: 'center', maxWidth: 900 }}>
        <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: EMERALD, margin: '0 auto 12px' }} />
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 56, color: EMERALD, lineHeight: 1.15 }}>DISTRIBUSI BERULANG,</div>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 56, color: EMERALD, lineHeight: 1.15 }}>SINYAL TIDAK RAPI</div>
      </div>
    </div>
  );
};

// ---------- Adegan 7: pelajaran (panel s6) ----------

// Dua koin identik menyatu jadi satu tumpukan (kalimat 20).
const KoinMenyatu: React.FC = () => {
  const frame = useCurrentFrame(); // lokal adegan 7 (mulai T.s19)
  if (frame < S(T.s20 - T.s19)) return null; // hanya tampil mulai kalimat 20
  const t = interpolate(frame, [S(T.s20 - T.s19 + 0.5), S(T.s20 - T.s19 + 2.2)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const labelPop = spring({ frame: frame - S(T.s20 - T.s19 + 2.3), fps: FPS, config: { damping: 12, stiffness: 210 } });
  const koin = (warna: string) => (
    <svg width="150" height="150" viewBox="0 0 150 150">
      <circle cx="75" cy="75" r="66" fill={warna} stroke={INK} strokeWidth="7" />
      <circle cx="75" cy="75" r="46" fill="none" stroke={INK} strokeWidth="5" opacity={0.5} />
      <text x="75" y="94" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="52" fill={INK}>Rp</text>
    </svg>
  );
  return (
    <div style={{ position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
      <div style={{ position: 'relative', width: 460, height: 160 }}>
        <div style={{ position: 'absolute', left: interpolate(t, [0, 1], [0, 155]), top: 5 }}>{koin(AMBER)}</div>
        <div style={{ position: 'absolute', left: interpolate(t, [0, 1], [310, 155]), top: 5 }}>{koin(AMBER)}</div>
      </div>
      <div style={{ transform: `scale(${labelPop})`, opacity: labelPop, backgroundColor: INK, borderRadius: 999, padding: '12px 34px' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: AMBER }}>RUPIAH = RUPIAH</span>
      </div>
    </div>
  );
};

// Baris daftar centang/silang pelajaran (kalimat 21).
const BarisTanda: React.FC<{ teks: string; benar: boolean; atF: number }> = ({ teks, benar, atF }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - atF, fps: FPS, config: { damping: 14, stiffness: 150 } });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, transform: `translateX(${(1 - masuk) * 60}px)`, opacity: masuk }}>
      <div style={{ flexShrink: 0, width: 54, height: 54, borderRadius: '50%', backgroundColor: benar ? GREEN : RED, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {benar ? (
          <svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 13 L10 19 L20 5" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        ) : (
          <svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 5 L19 19 M19 5 L5 19" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" /></svg>
        )}
      </div>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 43, color: INK, lineHeight: 1.2 }}>{teks}</span>
    </div>
  );
};

// ---------- Adegan 8: penutup CTA (panel s6 berlanjut, maskot 2D) ----------

const TombolPantun6: React.FC<{ label: string; bg: string; color: string; bell?: boolean; tapAbs: number }> = ({ label, bg, color, bell, tapAbs }) => {
  const frame = useCurrentFrame(); // lokal adegan CTA (mulai T.cta)
  const masuk = spring({ frame: frame - S(121.95 - T.cta), fps: FPS, config: { damping: 12, stiffness: 180 } });
  const tap = S(tapAbs - T.cta);
  const skalaTap = interpolate(frame, [tap, tap + 4, tap + 10], [1, 0.86, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, backgroundColor: bg, borderRadius: 999, padding: '22px 44px', boxShadow: '0 10px 24px rgba(23,63,53,0.22)', border: bg === '#FFFFFF' ? `4px solid ${INK}` : '4px solid transparent', transform: `scale(${masuk * skalaTap})`, opacity: masuk }}>
      {bell ? (
        <svg width="40" height="44" viewBox="0 0 40 44"><path d="M20 3 a13 13 0 0 1 13 13 c0 9 3 12 5 14 H2 c2 -2 5 -5 5 -14 A13 13 0 0 1 20 3 Z" fill={color} /><circle cx="20" cy="38" r="5" fill={color} /></svg>
      ) : (
        <svg width="42" height="40" viewBox="0 0 42 40"><path d="M24 4 L38 16 L24 28 V20 C14 20 7 24 3 32 C4 18 12 10 24 9 Z" fill={color} /></svg>
      )}
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color }}>{label}</span>
    </div>
  );
};

const PenutupPpgl: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden' }}>
    <PanelDiam src="panels6/ppgl-s6.jpg" />
    <div style={{ position: 'absolute', top: 165, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
      <Muncul delay={S(121.95 - T.cta)}>
        <Banner text="SUPPORT KANAL INI" size={80} />
      </Muncul>
      <Muncul delay={S(122.1 - T.cta)}>
        <div style={{ width: 880, textAlign: 'center', fontSize: 45, fontWeight: 700, color: INK, lineHeight: 1.35 }}>
          Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.
        </div>
      </Muncul>
    </div>
    <MaskotHidup src="maskot2d-senang.png" width={520} style={{ top: 540, left: '50%', marginLeft: -260 }} delay={S(122.0 - T.cta)} />
    <div style={{ position: 'absolute', bottom: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30 }}>
      <TombolPantun6 label="FOLLOW" bg={AMBER} color={INK} bell tapAbs={122.92} />
      <TombolPantun6 label="BAGIKAN" bg="#FFFFFF" color={INK} tapAbs={123.56} />
    </div>
    <LogoHitam />
    <SocialStrip bottom={52} />
    <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: 1080, backgroundColor: AMBER }} />
  </AbsoluteFill>
);

// ---------- Komposisi utama ----------

export const Short6: React.FC = () => {
  useFontsReady(["215px 'Archivo Black'", "800 47px 'Baloo'", "800 54px 'Baloo'", "800 62px 'Baloo'", "700 44px 'Baloo'", "800 40px 'Baloo'"]);
  const frame = useCurrentFrame();
  const musicVol = (f: number) => (f / FPS > T.cta ? 0.12 : 0.15);
  const gelap = frame >= S(T.s16) && frame < S(T.s19);
  return (
    <AbsoluteFill style={{ backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-ppgl-full.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={musicVol} />

      {/* Adegan 1 — Pembuka (kal 1–2): panel DIAM s1 (klip Veo ditolak) */}
      <Sequence from={0} durationInFrames={S(T.s3)}>
        <PanelDiam src="panels6/ppgl-s1.jpg" />
        <JudulPPGL />
        <GarisPembuka />
        <div style={{ position: 'absolute', top: 790, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul delay={S(1.7)}>
            <div style={{ opacity: interpolate(frame, [S(T.s2) - 12, S(T.s2)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
              <Banner text="SAHAM BONUS, LALU AMBRUK" size={56} />
            </div>
          </Muncul>
        </div>
        <MaskotHidup src="maskot2d-sambut.png" width={250} style={{ top: 950, left: 90 }} delay={S(0.9)} outAt={S(T.s2) - 6} />
        <Sequence from={S(T.s2)} durationInFrames={S(T.s3) - S(T.s2)}>
          <div style={{ position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18, alignItems: 'center' }}>
            <Muncul delay={S(0.3)}>
              <div style={{ backgroundColor: INK, borderRadius: 16, padding: '12px 30px', boxShadow: '0 14px 34px rgba(23,63,53,0.35)' }}>
                <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 58, color: PAPER }}>PPGL</span>
              </div>
            </Muncul>
            <Muncul delay={S(0.55)}>
              <div style={{ backgroundColor: AMBER, borderRadius: 999, padding: '14px 32px', transform: 'rotate(-2deg)', boxShadow: '0 14px 34px rgba(23,63,53,0.35)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: INK }}>PELAJARAN MAHAL</span>
              </div>
            </Muncul>
          </div>
          <MaskotHidup src="maskot2d-kaget.png" width={235} style={{ top: 960, right: 95 }} delay={S(0.5)} />
        </Sequence>
      </Sequence>

      {/* Adegan 2 — Datar dan bonus (kal 3–5): panel diam s2 */}
      <Sequence from={S(T.s3)} durationInFrames={S(T.s6) - S(T.s3)}>
        <PanelDiam src="panels6/ppgl-s2.jpg" />
        <div style={{ position: 'absolute', top: 400, left: 90 }}>
          <Muncul delay={S(0.25)}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 28, padding: '26px 0 10px', boxShadow: '0 20px 50px rgba(23,63,53,0.3)', width: 900 }}>
              <GarisDatar />
              <div style={{ fontSize: 23, color: '#5A6B60', padding: '0 28px 12px' }}>Data: SMtracker/IDX</div>
            </div>
          </Muncul>
        </div>
        <Sequence from={S(T.s4) - S(T.s3)} durationInFrames={S(T.s5) - S(T.s4)}>
          <div style={{ position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul delay={S(0.25)}>
              <div style={{ backgroundColor: PAPER, border: `5px solid ${INK}`, borderRadius: 18, padding: '20px 40px', transform: 'rotate(-3deg)', boxShadow: '0 20px 48px rgba(23,63,53,0.35)', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 58, color: INK }}>SAHAM BONUS</div>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 34, color: RED }}>25 NOV 2026 · AKSI KORPORASI</div>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <Sequence from={S(T.s5) - S(T.s3)} durationInFrames={S(T.s6) - S(T.s5)}>
          <div style={{ position: 'absolute', top: 1080, left: 110, width: 560, height: 160 }}>
            <Sertifikat delay={0.5} x={0} />
            <Sertifikat delay={1.5} x={145} />
            <Sertifikat delay={2.4} x={290} />
            <Sertifikat delay={2.4} x={435} />
          </div>
          <div style={{ position: 'absolute', top: 1120, left: 590 }}>
            <Muncul delay={S(1.1)}>
              <div style={{ backgroundColor: GREEN, borderRadius: 999, padding: '12px 30px', transform: 'rotate(-2deg)', boxShadow: '0 14px 34px rgba(23,63,53,0.35)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 50, color: '#FFFFFF' }}>BAYAR: Rp0</span>
              </div>
            </Muncul>
          </div>
          <MaskotHidup src="maskot2d-jelaskan.png" width={225} style={{ top: 950, right: 95 }} delay={S(0.3)} outAt={S(T.s6 - T.s5) - 12} />
        </Sequence>
      </Sequence>

      {/* Adegan 3 — Kue yang sama (kal 6–8): panel diam s3 papan tulis */}
      <Sequence from={S(T.s6)} durationInFrames={S(T.s9) - S(T.s6)}>
        <PanelDiam src="panels6/ppgl-s3.jpg" />
        <div style={{ position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ opacity: interpolate(frame, [S(T.s7) - 8, S(T.s7)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
            <Muncul delay={S(0.3)}>
              <Banner text="GRATISAN = REZEKI?" size={60} bg="#FFFFFF" />
            </Muncul>
          </div>
        </div>
        <MaskotHidup src="maskot2d-ide.png" width={235} style={{ top: 430, right: 95 }} delay={S(0.5)} outAt={S(T.s7 - T.s6) - 8} />
        <Sequence from={S(T.s7) - S(T.s6)} durationInFrames={S(T.s9) - S(T.s7)}>
          <div style={{ position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul delay={S(0.35)}>
              <div style={{ backgroundColor: RED, borderRadius: 18, padding: '18px 42px', transform: 'rotate(-1.5deg)', boxShadow: '0 18px 44px rgba(23,63,53,0.4)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 58, color: '#FFFFFF' }}>NILAI: TIDAK BERTAMBAH</span>
              </div>
            </Muncul>
          </div>
          <MaskotHidup src="maskot2d-tunjuk.png" width={235} style={{ top: 430, right: 95 }} delay={S(0.4)} outAt={S(T.s8 - T.s7) - 8} />
        </Sequence>
        <Sequence from={S(T.s8) - S(T.s6)} durationInFrames={S(T.s9) - S(T.s8)}>
          <div style={{ position: 'absolute', top: 480, left: 90, display: 'flex', alignItems: 'center', gap: 30 }}>
            <DiagramKue />
            <div style={{ width: 330 }}>
              <Muncul delay={S(0.2)}>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.2 }}>KUE TETAP SAMA,</div>
              </Muncul>
              <Muncul delay={S(1.0)}>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: RED, lineHeight: 1.2 }}>POTONGAN BERTAMBAH</div>
              </Muncul>
            </div>
          </div>
        </Sequence>
      </Sequence>

      {/* Adegan 4 — Sembilan hari merah (kal 9–12): panel diam s4, data */}
      <Sequence from={S(T.s9)} durationInFrames={S(T.s13) - S(T.s9)}>
        <PanelDiam src="panels6/ppgl-s4.jpg" />
        <div style={{ position: 'absolute', top: 515, left: 90 }}>
          <Muncul delay={S(0.2)}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 28, padding: '26px 0 8px', boxShadow: '0 20px 50px rgba(23,63,53,0.32)', width: 900 }}>
              <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK, marginBottom: 4 }}>HARGA PENUTUPAN PPGL (Rp)</div>
              <GarisPPGL />
              <div style={{ fontSize: 23, color: '#5A6B60', padding: '0 28px 12px' }}>Data: SMtracker/IDX · Nov–Des 2026</div>
            </div>
          </Muncul>
        </div>
        <Sequence from={S(T.s11) - S(T.s9)} durationInFrames={S(T.s13) - S(T.s11)}>
          <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <HitungPersen />
            <Muncul delay={S(T.s11 + 3.35 - T.s11)}>
              <div style={{ backgroundColor: INK, borderRadius: 999, padding: '10px 30px', transform: 'rotate(-2deg)', boxShadow: '0 14px 34px rgba(23,63,53,0.4)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: AMBER }}>9 SESI PERDAGANGAN</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <Sequence from={S(T.s12) - S(T.s9)} durationInFrames={S(T.s13) - S(T.s12)}>
          <div style={{ position: 'absolute', top: 1190, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: PAPER, textShadow: `2px 0 0 ${INK}, -2px 0 0 ${INK}, 0 2px 0 ${INK}, 0 -2px 0 ${INK}` }}>SEMUA HARI MERAH</div>
            <KalenderMerah />
          </div>
        </Sequence>
      </Sequence>

      {/* Adegan 5 — Ledakan volume (kal 13–15): panggung Veo s5 (LOLOS) */}
      <Sequence from={S(T.s13)} durationInFrames={S(T.s16) - S(T.s13)}>
        <PanelVeo src="panels6/ppgl-s5-anim.mp4" />
        <div style={{ position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <HitungVolume />
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 34, color: INK, backgroundColor: 'rgba(247,245,239,0.92)', padding: '4px 20px', borderRadius: 999 }}>LEMBAR BERPINDAH TANGAN · 4 DES 2026</div>
        </div>
        <div style={{ position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <BatangVolume />
        </div>
        <Sequence from={S(T.s14) - S(T.s13)} durationInFrames={S(T.s16) - S(T.s14)}>
          <div style={{ position: 'absolute', top: 1215, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18 }}>
            <Muncul delay={S(0.3)}>
              <div style={{ backgroundColor: AMBER, borderRadius: 999, padding: '12px 30px', transform: 'rotate(-2deg)', boxShadow: '0 14px 34px rgba(23,63,53,0.4)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: INK }}>36,2× RATA-RATA 2026</span>
              </div>
            </Muncul>
            <Muncul delay={S(2.6)}>
              <div style={{ backgroundColor: INK, borderRadius: 999, padding: '12px 30px', transform: 'rotate(1.5deg)', boxShadow: '0 14px 34px rgba(23,63,53,0.4)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: AMBER }}>±Rp16 MILIAR</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <Sequence from={S(T.s15) - S(T.s13)} durationInFrames={S(T.s16) - S(T.s15)}>
          <div style={{ position: 'absolute', top: 400, left: 100, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Muncul delay={S(0.3)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: RED, borderRadius: 999, padding: '12px 30px', boxShadow: '0 16px 40px rgba(23,63,53,0.45)' }}>
                <svg width="34" height="40" viewBox="0 0 34 40"><path d="M17 4 V30 M7 21 L17 32 L27 21" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color: '#FFFFFF' }}>HARGA −8,1%</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <div style={{ position: 'absolute', top: 1140, left: 90, fontSize: 23, color: INK, backgroundColor: 'rgba(247,245,239,0.85)', padding: '3px 14px', borderRadius: 8 }}>Data: SMtracker/IDX</div>
      </Sequence>

      {/* Adegan 6 — Jejak Tape GELAP (kal 16–18): panel diam sdet */}
      <Sequence from={S(T.s16)} durationInFrames={S(T.s19) - S(T.s16)}>
        <PanelDiam src="panels6/ppgl-sdet.jpg" bg={EMERALD} />
        <AbsoluteFill style={{ backgroundColor: 'rgba(5,35,27,0.16)' }} />
        <MapDetektif6 />
        <RedupVonis6>
          <ChipSinyal />
          <KartuBukti />
        </RedupVonis6>
        <MaskotHidup src="maskot2d-detektif.png" width={235} style={{ top: 1090, right: 95 }} delay={S(86.2 - T.s16)} outAt={S(T.s18 - T.s16)} />
        <ChipVonis6 />
        <div style={{ position: 'absolute', top: 1145, left: 90, fontSize: 23, color: '#9DB4A6' }}>Sumber: SMtracker (broker_flow & broker_activity), 4 Des 2026</div>
      </Sequence>

      {/* Adegan 7 — Pelajaran (kal 19–22): panel diam s6 */}
      <Sequence from={S(T.s19)} durationInFrames={S(T.cta) - S(T.s19)}>
        <PanelDiam src="panels6/ppgl-s6.jpg" />
        <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <div style={{ opacity: interpolate(frame, [S(T.s22) - 8, S(T.s22)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
            <Muncul delay={S(T.s19 + 0.3 - T.s19)}>
              <Banner text="MENTAL ACCOUNTING" size={62} />
            </Muncul>
          </div>
        </div>
        <Sequence from={0} durationInFrames={S(T.s20) - S(T.s19)}>
          <div style={{ position: 'absolute', top: 430, left: 90, right: 90, display: 'flex', gap: 20 }}>
            <Muncul delay={S(0.8)} style={{ flex: 1 }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', border: `4px solid ${INK}`, borderRadius: 20, padding: '20px 24px', boxShadow: '0 18px 44px rgba(23,63,53,0.3)' }}>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK }}>UANG SENDIRI</div>
                <div style={{ fontSize: 30, fontWeight: 700, color: '#5A6B60', marginTop: 6 }}>dari gaji — dijaga ketat</div>
              </div>
            </Muncul>
            <Muncul delay={S(2.2)} style={{ flex: 1 }}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', border: `4px dashed ${RED}`, borderRadius: 20, padding: '20px 24px', boxShadow: '0 18px 44px rgba(23,63,53,0.3)' }}>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: RED }}>GRATISAN</div>
                <div style={{ fontSize: 30, fontWeight: 700, color: '#5A6B60', marginTop: 6 }}>terasa boleh hilang</div>
              </div>
            </Muncul>
          </div>
          <MaskotHidup src="maskot2d-pikir.png" width={235} style={{ top: 700, right: 95 }} delay={S(1.2)} />
        </Sequence>
        <KoinMenyatu />
        <Sequence from={S(T.s21) - S(T.s19)} durationInFrames={S(T.s22) - S(T.s21)}>
          <div style={{ position: 'absolute', top: 1060, left: 90, width: 900, backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 24, padding: '24px 30px', boxShadow: '0 20px 50px rgba(23,63,53,0.3)', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <BarisTanda teks="Nilai bertambah" benar={false} atF={S(0.4)} />
            <BarisTanda teks="Lembar bertambah" benar atF={S(1.5)} />
            <BarisTanda teks="Rasa aman palsu" benar atF={S(2.6)} />
          </div>
        </Sequence>
        <Sequence from={S(T.s22) - S(T.s19)} durationInFrames={S(T.cta) - S(T.s22)}>
          <div style={{ position: 'absolute', top: 170, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul delay={S(0.4)}>
              <Banner text="JANGAN TAHAN HANYA KARENA GRATIS" size={47} />
            </Muncul>
          </div>
          <MaskotHidup src="maskot2d-jelaskan.png" width={250} style={{ top: 420, right: 95 }} delay={S(0.6)} />
        </Sequence>
      </Sequence>

      {/* Adegan 8 — CTA (kal 23) */}
      <Sequence from={S(T.cta)} durationInFrames={SHORT6_FRAMES - S(T.cta)}>
        <PenutupPpgl />
      </Sequence>

      {/* Transisi dorong maskot menuju CTA (di atas kedua adegan) */}
      <Sequence from={S(121.55)} durationInFrames={26}>
        <AbsoluteFill style={{ backgroundColor: PAPER, opacity: interpolate(frame, [S(121.55), S(121.55) + 8, S(121.55) + 24], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interpolate(frame, [S(121.55) + 10, S(121.55) + 22], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <Img src={staticFile('maskot2d-senang.png')} style={{ width: 620, transform: `scale(${interpolate(frame, [S(121.55), S(121.55) + 16], [0.35, 2.6], { extrapolateRight: 'clamp', easing: EASE })})` }} />
        </div>
      </Sequence>

      {/* Transisi penutup-potong di batas adegan besar */}
      <Sequence from={S(T.s3) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s6) - 9} durationInFrames={19}><TutupPotong kind="papan" /></Sequence>
      <Sequence from={S(T.s9) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>
      <Sequence from={S(T.s13) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s16) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>
      <Sequence from={S(T.s19) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>

      {/* Efek suara per beat storyboard */}
      <Sfx at={0.05} src="sfx/whoosh-bulu.wav" volume={0.8} />
      <Sfx at={0.05} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.21} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.37} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.53} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={1.7} src="sfx/pop.wav" />
      <Sfx at={2.35} src="sfx/turun.wav" volume={0.8} />
      <Sfx at={9.0} src="sfx/pop.wav" />
      <Sfx at={10.8} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={15.4} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={22.6} src="sfx/geser-kertas.wav" volume={0.8} />
      <Sfx at={22.9} src="sfx/pop.wav" />
      <Sfx at={28.3} src="sfx/koin.wav" volume={0.85} />
      <Sfx at={29.4} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={30.4} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={32.1} src="sfx/pop.wav" />
      <Sfx at={33.6} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={36.0} src="sfx/pop.wav" />
      <Sfx at={42.0} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={42.9} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={43.7} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={45.2} src="sfx/tik-koin.wav" volume={0.45} />
      <Sfx at={47.5} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={49.3} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={51.0} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={52.6} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={55.6} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={57.2} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={58.8} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={60.3} src="sfx/turun.wav" volume={0.5} />
      <Sfx at={61.5} src="sfx/turun.wav" volume={0.6} />
      <Sfx at={61.9} src="sfx/ding.wav" volume={0.5} />
      <Sfx at={62.7} src="sfx/tik-koin.wav" volume={0.7} />
      <Sfx at={65.6} src="sfx/ding.wav" volume={0.85} />
      {TUTUP.map((_, i) => (
        <Sfx key={i} at={66.7 + i * 0.28} src="sfx/pop.wav" volume={0.35} />
      ))}
      <Sfx at={69.3} src="sfx/turun.wav" volume={0.7} />
      <Sfx at={70.6} src="sfx/naik.wav" volume={0.8} />
      <Sfx at={70.7} src="sfx/tik-koin.wav" volume={0.7} />
      <Sfx at={74.4} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={75.5} src="sfx/pop.wav" />
      <Sfx at={78.6} src="sfx/koin.wav" volume={0.85} />
      <Sfx at={81.9} src="sfx/turun.wav" volume={0.9} />
      <Sfx at={84.9} src="sfx/geser-kertas.wav" volume={0.8} />
      {SINYAL.map((_, i) => (
        <Sfx key={i} at={85.3 + i * 0.55} src="sfx/pop.wav" volume={0.3} />
      ))}
      <Sfx at={91.3} src="sfx/pop.wav" />
      <Sfx at={94.6} src="sfx/pop.wav" />
      <Sfx at={97.4} src="sfx/klik.wav" volume={0.9} />
      <Sfx at={99.5} src="sfx/ding.wav" volume={1.0} />
      <Sfx at={101.8} src="sfx/whoosh-bulu.wav" volume={0.8} />
      <Sfx at={102.0} src="sfx/pop.wav" />
      <Sfx at={109.2} src="sfx/koin.wav" volume={0.85} />
      <Sfx at={113.1} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={113.3} src="sfx/pop.wav" volume={0.7} />
      <Sfx at={114.4} src="sfx/pop.wav" volume={0.7} />
      <Sfx at={115.5} src="sfx/pop.wav" volume={0.7} />
      <Sfx at={117.0} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={122.92} src="sfx/klik.wav" />
      <Sfx at={123.56} src="sfx/klik.wav" volume={0.7} />
      <Sfx at={123.7} src="sfx/lonceng.wav" volume={0.9} />

      {/* Lapisan tetap: logo (hitam terang / putih gelap), caption chunk,
          strip sosial, batang progres. */}
      <Sequence from={0} durationInFrames={S(T.cta)}>
        {gelap ? <LogoPutih /> : <LogoHitam />}
        <CaptionChunk />
        <SocialStrip bottom={46} />
        <Progress />
      </Sequence>
    </AbsoluteFill>
  );
};
