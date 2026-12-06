import React from 'react';
import {
  AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles } from './fonts';
import props from './propsOpini.json';
import { FPS, S, palet, BrandingAtas, BatangProgres, Sfx } from './kit';

// PILOT KINETIK Format 2 — pembangunan ulang hook video #7 (K1–K4, 0–18,4 dtk)
// mengikuti SPESIFIKASI GERAK TERUKUR dari reel referensi Unio
// (content/spesifikasi-gerak-format2-unio.md). Kandidat audit saja:
// BUKAN produksi, tidak mengubah aturan BRAND/KIT.
// Prinsip yang diterapkan dari hasil ukur referensi:
//  - tipografi = panggung utama; kata penekanan 1,8–2,3x baris standar;
//  - bangun KATA PER KATA pada timing ASR (bukan per frasa);
//  - kosakata masuk campuran: pop overshoot, rise+deblur, drop+deblur,
//    geser horizontal, sapuan blok aksen di belakang kata kunci;
//  - blok keluar dengan blur-wipe (bukan fade polos), arah berganti per beat;
//  - ilustrasi hanya pendukung sesekali (tumpukan koin kecil, tangga kartu,
//    motif % raksasa di belakang teks);
//  - mikro-gerak nyaris konstan: jeda tenang hanya pada jeda kalimat ASR.
// Palet Terminal resmi, branding tengah atas 0,4, zona aman platform.

export const PILOT_FRAMES = S(18.4);
const KAL = props.sentences;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const W = (kal: number, idx: number) => KAL[kal].words[idx].start;
const ramp = (t: number, dari: number, dur: number) =>
  interpolate(t, [dari, dari + dur], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
const useT = () => useCurrentFrame() / FPS;

const GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'240\' height=\'240\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E")';

const Latar: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #F9EDE1 55%, #E7D8CB 100%)',
      }}
    />
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />
  </>
);

// ---------- Kata: satu kata narasi dengan koreografi masuk terukur ----------
type ModeKata = 'pop' | 'riseBlur' | 'dropBlur' | 'slideL' | 'slideR' | 'wipe' | 'pudar';

const Kata: React.FC<{
  at: number;
  children: React.ReactNode;
  size?: number;
  font?: 'Anton' | 'Playfair' | 'Jakarta';
  italic?: boolean;
  color?: string;
  mode?: ModeKata;
  /** warna blok aksen untuk mode 'wipe' (blok menyapu di belakang kata) */
  blok?: string;
  style?: React.CSSProperties;
}> = ({ at, children, size = 60, font = 'Anton', italic, color, mode = 'pop', blok, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet('terang');
  const fontFamily =
    font === 'Playfair' ? 'Playfair, serif' : font === 'Jakarta' ? 'Jakarta, sans-serif' : 'Anton, sans-serif';
  const base: React.CSSProperties = {
    fontFamily,
    fontStyle: italic ? 'italic' : 'normal',
    fontWeight: font === 'Jakarta' ? 800 : 400,
    fontSize: size,
    lineHeight: 1.04,
    color: color ?? p.teks,
    letterSpacing: font === 'Anton' ? 1 : 0,
    whiteSpace: 'nowrap',
    display: 'inline-block',
  };
  if (mode === 'wipe') {
    const sweep = ramp(t, at, 0.22);
    const fade = ramp(t, at + 0.05, 0.16);
    return (
      <span style={{ position: 'relative', display: 'inline-block', ...style }}>
        <span
          style={{
            position: 'absolute', left: -14, right: -14, top: '6%', bottom: '2%',
            backgroundColor: blok ?? p.aksen, borderRadius: 10,
            transform: `scaleX(${sweep}) rotate(-1.2deg)`, transformOrigin: '0 50%',
          }}
        />
        <span style={{ ...base, position: 'relative', opacity: fade, transform: `translateX(${(1 - fade) * -16}px)` }}>
          {children}
        </span>
      </span>
    );
  }
  if (mode === 'pop') {
    const m = spring({ frame: frame - Math.round(at * FPS), fps: FPS, config: { damping: 10, stiffness: 250 } });
    return <span style={{ ...base, transform: `scale(${0.35 + m * 0.65})`, opacity: Math.min(m * 1.6, 1), ...style }}>{children}</span>;
  }
  if (mode === 'riseBlur' || mode === 'dropBlur') {
    const k = ramp(t, at, 0.3);
    const arah = mode === 'riseBlur' ? 1 : -1;
    return (
      <span style={{ ...base, transform: `translateY(${(1 - k) * 54 * arah}px)`, opacity: k, filter: `blur(${(1 - k) * 9}px)`, ...style }}>
        {children}
      </span>
    );
  }
  if (mode === 'slideL' || mode === 'slideR') {
    const k = ramp(t, at, 0.34);
    const arah = mode === 'slideL' ? -1 : 1;
    return (
      <span style={{ ...base, transform: `translateX(${(1 - k) * 135 * arah}px)`, opacity: k, filter: `blur(${(1 - k) * 5}px)`, ...style }}>
        {children}
      </span>
    );
  }
  const k = ramp(t, at, 0.4);
  return <span style={{ ...base, opacity: k, ...style }}>{children}</span>;
};

/** Baris kata: flex wrap rata kiri, tiap kata elemen Kata sendiri.
 *  `gap` dalam px (±0,22x ukuran kata dominan baris) — WAJIB diisi sadar:
 *  em pada wadah flex dihitung dari font induk, bukan dari kata. */
const Baris: React.FC<{ children: React.ReactNode; gap?: number; style?: React.CSSProperties }> = ({ children, gap = 16, style }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: gap, rowGap: 4, ...style }}>
    {children}
  </div>
);

