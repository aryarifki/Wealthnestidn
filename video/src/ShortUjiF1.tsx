import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import props from './propsUji.json';

// Video UJI Format 1 BARU — FUTR dan FOMO (2026-12-06). BUKAN video resmi;
// uji aturan terkunci 2026-12-06:
// - Latar: aset abstrak ASLI perpustakaan bg-abstrak (bg-01..bg-10 terang,
//   bg-11..bg-20 gelap), tenang/nyaris diam. NOL panel Flow, NOL Veo.
// - Palet Warna Resmi Terminal (BRAND.md): terang #F9EDE1/#1E1A17/#8C5000,
//   gelap #141210/#EBE0D9/#FFB879. Jejak Tape memakai mode GELAP palet ini.
// - Motion graphics membawa ±90–95% isi; maskot 2D kecil dan selektif.
// - Tata letak SERAGAM Format 2: branding TENGAH ATAS (logo mark + strip
//   sosial opacity 0,4 di bawahnya), TANPA logo kanan atas, TANPA strip di
//   bawah caption; blok konten utama di PITA TENGAH (tepi atas ±26–32%,
//   pusat ±42–48% tinggi frame); Zona Aman x 90..990, esensial di atas 1530.
// - Caption potongan 2–3 kata, Baloo ±47px, pusat 72%; pil kata aktif
//   mengikuti mode (terang #8C5000 + putih; gelap #FFB879 + #4B2800);
//   kata lain putih solid + halo tinta tipis; potongan keras.
// - Suara: narasi Take A yang DISETUJUI Adryan (intonasi bervariasi) +
//   jeda hening 0,5 dtk yang DISISIPKAN di 7 batas adegan (aturan napas
//   batas adegan, BRAND.md): narasi-futr-take-a-jeda.wav, 125,83 dtk.
//   Naskah UCAPAN menulis "TEIP" agar "Tape" terucap gaya Inggris "teip"
//   (terverifikasi ASR Take A: "Jejak Tape" menyatu jadi SATU token 0,46 dtk
//   di kedua kalimat; porsi "Tape" terjajar 0,22/0,16 dtk — monosilabik,
//   bandingkan 0,62 dtk "ta-pe" gaya lama); teks caption dari naskah TAMPIL
//   ("Tape"). Timing semua dari ASR Take A + pergeseran jeda.

const FPS = 30;
export const UJI_FRAMES = 3800; // 125,83 dtk narasi ber-jeda + ekor = 126,7 dtk
const S = (sec: number) => Math.round(sec * FPS);
const EASE = Easing.bezier(0.45, 0, 0.2, 1);
const fmtID = (n: number) => Math.round(n).toLocaleString('id-ID');

// Palet Warna Resmi Terminal
const L_BG = '#F9EDE1';
const L_L1 = '#F3E7DB';
const L_L2 = '#EDDFD3';
const L_L3 = '#E7D8CB';
const L_L4 = '#E2D1C4';
const CARD = '#FFFFFF';
const INK = '#1E1A17';
const SUB = '#4E453F';
const ACC = '#8C5000';
const ACCC = '#FFDCC2';
const ACCCT = '#2D1600';
const POS = '#166534';
const NEG = '#991B1B';
const OUTL = '#84746A';

const D_BG = '#141210';
const D_L1 = '#1C1916';
const D_L2 = '#211D1A';
const D_L3 = '#2B2622';
const D_L4 = '#36302A';
const D_TXT = '#EBE0D9';
const D_SUB = '#D7C2B4';
const D_ACC = '#FFB879';
const D_ACCT = '#4B2800';
const D_ACCC = '#6B3B00';
const D_ACCCT = '#FFDCC2';
const D_POS = '#10B981';
const D_NEG = '#F43F5E';
const D_OUTL = '#9F8D83';
const D_OUTLV = '#52443C';

// Batas kalimat (detik, dari propsUji.json; indeks kalimat 1..24)
const T = {
  s2: 6.34, s3: 12.28, s4: 20.02, s5: 27.62, s6: 32.5, s7: 39.84,
  s8: 45.88, s9: 53.1, s10: 57.56, s11: 61.78, s12: 69.1, s13: 73.2,
  s14: 78.18, s15: 80.94, s16: 86.78, s17: 90.38, s18: 96.78, s19: 101.16,
  s20: 104.92, s21: 109.2, s22: 113.9, s23: 117.6, cta: 123.1,
};
const GELAP_DARI = T.s14;
const GELAP_SAMPAI = T.s21;

// Deret terverifikasi (SMtracker, query 2026-12-06)
const SERI = [108, 118, 155, 155, 182, 194];
const SERI_TGL = ['27/11', '30/11', '1/12', '2/12', '3/12', '4/12'];

// ---------- Primitif ----------

