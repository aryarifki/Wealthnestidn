import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import { BarData } from './DataViz';
import { PenutupCTA916 } from './StyleLab';
import props from './props2.json';

// Video #2 — Disposition Effect, RAKITAN v2 (animasi penuh).
// Panel Flow = panggung; gerak penjelas hidup DI ATAS panel per beat narasi:
// kamera berarah, maskot hidup (meluncur masuk + melayang), elemen beat
// (koin jatuh, panah tergambar, lencana, daftar centang), dan transisi
// penutup-potong memakai bahasa Transisi.tsx (bulu, sapuan amber, papan).

const INK = '#173F35';
const AMBER = '#F5A623';
const RED = '#E5484D';
const GREEN = '#1FA84A';
const SAGE = '#DCE8DC';
const PAPER = '#F7F5EF';
const FPS = 30;
const NARR_END = 73.44;
const CTA_DUR = 5.1; // jeda 0,4 + VO ajakan 3,8 (dipotong dari render narasi utuh) + ekor 0,9
export const SHORT2_FRAMES = Math.ceil((NARR_END + CTA_DUR) * FPS);
const S = (sec: number) => Math.round(sec * FPS);
const EASE = Easing.bezier(0.45, 0, 0.2, 1);
const KEYWORDS = new Set(['jual', 'peluk', 'disposition', 'effect', 'untung', 'rugi', 'salah', 'odean', 'jangkar', 'aturan', 'harapan', 'cuan', 'kerugian', 'menang', 'nyata', 'mahal']);

const LogoCorner: React.FC = () => (
  <div style={{ position: 'absolute', top: 36, right: 40, opacity: 0.95 }}>
    <Img src={staticFile('logo-mark.png')} style={{ width: 92 }} />
  </div>
);

const SocialStrip: React.FC = () => (
  <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
    <div style={{ transform: 'scale(0.68)', display: 'flex', alignItems: 'center', gap: 14, backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 999, padding: '10px 26px', boxShadow: '0 4px 14px rgba(23,63,53,0.18)' }}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.3" fill={INK} /></svg>
      <svg width="28" height="28" viewBox="0 0 24 24" fill={INK}><path d="M16.6 3c.4 2.2 1.8 3.6 4 3.9v3c-1.6 0-3-.5-4-1.3v6.6c0 3.4-2.4 5.8-5.7 5.8A5.6 5.6 0 0 1 5.3 15c0-3.2 2.6-5.7 6-5.5v3.1c-1.5-.3-2.9.8-2.9 2.4 0 1.4 1.1 2.5 2.5 2.5 1.6 0 2.7-1.2 2.7-3V1.5h3z" /></svg>
      <svg width="32" height="32" viewBox="0 0 24 24" fill={INK}><path d="M22 12s0-3.3-.4-4.8c-.2-.9-.9-1.6-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 8.7 2 12 2 12s0 3.3.4 4.8c.2.9.9 1.6 1.8 1.8 1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.5.4-4.8.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" fillRule="evenodd" /></svg>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 38, color: INK }}>@wealthnestidn</span>
    </div>
  </div>
);

const KaraokeKecil: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const words = props.words as { text: string; start: number; end: number; cap: number }[];
  const cur = words.find((w) => t >= w.start && t < w.end + 0.06);
  if (!cur || t > NARR_END) return null;
  const pop = spring({ frame: frame - S(cur.start), fps: FPS, config: { damping: 12, stiffness: 260 } });
  const clean = cur.text.replace(/[.,]/g, '');
  const isKey = KEYWORDS.has(clean.toLowerCase());
  return (
    <div style={{ position: 'absolute', bottom: 148, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${0.85 + pop * 0.15})`, backgroundColor: 'rgba(23,63,53,0.92)', borderRadius: 999, padding: '10px 30px' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 54, color: isKey ? AMBER : PAPER }}>{clean}</span>
      </div>
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const w = interpolate(frame, [0, S(NARR_END)], [0, 1080], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: w, backgroundColor: AMBER }} />;
};

// Panel dengan kamera berarah: zoom + geser menuju titik fokus adegan.
const PanelGerak: React.FC<{ src: string; dur: number; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; rock?: boolean }> = ({ src, dur, s0 = 1.02, s1 = 1.12, x0 = 0, x1 = 0, y0 = 0, y1 = 0, rock = false }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, dur], [0, 1], { extrapolateRight: 'clamp', easing: EASE });
  const scale = interpolate(p, [0, 1], [s0, s1]);
  const x = interpolate(p, [0, 1], [x0, x1]);
  const y = interpolate(p, [0, 1], [y0, y1]);
  const rot = rock ? Math.sin(frame / 46) * 0.7 : 0;
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: SAGE }}>
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale}) translate(${x}px, ${y}px) rotate(${rot}deg)` }} />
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