/** Bungkus keluar beat: blur-wipe terukur (arah berganti per beat). */
const KeluarBeat: React.FC<{
  mulai: number;
  dur?: number;
  varian: 'atas' | 'kiri' | 'susut';
  children: React.ReactNode;
}> = ({ mulai, dur = 0.45, varian, children }) => {
  const t = useT();
  const k = ramp(t, mulai, dur);
  const style: React.CSSProperties =
    varian === 'atas'
      ? { transform: `translateY(${-120 * k}px)`, opacity: 1 - k, filter: `blur(${8 * k}px)` }
      : varian === 'kiri'
        ? { transform: `translateX(${-170 * k}px)`, opacity: 1 - k, filter: `blur(${6 * k}px)` }
        : { transform: `scale(${1 - 0.13 * k})`, opacity: 1 - k, filter: `blur(${4 * k}px)` };
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

const KIRI = 96;
const LEBAR = 888;

// ---------- Beat 1 · K1 (0–3,68): premis kontrarian ----------
const Beat1: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const sapu = ramp(t, 0.85, 0.5);
  return (
    <KeluarBeat mulai={3.92} dur={0.45} varian="atas">
      {/* pita diagonal aksen menyapu di belakang baris penutup (pola sapuan referensi) */}
      <div
        style={{
          position: 'absolute', left: -160, top: 1005, width: 1420, height: 300,
          backgroundColor: p.aksenWadah, transform: `rotate(-7deg) translateX(${(1 - sapu) * -115}%)`,
          opacity: 0.85,
        }}
      />
      <div style={{ position: 'absolute', left: KIRI, width: LEBAR, top: 492 }}>
        <Baris gap={30}>
          <Kata at={W(0, 0)} size={150} mode="slideL">INVESTASI</Kata>
          <Kata at={W(0, 1)} size={64} font="Playfair" italic color={p.sub} mode="riseBlur">tidak</Kata>
          <Kata at={W(0, 2)} size={64} font="Playfair" italic color={p.sub} mode="riseBlur">dirancang</Kata>
        </Baris>
        <Baris gap={13} style={{ marginTop: 26 }}>
          <Kata at={W(0, 3)} size={54} font="Jakarta" color={p.sub} mode="pudar">untuk</Kata>
          <Kata at={W(0, 4)} size={54} font="Jakarta" color={p.sub} mode="pudar">mengubah</Kata>
          <Kata at={W(0, 5)} size={54} font="Jakarta" color={p.sub} mode="pudar">orang</Kata>
        </Baris>
        <Baris style={{ marginTop: 18 }}>
          <Kata at={W(0, 6)} size={235} mode="pop">MISKIN</Kata>
        </Baris>
        <Baris gap={14} style={{ marginTop: 26 }}>
          <Kata at={W(0, 7)} size={60} font="Playfair" italic color={p.sub} mode="riseBlur">menjadi</Kata>
        </Baris>
        <Baris style={{ marginTop: 10, position: 'relative' }}>
          <Kata at={W(0, 8)} size={225} mode="wipe" blok={p.aksen} color="#FFFFFF">KAYA.</Kata>
        </Baris>
      </div>
      {/* pendukung sesekali: tumpukan koin kecil tumbuh di kanan bawah */}
      <svg style={{ position: 'absolute', left: 668, top: 1408 }} width="322" height="130" viewBox="0 0 322 130">
        {[0, 1, 2].map((s) =>
          Array.from({ length: [2, 4, 6][s] }, (_, i) => {
            const masuk = ramp(t, 1.3 + s * 0.55 + i * 0.09, 0.3);
            return (
              <ellipse
                key={`${s}-${i}`}
                cx={58 + s * 104} cy={116 - i * 15} rx={52} ry={13}
                fill={p.lapis3} stroke={p.garis} strokeWidth={3}
                opacity={masuk} transform={`translate(0 ${(1 - masuk) * -26})`}
              />
            );
          }),
        )}
      </svg>
    </KeluarBeat>
  );
};