const BgImg: React.FC<{ file: string }> = ({ file }) => (
  <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: L_BG }}>
    <Img src={staticFile(`bg-abstrak/${file}`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </AbsoluteFill>
);

const MaskotHidup: React.FC<{ src: string; width: number; style?: React.CSSProperties; delay?: number; outAt?: number }> = ({ src, width, style, delay = 0, outAt }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - delay, fps: FPS, config: { damping: 14, stiffness: 110 } });
  const keluar = outAt === undefined ? 0 : interpolate(frame, [outAt, outAt + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const bob = Math.sin((frame - delay) / 16) * 8;
  const tilt = Math.sin((frame - delay) / 34) * 1.6;
  return (
    <div style={{ position: 'absolute', opacity: masuk * (1 - keluar), ...style }}>
      <Img src={staticFile(src)} style={{ width, transform: `translateY(${(1 - masuk) * 170 + bob + keluar * 140}px) rotate(${tilt}deg) scale(${0.75 + masuk * 0.25})` }} />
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

const Glyph: React.FC<{ kind: 'ig' | 'tt' | 'yt'; color: string }> = ({ kind, color }) => {
  if (kind === 'ig')
    return (
      <svg width="30" height="30" viewBox="0 0 34 34">
        <rect x="3" y="3" width="28" height="28" rx="8" fill="none" stroke={color} strokeWidth="3.4" />
        <circle cx="17" cy="17" r="6.4" fill="none" stroke={color} strokeWidth="3.4" />
        <circle cx="25.4" cy="8.6" r="2.4" fill={color} />
      </svg>
    );
  if (kind === 'yt')
    return (
      <svg width="34" height="30" viewBox="0 0 38 34">
        <rect x="2" y="5" width="34" height="24" rx="7" fill={color} />
        <path d="M15.5 12.5 L24.5 17 L15.5 21.5 Z" fill="#FFFFFF" />
      </svg>
    );
  return (
    <svg width="27" height="30" viewBox="0 0 30 34">
      <path d="M19 3 v17.5 a6.8 6.8 0 1 1 -4.6 -6.4" fill="none" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M19 3 q1.5 6.5 8 8" fill="none" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
};

// Branding TENGAH ATAS (seragam semua format): logo mark + strip sosial
// opacity 0,4 tepat di bawahnya. Warna mengikuti mode adegan.
const BrandingAtas: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gelap = t >= GELAP_DARI && t < GELAP_SAMPAI;
  const warna = gelap ? D_TXT : INK;
  return (
    <div style={{ position: 'absolute', top: 42, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Img src={staticFile(gelap ? 'logo-mark-white.png' : 'logo-mark-black.png')} style={{ width: 92, height: 92 }} />
      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 11, opacity: 0.4 }}>
        <Glyph kind="ig" color={warna} />
        <Glyph kind="tt" color={warna} />
        <Glyph kind="yt" color={warna} />
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 30, color: warna, marginLeft: 2 }}>@wealthnestidn</span>
      </div>
    </div>
  );
};

// Transisi penutup-potong perpustakaan, diwarnai palet Terminal.
const TutupPotong: React.FC<{ kind: 'aksen' | 'bulu' | 'papan' | 'gelap' }> = ({ kind }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 9, 18], [-115, 0, 115], { easing: EASE });
  if (kind === 'papan') {
    return (
      <div style={{ position: 'absolute', top: 90, bottom: 90, width: '112%', left: `${x}%`, backgroundColor: '#FFFFFF', borderRadius: 28, border: `6px solid ${INK}`, boxShadow: '0 24px 60px rgba(30,26,23,0.3)' }}>
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18 }}>
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: INK }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: POS }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: NEG }} />
        </div>
      </div>
    );
  }
  const isi = kind === 'aksen' ? ACCC : kind === 'gelap' ? D_BG : L_L2;
  return (
    <>
      <div style={{ position: 'absolute', top: -80, bottom: -80, width: '118%', left: `${x}%`, backgroundColor: isi, transform: 'rotate(2deg)', boxShadow: '0 0 70px rgba(30,26,23,0.3)' }} />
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

// ---------- Caption potongan 2–3 kata (pil mengikuti mode) ----------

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
const N_KALIMAT = 24;
const POTONGAN: Potongan[] = (() => {
  const words = props.words as KataASR[];
  const sentences = props.sentences as Kalimat[];
  const hasil: Potongan[] = [];
  for (let cap = 0; cap < N_KALIMAT - 1; cap++) { // kalimat terakhir (CTA) memakai tata letak penutup sendiri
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
  const gelap = t >= GELAP_DARI && t < GELAP_SAMPAI;
  const sentences = props.sentences as Kalimat[];
  let cap = -1;
  for (let i = 0; i < N_KALIMAT - 1; i++) if (t >= sentences[i].start) cap = i;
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
    textShadow: `2px 0 0 ${INK}, -2px 0 0 ${INK}, 0 2px 0 ${INK}, 0 -2px 0 ${INK}, 2px 2px 0 ${INK}, -2px 2px 0 ${INK}, 2px -2px 0 ${INK}, -2px -2px 0 ${INK}, 0 6px 18px rgba(30,26,23,0.5)`,
  };
  const pilBg = gelap ? D_ACC : ACC;
  const pilFg = gelap ? D_ACCT : '#FFFFFF';
  return (
    <div style={{ position: 'absolute', top: '72%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 15, flexWrap: 'wrap', padding: '0 40px' }}>
      {target.kata.map((k, i) => i === indeksAktif ? (
        <span key={i} style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, lineHeight: 1.15, color: pilFg, backgroundColor: pilBg, borderRadius: 12, padding: '3px 12px 5px', boxShadow: '0 8px 20px rgba(30,26,23,0.3)' }}>{k.tampil}</span>
      ) : (
        <span key={i} style={gayaBiasa}>{k.tampil}</span>
      ))}
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const gelap = t >= GELAP_DARI && t < GELAP_SAMPAI;
  const w = interpolate(frame, [0, S(T.cta)], [0, 1080], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: w, backgroundColor: gelap ? D_ACC : ACC }} />;
};

// ---------- Komponen data ----------

// Penghitung angka: mulai bersamaan frasa angkanya, mendarat di nilai akhir.
const Penghitung: React.FC<{ to: number; mulai: number; durasi: number; format: (n: number) => string; size?: number; color?: string }> = ({ to, mulai, durasi, format, size = 64, color = INK }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = interpolate(t, [mulai, mulai + durasi], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  return <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color }}>{format(to * p)}</span>;
};

const rpM = (v: number) => 'Rp' + (v / 100).toFixed(2).replace('.', ',') + ' M';

// Garis seri harga yang menggambar dirinya (waktu LOKAL Sequence).
const GarisSeri: React.FC<{ data: number[]; labels: string[]; dari: number; sampai: number; warna?: string; tinggi?: number; labelAkhir?: string }> = ({ data, labels, dari, sampai, warna = POS, tinggi = 300, labelAkhir }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const W = 900; const H = tinggi;
  const padL = 36; const padR = 150; const padT = 52; const padB = 56;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const min = Math.min(...data); const max = Math.max(...data); const range = (max - min) * 1.15 || 1;
  const lo = min - (max - min) * 0.07;
  const stepX = plotW / (data.length - 1);
  const coords = data.map((p, i) => [padL + i * stepX, padT + (1 - (p - lo) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(t, [dari, sampai], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headT = interpolate(t, [dari, sampai], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headIdx = headT * (data.length - 1);
  const hi = Math.min(data.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 12 + Math.sin(frame / 5) * 3;
  const last = coords[coords.length - 1];
  return (
    <svg width={W} height={H}>
      <path d={dAttr} fill="none" stroke={warna} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
      {coords.map((c, i) => (
        <g key={i} opacity={headIdx >= i - 0.05 ? 1 : 0}>
          <circle cx={c[0]} cy={c[1]} r="8" fill="#FFFFFF" stroke={INK} strokeWidth="5" />
          <text x={c[0]} y={H - 14} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="27" fill={SUB}>{labels[i]}</text>
          <text x={c[0]} y={c[1] - 20} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="34" fill={INK}>{data[i]}</text>
        </g>
      ))}
      <circle cx={head[0]} cy={head[1]} r={pulse} fill={warna} stroke="#FFFFFF" strokeWidth="5" opacity={headT > 0.01 && headT < 0.999 ? 1 : 0} />
      {labelAkhir && (
        <text x={last[0] + 16} y={last[1] + 8} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="40" fill={warna} opacity={headT > 0.97 ? 1 : 0}>{labelAkhir}</text>
      )}
    </svg>
  );
};

const Sitiran: React.FC<{ gelap?: boolean; style?: React.CSSProperties }> = ({ gelap, style }) => (
  <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 23, color: gelap ? D_SUB : SUB, opacity: 0.85, ...style }}>
    Data: SMtracker/IDX
  </div>
);

const BannerAksen: React.FC<{ text: string; size?: number; rotate?: number }> = ({ text, size = 62, rotate = -2 }) => (
  <div style={{ display: 'inline-block', backgroundColor: ACC, transform: `rotate(${rotate}deg)`, padding: '13px 32px', borderRadius: 10, boxShadow: '0 10px 24px rgba(30,26,23,0.25)' }}>
    <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color: '#FFFFFF', letterSpacing: 0.5 }}>{text}</span>
  </div>
);

const Kartu: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ backgroundColor: CARD, borderRadius: 24, boxShadow: '0 18px 44px rgba(30,26,23,0.20)', ...style }}>{children}</div>
);

