import React from 'react';
import {
  Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FPS, Mode, S, palet } from './theme';

export const EASE = Easing.bezier(0.45, 0, 0.2, 1);

// ---------- Animasi masuk ----------

export type VarianMasuk =
  | 'pop' | 'naik' | 'kiri' | 'kanan' | 'pudar'
  | 'diagKi' | 'diagKa' | 'putar' | 'zoom' | 'jatuh';

/** Gaya gerak masuk murni (dipakai Muncul dan MunculKata). `m` = progres pegas 0..1. */
export const gayaMasuk = (varian: VarianMasuk, m: number): React.CSSProperties => {
  switch (varian) {
    case 'pop': return { transform: `scale(${m})`, opacity: m };
    case 'naik': return { transform: `translateY(${(1 - m) * 90}px)`, opacity: m };
    case 'kiri': return { transform: `translateX(${(1 - m) * -110}px)`, opacity: m };
    case 'kanan': return { transform: `translateX(${(1 - m) * 110}px)`, opacity: m };
    case 'diagKi': return { transform: `translate(${(1 - m) * -100}px, ${(1 - m) * 64}px)`, opacity: m };
    case 'diagKa': return { transform: `translate(${(1 - m) * 100}px, ${(1 - m) * 64}px)`, opacity: m };
    case 'putar': return { transform: `rotate(${(1 - m) * -8}deg) scale(${0.6 + m * 0.4})`, opacity: m };
    case 'zoom': return { transform: `scale(${1.45 - m * 0.45})`, opacity: m };
    case 'jatuh': return { transform: `translateY(${(1 - m) * -110}px)`, opacity: m };
    default: return { opacity: m };
  }
};

/**
 * Pembungkus animasi masuk. Varian bawaan 'pop' = perilaku persis produksi
 * FUTR (spring scale). Varian lain adalah tuas variasi kit: pilih per beat
 * lewat storyboard, jangan seragam satu video penuh. Aturan variasi arah
 * (audit video #7, 2026-12-06): dua adegan berurutan tidak boleh berbagi
 * arah masuk dominan yang sama — rotasikan horizontal/diagonal/zoom/
 * vertikal antar adegan.
 */
export const Muncul: React.FC<{
  children: React.ReactNode;
  delay?: number;
  varian?: VarianMasuk;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, varian = 'pop', style }) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame: frame - delay, fps: FPS, config: { damping: 12, stiffness: 200 } });
  return <div style={{ ...gayaMasuk(varian, pop), ...style }}>{children}</div>;
};

/**
 * Teks yang masuk KATA PER KATA dengan arah CAMPURAN di dalam satu baris
 * (pola tipografi kinetik): kata ke-i masuk dari varian `arah[i % len]`
 * dengan jeda pegas `jedaKata` frame antar kata. Pakai untuk baris
 * pahlawan satu-dua kali per video, bukan untuk semua teks.
 */
export const MunculKata: React.FC<{
  teks: string;
  at?: number;
  arah?: VarianMasuk[];
  jedaKata?: number;
  style?: React.CSSProperties;
  gayaKata?: React.CSSProperties;
}> = ({ teks, at = 0, arah = ['kiri', 'naik', 'kanan', 'pop', 'diagKa', 'diagKi'], jedaKata = 3, style, gayaKata }) => {
  const frame = useCurrentFrame();
  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', ...style }}>
      {teks.split(' ').map((kata, i) => {
        const m = spring({ frame: frame - S(at) - i * jedaKata, fps: FPS, config: { damping: 12, stiffness: 210 } });
        return (
          <span key={i} style={{ display: 'inline-block', marginRight: i === teks.split(' ').length - 1 ? 0 : '0.26em', ...gayaMasuk(arah[i % arah.length], m), ...gayaKata }}>
            {kata}
          </span>
        );
      })}
    </span>
  );
};

// ---------- Maskot selektif ----------

export type PoseMaskot =
  | 'sambut' | 'jelaskan' | 'bingung' | 'ide' | 'tunjuk' | 'pikir'
  | 'senang' | 'lompat' | 'kaget' | 'kecewa' | 'detektif';

/**
 * Slot maskot 2D: tampil hanya pada beat yang butuh presenter/reaksi.
 * `pose: null` pada level adegan berarti adegan tanpa maskot (sah dan sering
 * benar untuk adegan data) — komponen ini sendiri selalu menerima pose.
 */
export const Maskot: React.FC<{
  pose: PoseMaskot;
  width: number;
  style?: React.CSSProperties;
  delay?: number;
  outAt?: number;
}> = ({ pose, width, style, delay = 0, outAt }) => {
  const frame = useCurrentFrame();
  const masuk = spring({ frame: frame - delay, fps: FPS, config: { damping: 14, stiffness: 110 } });
  const keluar = outAt === undefined ? 0 : interpolate(frame, [outAt, outAt + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const bob = Math.sin((frame - delay) / 16) * 8;
  const tilt = Math.sin((frame - delay) / 34) * 1.6;
  return (
    <div style={{ position: 'absolute', opacity: masuk * (1 - keluar), ...style }}>
      <Img
        src={staticFile(`maskot2d-${pose}.png`)}
        style={{ width, transform: `translateY(${(1 - masuk) * 170 + bob + keluar * 140}px) rotate(${tilt}deg) scale(${0.75 + masuk * 0.25})` }}
      />
    </div>
  );
};

// ---------- SFX ----------

/** Isyarat efek suara pada detik (lokal Sequence induk) tertentu. */
export const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.9 }) => (
  <Sequence from={S(at)} durationInFrames={FPS * 2}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);

