import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import { Banner, LogoCorner, PenutupCTA916, SocialStrip } from './StyleLab';
import props from './props3.json';

// Video #3 — POLA: Meledak 32% Sehari (dengan segmen Jejak Tape).
// Mengikuti Standar Gerak BRAND.md: panel Flow = panggung, lapisan gerak
// penjelas hidup di atasnya per beat narasi (kamera berarah, maskot hidup,
// grafik data asli yang menggambar dirinya, papan bukti Jejak Tape, checklist
// terbangun, transisi penutup-potong dirender DI ATAS kedua adegan).
// SATU trek narasi utuh (narasi-pola.wav); kalimat CTA adalah ekor render
// yang sama, tanpa audio terpisah.

const INK = '#173F35';
const AMBER = '#F5A623';
const RED = '#E5484D';
const GREEN = '#1FA84A';
const SAGE = '#DCE8DC';
const PAPER = '#F7F5EF';
const FPS = 30;
const NARR_END = 114.22; // karaoke terpotong di sini (akhir kal 19)
const CTA_START = 114.78; // kal 20 mulai
export const SHORT3_FRAMES = 3588; // 118,69 dtk narasi + 0,9 ekor = 119,59 dtk
const S = (sec: number) => Math.round(sec * FPS);
const EASE = Easing.bezier(0.45, 0, 0.2, 1);
const KEYWORDS = new Set(['pola', 'meledak', 'volume', 'akumulasi', 'distribusi', 'kerumunan', 'likuiditas', 'dalang', 'ledakan', 'broker', 'bandar', 'tidur', 'jual', 'beli', 'mesinnya']);

const KaraokeKecil: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const words = props.words as { text: string; start: number; end: number; cap: number }[];
  const cur = words.find((w) => t >= w.start && t < w.end + 0.06);
  if (!cur || t > NARR_END) return null;
  const pop = spring({ frame: frame - S(cur.start), fps: FPS, config: { damping: 12, stiffness: 260 } });
  const clean = cur.text.replace(/[.,:]/g, '');
  const isKey = KEYWORDS.has(clean.toLowerCase());
  return (
    <div style={{ position: 'absolute', bottom: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${0.85 + pop * 0.15})`, backgroundColor: 'rgba(23,63,53,0.92)', borderRadius: 999, padding: '10px 30px' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 54, color: isKey ? AMBER : PAPER }}>{clean}</span>
      </div>
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, S(CTA_START)], [0, 1080], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: w, backgroundColor: AMBER }} />;
};

// Panel dengan kamera berarah: zoom + geser menuju titik fokus adegan.
const PanelGerak: React.FC<{ src: string; dur: number; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number }> = ({ src, dur, s0 = 1.02, s1 = 1.12, x0 = 0, x1 = 0, y0 = 0, y1 = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { extrapolateRight: 'clamp', easing: EASE });
  const scale = interpolate(p, [0, 1], [s0, s1]);
  const x = interpolate(p, [0, 1], [x0, x1]);
  const y = interpolate(p, [0, 1], [y0, y1]);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: SAGE }}>
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale}) translate(${x}px, ${y}px)` }} />
    </AbsoluteFill>
  );
};

// Maskot hidup: meluncur masuk dengan spring, lalu melayang halus terus-menerus.
const MaskotHidup: React.FC<{ src: string; width: number; style?: React.CSSProperties; delay?: number }> = ({ src, width, style, delay = 0 }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - delay, fps: FPS, config: { damping: 14, stiffness: 110 } });
  const bob = Math.sin((frame - delay) / 16) * 9;
  const tilt = Math.sin((frame - delay) / 34) * 1.6;
  return (
    <div style={{ position: 'absolute', ...style }}>
      <Img src={staticFile(src)} style={{ width, transform: `translateY(${(1 - masuk) * 190 + bob}px) rotate(${tilt}deg) scale(${0.75 + masuk * 0.25})`, opacity: masuk }} />
    </div>
  );
};

const Muncul: React.FC<{ children: React.ReactNode; delay?: number; style?: React.CSSProperties }> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - delay, fps: FPS, config: { damping: 12, stiffness: 200 } });
  return <div style={{ transform: `scale(${pop})`, opacity: pop, ...style }}>{children}</div>;
};