// ---------- Adegan 1: pembuka (kal 1–2) — bg-04 gelombang ----------

const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <BgImg file="bg-04.jpg" />
      <div style={{ position: 'absolute', top: 500, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex' }}>
          {'FUTR'.split('').map((huruf, i) => {
            const pop = spring({ frame: frame - S(0.05 + i * 0.16), fps: FPS, config: { damping: 11, stiffness: 240 } });
            return (
              <span key={i} style={{ display: 'inline-block', transform: `scale(${pop}) translateY(${(1 - pop) * 30}px)`, opacity: pop, fontFamily: "'Archivo Black', sans-serif", fontSize: 200, lineHeight: 1, color: INK, textShadow: '0 6px 30px rgba(249,237,225,0.95)' }}>
                {huruf}
              </span>
            );
          })}
        </div>
      </div>
      <Kartu style={{ position: 'absolute', top: 770, left: 90, width: 900, height: 330 }}>
        <GarisSeri data={SERI} labels={SERI_TGL} dari={0.55} sampai={1.51} warna={POS} tinggi={300} labelAkhir="+79,6%" />
      </Kartu>
      <Sequence from={S(1.51)} durationInFrames={S(T.s2) - S(1.51)}>
        <div style={{ position: 'absolute', top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul>
            <div style={{ backgroundColor: ACCC, borderRadius: 999, padding: '12px 34px', boxShadow: '0 10px 24px rgba(30,26,23,0.22)' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: ACCCT }}>+79,6% · 5 SESI PERDAGANGAN</span>
            </div>
          </Muncul>
        </div>
      </Sequence>
      <Sequence from={S(T.s2)} durationInFrames={S(T.s3) - S(T.s2)}>
        <MaskotHidup src="maskot2d-sambut.png" width={175} style={{ left: 96, top: 1100 }} delay={S(0.15)} />
        <div style={{ position: 'absolute', top: 1170, left: 0, right: 0, display: 'flex', justifyContent: 'center', paddingLeft: 150 }}>
          <Muncul delay={S(0.25)}>
            <BannerAksen text="TIDUR → MELEDAK" size={54} />
          </Muncul>
        </div>
      </Sequence>
    </>
  );
};

// ---------- Adegan 2: tidur berminggu-minggu (kal 3–4) — bg-01 titik grid ----------

const GrafikDatar: React.FC = () => {
  const frame = useCurrentFrame();
  const W = 900; const H = 320;
  const pts: string[] = [];
  for (let x = 70; x <= 830; x += 10) {
    const y = 168 + Math.sin(x / 47) * 20 + Math.sin(x / 13.7) * 6;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const dotX = 70 + ((frame * 3.2) % 760);
  const dotY = 168 + Math.sin(dotX / 47) * 20 + Math.sin(dotX / 13.7) * 6;
  return (
    <svg width={W} height={H}>
      <line x1={60} y1={88} x2={840} y2={88} stroke={OUTL} strokeWidth="3" strokeDasharray="10 8" />
      <line x1={60} y1={248} x2={840} y2={248} stroke={OUTL} strokeWidth="3" strokeDasharray="10 8" />
      <text x={66} y={72} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="32" fill={SUB}>128</text>
      <text x={66} y={282} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="32" fill={SUB}>105</text>
      <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" opacity={0.75} />
      <circle cx={dotX} cy={dotY} r="14" fill={ACC} stroke="#FFFFFF" strokeWidth="5" />
    </svg>
  );
};

const Adegan2: React.FC = () => (
  <>
    <BgImg file="bg-01.jpg" />
    <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 540, left: 90 }}>
      <Kartu style={{ width: 900, height: 470 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 34px 0' }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: INK }}>PENUTUPAN · 13–27 NOV 2026</span>
          <span style={{ backgroundColor: L_L3, borderRadius: 999, padding: '6px 20px', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 28, color: SUB }}>SEPI</span>
        </div>
        <GrafikDatar />
        <div style={{ padding: '0 34px', fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 26, color: SUB }}>bergerak sempit di kisaran 105–128, berhari-hari</div>
      </Kartu>
    </Muncul>
    <div style={{ position: 'absolute', top: 1065, left: 90, width: 900, display: 'flex', justifyContent: 'space-between' }}>
      <Muncul delay={S(T.s4 - T.s3 + 0.35)}>
        <div style={{ backgroundColor: ACCC, borderRadius: 16, padding: '13px 24px', boxShadow: '0 10px 24px rgba(30,26,23,0.2)' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: ACCCT }}>NILAI ±Rp1–6 M / HARI</span>
        </div>
      </Muncul>
      <Muncul delay={S(T.s4 - T.s3 + 1.25)}>
        <div style={{ backgroundColor: CARD, border: `3px solid ${OUTL}`, borderRadius: 16, padding: '13px 24px', boxShadow: '0 10px 24px rgba(30,26,23,0.16)' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: INK }}>FREKUENSI &lt; 4.000× / HARI</span>
        </div>
      </Muncul>
    </div>
    <Sitiran style={{ position: 'absolute', top: 1185, left: 90 }} />
  </>
);

// ---------- Adegan 3: ledakan dimulai (kal 5–7) — bg-06 siluet batang ----------

const Adegan3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const tumbuh = (dari: number) => interpolate(t, [dari, dari + 1.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const skala = (v: number) => (v / 55) * 285;
  const chipHarga = (label: string, aktif: boolean) => (
    <span style={{ backgroundColor: aktif ? ACC : L_L2, borderRadius: 999, padding: '7px 22px', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 31, color: aktif ? '#FFFFFF' : SUB }}>{label}</span>
  );
  const stamp = spring({ frame: frame - S(7.64), fps: FPS, config: { damping: 11, stiffness: 230 } });
  return (
    <>
      <BgImg file="bg-06.jpg" />
      <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 520, left: 90 }}>
        <Kartu style={{ width: 900, height: 600 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 34px 0' }}>
            <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: INK }}>NILAI TRANSAKSI HARIAN</span>
            <div style={{ display: 'flex', gap: 10 }}>
              {chipHarga('108', true)}
              {chipHarga('118', t >= 0.3)}
              {chipHarga('155', t >= 4.88)}
            </div>
          </div>
          <svg width={900} height={400} style={{ marginTop: 6 }}>
            <line x1={70} y1={400 - 46 - skala(6.3)} x2={840} y2={400 - 46 - skala(6.3)} stroke={NEG} strokeWidth="3" strokeDasharray="10 8" />
            {/* Label garis maks DIPINDAH ke legenda kiri-atas plot (perbaikan v2):
                posisi lama di bawah garis tertutup batang 30 Nov (digambar sesudah teks). */}
            <line x1={74} y1={33} x2={128} y2={33} stroke={NEG} strokeWidth="3" strokeDasharray="10 8" />
            <text x={140} y={42} fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="24" fill={NEG}>MAKS HARI SEPI: Rp6,3 M</text>
            <rect x={190} y={400 - 46 - skala(3.69) * tumbuh(0.38)} width={170} height={skala(3.69) * tumbuh(0.38)} rx={10} fill={L_L4} />
            <rect x={520} y={400 - 46 - skala(49.41) * tumbuh(5.19)} width={170} height={skala(49.41) * tumbuh(5.19)} rx={10} fill={ACC} />
            <text x={275} y={400 - 82 - skala(3.69)} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="36" fill={INK} opacity={tumbuh(0.38)}>Rp3,69 M</text>
            <text x={605} y={301} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="37" fill="#FFFFFF" opacity={tumbuh(5.19)}>Rp49,41 M</text>
            <text x={275} y={400 - 8} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="27" fill={SUB}>30 NOV</text>
            <text x={605} y={400 - 8} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="27" fill={SUB}>1 DES</text>
          </svg>
          <Sitiran style={{ padding: '0 34px' }} />
        </Kartu>
      </Muncul>
      <div style={{ position: 'absolute', top: 706, left: 250, transform: `rotate(-9deg) scale(${stamp})`, opacity: stamp, backgroundColor: NEG, borderRadius: 14, padding: '12px 26px', boxShadow: '0 14px 30px rgba(30,26,23,0.3)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: '#FFFFFF' }}>+31% DALAM SEHARI</span>
      </div>
      <Sequence from={S(T.s7 - T.s5)} durationInFrames={S(T.s8 - T.s7)}>
        <div style={{ position: 'absolute', top: 1165, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: SUB }}>VOLUME 1 DES</span>
            <Penghitung to={331984900} mulai={0.09} durasi={2.85} format={fmtID} size={60} />
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: SUB }}>LEMBAR</span>
          </div>
          <Muncul delay={S(2.9)}>
            <div style={{ backgroundColor: ACCC, borderRadius: 999, padding: '8px 26px' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 36, color: ACCCT }}>SENILAI Rp49,41 M</span>
            </div>
          </Muncul>
        </div>
      </Sequence>
    </>
  );
};

// ---------- Adegan 4: hari tergila (kal 8–11) — bg-02 diagonal ----------

const BarisPenghitung: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '20px 6px' }}>
    <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 29, color: SUB }}>{label}</span>
    {children}
  </div>
);