// ---------- Beat 2 · K2 (4,16–9,38): dirancang untuk yang bermodal ----------
const Beat2: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const kartu1 = ramp(t, W(1, 10), 0.42);
  const kartu2 = ramp(t, W(1, 13), 0.42);
  const panah = ramp(t, W(1, 12), 0.5);
  return (
    <KeluarBeat mulai={10.16} dur={0.4} varian="kiri">
      <div style={{ position: 'absolute', left: KIRI, width: LEBAR, top: 462 }}>
        <Baris gap={30}>
          <Kata at={W(1, 0)} size={140} mode="slideR">INVESTASI</Kata>
        </Baris>
        <Baris gap={30} style={{ marginTop: 4 }}>
          <Kata at={W(1, 1)} size={140} mode="pop">DIRANCANG</Kata>
        </Baris>
        <Baris gap={13} style={{ marginTop: 18 }}>
          <Kata at={W(1, 2)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">untuk</Kata>
          <Kata at={W(1, 3)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">membuat</Kata>
          <Kata at={W(1, 4)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">orang</Kata>
          <Kata at={W(1, 5)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">yang</Kata>
          <Kata at={W(1, 6)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">sudah</Kata>
        </Baris>
        <Baris style={{ marginTop: 14 }}>
          <Kata at={W(1, 7)} size={196} mode="pop">PUNYA</Kata>
        </Baris>
        <Baris style={{ marginTop: 2 }}>
          <Kata at={W(1, 8)} size={196} mode="wipe" blok={p.aksenWadah} color={p.aksenWadahTeks}>MODAL,</Kata>
        </Baris>
      </div>
      {/* tangga dua kartu: tetap kaya -> makin kaya (bangun kumulatif) */}
      <div style={{ position: 'absolute', left: KIRI, top: 1368, width: 400, height: 118, backgroundColor: p.lapis2, border: `4px solid ${p.garis}`, borderRadius: 14, transform: `scaleX(${kartu1})`, transformOrigin: '0 50%', opacity: kartu1 }}>
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 52, color: p.teks, letterSpacing: 1 }}>TETAP KAYA</span>
        </div>
      </div>
      <svg style={{ position: 'absolute', left: 505, top: 1322 }} width="90" height="90" viewBox="0 0 90 90">
        <path d="M12,74 L66,20" stroke={p.aksen} strokeWidth={9} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - panah)} />
        {panah > 0.9 && <path d="M44,14 L70,12 L68,38" fill="none" stroke={p.aksen} strokeWidth={9} strokeLinecap="round" />}
      </svg>
      <div style={{ position: 'absolute', left: 512, top: 1418 }}>
        <Kata at={W(1, 11)} size={46} font="Playfair" italic color={p.sub} mode="pudar">dan</Kata>
      </div>
      <div style={{ position: 'absolute', left: 584, top: 1300, width: 400, height: 118, backgroundColor: p.aksen, borderRadius: 14, boxShadow: '0 14px 30px rgba(30,26,23,0.28)', transform: `scale(${0.6 + kartu2 * 0.4})`, opacity: kartu2 }}>
        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 52, color: p.aksenTeks, letterSpacing: 1 }}>MAKIN KAYA</span>
        </div>
      </div>
    </KeluarBeat>
  );
};

// ---------- Beat 3 · K3 (10,52–13,02): aforisme ----------
const Beat3: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const garis = ramp(t, W(2, 4) + 0.1, 0.45);
  return (
    <KeluarBeat mulai={13.26} dur={0.38} varian="susut">
      <div style={{ position: 'absolute', left: KIRI, width: LEBAR, top: 540 }}>
        <Baris gap={16}>
          <Kata at={W(2, 0)} size={74} font="Playfair" italic mode="dropBlur">Kedengarannya</Kata>
          <Kata at={W(2, 1)} size={74} font="Playfair" italic mode="dropBlur">kejam,</Kata>
          <Kata at={W(2, 2)} size={56} font="Playfair" italic color={p.sub} mode="pudar">tapi</Kata>
        </Baris>
        <Baris style={{ marginTop: 30 }}>
          <Kata at={W(2, 3)} size={130} mode="slideL">MATEMATIKANYA</Kata>
        </Baris>
        <div style={{ position: 'relative', width: 'fit-content', marginTop: 16 }}>
          <Kata at={W(2, 4)} size={164} color={p.aksen} mode="pop">SEDERHANA.</Kata>
          <div style={{ position: 'absolute', left: 2, right: 2, bottom: -14, height: 9, backgroundColor: p.aksen, borderRadius: 5, transform: `scaleX(${garis})`, transformOrigin: '0 50%' }} />
        </div>
      </div>
    </KeluarBeat>
  );
};