// ===== Lapisan gerak khusus S1 (koreksi v2) =====
// Judul ticker POLA: huruf pop berjenjang di atas-tengah, lalu mengecil dan
// menetap sebagai kartu ticker di kiri atas; chip pendamping berganti dari
// harga awal "Rp100" menjadi "+31,6%" menjelang menetap.
const JudulTickerS1: React.FC = () => {
  const frame = useCurrentFrame();
  const moveT = interpolate(frame, [S(7.12), S(8.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const left = interpolate(moveT, [0, 1], [190, 56]);
  const top = interpolate(moveT, [0, 1], [292, 272]);
  const scale = interpolate(moveT, [0, 1], [1, 0.36]);
  const swap = interpolate(frame, [S(6.85), S(7.25)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chipPop = spring({ frame: frame - S(1.35), fps: FPS, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{ position: 'absolute', left, top, width: 700, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
      <div style={{ position: 'absolute', inset: -18, backgroundColor: PAPER, borderRadius: 24, opacity: moveT * 0.94, boxShadow: '0 14px 34px rgba(23,63,53,0.28)' }} />
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 26 }}>
        <div style={{ display: 'flex' }}>
          {'POLA'.split('').map((huruf, i) => {
            const pop = spring({ frame: frame - Math.round((0.8 + i * 0.12) * FPS), fps: FPS, config: { damping: 11, stiffness: 240 } });
            return (
              <span key={i} style={{ display: 'inline-block', transform: `scale(${pop}) translateY(${(1 - pop) * 26}px)`, opacity: pop, fontFamily: "'Archivo Black', sans-serif", fontSize: 150, lineHeight: 1, color: INK, textShadow: '0 5px 26px rgba(247,245,239,0.85)' }}>
                {huruf}
              </span>
            );
          })}
        </div>
        <div style={{ position: 'relative', width: 218, height: 88, flexShrink: 0, transform: `scale(${chipPop})`, opacity: chipPop }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: INK, borderRadius: 999, opacity: 1 - swap, transform: `translateY(${-swap * 12}px)` }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: PAPER }}>Rp100</span>
          </div>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: GREEN, borderRadius: 999, opacity: swap, transform: `translateY(${(1 - swap) * 12}px)` }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: '#FFFFFF' }}>+31,6%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Garis harga S1: segmen datar (masa tidur, lengkap dengan ikon Zzz melayang)
// tergambar pada 1,2-3,8 dtk, lalu melonjak tajam bercahaya amber tepat pada
// kata "meledak" (±3,9); titik ujung berdenyut sampai akhir adegan.
const GarisMeledakS1: React.FC = () => {
  const frame = useCurrentFrame();
  const datar = 'M40,330 L190,322 L340,335 L490,325 L640,331';
  const lonjak = 'M640,331 L915,70';
  const drawDatar = interpolate(frame, [S(1.2), S(3.8)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const drawLonjak = interpolate(frame, [S(3.9), S(4.65)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const titikAkhir = spring({ frame: frame - S(4.6), fps: FPS, config: { damping: 12, stiffness: 200 } });
  const pulse = 13 + Math.sin(frame / 5) * 3;
  const zzzMasuk = interpolate(frame, [S(1.7), S(2.2)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const zzzKeluar = interpolate(frame, [S(3.8), S(4.05)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const zzzOp = Math.min(zzzMasuk, zzzKeluar);
  const zzzBob = Math.sin(frame / 9) * 7;
  const simpul: [number, number, number][] = [[40, 330, 0], [190, 322, 0.25], [340, 335, 0.5], [490, 325, 0.75], [640, 331, 1]];
  const datarT = drawDatar / 1000;
  return (
    <div style={{ position: 'absolute', top: 856, left: 60, width: 960, height: 460 }}>
      <svg width="960" height="460">
        <line x1="16" y1="404" x2="944" y2="404" stroke={INK} strokeWidth="4" opacity={0.3} />
        <path d={lonjak} fill="none" stroke={AMBER} strokeWidth="30" strokeLinecap="round" opacity={0.3} pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawLonjak} />
        <path d={datar} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawDatar} />
        <path d={lonjak} fill="none" stroke={AMBER} strokeWidth="11" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawLonjak} />
        {simpul.map(([cx, cy, frac], i) => (
          <circle key={i} cx={cx} cy={cy} r="9" fill="#FFFFFF" stroke={INK} strokeWidth="5" opacity={datarT >= frac - 0.02 ? 1 : 0} />
        ))}
        <circle cx={915} cy={70} r={pulse} fill={AMBER} stroke={INK} strokeWidth="5" opacity={titikAkhir} />
        <text x={36} y={292} fontFamily="Baloo, sans-serif" fontWeight={700} fontSize="36" fill={INK} opacity={datarT > 0.04 ? 1 : 0}>100</text>
      </svg>
      <div style={{ position: 'absolute', left: 262, top: 92 + zzzBob, opacity: zzzOp, transform: 'rotate(-10deg)', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 66, color: INK }}>
        Z<span style={{ fontSize: 47 }}>z</span><span style={{ fontSize: 33 }}>z</span>
      </div>
    </div>
  );
};

// Angka berjalan (pola AngkaBerjalan dari DataViz): harga menghitung naik
// 100 -> 125 seirama lonjakan garis, mulai tepat pada kata "meledak".
const AngkaHargaS1: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(3.9), fps: FPS, config: { damping: 12, stiffness: 220 } });
  const t = interpolate(frame, [S(3.9), S(5.2)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = 1 - Math.pow(1 - t, 3);
  const val = Math.round(100 + 25 * eased);
  return (
    <div style={{ position: 'absolute', top: 722, right: 88, transform: `scale(${pop})`, opacity: pop, fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 98, color: INK, textShadow: '0 5px 26px rgba(247,245,239,0.85)' }}>
      Rp{val}
    </div>
  );
};

const LencanaLedakanS1: React.FC = () => (
  <div style={{ position: 'absolute', top: 968, right: 368 }}>
    <Muncul delay={S(5.2)}>
      <div style={{ backgroundColor: GREEN, padding: '13px 32px', borderRadius: 999, transform: 'rotate(-2deg)', boxShadow: '0 12px 30px rgba(23,63,53,0.35)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 54, color: '#FFFFFF' }}>+31,6%</span>
      </div>
    </Muncul>
  </div>
);

// Grafik harga data asli: garis menggambar dirinya mengikuti narasi;
// batang volume (bila ada) tumbuh berjenjang, batang terakhir sesuai skala
// data sehingga tampak meledak dibanding hari-hari sepi.
const GrafikHarga: React.FC<{
  points: number[];
  volumes?: number[];
  width?: number;
  lineH?: number;
  volH?: number;
  drawFrames?: number;
  drawDelay?: number;
  sitiran?: string;
}> = ({ points, volumes, width = 940, lineH = 330, volH = 175, drawFrames = 180, drawDelay = 8, sitiran }) => {
  const frame = useCurrentFrame();
  const padL = 34;
  const padR = 34;
  const padT = 52;
  const padB = 14;
  const plotW = width - padL - padR;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const stepX = plotW / (points.length - 1);
  const coords = points.map((p, i) => [padL + i * stepX, padT + (1 - (p - min) / range) * (lineH - padT - padB)] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(frame - drawDelay, [0, drawFrames], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const headT = interpolate(frame - drawDelay, [0, drawFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const headIdx = headT * (points.length - 1);
  const hi = Math.min(points.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 13 + Math.sin(frame / 5) * 3;
  const volTop = lineH + 40;
  const svgH = volumes ? volTop + volH + 34 : lineH + 12;
  const maxVol = volumes ? Math.max(...volumes) : 0;
  const barW = (plotW / points.length) * 0.52;
  return (
    <div style={{ width }}>
      <svg width={width} height={svgH}>
        <line x1={padL - 10} y1={lineH} x2={width - padR + 10} y2={lineH} stroke={INK} strokeWidth="4" opacity={0.35} />
        <path d={dAttr} fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
        {coords.map((c, i) => (
          <circle key={i} cx={c[0]} cy={c[1]} r="9" fill="#FFFFFF" stroke={INK} strokeWidth="5" opacity={headIdx >= i - 0.05 ? 1 : 0} />
        ))}
        <circle cx={head[0]} cy={head[1]} r={pulse} fill={AMBER} stroke={INK} strokeWidth="5" />
        <text x={coords[0][0] - 4} y={coords[0][1] - 20} fontFamily="Baloo, sans-serif" fontWeight={700} fontSize="34" fill={INK} opacity={headIdx > 0.1 ? 1 : 0}>{points[0]}</text>
        <text x={coords[coords.length - 1][0] + 6} y={coords[coords.length - 1][1] - 18} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="40" fill={INK} opacity={headT > 0.97 ? 1 : 0}>{points[points.length - 1]}</text>
        {volumes && (
          <>
            <text x={padL - 6} y={volTop - 12} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight={700} fontSize="23" fill="#5A6B60">VOLUME (JUTA LEMBAR)</text>
            {volumes.map((v, i) => {
              const grow = spring({ frame: frame - drawDelay - 24 - i * 7, fps: FPS, config: { damping: 17, stiffness: 110 } });
              const h = Math.max(7, (v / maxVol) * volH) * grow;
              const cx = padL + i * stepX;
              const last = i === volumes.length - 1;
              return (
                <g key={i}>
                  <rect x={cx - barW / 2} y={volTop + volH - h} width={barW} height={h} rx="7" fill={last ? AMBER : '#7FA88C'} stroke={last ? INK : 'none'} strokeWidth={last ? 4 : 0} />
                  {last && (
                    <text x={cx + barW / 2} y={volTop + volH - h - 14} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="38" fill={INK} opacity={grow}>262,6 jt</text>
                  )}
                </g>
              );
            })}
            <line x1={padL - 10} y1={volTop + volH} x2={width - padR + 10} y2={volTop + volH} stroke={INK} strokeWidth="4" opacity={0.35} />
          </>
        )}
      </svg>
      {sitiran && <div style={{ fontSize: 23, color: '#5A6B60', marginTop: 4 }}>{sitiran}</div>}
    </div>
  );
};

const KartuGrafik: React.FC<{ judul: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ judul, children, style }) => (
  <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 28, padding: '30px 26px 20px', boxShadow: '0 20px 50px rgba(23,63,53,0.3)', ...style }}>
    <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK, marginBottom: 12 }}>{judul}</div>
    {children}
  </div>
);

type ToneSinyal = 'akum' | 'dist' | 'netral';
const WARNA_SINYAL: Record<ToneSinyal, string> = { akum: GREEN, dist: RED, netral: '#8A968C' };

const ChipSinyal: React.FC<{ teks: string; tone: ToneSinyal; delay: number; size?: number }> = ({ teks, tone, delay, size = 30 }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - delay, fps: FPS, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{ transform: `scale(${pop})`, opacity: pop, backgroundColor: WARNA_SINYAL[tone], borderRadius: 999, padding: '10px 20px', whiteSpace: 'nowrap', boxShadow: '0 6px 16px rgba(23,63,53,0.25)' }}>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: size, color: '#FFFFFF' }}>{teks}</span>
    </div>
  );
};

const CHIPS9: { teks: string; tone: ToneSinyal }[] = [
  { teks: '24 NOV · AKUMULASI KUAT', tone: 'akum' },
  { teks: '25 NOV · DISTRIBUSI', tone: 'dist' },
  { teks: '26 NOV · DISTRIBUSI', tone: 'dist' },
  { teks: '27 NOV · DISTRIBUSI KUAT', tone: 'dist' },
  { teks: '30 NOV · AKUMULASI KUAT', tone: 'akum' },
  { teks: '1 DES · NETRAL', tone: 'netral' },
  { teks: '2 DES · DISTRIBUSI KUAT', tone: 'dist' },
  { teks: '3 DES · AKUMULASI', tone: 'akum' },
  { teks: '4 DES · AKUMULASI KUAT', tone: 'akum' },
];

// Papan bukti digital Jejak Tape: chip sinyal 9 hari, neraca broker hari
// ledakan, dan chip vonis. Semua angka dari basis data SMtracker.
const PapanBukti: React.FC<{ sceneStart: number }> = ({ sceneStart }) => {
  const frame = useCurrentFrame();
  const barQA = spring({ frame: frame - (S(46.98) - S(sceneStart)), fps: FPS, config: { damping: 17, stiffness: 90 } });
  const barXL = spring({ frame: frame - (S(46.98) - S(sceneStart)) - 10, fps: FPS, config: { damping: 17, stiffness: 90 } });
  const baris = (nama: string, nilai: string, grow: number, warna: string, label: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 205, fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 27, color: INK, lineHeight: 1.15 }}>{label}</div>
      <div style={{ flex: 1, height: 44, backgroundColor: '#EDF1EC', borderRadius: 10, overflow: 'hidden' }}>
        <div style={{ width: `${grow * 100}%`, height: '100%', backgroundColor: warna, borderRadius: 10 }} />
      </div>
      <div style={{ width: 215, fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 31, color: INK }}>{nama} {nilai}</div>
    </div>
  );
  return (
    <div style={{ position: 'absolute', top: 1005, left: 56, right: 56, backgroundColor: 'rgba(255,255,255,0.97)', borderRadius: 26, border: `5px solid ${INK}`, padding: '26px 26px 20px', boxShadow: '0 22px 54px rgba(23,63,53,0.35)' }}>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: INK, letterSpacing: 1, marginBottom: 16 }}>SINYAL BANDAR HARIAN</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {CHIPS9.map((c, i) => (
          <ChipSinyal key={i} teks={c.teks} tone={c.tone} size={24} delay={S(39.7 + i * 0.68) - S(sceneStart)} />
        ))}
      </div>
      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 26, color: INK, letterSpacing: 1, marginTop: 24, marginBottom: 12 }}>NERACA BROKER · 4 DES 2026</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {baris('QA', '+Rp1,25 M', barQA * 1.0, GREEN, 'PEMBELI TERBESAR')}
        {baris('XL', '−Rp1,24 M', barXL * 0.99, RED, 'PENJUAL TERBESAR')}
      </div>
      <div style={{ fontSize: 22, color: '#5A6B60', marginTop: 16 }}>Sumber: SMtracker (broker_flow &amp; broker_activity), 24 Nov–4 Des 2026</div>
    </div>
  );
};

