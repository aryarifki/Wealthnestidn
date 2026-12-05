import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import { SocialStrip } from './StyleLab';
import props from './props4.json';

// Contoh 5 detik video #4 — BREN (beat 1 storyboard: hook pembuka).
// Tujuan contoh: persetujuan pemilik kanal atas (1) gerak pembuka hidup sejak
// detik 0 (ticker huruf demi huruf + garis harga menggambar dirinya di atas
// panel Flow dengan kamera berarah) dan (2) posisi caption BARU di pita
// tengah bingkai (pusat vertikal ±58% tinggi, koreksi Adryan 2026-12-05).
// Logo memakai versi HITAM (logo-mark-black.png) karena latar terang —
// aturan kontras logo hitam/putih 2026-12-05. Tanpa maskot (beat hook).

const INK = '#173F35';
const AMBER = '#F5A623';
const GREEN = '#1FA84A';
const SAGE = '#DCE8DC';
const PAPER = '#F7F5EF';
const FPS = 30;
export const SAMPLE_FRAMES = 150; // tepat 5,0 detik
const S = (sec: number) => Math.round(sec * FPS);
const EASE = Easing.bezier(0.45, 0, 0.2, 1);

// Kata "enam" mulai di 2,90 dtk menurut props4 (kalimat 1) — lencana muncul
// tepat di kata "enam hari".
const BADGE_AT = 2.9;
const DRAW_FROM = 1.2;
const DRAW_TO = 4.2;

// Panel panggung dengan kamera berarah: dorong masuk + geser menuju instalasi
// panas bumi (pola PanelGerak Short3, bukan zoom datar satu arah).
const PanelGerak: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { extrapolateRight: 'clamp', easing: EASE });
  const scale = interpolate(p, [0, 1], [1.04, 1.17]);
  const x = interpolate(p, [0, 1], [10, -38]);
  const y = interpolate(p, [0, 1], [0, 30]);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: SAGE }}>
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale}) translate(${x}px, ${y}px)` }} />
    </AbsoluteFill>
  );
};

// Varian Veo: klip animasi Flow (bren-s1-anim.mp4) sebagai latar full-bleed.
// Klip sudah mengandung gerak kamera, jadi TANPA PanelGerak — hanya
// cover-fit. Dimute agar campuran audio identik dengan versi still.
const PanelVeo: React.FC = () => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: SAGE }}>
    <OffthreadVideo
      src={staticFile('panels4/bren-s1-anim.mp4')}
      muted
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  </AbsoluteFill>
);

// Judul ticker BREN: huruf Archivo Black pop berjenjang mulai ±0,3 dtk,
// lengkap ±1,6 dtk, di area atas (pola JudulTickerS1 Short3).
const JudulTicker: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', top: 168, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex' }}>
        {'BREN'.split('').map((huruf, i) => {
          const pop = spring({ frame: frame - S(0.3 + i * 0.18), fps: FPS, config: { damping: 11, stiffness: 240 } });
          return (
            <span key={i} style={{ display: 'inline-block', transform: `scale(${pop}) translateY(${(1 - pop) * 30}px)`, opacity: pop, fontFamily: "'Archivo Black', sans-serif", fontSize: 196, lineHeight: 1, color: INK, textShadow: '0 6px 30px rgba(247,245,239,0.9)' }}>
              {huruf}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Garis harga asli BREN (penutupan 27 Nov–4 Des 2026): menggambar dirinya
// progresif pada 1,2–4,2 dtk, goresan hijau, titik simpul muncul saat kepala
// garis lewat, titik ujung berdenyut + label akhir "2.880".
const HARGA = [2170, 2570, 2780, 2930, 2800, 2880];
const GarisHarga: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 960;
  const H = 360;
  const padL = 34;
  const padR = 170;
  const padT = 54;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const min = Math.min(...HARGA);
  const max = Math.max(...HARGA);
  const range = max - min || 1;
  const stepX = plotW / (HARGA.length - 1);
  const coords = HARGA.map((p, i) => [padL + i * stepX, padT + (1 - (p - min) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(frame, [S(DRAW_FROM), S(DRAW_TO)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headT = interpolate(frame, [S(DRAW_FROM), S(DRAW_TO)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headIdx = headT * (HARGA.length - 1);
  const hi = Math.min(HARGA.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 14 + Math.sin(frame / 5) * 3.5;
  const last = coords[coords.length - 1];
  return (
    <div style={{ position: 'absolute', top: 560, left: 60, width: W, height: H }}>
      <svg width={W} height={H}>
        <line x1={padL - 12} y1={H - 12} x2={W - padR + 30} y2={H - 12} stroke={INK} strokeWidth="4" opacity={0.3} />
        <path d={dAttr} fill="none" stroke={PAPER} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" opacity={0.55} pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
        <path d={dAttr} fill="none" stroke={GREEN} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
        {coords.slice(0, -1).map((c, i) => (
          <circle key={i} cx={c[0]} cy={c[1]} r="9" fill="#FFFFFF" stroke={INK} strokeWidth="5" opacity={headIdx >= i - 0.05 ? 1 : 0} />
        ))}
        <circle cx={head[0]} cy={head[1]} r={pulse} fill={GREEN} stroke="#FFFFFF" strokeWidth="5" opacity={headT > 0.01 ? 1 : 0} />
        <text x={last[0] + 16} y={last[1] + 4} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="46" fill={INK} opacity={headT > 0.97 ? 1 : 0}>2.880</text>
      </svg>
    </div>
  );
};

// Lencana amber "+32,7% / 6 SESI": pop tepat pada kata "enam" (2,90 dtk).
const Lencana: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(BADGE_AT), fps: FPS, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{ position: 'absolute', top: 966, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${pop}) rotate(-2deg)`, opacity: pop, backgroundColor: AMBER, padding: '14px 36px', borderRadius: 999, boxShadow: '0 14px 34px rgba(23,63,53,0.35)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 54, color: INK }}>+32,7% / 6 SESI</span>
      </div>
    </div>
  );
};