const Adegan4: React.FC = () => (
  <>
    <BgImg file="bg-02.jpg" />
    <Sequence from={0} durationInFrames={S(T.s10 - T.s8)}>
      <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 520, left: 90 }}>
        <Kartu style={{ width: 900, height: 570, padding: '28px 34px' }}>
          <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: INK }}>3 DESEMBER 2026 — HARI TERGILA</div>
          <div style={{ borderBottom: `3px solid ${L_L3}`, marginTop: 8 }}>
            <BarisPenghitung label="VOLUME (LEMBAR)">
              <Penghitung to={579539300} mulai={0.22} durasi={4.28} format={fmtID} size={58} />
            </BarisPenghitung>
          </div>
          <div style={{ borderBottom: `3px solid ${L_L3}` }}>
            <BarisPenghitung label="NILAI TRANSAKSI">
              <Penghitung to={10643} mulai={4.64} durasi={2.0} format={rpM} size={58} color={ACC} />
            </BarisPenghitung>
          </div>
          <div>
            <BarisPenghitung label="FREKUENSI (KALI)">
              <Penghitung to={46873} mulai={7.22} durasi={3.48} format={fmtID} size={58} />
            </BarisPenghitung>
          </div>
          <Sitiran style={{ marginTop: 2 }} />
        </Kartu>
      </Muncul>
    </Sequence>
    <Sequence from={S(T.s10 - T.s8)} durationInFrames={S(T.s12 - T.s10)}>
      <Muncul delay={S(0.1)} style={{ position: 'absolute', top: 520, left: 90 }}>
        <Kartu style={{ width: 900, height: 570 }}>
          <div style={{ padding: '26px 34px 0', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: INK }}>HARGA PENUTUPAN — 5 SESI LEDAKAN</div>
          <GarisSeri data={SERI} labels={SERI_TGL} dari={1.08} sampai={6.21} warna={POS} tinggi={310} />
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
            <Muncul delay={S(T.s11 - T.s10 + 0.35)}>
              <div style={{ backgroundColor: ACCC, borderRadius: 999, padding: '10px 30px' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: ACCCT }}>108 → 194 · +79,6% DALAM 5 SESI</span>
              </div>
            </Muncul>
          </div>
          <Sitiran style={{ padding: '10px 34px 0' }} />
        </Kartu>
      </Muncul>
    </Sequence>
  </>
);