// ---------- Glif strip sosial ----------

export const Glyph: React.FC<{ kind: 'ig' | 'tt' | 'yt'; color: string }> = ({ kind, color }) => {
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

// ---------- Kartu, sitiran, banner, stempel ----------

export const Kartu: React.FC<{
  children: React.ReactNode;
  mode?: Mode;
  style?: React.CSSProperties;
}> = ({ children, mode = 'terang', style }) => {
  const p = palet(mode);
  return (
    <div
      style={{
        backgroundColor: p.kartu,
        borderRadius: 24,
        boxShadow: mode === 'gelap' ? '0 18px 44px rgba(0,0,0,0.45)' : '0 18px 44px rgba(30,26,23,0.20)',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Sitiran: React.FC<{
  mode?: Mode;
  teks?: string;
  style?: React.CSSProperties;
}> = ({ mode = 'terang', teks = 'Data: SMtracker/IDX', style }) => {
  const p = palet(mode);
  return (
    <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 23, color: p.sub, opacity: 0.85, ...style }}>
      {teks}
    </div>
  );
};

export const BannerAksen: React.FC<{
  text: string;
  size?: number;
  rotate?: number;
  mode?: Mode;
}> = ({ text, size = 62, rotate = -2, mode = 'terang' }) => {
  const p = palet(mode);
  return (
    <div style={{ display: 'inline-block', backgroundColor: p.aksen, transform: `rotate(${rotate}deg)`, padding: '13px 32px', borderRadius: 10, boxShadow: '0 10px 24px rgba(30,26,23,0.25)' }}>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color: p.aksenTeks, letterSpacing: 0.5 }}>{text}</span>
    </div>
  );
};

/**
 * Stempel/badge miring yang menghantam masuk (spring). Dua gaya:
 * 'penuh' = blok warna solid (mis. "+31% DALAM SEHARI"),
 * 'garis' = teks berwarna di dalam bingkai garis di atas kaca putih
 * (mis. "TIDAK ADA AKSI KORPORASI"). `at` dalam detik lokal adegan.
 */
export const Stempel: React.FC<{
  text: string;
  at: number;
  gaya?: 'penuh' | 'garis';
  warna?: string;
  size?: number;
  rotate?: number;
  style?: React.CSSProperties;
}> = ({ text, at, gaya = 'penuh', warna, size = 46, rotate = -9, style }) => {
  const frame = useCurrentFrame();
  const stamp = spring({ frame: frame - S(at), fps: FPS, config: { damping: 11, stiffness: 230 } });
  const w = warna ?? palet('terang').neg;
  if (gaya === 'garis') {
    return (
      <div style={{ transform: `rotate(${rotate}deg) scale(${stamp})`, opacity: stamp, border: `7px solid ${w}`, borderRadius: 14, padding: '12px 26px', backgroundColor: 'rgba(255,255,255,0.85)', ...style }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color: w }}>{text}</span>
      </div>
    );
  }
  return (
    <div style={{ transform: `rotate(${rotate}deg) scale(${stamp})`, opacity: stamp, backgroundColor: w, borderRadius: 14, padding: '12px 26px', boxShadow: '0 14px 30px rgba(30,26,23,0.3)', ...style }}>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color: '#FFFFFF' }}>{text}</span>
    </div>
  );
};

// ---------- Judul ticker pembuka ----------

/**
 * Judul ticker huruf demi huruf (pola baku pembuka BRAND: nama emiten/topik
 * muncul besar dalam 2 detik pertama). `font` bawaan Archivo Black seperti
 * produksi FUTR; 'Anton' tersedia sebagai varian gaya.
 */
export const JudulTicker: React.FC<{
  teks: string;
  size?: number;
  mode?: Mode;
  font?: 'Archivo Black' | 'Anton';
  mulaiPada?: number;
  jedaHuruf?: number;
  style?: React.CSSProperties;
}> = ({ teks, size = 200, mode = 'terang', font = 'Archivo Black', mulaiPada = 0.05, jedaHuruf = 0.16, style }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  return (
    <div style={{ display: 'flex', ...style }}>
      {teks.split('').map((huruf, i) => {
        const pop = spring({ frame: frame - S(mulaiPada + i * jedaHuruf), fps: FPS, config: { damping: 11, stiffness: 240 } });
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: `scale(${pop}) translateY(${(1 - pop) * 30}px)`,
              opacity: pop,
              fontFamily: `'${font}', sans-serif`,
              fontSize: size,
              lineHeight: 1,
              color: p.teks,
              textShadow: mode === 'terang' ? '0 6px 30px rgba(249,237,225,0.95)' : '0 6px 30px rgba(11,10,8,0.9)',
            }}
          >
            {huruf}
          </span>
        );
      })}
    </div>
  );
};
