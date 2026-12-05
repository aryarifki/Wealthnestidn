import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Loop, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import { Banner, SocialStrip } from './StyleLab';
import props from './props4.json';

// Video #4 — BREN: Akumulasi Bersih, Bertumpu Satu Pembeli (dengan segmen
// Jejak Tape mode gelap). Produksi HIBRIDA SELEKTIF (aturan gerak dinamis
// Adryan 2026-12-05): hanya panel yang subjeknya bergerak alami yang menjadi
// panggung animasi Veo (s1 lembah geotermal dan s2 turbin — uap dan baling
// baling bergerak, kamera diam); panel tanpa gerak subjek alami (s3 ruang
// kendali, sdet papan detektif, s4 papan tulis, s6 penutup) tetap PANEL DIAM
// tanpa gerak kamera program, karena klip zoom in/out berulang ditolak
// (mengganggu pandang). Semua gerak di adegan diam dibawa lapisan Remotion:
// maskot, lapisan data, banner, caption chunk baru, transisi penutup-potong.
// SATU trek narasi utuh yang sudah disetujui (narasi-bren-full.wav, 104,89
// dtk); kalimat CTA adalah ekor render yang sama. Semua timing elemen dari
// timing kata ASR props4.json.
//
// Caption memakai SISTEM BARU (dikunci Adryan 2026-12-05): potongan 2–3 kata
// tampil bersamaan, kata yang sedang diucapkan = teks tinta di pil amber
// rapat, kata lain putih ber-outline tinta, Baloo 800 ±47px, pusat vertikal
// 72% tinggi bingkai, potongan keras tanpa animasi masuk.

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
export const SHORT4_FRAMES = 3174; // 104,89 dtk narasi + 0,9 ekor = 105,8 dtk
const S = (sec: number) => Math.round(sec * FPS);
const EASE = Easing.bezier(0.45, 0, 0.2, 1);
const fmtID = (n: number) => n.toLocaleString('id-ID');

// Batas kalimat (detik, dari props4.json)
const T = {
  s2: 4.58, s3: 11.16, s4: 17.9, s5: 24.06, s6: 30.78, s7: 34.84, s8: 36.82,
  s9: 42.7, s10: 45.92, s11: 51.12, s12: 57.82, s13: 63.0, s14: 68.62,
  s15: 73.86, s16: 77.96, s17: 81.74, s18: 85.34, s19: 91.94, s20: 96.32,
  cta: 101.54,
};

// ---------- Primitif bersama (pola Short3/SampleBren) ----------

// Panggung animasi Veo: klip Flow sebagai latar full-bleed, di-loop untuk
// adegan yang lebih panjang dari klip 8 detik. TANPA gerak kamera program.
const PanelVeo: React.FC<{ src: string; bg?: string }> = ({ src, bg = SAGE }) => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: bg }}>
    <Loop durationInFrames={238}>
      <OffthreadVideo src={staticFile(src)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </Loop>
  </AbsoluteFill>
);

// Panggung DIAM: panel Flow sebagai gambar diam full-bleed. TANPA gerak
// kamera program sama sekali (aturan gerak dinamis Adryan 2026-12-05):
// panggung ini sengaja statis; seluruh gerak adegan datang dari lapisan
// penjelas Remotion di atasnya.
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