// ---------- Adegan 5: tanpa katalis (kal 12–13) — bg-03 busur ----------

const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const stamp = spring({ frame: frame - S(1.77), fps: FPS, config: { damping: 11, stiffness: 240 } });
  const kacaX = 300 + Math.sin(Math.max(0, t - 0.5) * 1.5) * 150;
  return (
    <>
      <BgImg file="bg-03.jpg" />
      <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 540, left: 90 }}>
        <div style={{ width: 600, height: 470, backgroundColor: CARD, border: `5px dashed ${OUTL}`, borderRadius: 24, boxShadow: '0 18px 44px rgba(30,26,23,0.18)', padding: '28px 32px' }}>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: INK }}>PENGUMUMAN · AKSI KORPORASI</div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ height: 20, borderRadius: 8, backgroundColor: L_L2, marginTop: 30, width: `${88 - i * 13}%` }} />
          ))}
          <div style={{ marginTop: 36, fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 28, color: SUB }}>tidak ada isinya…</div>
        </div>
      </Muncul>
      <svg style={{ position: 'absolute', top: 660, left: 0 }} width={1080} height={300}>
        <g transform={`translate(${kacaX}, 60)`} opacity={t > 0.5 ? 1 : 0}>
          <circle cx={0} cy={0} r={72} fill="rgba(255,255,255,0.3)" stroke={INK} strokeWidth={11} />
          <line x1={52} y1={52} x2={118} y2={118} stroke={INK} strokeWidth={17} strokeLinecap="round" />
        </g>
      </svg>
      <div style={{ position: 'absolute', top: 800, left: 105, transform: `rotate(-9deg) scale(${stamp})`, opacity: stamp, border: `7px solid ${NEG}`, borderRadius: 14, padding: '12px 26px', backgroundColor: 'rgba(255,255,255,0.85)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 50, color: NEG }}>TIDAK ADA AKSI KORPORASI</span>
      </div>
      <MaskotHidup src="maskot2d-bingung.png" width={205} style={{ left: 755, top: 600 }} delay={S(0.6)} />
      <Sequence from={S(T.s13 - T.s12)} durationInFrames={S(T.s14 - T.s13)}>
        <div style={{ position: 'absolute', top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Muncul key={i} delay={S(0.3 + i * 0.32)}>
              <svg width="46" height="62" viewBox="0 0 46 62">
                <circle cx={23} cy={15} r={12} fill={INK} />
                <path d="M5 62 a18 20 0 0 1 36 0 Z" fill={INK} />
              </svg>
            </Muncul>
          ))}
          <svg width="90" height="62" viewBox="0 0 90 62">
            <path d="M6 50 L58 18" stroke={POS} strokeWidth="8" strokeLinecap="round" />
            <path d="M40 14 L62 12 L60 34" fill="none" stroke={POS} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Muncul delay={S(2.3)}>
            <div style={{ backgroundColor: CARD, border: `3px solid ${INK}`, borderRadius: 999, padding: '9px 24px' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 32, color: INK }}>HANYA HARGA NAIK + KERUMUNAN</span>
            </div>
          </Muncul>
        </div>
      </Sequence>
    </>
  );
};

// ---------- Adegan 6: Jejak Tape (kal 14–20) — bg-16 batang GELAP ----------