// Diagram lingkaran umpan balik (S5): tiga busur panah menggambar dirinya
// berurutan selama kal 12; pintu keluar menyala di tengah pada kal 13.
const DiagramLingkaran: React.FC<{ sceneStart: number }> = ({ sceneStart }) => {
  const frame = useCurrentFrame();
  const C = 460;
  const R = 295;
  const pt = (deg: number) => [C + R * Math.cos((deg * Math.PI) / 180), C + R * Math.sin((deg * Math.PI) / 180)] as const;
  const arc = (a0: number, a1: number) => {
    const [x0, y0] = pt(a0);
    const [x1, y1] = pt(a1);
    return `M${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
  };
  const busur = [
    { d: arc(185, 278), mulai: S(68.96) - S(sceneStart), warna: GREEN },
    { d: arc(298, 38), mulai: S(71.1) - S(sceneStart), warna: AMBER },
    { d: arc(58, 165), mulai: S(73.2) - S(sceneStart), warna: RED },
  ];
  const labelMuncul = (atSec: number) => spring({ frame: frame - (S(atSec) - S(sceneStart)), fps: FPS, config: { damping: 12, stiffness: 200 } });
  const pintu = spring({ frame: frame - (S(76.3) - S(sceneStart)), fps: FPS, config: { damping: 13, stiffness: 120 } });
  const labelPill = (teks: string, warna: string, atSec: number, style: React.CSSProperties) => {
    const p = labelMuncul(atSec);
    return (
      <div style={{ position: 'absolute', transform: `scale(${p})`, opacity: p, backgroundColor: warna, borderRadius: 999, padding: '12px 28px', boxShadow: '0 8px 20px rgba(23,63,53,0.25)', ...style }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: '#FFFFFF' }}>{teks}</span>
      </div>
    );
  };
  return (
    <div style={{ position: 'absolute', top: 400, left: 80, width: 920, height: 920 }}>
      <svg width="920" height="920" viewBox="0 0 920 920">
        <defs>
          {busur.map((b, i) => (
            <marker key={i} id={`ujung${i}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={b.warna} />
            </marker>
          ))}
        </defs>
        {busur.map((b, i) => {
          const draw = interpolate(frame - b.mulai, [0, 52], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
          return <path key={i} d={b.d} fill="none" stroke={b.warna} strokeWidth="17" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} markerEnd={draw > 940 ? `url(#ujung${i})` : undefined} />;
        })}
      </svg>
      {labelPill('HARGA NAIK', GREEN, 70.9, { top: -36, left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 'fit-content' })}
      {labelPill('ORANG DATANG', '#B5762E', 73.0, { top: 400, right: -56 })}
      {labelPill('HARGA MAKIN NAIK', RED, 75.0, { bottom: -30, left: -40 })}
      {/* Pintu keluar di tengah lingkaran */}
      <div style={{ position: 'absolute', left: '50%', top: '52%', transform: `translate(-50%, -50%) scale(${0.6 + pintu * 0.4})`, opacity: pintu }}>
        <div style={{ width: 250, height: 340, backgroundColor: '#C77F0A', border: `10px solid ${INK}`, borderRadius: '16px 16px 6px 6px', boxShadow: pintu > 0.6 ? '0 0 74px rgba(245,166,35,0.95)' : '0 10px 26px rgba(23,63,53,0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, position: 'relative' }}>
          <div style={{ backgroundColor: '#FFFFFF', borderRadius: 10, padding: '10px 18px', border: `4px solid ${INK}` }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 35, color: INK }}>PINTU KELUAR</span>
          </div>
          <div style={{ position: 'absolute', right: 26, top: 190, width: 22, height: 22, borderRadius: '50%', backgroundColor: INK }} />
          <div style={{ position: 'absolute', bottom: 0, left: 18, right: 18, height: 8, backgroundColor: 'rgba(23,63,53,0.35)', borderRadius: 4 }} />
        </div>
      </div>
    </div>
  );
};

