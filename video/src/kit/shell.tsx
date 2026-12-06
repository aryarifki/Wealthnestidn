import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Mode, berkasBg, modeBg, palet } from './theme';
import { EASE } from './primitives';

/**
 * Latar adegan dari pustaka bg-abstrak: `bg` adalah nomor aset 1–20
 * (1–10 terang, 11–20 gelap). Latar tenang/nyaris diam; gerak dibawa lapisan
 * motion graphics di atasnya (aturan Format 1 revisi 2026-12-06).
 */
export const LatarAdegan: React.FC<{ bg: number }> = ({ bg }) => {
  const p = palet(modeBg(bg));
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: p.bg }}>
      <Img src={staticFile(`bg-abstrak/${berkasBg(bg)}`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </AbsoluteFill>
  );
};

/**
 * Rangka adegan: latar + isi. Isi WAJIB duduk di PITA TENGAH (tepi atas blok
 * ±26–32%, pusat ±42–48% tinggi frame) di dalam Zona Aman (x 90..990,
 * esensial di atas y 1530) — koordinat isi tetap tanggung jawab pemanggil,
 * rangka ini hanya menjamin latar dan urutan lapisan.
 */
export const RangkaAdegan: React.FC<{ bg: number; children: React.ReactNode }> = ({ bg, children }) => (
  <>
    <LatarAdegan bg={bg} />
    {children}
  </>
);

export type JenisTutup = 'aksen' | 'bulu' | 'papan' | 'gelap';

/**
 * Transisi penutup-potong perpustakaan (BRAND: lapisan transisi dirender DI
 * ATAS kedua adegan; potongan terjadi tepat saat layar tertutup penuh).
 * Pakai di dalam Sequence 19 frame yang berpusat pada batas adegan.
 */
export const TutupPotong: React.FC<{ kind: JenisTutup; mode?: Mode }> = ({ kind, mode = 'terang' }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const x = interpolate(frame, [0, 9, 18], [-115, 0, 115], { easing: EASE });
  if (kind === 'papan') {
    const terang = palet('terang');
    return (
      <div style={{ position: 'absolute', top: 90, bottom: 90, width: '112%', left: `${x}%`, backgroundColor: '#FFFFFF', borderRadius: 28, border: `6px solid ${terang.teks}`, boxShadow: '0 24px 60px rgba(30,26,23,0.3)' }}>
        <div style={{ position: 'absolute', bottom: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18 }}>
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: terang.teks }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: terang.pos }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: terang.neg }} />
        </div>
      </div>
    );
  }
  const isi = kind === 'aksen' ? p.aksenWadah : kind === 'gelap' ? palet('gelap').bg : p.lapis2;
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