const SINYAL: { tgl: string; teks: string; jenis: 'pos' | 'neg' | 'net' }[] = [
  { tgl: '24/11', teks: 'DISTRIBUSI KUAT', jenis: 'neg' },
  { tgl: '25/11', teks: 'DISTRIBUSI KUAT', jenis: 'neg' },
  { tgl: '26/11', teks: 'DISTRIBUSI KUAT', jenis: 'neg' },
  { tgl: '27/11', teks: 'DISTRIBUSI', jenis: 'neg' },
  { tgl: '30/11', teks: 'AKUMULASI KUAT', jenis: 'pos' },
  { tgl: '1/12', teks: 'NETRAL', jenis: 'net' },
  { tgl: '2/12', teks: 'AKUMULASI', jenis: 'pos' },
  { tgl: '3/12', teks: 'DISTRIBUSI KUAT', jenis: 'neg' },
  { tgl: '4/12', teks: 'AKUMULASI KUAT', jenis: 'pos' },
];
// Waktu menyala (detik LOKAL adegan 6)
const SINYAL_AT = [3.1, 4.67, 6.05, 7.6, 9.39, 12.99, 13.44, 14.14, 23.41];

const ChipSinyal: React.FC<{ i: number }> = ({ i }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = SINYAL[i];
  const nyala = t >= SINYAL_AT[i];
  const pop = spring({ frame: frame - S(SINYAL_AT[i]), fps: FPS, config: { damping: 13, stiffness: 210 } });
  const warna = s.jenis === 'pos' ? D_POS : s.jenis === 'neg' ? D_NEG : D_SUB;
  const sorot = i === 7 && nyala;
  return (
    <div style={{ width: 286, height: 128, backgroundColor: D_L2, border: `${sorot ? 5 : 3}px solid ${nyala ? warna : D_OUTLV}`, borderRadius: 16, padding: '14px 18px', opacity: nyala ? 1 : 0.22, transform: `scale(${nyala ? 0.8 + pop * 0.2 : 1})` }}>
      <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 23, color: D_SUB }}>{s.tgl}</div>
      <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 29, color: warna, lineHeight: 1.12, marginTop: 4 }}>{s.teks}</div>
    </div>
  );
};

const KartuBukti: React.FC<{ judul: string; children: React.ReactNode; warna: string }> = ({ judul, children, warna }) => (
  <Muncul delay={S(0.25)}>
    <div style={{ width: 900, height: 180, backgroundColor: D_L2, border: `4px solid ${warna}`, borderRadius: 20, padding: '22px 30px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)' }}>
      <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: D_SUB }}>{judul}</div>
      <div style={{ marginTop: 8 }}>{children}</div>
    </div>
  </Muncul>
);

const Adegan6: React.FC = () => {
  const L = (abs: number) => abs - T.s14; // absolut -> lokal adegan
  return (
    <>
      <BgImg file="bg-16.jpg" />
      <Muncul delay={S(0.25)} style={{ position: 'absolute', top: 490, left: 90 }}>
        <div style={{ width: 650, backgroundColor: D_L2, border: `3px solid ${D_ACC}`, borderRadius: 16, padding: '15px 26px' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color: D_ACC }}>JEJAK TAPE</span>
          <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 23, color: D_SUB, marginTop: 2 }}>PAPAN BUKTI · 24 NOV – 4 DES 2026</div>
        </div>
      </Muncul>
      <MaskotHidup src="maskot2d-detektif.png" width={168} style={{ left: 795, top: 452 }} delay={S(0.5)} />
      <div style={{ position: 'absolute', top: 660, left: 90, display: 'grid', gridTemplateColumns: 'repeat(3, 286px)', gap: 21 }}>
        {SINYAL.map((_, i) => <ChipSinyal key={i} i={i} />)}
      </div>
      <Sequence from={S(L(T.s17))} durationInFrames={S(L(T.s18) - L(T.s17))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <KartuBukti judul="3 DES — HARI VOLUME TERBESAR" warna={D_NEG}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 45, color: D_TXT }}>TOP-5 MELEPAS <span style={{ color: D_NEG }}>−Rp1,42 M</span> (−28,8%)</span>
          </KartuBukti>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s18))} durationInFrames={S(L(T.s19) - L(T.s18))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <KartuBukti judul="ASING — JUAL BERSIH DI 4 HARI LEDAKAN" warna={D_NEG}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 26 }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 48, color: D_NEG }}>−48,1 JT LEMBAR</span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 9 }}>
                {[9.9, 6.2, 26.7, 5.3].map((v, i) => (
                  <div key={i} style={{ width: 26, height: 8 + (v / 26.7) * 52, backgroundColor: D_NEG, borderRadius: 4 }} />
                ))}
              </div>
              <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 22, color: D_SUB }}>1/12 · 2/12 · 3/12 · 4/12</span>
            </div>
          </KartuBukti>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s19))} durationInFrames={S(L(T.s20) - L(T.s19))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <KartuBukti judul="PEMBELI TERBESAR 4 DES — BROKER LOKAL" warna={D_POS}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 45, color: D_TXT }}>MG <span style={{ color: D_POS }}>+Rp2,09 M</span> · AZ <span style={{ color: D_POS }}>+Rp1,76 M</span></span>
          </KartuBukti>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s20))} durationInFrames={S(L(T.s21) - L(T.s20))}>
        <div style={{ position: 'absolute', top: 1105, left: 90, width: 900, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: D_ACC, letterSpacing: 2 }}>VONIS JEJAK TAPE</span>
          <Muncul delay={S(0.3)}>
            <div style={{ backgroundColor: D_ACC, borderRadius: 18, padding: '20px 40px', textAlign: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, color: D_ACCT, lineHeight: 1.15 }}>PEMAIN BESAR TIDAK SEPAKAT</div>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, color: D_ACCT, lineHeight: 1.15 }}>KERUMUNAN MENGEJAR</div>
            </div>
          </Muncul>
        </div>
      </Sequence>
      <div style={{ position: 'absolute', top: 1312, left: 90, fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 22, color: D_SUB, opacity: 0.85 }}>
        Sumber: SMtracker (broker_flow &amp; broker_activity), 24 Nov–4 Des 2026
      </div>
    </>
  );
};