// Checklist papan tulis (S7): baris terbangun mengikuti kata narasi kal 17,
// centang per baris; garis bawah merah pada kesimpulan kal 18 (±107,9).
const ChecklistPapan: React.FC<{ sceneStart: number }> = ({ sceneStart }) => {
  const frame = useCurrentFrame();
  const rows = [
    { teks: 'Berapa lama ia tidur?', at: S(94.2) - S(sceneStart) },
    { teks: 'Volume hari ini vs hari sepi?', at: S(96.94) - S(sceneStart) },
    { teks: 'Siapa yang menjual kepadamu?', at: S(100.36) - S(sceneStart) },
  ];
  const garis = interpolate(frame - (S(107.9) - S(sceneStart)), [0, 24], [0, 620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <div style={{ position: 'absolute', top: 806, left: 392, width: 620 }}>
      {rows.map((r, i) => {
        const masuk = spring({ frame: frame - r.at, fps: FPS, config: { damping: 14, stiffness: 150 } });
        const centang = spring({ frame: frame - r.at - 14, fps: FPS, config: { damping: 11, stiffness: 240 } });
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: 30, transform: `translateX(${(1 - masuk) * 60}px)`, opacity: masuk }}>
            <div style={{ flexShrink: 0, width: 56, height: 56, marginTop: 4, borderRadius: 12, border: `5px solid ${INK}`, backgroundColor: 'rgba(255,255,255,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + centang * 0.4})` }}>
              {centang > 0.25 && <svg width="36" height="36" viewBox="0 0 24 24"><path d="M4 13 L10 19 L20 5" fill="none" stroke={GREEN} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 41, color: INK, lineHeight: 1.18 }}>{r.teks}</span>
          </div>
        );
      })}
      <svg width="620" height="26" style={{ marginTop: 2 }}>
        <path d="M6 14 C 160 6, 320 22, 614 10" fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" pathLength={620} strokeDasharray={620} strokeDashoffset={620 - garis} />
      </svg>
    </div>
  );
};