// Koin + confetti jatuh (adegan rayakan cuan).
const HujanKoin: React.FC<{ dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const items = Array.from({ length: 14 }).map((_, i) => {
    const left = 4 + ((i * 67) % 88);
    const delay = (i * 13) % 90;
    const size = 30 + ((i * 29) % 34);
    const fall = interpolate(frame - delay, [0, 110], [-140, 1620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad) });
    const spin = (frame - delay) * (2 + (i % 3));
    const sway = Math.sin((frame - delay) / 12 + i) * 16;
    const confetti = i % 3 === 0;
    return (
      <div key={i} style={{ position: 'absolute', top: fall, left: `calc(${left}% + ${sway}px)`, width: size, height: confetti ? size * 0.5 : size, borderRadius: confetti ? 4 : '50%', backgroundColor: confetti ? (i % 2 ? RED : GREEN) : AMBER, border: confetti ? 'none' : `4px solid #C77F0A`, transform: `rotate(${spin}deg)`, opacity: frame - delay < 0 || frame > dur - 12 ? 0 : 0.95 }} />
    );
  });
  return <AbsoluteFill style={{ overflow: 'hidden' }}>{items}</AbsoluteFill>;
};

// Panah melengkung yang menggambar dirinya (adegan keraguan: panah turun besar).
const PanahTurun: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame - delay, [0, 42], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <svg width="460" height="560" viewBox="0 0 460 560" style={{ position: 'absolute', top: 330, right: 36 }}>
      <path d="M40 40 C 200 60, 300 200, 330 380" fill="none" stroke={RED} strokeWidth="26" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} />
      {draw > 880 && <path d="M268 330 L336 452 L408 344" fill="none" stroke={RED} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

// Daftar centang aturan (gaya papan tulis, adegan obat).
const DaftarAturan: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { teks: 'Alasan menjual: ditulis', at: S(1.0) },
    { teks: 'Batas rugi: ditetapkan', at: S(3.3) },
  ];
  const masuk = spring({ frame, fps: FPS, config: { damping: 15, stiffness: 130 } });
  return (
    <div style={{ position: 'absolute', top: 470, left: 84, right: 84, transform: `translateY(${(1 - masuk) * 120}px)`, opacity: masuk, backgroundColor: '#FFFFFF', borderRadius: 24, border: `5px solid ${INK}`, padding: '30px 36px', boxShadow: '0 20px 46px rgba(23,63,53,0.32)' }}>
      {rows.map((r, i) => {
        const c = spring({ frame: frame - r.at, fps: FPS, config: { damping: 11, stiffness: 240 } });
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '12px 0' }}>
            <div style={{ width: 58, height: 58, borderRadius: 14, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + c * 0.4})` }}>
              {c > 0.25 && <svg width="38" height="38" viewBox="0 0 24 24"><path d="M4 13 L10 19 L20 5" fill="none" stroke={GREEN} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 44, color: INK }}>{r.teks}</span>
          </div>
        );
      })}
    </div>
  );
};

const GarisPola: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [8, 100], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pop1 = spring({ frame: frame - 46, fps: FPS, config: { damping: 12, stiffness: 200 } });
  const pop2 = spring({ frame: frame - 84, fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: SAGE }}>
      <div style={{ position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 62, color: INK }}>POLA YANG TERJADI</div>
      <svg width="1080" height="760" style={{ position: 'absolute', top: 420, left: 0 }}>
        <line x1="40" y1="640" x2="1040" y2="640" stroke={INK} strokeWidth="5" />
        <path d="M40,300 L300,190 L430,205 L1040,205" fill="none" stroke={GREEN} strokeWidth="10" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} />
        <path d="M40,300 L300,330 L620,430 L1040,600" fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} />
        <circle cx="430" cy="205" r={12 + Math.sin(frame / 6) * 3} fill={GREEN} />
        <circle cx="1040" cy="600" r={12 + Math.sin(frame / 6) * 3} fill={RED} />
      </svg>
      <div style={{ position: 'absolute', top: 470, left: 90, transform: `scale(${pop1})`, transformOrigin: 'left center', fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 42, color: GREEN }}>CUAN: dipotong pendek</div>
      <div style={{ position: 'absolute', top: 1060, left: 90, transform: `scale(${pop2})`, transformOrigin: 'left center', fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 42, color: RED }}>RUGI: dibiarkan membesar</div>
      <div style={{ position: 'absolute', bottom: 260, left: 90, fontSize: 26, color: '#5A6B60' }}>Ilustrasi pola disposition effect</div>
    </AbsoluteFill>
  );
};

// Transisi penutup-potong: penutup meluncur masuk, potongan adegan terjadi
// tepat saat layar tertutup penuh, lalu penutup meluncur keluar.
const TutupPotong: React.FC<{ kind: 'amber' | 'bulu' | 'papan' }> = ({ kind }) => {
  const frame = useCurrentFrame(); // lokal 0..17, potongan di frame 9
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

export const Short2: React.FC = () => {
  useFontsReady(["800 96px 'Baloo'", "700 54px 'Baloo'"]);
  const frame = useCurrentFrame();
  const musicVol = (f: number) => {
    const t = f / FPS;
    if (t > NARR_END) return 0.12;
    if (t >= 20.9 && t <= 31.72) return 0.05;
    return 0.15;
  };
  return (
    <AbsoluteFill style={{ backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-disposition.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={musicVol} />

      {/* S1 Hook */}
      <Sequence from={0} durationInFrames={S(7.5)}>
        <PanelGerak src="panels/panel-s1.jpg" dur={S(7.5)} s0={1.03} s1={1.16} x1={-26} y1={-30} />
        <Sequence from={S(0.15)} durationInFrames={S(3.2)}>
          <div style={{ position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul>
              <div style={{ backgroundColor: '#FFFFFF', padding: '14px 36px', borderRadius: 14, transform: 'rotate(-2deg)', boxShadow: '0 10px 26px rgba(23,63,53,0.25)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 58, color: GREEN }}>NAIK 5%: DIJUAL</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <Sequence from={S(3.4)} durationInFrames={S(4)}>
          <div style={{ position: 'absolute', top: 245, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul>
              <div style={{ backgroundColor: '#FFFFFF', padding: '14px 36px', borderRadius: 14, transform: 'rotate(1.5deg)', boxShadow: '0 10px 26px rgba(23,63,53,0.25)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 58, color: RED }}>RUGI 30%: DIPELUK</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
      </Sequence>

      {/* S2 Nama bias */}
      <Sequence from={S(7.5)} durationInFrames={S(14.52) - S(7.5)}>
        <PanelGerak src="bg-kantor-flow.jpg" dur={S(7)} s0={1.06} s1={1.13} y1={-16} />
        <AbsoluteFill style={{ backgroundColor: 'rgba(220,232,220,0.35)' }} />
        <div style={{ position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul>
            <div style={{ transform: 'rotate(-2deg)', backgroundColor: AMBER, padding: '26px 54px', borderRadius: 18, boxShadow: '0 16px 40px rgba(23,63,53,0.35)', textAlign: 'center' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 96, color: INK, lineHeight: 1.05 }}>DISPOSITION EFFECT</span>
            </div>
          </Muncul>
        </div>
        <MaskotHidup src="maskot-jelaskan.png" width={470} style={{ bottom: 330, right: 30 }} delay={6} />
      </Sequence>

      {/* S3 Rayakan cuan */}
      <Sequence from={S(14.52)} durationInFrames={S(20.9) - S(14.52)}>
        <PanelGerak src="panels/panel-s3.jpg" dur={S(6.4)} s0={1.02} s1={1.1} y1={-24} />
        <HujanKoin dur={S(6.4)} />
      </Sequence>

      {/* S4 Enggan mengaku */}
      <Sequence from={S(20.9)} durationInFrames={S(31.72) - S(20.9)}>
        <PanelGerak src="panels/panel-s4.jpg" dur={S(10.8)} s0={1.04} s1={1.22} x1={-40} y1={-36} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 42%, rgba(229,72,77,${0.10 + Math.sin(frame / 9) * 0.05}) 0%, rgba(229,72,77,0) 55%)` }} />
        <Sequence from={S(26.62) - S(20.9)} durationInFrames={S(5)}>
          <PanahTurun />
        </Sequence>
      </Sequence>

      {/* S5 Data Odean */}
      <Sequence from={S(31.72)} durationInFrames={S(45.84) - S(31.72)}>
        <PanelGerak src="panels/panel-s5.jpg" dur={S(14.1)} s0={1.02} s1={1.07} />
        <div style={{ position: 'absolute', top: 190, left: 70, right: 70, backgroundColor: 'rgba(255,255,255,0.94)', borderRadius: 28, padding: '36px 30px 18px', boxShadow: '0 20px 50px rgba(23,63,53,0.3)' }}>
          <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 50, color: INK, marginBottom: 16 }}>POSISI YANG DIJUAL INVESTOR</div>
          <BarData
            width={880}
            height={430}
            data={[
              { label: 'Untung', value: 14.8, display: '14,8%', tone: 'up' },
              { label: 'Rugi', value: 9.8, display: '9,8%', tone: 'down' },
            ]}
            source="Odean (1998), Journal of Finance; 66 ribu akun"
          />
        </div>
        <Sequence from={S(39.1) - S(31.72)} durationInFrames={S(6.5)}>
          <div style={{ position: 'absolute', top: 800, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul>
              <div style={{ backgroundColor: INK, padding: '14px 34px', borderRadius: 999, transform: 'rotate(-1.5deg)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: AMBER }}>±1,5× LEBIH SERING DIJUAL</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <MaskotHidup src="maskot-tunjuk.png" width={300} style={{ bottom: 320, right: 24 }} delay={4} />
      </Sequence>

      {/* S6 Akibat */}
      <Sequence from={S(45.84)} durationInFrames={S(52.14) - S(45.84)}>
        <GarisPola />
      </Sequence>

      {/* S7 Jangkar */}
      <Sequence from={S(52.14)} durationInFrames={S(58.86) - S(52.14)}>
        <PanelGerak src="panels/panel-s7.jpg" dur={S(6.7)} s0={1.03} s1={1.1} y1={20} rock />
        <MaskotHidup src="maskot-pikir.png" width={300} style={{ bottom: 330, left: 26 }} delay={4} />
      </Sequence>

      {/* S8 Obat — urutan sesuai narasi: stempel dulu (62,04), lalu daftar
          centang terbangun (masuk 62,6; centang 63,6 dan 65,9) dan keduanya
          bertahan sampai adegan berakhir di 69,82. */}
      <Sequence from={S(58.86)} durationInFrames={S(69.82) - S(58.86)}>
        <PanelGerak src="panels/panel-s8.jpg" dur={S(10.96)} s0={1.02} s1={1.13} x1={-20} y1={-28} />
        <Sequence from={S(62.04) - S(58.86)} durationInFrames={S(69.82) - S(62.04)}>
          <div style={{ position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul>
              <div style={{ border: `7px solid ${RED}`, padding: '16px 40px', borderRadius: 12, transform: 'rotate(-6deg)', backgroundColor: 'rgba(255,255,255,0.88)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 62, color: RED }}>TULIS SEBELUM MEMBELI</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        <Sequence from={S(62.6) - S(58.86)} durationInFrames={S(69.82) - S(62.6)}>
          <DaftarAturan />
        </Sequence>
      </Sequence>

      {/* S9 Kalimat penutup — mulai 69,82 (akhir kata "merah"); frasa muncul
          mengikuti ucapannya: 70,36 / 71,54 / ±72,5; teks bertahan sampai
          narasi benar-benar selesai di 73,44. */}
      <Sequence from={S(69.82)} durationInFrames={S(NARR_END) - S(69.82)}>
        <AbsoluteFill style={{ backgroundColor: SAGE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 84, color: INK, lineHeight: 1.3, padding: '0 90px' }}>
            <Muncul delay={16}>Portofolio sehat</Muncul>
            <Muncul delay={52}>dibangun oleh <span style={{ color: '#8C5000' }}>ATURAN</span>,</Muncul>
            <Muncul delay={80}>bukan harapan.</Muncul>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* CTA dengan voice over ajakan */}
      <Sequence from={S(NARR_END)} durationInFrames={S(CTA_DUR)}>
        <PenutupCTA916 />
        <Sequence from={S(0.4)} durationInFrames={S(4.2)}>
          <Audio src={staticFile('narasi-cta.wav')} />
        </Sequence>
      </Sequence>

      {/* Transisi dorong maskot menuju CTA (di atas frame awal CTA) */}
      <Sequence from={S(NARR_END)} durationInFrames={24}>
        <AbsoluteFill style={{ backgroundColor: PAPER, opacity: interpolate(frame, [S(NARR_END), S(NARR_END) + 8, S(NARR_END) + 22], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interpolate(frame, [S(NARR_END) + 10, S(NARR_END) + 20], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <Img src={staticFile('maskot-senang.png')} style={{ width: 620, transform: `scale(${interpolate(frame, [S(NARR_END), S(NARR_END) + 14], [0.35, 2.6], { extrapolateRight: 'clamp', easing: EASE })})` }} />
        </div>
      </Sequence>

      <Sequence from={S(31.72) - 9} durationInFrames={19}>
        <TutupPotong kind="bulu" />
      </Sequence>
      <Sequence from={S(45.84) - 9} durationInFrames={19}>
        <TutupPotong kind="amber" />
      </Sequence>
      <Sequence from={S(58.86) - 9} durationInFrames={19}>
        <TutupPotong kind="papan" />
      </Sequence>

      {/* Efek suara */}
      <Sfx at={0.15} src="sfx/pop.wav" />
      <Sfx at={3.4} src="sfx/turun.wav" volume={0.7} />
      <Sfx at={7.6} src="sfx/pop.wav" />
      <Sfx at={14.7} src="sfx/koin.wav" volume={0.8} />
      <Sfx at={16.6} src="sfx/koin.wav" volume={0.6} />
      <Sfx at={31.45} src="sfx/whoosh-bulu.wav" />
      <Sfx at={33.4} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={39.2} src="sfx/naik.wav" volume={0.8} />
      <Sfx at={39.15} src="sfx/pop.wav" volume={0.7} />
      <Sfx at={45.6} src="sfx/whoosh.wav" />
      <Sfx at={47.1} src="sfx/turun.wav" volume={0.8} />
      <Sfx at={52.3} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={58.6} src="sfx/geser-kertas.wav" volume={0.8} />
      <Sfx at={62.1} src="sfx/pop.wav" />
      <Sfx at={63.6} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={65.9} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={73.3} src="sfx/whoosh.wav" />
      <Sfx at={75.4} src="sfx/klik.wav" />
      <Sfx at={76.2} src="sfx/lonceng.wav" volume={0.85} />

      <Sequence from={0} durationInFrames={S(NARR_END)}>
        <LogoCorner />
        <KaraokeKecil />
        <SocialStrip />
        <Progress />
      </Sequence>
    </AbsoluteFill>
  );
};