// ---------- Adegan 7: pelajaran FOMO (kal 21–23) — bg-05 blob lembut ----------

const Adegan7: React.FC = () => {
  const L = (abs: number) => abs - T.s21;
  return (
    <>
      <BgImg file="bg-05.jpg" />
      <div style={{ position: 'absolute', top: 505, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Muncul delay={S(0.25)}>
          <BannerAksen text="FOMO" size={104} />
        </Muncul>
      </div>
      <Muncul delay={S(0.9)} style={{ position: 'absolute', top: 700, left: 140 }}>
        <Kartu style={{ width: 800, padding: '24px 34px' }}>
          <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 36, color: INK, textAlign: 'center', lineHeight: 1.35 }}>
            Takut ketinggalan: membeli <span style={{ color: ACC }}>bukan karena nilainya</span>, tetapi karena harganya naik dan semua orang ikut masuk.
          </div>
        </Kartu>
      </Muncul>
      <Sequence from={S(L(T.s22))} durationInFrames={S(L(T.s23) - L(T.s22))}>
        <div style={{ position: 'absolute', top: 975, left: 90, display: 'flex', gap: 20 }}>
          <Muncul delay={S(0.3)}>
            <Kartu style={{ width: 440, height: 185, padding: '20px 24px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK }}>HARGA NAIK</div>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: NEG, marginTop: 6 }}>✗ BUKTI NILAI</div>
            </Kartu>
          </Muncul>
          <Muncul delay={S(1.1)}>
            <Kartu style={{ width: 440, height: 185, padding: '20px 24px', textAlign: 'center' }}>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK }}>KERUMUNAN</div>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: NEG, marginTop: 6 }}>✗ SINYAL</div>
            </Kartu>
          </Muncul>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s23))} durationInFrames={S(L(T.cta) - L(T.s23))}>
        <MaskotHidup src="maskot2d-tunjuk.png" width={128} style={{ left: 92, top: 1200 }} delay={S(0.2)} />
        <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul delay={S(1.84)}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 38, color: NEG }}>KAMU SEDANG IKUT ANTRI</span>
          </Muncul>
        </div>
        <div style={{ position: 'absolute', top: 1225, left: 250, display: 'flex', alignItems: 'center', gap: 13 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Muncul key={i} delay={S(0.35 + i * 0.3)}>
              <svg width="44" height="60" viewBox="0 0 46 62">
                <circle cx={23} cy={15} r={12} fill={SUB} />
                <path d="M5 62 a18 20 0 0 1 36 0 Z" fill={SUB} />
              </svg>
            </Muncul>
          ))}
          <svg width="70" height="50" viewBox="0 0 90 62">
            <path d="M6 31 L62 31" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <path d="M44 12 L66 31 L44 50" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Muncul delay={S(2.3)}>
            <div style={{ backgroundColor: ACC, borderRadius: 14, padding: '12px 26px' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 38, color: '#FFFFFF' }}>BELI</span>
            </div>
          </Muncul>
        </div>
      </Sequence>
    </>
  );
};

// ---------- Adegan 8: penutup CTA (kal 24) — bg-10 cincin ----------

const PenutupUji: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const tekan = (pusat: number) => interpolate(t, [pusat - 0.11, pusat, pusat + 0.14], [1, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <BgImg file="bg-10.jpg" />
      <MaskotHidup src="maskot2d-senang.png" width={320} style={{ left: 380, top: 505 }} delay={S(0.15)} />
      <div style={{ position: 'absolute', top: 905, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Muncul delay={S(0.45)}>
          <BannerAksen text="SUPPORT KANAL INI" size={56} rotate={-1.5} />
        </Muncul>
      </div>
      <Muncul delay={S(0.75)} style={{ position: 'absolute', top: 1045, left: 120, width: 840 }}>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 37, color: INK, textAlign: 'center', lineHeight: 1.35 }}>
          Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.
        </div>
      </Muncul>
      <div style={{ position: 'absolute', top: 1215, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24 }}>
        <Muncul delay={S(0.95)}>
          <div style={{ transform: `scale(${tekan(1.02)})`, backgroundColor: ACC, borderRadius: 999, padding: '17px 38px', display: 'flex', alignItems: 'center', gap: 13, boxShadow: '0 12px 28px rgba(30,26,23,0.28)' }}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d="M12 22 a2.4 2.4 0 0 0 2.4 -2.4 H9.6 A2.4 2.4 0 0 0 12 22 Z M18.6 15.6 c-1.1 -1.2 -1.7 -2.4 -1.7 -4.6 c0 -3 -2.1 -5.4 -4.9 -5.4 S7.1 8 7.1 11 c0 2.2 -0.6 3.4 -1.7 4.6 c-0.5 0.5 -0.1 1.4 0.6 1.4 h12.4 c0.7 0 1.1 -0.9 0.6 -1.4 Z" fill="#FFFFFF" /></svg>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: '#FFFFFF' }}>FOLLOW</span>
          </div>
        </Muncul>
        <Muncul delay={S(1.1)}>
          <div style={{ transform: `scale(${tekan(1.88)})`, backgroundColor: CARD, border: `4px solid ${INK}`, borderRadius: 999, padding: '15px 36px', display: 'flex', alignItems: 'center', gap: 13, boxShadow: '0 12px 28px rgba(30,26,23,0.22)' }}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d="M13 5.5 V3.8 L21.2 12 L13 20.2 V18.5 C7 18.5 3.8 20 2 22 C2.6 15.5 5.6 9.6 13 5.5 Z" fill={INK} /></svg>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: INK }}>BAGIKAN</span>
          </div>
        </Muncul>
      </div>
    </>
  );
};

// ---------- Rangkaian utama ----------