// ---------- Beat 4 · K4 (13,52–17,48): persen tidak peduli ----------
const Beat4: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const motif = ramp(t, W(3, 0), 0.7);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 520, top: 400, fontFamily: 'Anton, sans-serif', fontSize: 600, color: p.aksenWadah, opacity: 0.5 * motif, transform: `scale(${0.8 + motif * 0.2})`, zIndex: 0 }}>
        %
      </div>
      <div style={{ position: 'absolute', left: KIRI, width: LEBAR, top: 500, zIndex: 1 }}>
        <Baris gap={28}>
          <Kata at={W(3, 0)} size={122} mode="slideL">IMBAL</Kata>
          <Kata at={W(3, 1)} size={122} mode="slideL">HASIL</Kata>
          <Kata at={W(3, 2)} size={122} mode="pop">DIHITUNG</Kata>
        </Baris>
        <Baris gap={14} style={{ marginTop: 24 }}>
          <Kata at={W(3, 3)} size={62} font="Playfair" italic color={p.sub} mode="riseBlur">dalam</Kata>
          <Kata at={W(3, 4)} size={62} font="Playfair" italic color={p.sub} mode="riseBlur">persen,</Kata>
          <Kata at={W(3, 5)} size={56} font="Playfair" italic color={p.sub} mode="pudar">dan</Kata>
        </Baris>
        <Baris gap={30} style={{ marginTop: 22 }}>
          <Kata at={W(3, 6)} size={104} mode="slideR">persen</Kata>
          <Kata at={W(3, 7)} size={150} color={p.neg} mode="pop">TIDAK</Kata>
          <Kata at={W(3, 8)} size={150} color={p.neg} mode="pop">PEDULI</Kata>
        </Baris>
        <Baris gap={13} style={{ marginTop: 26 }}>
          <Kata at={W(3, 9)} size={54} font="Jakarta" color={p.sub} mode="riseBlur">pada</Kata>
          <Kata at={W(3, 10)} size={54} font="Jakarta" color={p.sub} mode="riseBlur">besarnya</Kata>
          <Kata at={W(3, 11)} size={54} font="Jakarta" color={p.sub} mode="riseBlur">modalmu.</Kata>
        </Baris>
      </div>
    </AbsoluteFill>
  );
};

const CUES: { t: number; f: string; v: number }[] = [
  { t: 0.02, f: 'pop.wav', v: 0.4 },
  { t: 0.88, f: 'geser-kertas.wav', v: 0.25 },
  { t: W(0, 6), f: 'pop.wav', v: 0.45 },
  { t: W(0, 8), f: 'koin.wav', v: 0.35 },
  { t: 3.92, f: 'whoosh.wav', v: 0.3 },
  { t: W(1, 0), f: 'pop.wav', v: 0.4 },
  { t: W(1, 7), f: 'pop.wav', v: 0.45 },
  { t: W(1, 10), f: 'naik.wav', v: 0.35 },
  { t: W(1, 13), f: 'naik.wav', v: 0.4 },
  { t: 10.16, f: 'geser-kertas.wav', v: 0.3 },
  { t: W(2, 0), f: 'whoosh-bulu.wav', v: 0.22 },
  { t: W(2, 3), f: 'pop.wav', v: 0.4 },
  { t: W(2, 4), f: 'pop.wav', v: 0.45 },
  { t: 13.26, f: 'whoosh.wav', v: 0.28 },
  { t: W(3, 2), f: 'pop.wav', v: 0.4 },
  { t: W(3, 7), f: 'klik.wav', v: 0.4 },
  { t: W(3, 8), f: 'pop.wav', v: 0.45 },
];

export const VideoOpiniPilot: React.FC = () => {
  const frame = useCurrentFrame();
  const bedVol = interpolate(frame, [0, 20, PILOT_FRAMES - 25, PILOT_FRAMES], [0, 0.15, 0.15, 0], CLAMP);
  return (
    <AbsoluteFill style={{ backgroundColor: palet('terang').bg }}>
      <FontStyles />
      <Latar />
      <Audio src={staticFile('narasi-opini.wav')} endAt={PILOT_FRAMES} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={bedVol} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      <Beat1 />
      <Beat2 />
      <Beat3 />
      <Beat4 />
      <BrandingAtas />
      <BatangProgres selesaiPada={18.4} />
    </AbsoluteFill>
  );
};