// Varian gaya caption baru: lencana yang sama, tetapi dipindah ke atas —
// duduk tepat di bawah garis harga (±40% tinggi bingkai) supaya tidak lagi
// menumpuk dengan caption di pita tengah-bawah.
const LencanaAtas: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(BADGE_AT), fps: FPS, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{ position: 'absolute', top: 780, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${pop}) rotate(-2deg)`, opacity: pop, backgroundColor: AMBER, padding: '14px 36px', borderRadius: 999, boxShadow: '0 14px 34px rgba(23,63,53,0.35)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 54, color: INK }}>+32,7% / 6 SESI</span>
      </div>
    </div>
  );
};

// Caption gaya baru (referensi animasi muncul ala potongan kalimat): SATU
// baris potongan kalimat utuh "enam hari perdagangan." di pusat ±72% tinggi
// bingkai. Kata non-aktif putih solid penuh dengan halo bayangan tinta; kata aktif "hari" adalah
// teks tinta di atas pil amber rapat yang hanya memeluk kata itu. Tanpa
// kotak latar di belakang baris. Muncul memudar+mengembang pada kata "enam"
// (2,90 dtk) dan sudah diam penuh setelah ±3,2 dtk.
const CaptionChunkBaru: React.FC = () => {
  const frame = useCurrentFrame();
  const masuk = interpolate(frame, [S(2.9), S(3.2)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const kataBiasa: React.CSSProperties = {
    fontFamily: 'Baloo, sans-serif',
    fontWeight: 800,
    fontSize: 47,
    lineHeight: 1.15,
    color: '#FFFFFF',
    textShadow: `2px 0 0 ${INK}, -2px 0 0 ${INK}, 0 2px 0 ${INK}, 0 -2px 0 ${INK}, 2px 2px 0 ${INK}, -2px 2px 0 ${INK}, 2px -2px 0 ${INK}, -2px -2px 0 ${INK}, 0 6px 18px rgba(23,63,53,0.55)`,
  };
  return (
    <div style={{ position: 'absolute', top: '72%', left: 0, right: 0, transform: `translateY(-50%) scale(${0.92 + masuk * 0.08})`, opacity: masuk, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 15 }}>
      <span style={kataBiasa}>enam</span>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, lineHeight: 1.15, color: INK, backgroundColor: AMBER, borderRadius: 12, padding: '3px 12px 5px', boxShadow: '0 8px 20px rgba(23,63,53,0.3)' }}>hari</span>
      <span style={kataBiasa}>perdagangan.</span>
    </div>
  );
};

const KEYWORDS = new Set(['naik', 'persen', 'enam', 'hari', 'perdagangan', 'tiga', 'puluh']);

// Karaoke kata per kata versi kecil (pola KaraokeKecil Short3) pada posisi
// BARU: pusat vertikal pil tepat di 58% tinggi bingkai (pita tengah).
const KaraokeTengah: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const words = props.words as { text: string; start: number; end: number; cap: number }[];
  // Kata aktif; pada jeda antar-kalimat kata terakhir ditahan sampai kata
  // berikutnya mulai (di contoh ini jeda 4,14–4,58 dtk).
  const cur = words.find((w) => t >= w.start && t < w.end + 0.06) ?? [...words].reverse().find((w) => t >= w.start);
  if (!cur) return null;
  const pop = spring({ frame: frame - S(cur.start), fps: FPS, config: { damping: 12, stiffness: 260 } });
  const clean = cur.text.replace(/[.,:]/g, '');
  const isKey = KEYWORDS.has(clean.toLowerCase());
  return (
    <div style={{ position: 'absolute', top: '58%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${0.85 + pop * 0.15})`, backgroundColor: 'rgba(23,63,53,0.92)', borderRadius: 999, padding: '10px 30px', boxShadow: '0 10px 26px rgba(23,63,53,0.3)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 54, color: isKey ? AMBER : PAPER }}>{clean}</span>
      </div>
    </div>
  );
};