export const ShortUjiF1: React.FC = () => {
  const frame = useCurrentFrame();
  useFontsReady(['800 47px Baloo', '700 30px Baloo', '800 31px Jakarta', '700 36px Jakarta', '200px "Archivo Black"']);
  return (
    <AbsoluteFill style={{ backgroundColor: L_BG, fontFamily: 'Jakarta, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-futr-take-a-jeda.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={(f) => (f >= S(T.cta) ? 0.12 : 0.15)} />

      <Sequence from={0} durationInFrames={S(T.s3)}><Adegan1 /></Sequence>
      <Sequence from={S(T.s3)} durationInFrames={S(T.s5) - S(T.s3)}><Adegan2 /></Sequence>
      <Sequence from={S(T.s5)} durationInFrames={S(T.s8) - S(T.s5)}><Adegan3 /></Sequence>
      <Sequence from={S(T.s8)} durationInFrames={S(T.s12) - S(T.s8)}><Adegan4 /></Sequence>
      <Sequence from={S(T.s12)} durationInFrames={S(T.s14) - S(T.s12)}><Adegan5 /></Sequence>
      <Sequence from={S(T.s14)} durationInFrames={S(T.s21) - S(T.s14)}><Adegan6 /></Sequence>
      <Sequence from={S(T.s21)} durationInFrames={S(T.cta) - S(T.s21)}><Adegan7 /></Sequence>
      <Sequence from={S(T.cta)} durationInFrames={UJI_FRAMES - S(T.cta)}><PenutupUji /></Sequence>

      {/* Transisi penutup-potong di batas adegan besar */}
      <Sequence from={S(T.s3) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s5) - 9} durationInFrames={19}><TutupPotong kind="papan" /></Sequence>
      <Sequence from={S(T.s8) - 9} durationInFrames={19}><TutupPotong kind="aksen" /></Sequence>
      <Sequence from={S(T.s12) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s14) - 9} durationInFrames={19}><TutupPotong kind="gelap" /></Sequence>
      <Sequence from={S(T.s21) - 9} durationInFrames={19}><TutupPotong kind="aksen" /></Sequence>

      {/* Transisi dorong maskot menuju CTA */}
      <Sequence from={S(T.cta) - 10} durationInFrames={26}>
        <AbsoluteFill style={{ backgroundColor: ACCC, opacity: interpolate(frame, [S(T.cta) - 10, S(T.cta) - 2, S(T.cta) + 14], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interpolate(frame, [S(T.cta), S(T.cta) + 12], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <Img src={staticFile('maskot2d-senang.png')} style={{ width: 620, transform: `scale(${interpolate(frame, [S(T.cta) - 10, S(T.cta) + 6], [0.35, 2.6], { extrapolateRight: 'clamp', easing: EASE })})` }} />
        </div>
      </Sequence>

      {/* Efek suara per beat storyboard */}
      <Sfx at={0.05} src="sfx/whoosh-bulu.wav" volume={0.8} />
      <Sfx at={0.05} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.21} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.37} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.53} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={1.45} src="sfx/naik.wav" volume={0.8} />
      <Sfx at={1.54} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={6.55} src="sfx/pop.wav" />
      <Sfx at={12.56} src="sfx/pop.wav" />
      <Sfx at={20.29} src="sfx/pop.wav" />
      <Sfx at={20.89} src="sfx/pop.wav" volume={0.7} />
      <Sfx at={27.92} src="sfx/pop.wav" />
      <Sfx at={32.94} src="sfx/naik.wav" volume={0.7} />
      <Sfx at={35.26} src="sfx/pop.wav" volume={1.0} />
      <Sfx at={35.32} src="sfx/ding.wav" volume={0.6} />
      <Sfx at={39.93} src="sfx/tik-koin.wav" volume={0.7} />
      <Sfx at={42.68} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={43.24} src="sfx/koin.wav" volume={0.7} />
      <Sfx at={46.07} src="sfx/tik-koin.wav" volume={0.7} />
      <Sfx at={50.44} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={50.97} src="sfx/tik-koin.wav" volume={0.55} />
      <Sfx at={52.37} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={53.3} src="sfx/tik-koin.wav" volume={0.55} />
      <Sfx at={57.18} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={58.65} src="sfx/naik.wav" volume={0.7} />
      <Sfx at={63.92} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={65.11} src="sfx/pop.wav" />
      <Sfx at={69.33} src="sfx/geser-kertas.wav" volume={0.8} />
      <Sfx at={70.88} src="sfx/pop.wav" volume={1.0} />
      <Sfx at={73.55} src="sfx/naik.wav" volume={0.5} />
      <Sfx at={73.71} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={74.22} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={75.06} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={75.64} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={78.8} src="sfx/whoosh.wav" volume={0.7} />
      {SINYAL_AT.map((at, i) => (
        <Sfx key={i} at={T.s14 + at} src="sfx/pop.wav" volume={0.3} />
      ))}
      <Sfx at={93.08} src="sfx/pop.wav" volume={0.8} />
      <Sfx at={97.29} src="sfx/pop.wav" volume={0.8} />
      <Sfx at={101.6} src="sfx/pop.wav" volume={0.8} />
      <Sfx at={105.52} src="sfx/ding.wav" volume={1.0} />
      <Sfx at={109.41} src="sfx/pop.wav" />
      <Sfx at={110.4} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={114.17} src="sfx/pop.wav" />
      <Sfx at={114.63} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={117.88} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={119.65} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={124.12} src="sfx/klik.wav" />
      <Sfx at={124.98} src="sfx/klik.wav" volume={0.8} />
      <Sfx at={125.24} src="sfx/lonceng.wav" volume={0.9} />

      {/* Lapisan tetap: branding tengah atas, caption, batang progres */}
      <BrandingAtas />
      <CaptionChunk />
      <Progress />
    </AbsoluteFill>
  );
};
