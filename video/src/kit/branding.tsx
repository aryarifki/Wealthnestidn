import React from 'react';
import { Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FPS, Mode, S, palet } from './theme';
import { Glyph } from './primitives';

export type Rentang = { dari: number; sampai: number };

export const modePada = (t: number, rentangGelap?: Rentang): Mode =>
  rentangGelap && t >= rentangGelap.dari && t < rentangGelap.sampai ? 'gelap' : 'terang';

/**
 * Branding TENGAH ATAS (seragam semua format, BRAND.md Tata Letak Bingkai):
 * logo mark (hitam di latar terang, putih di latar gelap) + strip ikon
 * Instagram/TikTok/YouTube + @wealthnestidn tepat di bawahnya pada opacity
 * 0,4. Mode mengikuti `rentangGelap` (mis. segmen Jejak Tape) bila diberikan,
 * atau tetap pada prop `mode`.
 */
export const BrandingAtas: React.FC<{ mode?: Mode; rentangGelap?: Rentang }> = ({ mode, rentangGelap }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const m: Mode = rentangGelap ? modePada(t, rentangGelap) : mode ?? 'terang';
  const p = palet(m);
  return (
    <div style={{ position: 'absolute', top: 42, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Img src={staticFile(m === 'gelap' ? 'logo-mark-white.png' : 'logo-mark-black.png')} style={{ width: 92, height: 92 }} />
      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 11, opacity: 0.4 }}>
        <Glyph kind="ig" color={p.teks} />
        <Glyph kind="tt" color={p.teks} />
        <Glyph kind="yt" color={p.teks} />
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 30, color: p.teks, marginLeft: 2 }}>@wealthnestidn</span>
      </div>
    </div>
  );
};

/** Batang progres aksen di tepi bawah; warna mengikuti mode adegan aktif. */
export const BatangProgres: React.FC<{ selesaiPada: number; rentangGelap?: Rentang }> = ({ selesaiPada, rentangGelap }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const m = modePada(t, rentangGelap);
  const w = interpolate(frame, [0, S(selesaiPada)], [0, 1080], { extrapolateRight: 'clamp' });
  return <div style={{ position: 'absolute', bottom: 0, left: 0, height: 10, width: w, backgroundColor: palet(m).aksen }} />;
};