// Logo HITAM pojok kanan atas (pola LogoCorner StyleLab, berkas hitam untuk
// latar terang sesuai aturan 2026-12-05).
const LogoHitam: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 40 }}>
    <Img src={staticFile('logo-mark-black.png')} style={{ width: 108, height: 108 }} />
  </div>
);

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, SAMPLE_FRAMES], [0, 1080], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: w, backgroundColor: AMBER }} />;
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.9 }) => (
  <Sequence from={S(at)} durationInFrames={FPS * 2}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);

export const SampleBren: React.FC<{ veo?: boolean; captionBaru?: boolean }> = ({ veo = false, captionBaru = false }) => {
  useFontsReady(["196px 'Archivo Black'", "800 54px 'Baloo'", "700 54px 'Baloo'", "800 46px 'Baloo'", "800 64px 'Baloo'"]);
  return (
    <AbsoluteFill style={{ backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-bren-full.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={0.15} />

      {veo ? <PanelVeo /> : <PanelGerak src="panels4/bren-s1.jpg" dur={SAMPLE_FRAMES} />}
      <JudulTicker />
      <GarisHarga />
      {captionBaru ? <LencanaAtas /> : <Lencana />}

      <Sfx at={DRAW_FROM} src="sfx/naik.wav" volume={0.85} />
      <Sfx at={BADGE_AT} src="sfx/pop.wav" />

      <LogoHitam />
      {captionBaru ? <CaptionChunkBaru /> : <KaraokeTengah />}
      <SocialStrip bottom={46} />
      <Progress />
    </AbsoluteFill>
  );
};

// Varian A/B Veo: pohon elemen yang sama persis dengan SampleBren, hanya
// latarnya klip animasi (lihat PanelVeo). Terdaftar sebagai "SampleBrenVeo".
export const SampleBrenVeo: React.FC = () => <SampleBren veo />;

// Varian gaya caption baru: pohon elemen yang sama, hanya lapisan caption
// diganti CaptionChunkBaru dan lencana naik ke bawah garis harga.
// Terdaftar sebagai "SampleBrenCaption".
export const SampleBrenCaption: React.FC = () => <SampleBren captionBaru />;