// Transisi penutup-potong (sama seperti Short3): penutup meluncur menutupi
// layar, potongan adegan tepat saat tertutup penuh, lalu meluncur keluar.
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
  for (let cap = 0; cap < 20; cap++) { // kalimat 21 (CTA) memakai tata letak penutup sendiri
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
  for (let i = 0; i < 20; i++) if (t >= sentences[i].start) cap = i;
  if (cap < 0) return null;
  // Kata aktif = kata terakhir dalam kalimat yang sudah mulai diucapkan.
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

// ---------- Adegan A: hook (pola SampleBren) ----------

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

const HARGA = [2170, 2570, 2780, 2930, 2800, 2880];
const GarisHarga: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 960; const H = 360;
  const padL = 34; const padR = 170; const padT = 54; const padB = 34;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const min = Math.min(...HARGA); const max = Math.max(...HARGA); const range = max - min || 1;
  const stepX = plotW / (HARGA.length - 1);
  const coords = HARGA.map((p, i) => [padL + i * stepX, padT + (1 - (p - min) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(frame, [S(1.2), S(4.2)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headT = interpolate(frame, [S(1.2), S(4.2)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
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

// Lencana di bawah garis harga (±40% tinggi), jauh dari caption 72%.
const LencanaAtas: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(2.9), fps: FPS, config: { damping: 12, stiffness: 220 } });
  return (
    <div style={{ position: 'absolute', top: 780, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${pop}) rotate(-2deg)`, opacity: pop, backgroundColor: AMBER, padding: '14px 36px', borderRadius: 999, boxShadow: '0 14px 34px rgba(23,63,53,0.35)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 54, color: INK }}>+32,7% / 6 SESI</span>
      </div>
    </div>
  );
};

// ---------- Adegan B: angka berjalan nilai transaksi ----------

// Angka rupiah berjalan dengan desimal koma (mis. 92,4 / 53,5 miliar).
const AngkaRupiah: React.FC<{ ke: number; dariF: number; sampaiF: number; size?: number; color?: string }> = ({ ke, dariF, sampaiF, size = 96, color = INK }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [dariF, sampaiF], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = 1 - Math.pow(1 - t, 3);
  const v = ke * eased;
  return (
    <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color }}>
      Rp{v.toFixed(1).replace('.', ',')} miliar
    </span>
  );
};

// ---------- Adegan C: grafik garis data asli di kartu putih ----------

const GarisDataBren: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 940; const H = 400;
  const padL = 40; const padR = 150; const padT = 64; const padB = 40;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const min = Math.min(...HARGA); const max = Math.max(...HARGA); const range = max - min || 1;
  const stepX = plotW / (HARGA.length - 1);
  const coords = HARGA.map((p, i) => [padL + i * stepX, padT + (1 - (p - min) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(frame, [S(0.3), S(6.0)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headT = interpolate(frame, [S(0.3), S(6.0)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headIdx = headT * (HARGA.length - 1);
  const hi = Math.min(HARGA.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 13 + Math.sin(frame / 5) * 3;
  const peak = coords[3]; // 2.930
  const last = coords[coords.length - 1];
  // Denyut cincin di titik puncak selama beat 5 (lokal: T.s5 - T.s4 = 6,16 dtk)
  const ringOn = frame >= S(T.s5 - T.s4) ? 1 : 0;
  const ringR = 16 + (Math.sin(frame / 4) * 0.5 + 0.5) * 14;
  return (
    <svg width={W} height={H}>
      <line x1={padL - 12} y1={H - 14} x2={W - padR + 40} y2={H - 14} stroke={INK} strokeWidth="4" opacity={0.3} />
      <path d={dAttr} fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
      {coords.map((c, i) => (
        <circle key={i} cx={c[0]} cy={c[1]} r="10" fill="#FFFFFF" stroke={INK} strokeWidth="5" opacity={headIdx >= i - 0.05 ? 1 : 0} />
      ))}
      <circle cx={head[0]} cy={head[1]} r={pulse} fill={AMBER} stroke={INK} strokeWidth="5" opacity={headT > 0.01 && headT < 0.999 ? 1 : 0} />
      <circle cx={peak[0]} cy={peak[1]} r={ringR} fill="none" stroke={AMBER} strokeWidth="6" opacity={ringOn * 0.85} />
      <text x={coords[0][0] + 2} y={coords[0][1] - 22} fontFamily="Baloo, sans-serif" fontWeight={700} fontSize="38" fill={INK} stroke="#FFFFFF" strokeWidth={7} style={{ paintOrder: 'stroke' }} opacity={headIdx > 0.05 ? 1 : 0}>2.170</text>
      <text x={peak[0]} y={peak[1] - 34} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="40" fill={INK} opacity={headIdx > 3.1 ? 1 : 0}>2.930</text>
      <text x={last[0] - 16} y={last[1] - 20} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="44" fill={INK} opacity={headT > 0.97 ? 1 : 0}>2.880</text>
    </svg>
  );
};

// ---------- Adegan D: Jejak Tape (MODE GELAP) ----------
// Semua sub-komponen adegan D menerima frame LOKAL adegan (adegan mulai di
// T.s7 = 34,84 dtk); waktu absolut diubah lewat S(abs - T.s7).

const MapDetektif: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(35.0 - T.s7), fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <div style={{ position: 'absolute', top: 128, left: 60, transform: `scale(${pop})`, opacity: pop, transformOrigin: '0 0' }}>
      <div style={{ width: 130, height: 30, backgroundColor: EMERALD2, border: `3px solid ${GOLD}`, borderBottom: 'none', borderRadius: '12px 12px 0 0', marginLeft: 26 }} />
      <div style={{ backgroundColor: EMERALD, border: `3px solid ${GOLD}`, borderRadius: 14, padding: '16px 30px', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color: GOLD, letterSpacing: 1 }}>JEJAK TAPE — BREN</span>
      </div>
    </div>
  );
};

// 11 kartu sesi terakhir (data broker_flow SMtracker): menyala satu per satu.
const SESI: { tgl: string; label: string; tone: 'kuat' | 'akum' | 'netral' }[] = [
  { tgl: '20 NOV', label: 'KUAT', tone: 'kuat' },
  { tgl: '23 NOV', label: 'NETRAL', tone: 'netral' },
  { tgl: '24 NOV', label: 'KUAT', tone: 'kuat' },
  { tgl: '25 NOV', label: 'NETRAL', tone: 'netral' },
  { tgl: '26 NOV', label: 'KUAT', tone: 'kuat' },
  { tgl: '27 NOV', label: 'NETRAL', tone: 'netral' },
  { tgl: '30 NOV', label: 'KUAT', tone: 'kuat' },
  { tgl: '1 DES', label: 'KUAT', tone: 'kuat' },
  { tgl: '2 DES', label: 'KUAT', tone: 'kuat' },
  { tgl: '3 DES', label: 'AKUMULASI', tone: 'akum' },
  { tgl: '4 DES', label: 'KUAT', tone: 'kuat' },
];
const WARNA_PIN = { kuat: GOLD, akum: '#C0C8C4', netral: '#67766C' };

const KartuSesi: React.FC = () => {
  const frame = useCurrentFrame();
  const hilang = interpolate(frame, [S(T.s10 - T.s7), S(T.s10 - T.s7) + 12], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', top: 300, left: 56, right: 56, opacity: hilang }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        {SESI.map((s, i) => {
          const nyala = spring({ frame: frame - S(37.05 + i * 0.32 - T.s7), fps: FPS, config: { damping: 12, stiffness: 220 } });
          return (
            <div key={i} style={{ width: 148, backgroundColor: EMERALD2, border: `3px solid ${nyala > 0.5 ? WARNA_PIN[s.tone] : 'rgba(227,179,65,0.25)'}`, borderRadius: 14, padding: '12px 6px 10px', textAlign: 'center', transform: `scale(${0.8 + nyala * 0.2})`, opacity: 0.3 + nyala * 0.7, boxShadow: nyala > 0.5 ? '0 10px 26px rgba(0,0,0,0.45)' : 'none' }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: WARNA_PIN[s.tone], margin: '0 auto 8px', boxShadow: nyala > 0.5 ? `0 0 14px ${WARNA_PIN[s.tone]}` : 'none' }} />
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 25, color: CREAM }}>{s.tgl}</div>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 19, color: s.tone === 'kuat' ? GOLD : s.tone === 'akum' ? '#C0C8C4' : '#93A398' }}>{s.label === 'KUAT' ? 'AKUMULASI KUAT' : s.label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: 'center', marginTop: 20, opacity: interpolate(frame, [S(41.3 - T.s7), S(41.9 - T.s7)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 36, color: GOLD }}>8 DARI 11 SESI AKUMULASI · 7 DI ANTARANYA KUAT</span>
      </div>
    </div>
  );
};

// Beat 9: satu "foto" di tengah papan dilingkari benang emas.
const LingkaranEmas: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [S(42.95 - T.s7), S(44.4 - T.s7)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const hilang = interpolate(frame, [S(T.s10 - T.s7), S(T.s10 - T.s7) + 12], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: hilang }}>
      <svg width="700" height="380">
        <ellipse cx="350" cy="190" rx="310" ry="160" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} transform="rotate(-3 350 190)" />
        <circle cx="618" cy="66" r="13" fill={GOLD} opacity={draw > 900 ? 1 : 0} />
      </svg>
    </div>
  );
};

// Beat 10: 48 titik merah menjual vs 8 titik hijau membeli (hitungan program).
const KolomBroker: React.FC = () => {
  const frame = useCurrentFrame();
  const masuk = interpolate(frame, [S(T.s10 - T.s7), S(T.s10 - T.s7) + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const redup = interpolate(frame, [S(T.s14 - T.s7), S(T.s14 - T.s7) + 16], [1, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titik = (i: number, warna: string, mulaiAbs: number, jeda: number) => {
    const on = frame >= S(mulaiAbs + i * jeda - T.s7) ? 1 : 0;
    return <div key={i} style={{ width: 27, height: 27, borderRadius: '50%', backgroundColor: warna, opacity: on, boxShadow: on ? '0 3px 8px rgba(0,0,0,0.4)' : 'none' }} />;
  };
  return (
    <div style={{ position: 'absolute', top: 320, left: 56, right: 56, opacity: masuk * redup, backgroundColor: 'rgba(5,35,27,0.88)', border: `3px solid rgba(227,179,65,0.4)`, borderRadius: 24, padding: '26px 30px 22px', boxShadow: '0 22px 54px rgba(0,0,0,0.5)' }}>
      <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: CREAM, marginBottom: 18 }}>BROKER MENJUAL vs MEMBELI · 4 DES 2026</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: 300 }}>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 30, color: '#FF8A80', marginBottom: 12 }}>MENJUAL · 48</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, width: 300 }}>
            {Array.from({ length: 48 }).map((_, i) => titik(i, RED, 46.4, 0.05))}
          </div>
        </div>
        <div style={{ textAlign: 'center', paddingTop: 60 }}>
          <Muncul delay={S(49.9 - T.s7)}>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 92, color: GOLD, lineHeight: 1 }}>48<span style={{ fontSize: 54, color: CREAM }}> vs </span>8</div>
          </Muncul>
        </div>
        <div style={{ width: 300 }}>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 30, color: '#7ED491', marginBottom: 12, textAlign: 'right' }}>8 · MEMBELI</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, width: 300, justifyContent: 'flex-end' }}>
            {Array.from({ length: 8 }).map((_, i) => titik(i, GREEN, 49.7, 0.12))}
          </div>
        </div>
      </div>
      <div style={{ fontSize: 22, color: '#9DB4A6', marginTop: 18 }}>Sumber: SMtracker (broker_activity), 4 Des 2026</div>
    </div>
  );
};

// Beat 11–12: chip NI raksasa + chip NI 1 Des, dihubungkan benang emas.
const ChipNI: React.FC = () => {
  const frame = useCurrentFrame();
  const pop1 = spring({ frame: frame - S(52.0 - T.s7), fps: FPS, config: { damping: 11, stiffness: 200 } });
  const pop2 = spring({ frame: frame - S(60.02 - T.s7), fps: FPS, config: { damping: 12, stiffness: 210 } });
  const benang = interpolate(frame, [S(60.2 - T.s7), S(61.3 - T.s7)], [0, 340], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <>
      <div style={{ position: 'absolute', top: 985, left: 84, transform: `scale(${pop1})`, opacity: pop1, transformOrigin: '0 0', background: `linear-gradient(135deg, ${GOLD}, #C9932B)`, borderRadius: 22, padding: '20px 28px', boxShadow: '0 20px 48px rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', gap: 24 }}>
        <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 104, color: EMERALD, lineHeight: 1 }}>NI</span>
        <div>
          <AngkaRupiah ke={53.5} dariF={S(54.38 - T.s7)} sampaiF={S(56.4 - T.s7)} size={58} color={EMERALD} />
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 26, color: EMERALD }}>NET BELI 4 DES · BROKER PEMERINTAH</div>
        </div>
      </div>
      <svg style={{ position: 'absolute', top: 1052, left: 700 }} width="180" height="30">
        <path d="M4 15 C 60 2, 120 28, 176 15" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" pathLength={340} strokeDasharray={340} strokeDashoffset={340 - benang} />
      </svg>
      <div style={{ position: 'absolute', top: 1005, right: 84, transform: `scale(${pop2})`, opacity: pop2, transformOrigin: '100% 0', backgroundColor: EMERALD2, border: `4px solid ${GOLD}`, borderRadius: 20, padding: '18px 24px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: GOLD }}>NI — 1 DES</div>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: CREAM }}>+Rp49,0 M</div>
      </div>
    </>
  );
};

// Beat 13: asing keluar — panah merah + label + chip penjual asing (kode saja).
const BarisAsing: React.FC = () => {
  const frame = useCurrentFrame();
  const labelPop = spring({ frame: frame - S(65.3 - T.s7), fps: FPS, config: { damping: 12, stiffness: 210 } });
  const chips = [
    { kode: 'ZP', nilai: '−16,8 M', at: 65.0 },
    { kode: 'YU', nilai: '−8,2 M', at: 65.6 },
    { kode: 'BK', nilai: '−6,0 M', at: 66.2 },
    { kode: 'HD', nilai: '−5,4 M', at: 66.8 },
  ];
  return (
    <div style={{ position: 'absolute', top: 1185, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div style={{ transform: `scale(${labelPop})`, opacity: labelPop, display: 'flex', alignItems: 'center', gap: 16, backgroundColor: 'rgba(5,35,27,0.88)', border: '3px solid rgba(229,72,77,0.65)', borderRadius: 999, padding: '10px 28px' }}>
        <svg width="40" height="34" viewBox="0 0 40 34"><path d="M6 17 H30 M22 6 L32 17 L22 28" fill="none" stroke="#FF8A80" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: '#FF8A80' }}>ASING NET −Rp41,7 M (4 DES)</span>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        {chips.map((c, i) => {
          const pop = spring({ frame: frame - S(c.at - T.s7), fps: FPS, config: { damping: 12, stiffness: 220 } });
          return (
            <div key={i} style={{ transform: `scale(${pop})`, opacity: pop, backgroundColor: 'rgba(90,22,26,0.92)', border: '3px solid rgba(255,138,128,0.5)', borderRadius: 14, padding: '8px 18px' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 31, color: CREAM }}>{c.kode} <span style={{ color: '#FF8A80' }}>{c.nilai}</span></span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Beat 14: tiga benang emas bertemu di chip NI.
const BenangEmas: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [S(69.2 - T.s7), S(71.8 - T.s7)], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const hilang = interpolate(frame, [S(T.s15 - T.s7), S(T.s15 - T.s7) + 10], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <svg style={{ position: 'absolute', top: 0, left: 0, opacity: hilang }} width="1080" height="1920" viewBox="0 0 1080 1920">
      <path d="M120 330 C 200 600, 260 850, 330 1040" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} />
      <path d="M960 330 C 880 620, 700 880, 420 1052" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} />
      <path d="M540 300 C 520 560, 460 830, 375 1046" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - draw} />
    </svg>
  );
};

// Beat 15: chip vonis emas besar (teks persis storyboard).
const ChipVonis: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - S(73.95 - T.s7), fps: FPS, config: { damping: 10, stiffness: 170 } });
  return (
    <div style={{ position: 'absolute', top: 500, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${pop}) rotate(-1.5deg)`, opacity: pop, background: `linear-gradient(135deg, ${GOLD}, #C9932B)`, borderRadius: 24, padding: '30px 46px', boxShadow: '0 26px 64px rgba(0,0,0,0.6)', textAlign: 'center', maxWidth: 940 }}>
        <div style={{ width: 22, height: 22, borderRadius: '50%', backgroundColor: EMERALD, margin: '0 auto 12px' }} />
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 62, color: EMERALD, lineHeight: 1.12 }}>AKUMULASI NYATA</div>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 45, color: EMERALD, lineHeight: 1.2 }}>BERTUMPU SATU PEMBELI DOMINAN</div>
      </div>
    </div>
  );
};

// ---------- Adegan E: pelajaran di papan tulis ----------

const BarisCheck: React.FC<{ teks: string; atF: number }> = ({ teks, atF }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - atF, fps: FPS, config: { damping: 14, stiffness: 150 } });
  const centang = spring({ frame: frame - atF - 14, fps: FPS, config: { damping: 11, stiffness: 240 } });
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18, transform: `translateX(${(1 - masuk) * 60}px)`, opacity: masuk }}>
      <div style={{ flexShrink: 0, width: 56, height: 56, marginTop: 4, borderRadius: 12, border: `5px solid ${INK}`, backgroundColor: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + centang * 0.4})` }}>
        {centang > 0.25 && <svg width="36" height="36" viewBox="0 0 24 24"><path d="M4 13 L10 19 L20 5" fill="none" stroke={GREEN} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </div>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 44, color: INK, lineHeight: 1.2 }}>{teks}</span>
    </div>
  );
};

// Ikon menara kartu kecil yang bergetar (beat 18, kata "rapuh").
const MenaraKartu: React.FC = () => {
  const frame = useCurrentFrame();
  const goyang = frame >= S(90.8 - T.s16) && frame <= S(91.7 - T.s16) ? Math.sin(frame * 2.4) * 4 : 0;
  const pop = spring({ frame: frame - S(88.3 - T.s16), fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <div style={{ transform: `scale(${pop}) rotate(${goyang}deg)`, opacity: pop }}>
      <svg width="150" height="130" viewBox="0 0 150 130">
        <g transform="rotate(-14 45 95)"><rect x="22" y="34" width="46" height="66" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="5" /></g>
        <g transform="rotate(14 105 95)"><rect x="82" y="34" width="46" height="66" rx="7" fill="#FFFFFF" stroke={INK} strokeWidth="5" /></g>
        <rect x="52" y="8" width="46" height="40" rx="7" fill={AMBER} stroke={INK} strokeWidth="5" />
        <line x1="10" y1="112" x2="140" y2="112" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
};

// Beat 19: batang antrean beli menyusut satu per satu. Seluruh blok baru
// masuk di beat 19 (gerbang labelPop), duduk di atas papan tulis.
const AntreanBeli: React.FC = () => {
  const frame = useCurrentFrame();
  const awal = [560, 495, 430, 365, 300];
  const labelPop = spring({ frame: frame - S(92.7 - T.s16), fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <div style={{ position: 'absolute', top: 1100, left: 250, opacity: labelPop }}>
      <div style={{ transform: `scale(${labelPop})`, opacity: labelPop, transformOrigin: '0 0', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: INK, marginBottom: 14 }}>ANTRIAN BELI MENYUSUT</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
        {awal.map((w0, i) => {
          const susut = interpolate(frame, [S(92.7 + i * 0.35 - T.s16), S(93.6 + i * 0.35 - T.s16)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
          return <div key={i} style={{ width: w0 * (1 - susut * 0.68), height: 32, borderRadius: 9, backgroundColor: GREEN, opacity: 0.95 - i * 0.13 - susut * 0.25 }} />;
        })}
      </div>
    </div>
  );
};

// Pembungkus peredup papan bukti saat vonis terpasang (beat 15). WAJIB
// komponen sendiri agar useCurrentFrame membaca frame LOKAL adegan D.
const RedupVonis: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [S(T.s15 - T.s7), S(T.s15 - T.s7) + 14], [1, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ opacity: op }}>{children}</div>;
};

// Tabir pudar beat 6 adegan C (frame lokal Sequence beat 6).
const TabirBeat6: React.FC = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [4, 22], [0, 0.55], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', inset: 0, backgroundColor: PAPER, opacity: op }} />;
};

// ---------- Adegan G: penutup CTA di atas panel s6 ----------

const TombolPantun: React.FC<{ label: string; bg: string; color: string; bell?: boolean; tapAbs: number }> = ({ label, bg, color, bell, tapAbs }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - S(101.75 - T.cta), fps: FPS, config: { damping: 12, stiffness: 180 } });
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

const PenutupBren: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden' }}>
    <PanelDiam src="panels4/bren-s6.jpg" />
    <div style={{ position: 'absolute', top: 165, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
      <Muncul delay={S(101.65 - T.cta)}>
        <Banner text="SUPPORT KANAL INI" size={80} />
      </Muncul>
      <Muncul delay={S(101.85 - T.cta)}>
        <div style={{ width: 880, textAlign: 'center', fontSize: 45, fontWeight: 700, color: INK, lineHeight: 1.35 }}>
          Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.
        </div>
      </Muncul>
    </div>
    <MaskotHidup src="maskot-senang.png" width={540} style={{ top: 520, left: '50%', marginLeft: -270 }} delay={S(101.7 - T.cta)} />
    <div style={{ position: 'absolute', bottom: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30 }}>
      <TombolPantun label="FOLLOW" bg={AMBER} color={INK} bell tapAbs={103.0} />
      <TombolPantun label="BAGIKAN" bg="#FFFFFF" color={INK} tapAbs={103.85} />
    </div>
    <LogoHitam />
    <SocialStrip bottom={52} />
    <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: 1080, backgroundColor: AMBER }} />
  </AbsoluteFill>
);

// ---------- Komposisi utama ----------

export const Short4: React.FC = () => {
  useFontsReady(["196px 'Archivo Black'", "104px 'Archivo Black'", "92px 'Archivo Black'", "800 47px 'Baloo'", "800 54px 'Baloo'", "800 62px 'Baloo'", "700 44px 'Baloo'", "800 40px 'Baloo'"]);
  const frame = useCurrentFrame();
  const musicVol = (f: number) => (f / FPS > T.cta ? 0.12 : 0.15);
  const gelap = frame >= S(T.s7) && frame < S(T.s16);
  return (
    <AbsoluteFill style={{ backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-bren-full.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={musicVol} />

      {/* Adegan A — Hook (kal 1): panggung Veo s1 */}
      <Sequence from={0} durationInFrames={S(T.s2)}>
        <PanelVeo src="panels4/bren-s1-anim.mp4" />
        <JudulTicker />
        <GarisHarga />
        <LencanaAtas />
      </Sequence>

      {/* Adegan B — Identitas + big cap (kal 2–3): panggung Veo s2 */}
      <Sequence from={S(T.s2)} durationInFrames={S(T.s4) - S(T.s2)}>
        <PanelVeo src="panels4/bren-s2-anim.mp4" />
        <div style={{ position: 'absolute', top: 150, left: 60 }}>
          <Muncul delay={S(5.0 - T.s2)}>
            <Banner text="BARITO RENEWABLES ENERGY" size={54} />
          </Muncul>
        </div>
        <MaskotHidup src="maskot-jelaskan.png" width={300} style={{ top: 290, right: 30 }} delay={S(5.2 - T.s2)} outAt={S(11.3 - T.s2)} />
        <Sequence from={S(T.s3) - S(T.s2)} durationInFrames={S(T.s4) - S(T.s3)}>
          <div style={{ position: 'absolute', top: 880, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <Muncul delay={S(13.45 - T.s3)}>
              <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 26, padding: '26px 44px', boxShadow: '0 20px 50px rgba(23,63,53,0.3)', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 32, color: INK, letterSpacing: 1 }}>NILAI TRANSAKSI SEHARI</div>
                <AngkaRupiah ke={92.4} dariF={S(13.48 - T.s3)} sampaiF={S(16.1 - T.s3)} size={100} />
              </div>
            </Muncul>
            <Muncul delay={S(13.7 - T.s3)}>
              <div style={{ backgroundColor: INK, padding: '12px 30px', borderRadius: 999, transform: 'rotate(-1.5deg)', boxShadow: '0 12px 30px rgba(23,63,53,0.35)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: AMBER }}>BIG CAP — GRUP BARITO</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
      </Sequence>

      {/* Adegan C — Grafik harga + pertanyaan (kal 4–6): panel diam s3 */}
      <Sequence from={S(T.s4)} durationInFrames={S(T.s7) - S(T.s4)}>
        <PanelDiam src="panels4/bren-s3.jpg" />
        <div style={{ position: 'absolute', top: 590, left: 70, right: 70 }}>
          <Muncul delay={S(0.15)}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 28, padding: '28px 24px 16px', boxShadow: '0 20px 50px rgba(23,63,53,0.3)' }}>
              <div style={{ textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK, marginBottom: 8 }}>HARGA PENUTUPAN BREN (Rp)</div>
              <GarisDataBren />
              <div style={{ fontSize: 23, color: '#5A6B60', marginTop: 2 }}>Data: SMtracker/IDX — 4 Des 2026</div>
            </div>
          </Muncul>
        </div>
        <Sequence from={S(T.s5) - S(T.s4)} durationInFrames={S(T.s6) - S(T.s5)}>
          <div style={{ position: 'absolute', top: 1200, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul delay={S(2.4)}>
              <div style={{ backgroundColor: GREEN, padding: '13px 32px', borderRadius: 999, transform: 'rotate(-2deg)', boxShadow: '0 12px 30px rgba(23,63,53,0.35)' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: '#FFFFFF' }}>PUNCAK 2.930 (2 DES)</span>
              </div>
            </Muncul>
          </div>
        </Sequence>
        {/* Beat 6: panel meredup, maskot pikir besar + banner pertanyaan */}
        <Sequence from={S(T.s6) - S(T.s4)} durationInFrames={S(T.s7) - S(T.s6)}>
          <TabirBeat6 />
          <div style={{ position: 'absolute', top: 400, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
            <Muncul delay={S(1.6)}>
              <Banner text="SIAPA YANG MEMBELI?" size={58} bg="#FFFFFF" />
            </Muncul>
          </div>
          <MaskotHidup src="maskot-pikir.png" width={430} style={{ top: 600, left: '50%', marginLeft: -215 }} delay={S(0.25)} />
        </Sequence>
      </Sequence>

      {/* Adegan D — Jejak Tape GELAP (kal 7–15): panel diam sdet */}
      <Sequence from={S(T.s7)} durationInFrames={S(T.s16) - S(T.s7)}>
        <PanelDiam src="panels4/bren-sdet.jpg" bg={EMERALD} />
        <AbsoluteFill style={{ backgroundColor: 'rgba(5,35,27,0.16)' }} />
        <MapDetektif />
        <KartuSesi />
        <LingkaranEmas />
        <Sequence from={S(T.s8) - S(T.s7)} durationInFrames={S(T.s9) - S(T.s8)}>
          <MaskotHidup src="maskot-tunjuk.png" width={280} style={{ top: 900, right: 18 }} delay={S(37.3 - T.s8)} />
        </Sequence>
        <Sequence from={S(T.s9) - S(T.s7)} durationInFrames={S(T.s10) - S(T.s9)}>
          <MaskotHidup src="maskot-pikir.png" width={210} style={{ top: 1080, left: 26 }} delay={S(43.1 - T.s9)} />
        </Sequence>
        {/* Isi papan beats 10–14 meredup saat vonis terpasang (beat 15) */}
        <RedupVonis>
          <KolomBroker />
          <ChipNI />
          <BarisAsing />
          <BenangEmas />
        </RedupVonis>
        <Sequence from={S(T.s14) - S(T.s7)} durationInFrames={S(T.s15) - S(T.s14)}>
          <MaskotHidup src="maskot-tunjuk.png" width={225} style={{ top: 175, right: 14 }} delay={S(68.9 - T.s14)} />
        </Sequence>
        <ChipVonis />
      </Sequence>

      {/* Adegan E — Pelajaran papan tulis (kal 16–19): panel diam s4 */}
      <Sequence from={S(T.s16)} durationInFrames={S(T.s20) - S(T.s16)}>
        <PanelDiam src="panels4/bren-s4.jpg" />
        <MaskotHidup src="maskot-jelaskan.png" width={280} style={{ bottom: 150, left: 30 }} delay={S(78.3 - T.s16)} outAt={S(T.s19 - T.s16)} />
        <div style={{ position: 'absolute', top: 620, left: 330, width: 660, display: 'flex', flexDirection: 'column', gap: 44 }}>
          <BarisCheck teks="Banyak pembeli → keyakinan menyebar" atF={S(T.s17 - T.s16) + S(1.0)} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div style={{ flex: 1 }}>
              <BarisCheck teks="Satu pembeli besar → kuat, tapi rapuh" atF={S(T.s18 - T.s16) + S(1.0)} />
            </div>
            <MenaraKartu />
          </div>
        </div>
        <AntreanBeli />
        <Sequence from={S(T.s19) - S(T.s16)} durationInFrames={S(T.s20) - S(T.s19)}>
          <MaskotHidup src="maskot-pikir.png" width={260} style={{ bottom: 150, right: 30 }} delay={S(92.2 - T.s19)} />
        </Sequence>
      </Sequence>

      {/* Adegan F — Lingkaran penuh (kal 20): panggung Veo s1 lagi */}
      <Sequence from={S(T.s20)} durationInFrames={S(T.cta) - S(T.s20)}>
        <PanelVeo src="panels4/bren-s1-anim.mp4" />
        <div style={{ position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul delay={S(98.62 - T.s20)}>
            <Banner text="TANYAKAN: SIAPA YANG MEMBELI?" size={54} />
          </Muncul>
        </div>
        <MaskotHidup src="maskot-jelaskan.png" width={320} style={{ bottom: 330, right: 26 }} delay={S(97.0 - T.s20)} />
      </Sequence>

      {/* Adegan G — CTA (kal 21) */}
      <Sequence from={S(T.cta)} durationInFrames={SHORT4_FRAMES - S(T.cta)}>
        <PenutupBren />
      </Sequence>

      {/* Transisi dorong maskot menuju CTA (di atas kedua adegan) */}
      <Sequence from={S(101.25)} durationInFrames={26}>
        <AbsoluteFill style={{ backgroundColor: PAPER, opacity: interpolate(frame, [S(101.25), S(101.25) + 8, S(101.25) + 24], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interpolate(frame, [S(101.25) + 10, S(101.25) + 22], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <Img src={staticFile('maskot-senang.png')} style={{ width: 620, transform: `scale(${interpolate(frame, [S(101.25), S(101.25) + 16], [0.35, 2.6], { extrapolateRight: 'clamp', easing: EASE })})` }} />
        </div>
      </Sequence>

      {/* Transisi penutup-potong di batas adegan besar */}
      <Sequence from={S(T.s2) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s4) - 9} durationInFrames={19}><TutupPotong kind="papan" /></Sequence>
      <Sequence from={S(T.s7) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>
      <Sequence from={S(T.s16) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s20) - 9} durationInFrames={19}><TutupPotong kind="amber" /></Sequence>

      {/* Efek suara per beat storyboard */}
      <Sfx at={1.2} src="sfx/naik.wav" volume={0.85} />
      <Sfx at={2.9} src="sfx/pop.wav" />
      <Sfx at={5.0} src="sfx/pop.wav" />
      <Sfx at={11.3} src="sfx/geser-kertas.wav" volume={0.6} />
      <Sfx at={13.5} src="sfx/koin.wav" volume={0.8} />
      <Sfx at={14.9} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={19.7} src="sfx/naik.wav" volume={0.5} />
      <Sfx at={21.4} src="sfx/naik.wav" volume={0.5} />
      <Sfx at={22.6} src="sfx/naik.wav" volume={0.5} />
      <Sfx at={26.5} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={32.5} src="sfx/pop.wav" />
      <Sfx at={34.75} src="sfx/whoosh.wav" />
      <Sfx at={35.3} src="sfx/geser-kertas.wav" volume={0.8} />
      {SESI.map((_, i) => (
        <Sfx key={i} at={37.05 + i * 0.32} src="sfx/pop.wav" volume={0.3} />
      ))}
      <Sfx at={43.2} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={47.3} src="sfx/turun.wav" volume={0.7} />
      <Sfx at={49.9} src="sfx/naik.wav" volume={0.7} />
      <Sfx at={53.4} src="sfx/koin.wav" volume={0.85} />
      <Sfx at={56.2} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={60.0} src="sfx/pop.wav" />
      <Sfx at={65.4} src="sfx/turun.wav" volume={0.8} />
      <Sfx at={69.5} src="sfx/whoosh-bulu.wav" volume={0.6} />
      <Sfx at={74.0} src="sfx/ding.wav" volume={1.0} />
      <Sfx at={77.9} src="sfx/whoosh-bulu.wav" />
      <Sfx at={82.8} src="sfx/pop.wav" />
      <Sfx at={86.4} src="sfx/pop.wav" />
      <Sfx at={90.9} src="sfx/turun.wav" volume={0.6} />
      <Sfx at={93.2} src="sfx/geser-kertas.wav" volume={0.7} />
      <Sfx at={98.7} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={103.0} src="sfx/klik.wav" />
      <Sfx at={103.9} src="sfx/lonceng.wav" volume={0.9} />

      {/* Lapisan tetap: logo (hitam terang / putih gelap), caption chunk baru,
          strip sosial, batang progres — di bawah transisi, di atas adegan. */}
      <Sequence from={0} durationInFrames={S(T.cta)}>
        {gelap ? <LogoPutih /> : <LogoHitam />}
        <CaptionChunk />
        <SocialStrip bottom={46} />
        <Progress />
      </Sequence>
    </AbsoluteFill>
  );
};