// Transisi penutup-potong: penutup meluncur masuk, potongan adegan terjadi
// tepat saat layar tertutup penuh, lalu penutup meluncur keluar.
const TutupPotong: React.FC<{ kind: 'amber' | 'bulu' | 'papan' }> = ({ kind }) => {
  const frame = useCurrentFrame(); // lokal 0..18, potongan di frame 9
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

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.9 }) => (
  <Sequence from={S(at)} durationInFrames={FPS * 2}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);

export const Short3: React.FC = () => {
  useFontsReady(["800 96px 'Baloo'", "700 54px 'Baloo'", "800 58px 'Baloo'", "700 40px 'Baloo'", "150px 'Archivo Black'"]);
  const frame = useCurrentFrame();
  const musicVol = (f: number) => (f / FPS > NARR_END ? 0.12 : 0.15);
  return (
    <AbsoluteFill style={{ backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-pola.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={musicVol} />

      {/* S1 Hook (kal 0-1) */}
      <Sequence from={0} durationInFrames={S(11.64)}>
        <PanelGerak src="panels3/pola-s1.jpg" dur={S(11.64)} s0={1.04} s1={1.24} x1={-80} y1={60} />
        <GarisMeledakS1 />
        <AngkaHargaS1 />
        <LencanaLedakanS1 />
        <div style={{ position: 'absolute', top: 118, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul delay={S(3.9)}>
            <Banner text="MELEDAK 32% DALAM SEHARI" size={57} />
          </Muncul>
        </div>
        <JudulTickerS1 />
        <MaskotHidup src="maskot-tunjuk.png" width={370} style={{ bottom: 320, right: 26 }} delay={S(7.12)} />
      </Sequence>

      {/* S2 Masa tidur (kal 2-3): grafik 6 titik + strip chip sinyal */}
      <Sequence from={S(11.64)} durationInFrames={S(23.3) - S(11.64)}>
        <PanelGerak src="panels3/pola-s2.jpg" dur={S(11.66)} s0={1.02} s1={1.12} y1={-12} />
        <div style={{ position: 'absolute', top: 800, left: 70, right: 70 }}>
          <Muncul delay={S(12.3) - S(11.64)}>
            <KartuGrafik judul="HARGA PENUTUPAN POLA (Rp)">
              <GrafikHarga points={[100, 101, 101, 94, 94, 95]} lineH={330} drawFrames={170} drawDelay={S(12.4) - S(11.64)} />
            </KartuGrafik>
          </Muncul>
        </div>
        <div style={{ position: 'absolute', top: 1406, left: 0, right: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, padding: '0 60px' }}>
          {CHIPS9.slice(0, 6).map((c, i) => (
            <ChipSinyal key={i} teks={c.teks} tone={c.tone} delay={S(13.4 + i * 1.5) - S(11.64)} />
          ))}
        </div>
      </Sequence>

      {/* S3 Ledakan (kal 4-6): grafik penuh + volume, lencana 20x */}
      <Sequence from={S(23.3)} durationInFrames={S(38.52) - S(23.3)}>
        <PanelGerak src="panels3/pola-s3.jpg" dur={S(15.22)} s0={1.03} s1={1.18} x1={-50} y1={40} />
        <div style={{ position: 'absolute', top: 560, left: 70, right: 70 }}>
          <Muncul delay={S(24.3) - S(23.3)}>
            <KartuGrafik judul="HARGA + VOLUME POLA">
              <GrafikHarga
                points={[100, 101, 101, 94, 94, 95, 125]}
                volumes={[14.8, 18.0, 9.2, 21.0, 14.4, 13.1, 262.6]}
                lineH={300}
                volH={175}
                drawFrames={200}
                drawDelay={S(28.1) - S(23.3)}
                sitiran="Data perdagangan BEI, 26 Nov–4 Des 2026"
              />
            </KartuGrafik>
          </Muncul>
        </div>
        <Sequence from={S(36.7) - S(23.3)} durationInFrames={S(38.52) - S(36.7)}>
          <div style={{ position: 'absolute', top: 1470, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul>
              <div style={{ backgroundColor: INK, padding: '14px 34px', borderRadius: 999, transform: 'rotate(-1.5deg)', boxShadow: '0 12px 30px rgba(23,63,53,0.35)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 48, color: AMBER }}>VOLUME 20x LIPAT</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
      </Sequence>

      {/* S-DET Jejak Tape (kal 7-9) */}
      <Sequence from={S(38.52)} durationInFrames={S(54.84) - S(38.52)}>
        <PanelGerak src="panels3/pola-sdet.jpg" dur={S(16.32)} s0={1.02} s1={1.1} x1={20} />
        <div style={{ position: 'absolute', top: 140, left: 60 }}>
          <Muncul delay={S(39.0) - S(38.52)}>
            <Banner text="JEJAK TAPE" size={62} />
          </Muncul>
        </div>
        <MaskotHidup src="maskot-pikir.png" width={290} style={{ top: 205, right: 16 }} delay={S(39.3) - S(38.52)} />
        <PapanBukti sceneStart={38.52} />
        <Sequence from={S(52.88) - S(38.52)} durationInFrames={S(54.84) - S(52.88)}>
          <div style={{ position: 'absolute', top: 845, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul>
              <div style={{ backgroundColor: INK, padding: '18px 40px', borderRadius: 16, transform: 'rotate(-2deg)', boxShadow: '0 16px 40px rgba(23,63,53,0.4)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color: AMBER }}>DALANG TUNGGAL: TIDAK ADA</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
      </Sequence>

      {/* S4 Cerita vs fakta (kal 10-11) */}
      <Sequence from={S(54.84)} durationInFrames={S(67.74) - S(54.84)}>
        <PanelGerak src="panels3/pola-s4.jpg" dur={S(12.9)} s0={1.03} s1={1.14} y1={30} />
        <div style={{ position: 'absolute', top: 128, left: 60 }}>
          <Muncul delay={S(57.0) - S(54.84)}>
            <Banner text="CERITA vs FAKTA" size={62} />
          </Muncul>
        </div>
        <MaskotHidup src="maskot-pikir.png" width={250} style={{ bottom: 330, left: 30 }} delay={10} />
      </Sequence>

      {/* S5 Lingkaran umpan balik (kal 12-13), tanpa panel */}
      <Sequence from={S(67.74)} durationInFrames={S(81.56) - S(67.74)}>
        <AbsoluteFill style={{ backgroundColor: PAPER }} />
        <DiagramLingkaran sceneStart={67.74} />
      </Sequence>

      {/* S6 Dua pembeli (kal 14-15): kamera geser kiri ke kanan */}
      <Sequence from={S(81.56)} durationInFrames={S(89.92) - S(81.56)}>
        <PanelGeserS6 dur={S(89.92) - S(81.56)} />
        <MaskotHidup src="maskot-jelaskan.png" width={250} style={{ bottom: 330, left: '50%', marginLeft: -125 }} delay={8} />
      </Sequence>

      {/* S7 Tiga pertanyaan (kal 16-18): checklist di atas papan panel */}
      <Sequence from={S(89.92)} durationInFrames={S(109.18) - S(89.92)}>
        <PanelGerak src="panels3/pola-s7.jpg" dur={S(19.26)} s0={1.01} s1={1.05} />
        <ChecklistPapan sceneStart={89.92} />
        <MaskotHidup src="maskot-tunjuk.png" width={300} style={{ bottom: 320, left: 16 }} delay={S(90.6) - S(89.92)} />
      </Sequence>

      {/* S8 Frame aturan (kal 19) */}
      <Sequence from={S(109.18)} durationInFrames={S(NARR_END) - S(109.18)}>
        <AbsoluteFill style={{ backgroundColor: SAGE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 80, color: INK, lineHeight: 1.3, padding: '0 84px' }}>
            <Muncul delay={S(109.78) - S(109.18)}>Ledakan harga adalah informasi</Muncul>
            <Muncul delay={S(111.9) - S(109.18)}>tentang <span style={{ color: RED }}>KERUMUNAN</span>,</Muncul>
            <Muncul delay={S(112.88) - S(109.18)}>bukan tentang perusahaan.</Muncul>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* CTA (kal 20): satu trek narasi yang sama mengalir masuk */}
      <Sequence from={S(CTA_START)} durationInFrames={SHORT3_FRAMES - S(CTA_START)}>
        <PenutupCTA916 />
      </Sequence>

      {/* Transisi dorong maskot menuju CTA (di atas kedua adegan) */}
      <Sequence from={S(114.2)} durationInFrames={26}>
        <AbsoluteFill style={{ backgroundColor: PAPER, opacity: interpolate(frame, [S(114.2), S(114.2) + 8, S(114.2) + 24], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interpolate(frame, [S(114.2) + 10, S(114.2) + 22], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <Img src={staticFile('maskot-senang.png')} style={{ width: 620, transform: `scale(${interpolate(frame, [S(114.2), S(114.2) + 16], [0.35, 2.6], { extrapolateRight: 'clamp', easing: EASE })})` }} />
        </div>
      </Sequence>

      {/* Transisi penutup-potong di semua batas adegan besar */}
      <Sequence from={S(11.64) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(23.3) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>
      <Sequence from={S(38.52) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(54.84) - 9} durationInFrames={19}><TutupPotong kind="papan" /></Sequence>
      <Sequence from={S(67.74) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>
      <Sequence from={S(81.56) - 9} durationInFrames={19}><TutupPotong kind="papan" /></Sequence>
      <Sequence from={S(89.92) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(109.18) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>

      {/* Efek suara */}
      <Sfx at={0.15} src="sfx/pop.wav" />
      <Sfx at={3.0} src="sfx/naik.wav" volume={0.8} />
      <Sfx at={12.6} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={24.0} src="sfx/whoosh.wav" />
      <Sfx at={28.3} src="sfx/naik.wav" volume={0.8} />
      <Sfx at={36.8} src="sfx/ding.wav" volume={0.8} />
      {CHIPS9.map((_, i) => (
        <Sfx key={i} at={39.7 + i * 0.68} src="sfx/pop.wav" volume={0.35} />
      ))}
      <Sfx at={47.0} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={52.95} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={57.0} src="sfx/pop.wav" />
      <Sfx at={68.8} src="sfx/whoosh-bulu.wav" />
      <Sfx at={76.4} src="sfx/klik.wav" />
      <Sfx at={86.1} src="sfx/turun.wav" volume={0.8} />
      <Sfx at={90.6} src="sfx/pop.wav" />
      <Sfx at={94.35} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={97.09} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={100.51} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={109.9} src="sfx/pop.wav" />
      <Sfx at={114.3} src="sfx/whoosh.wav" />
      <Sfx at={116.5} src="sfx/klik.wav" />
      <Sfx at={117.3} src="sfx/lonceng.wav" volume={0.85} />

      <Sequence from={0} durationInFrames={S(CTA_START)}>
        <LogoCorner />
        <KaraokeKecil />
        <SocialStrip bottom={46} />
        <Progress />
      </Sequence>
    </AbsoluteFill>
  );
};

// Kamera khusus S6: bertahan di sisi kiri (hari sepi), lalu geser berarah
// ke sisi kanan (hari ledakan) mengikuti pergantian kalimat 14 ke 15.
const PanelGeserS6: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const panStart = S(85.4) - S(81.56);
  const panEnd = S(89.2) - S(81.56);
  const x = interpolate(frame, [0, panStart, panEnd, dur], [95, 95, -95, -95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const scale = interpolate(frame, [0, dur], [1.3, 1.36], { extrapolateRight: 'clamp', easing: EASE });
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: SAGE }}>
      <Img src={staticFile('panels3/pola-s6.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale}) translate(${x}px, 0px)` }} />
    </AbsoluteFill>
  );
};
