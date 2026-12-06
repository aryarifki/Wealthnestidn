import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FPS, Mode, S, palet } from './theme';
import { Glyph } from './primitives';

export type Rentang = { dari: number; sampai: number };

export const modePada = (t: number, rentangGelap?: Rentang): Mode =>
  rentangGelap && t >= rentangGelap.dari && t < rentangGelap.sampai ? 'gelap' : 'terang';

/**
 * Branding TENGAH ATAS (seragam semua format, BRAND.md Tata Letak Bingkai):
 * HANYA strip ikon Instagram/TikTok/YouTube + @wealthnestidn pada opacity
 * 0,4 — TANPA logo mark W di dalam video (ditetapkan Adryan 2026-12-06;
 * logo mark W hanya untuk sampul dan avatar/profil). Mode mengikuti
 * `rentangGelap` (mis. segmen Jejak Tape) bila diberikan, atau tetap pada
 * prop `mode` (dipakai untuk warna strip mengikuti latar).
 */
export const BrandingAtas: React.FC<{ mode?: Mode; rentangGelap?: Rentang }> = ({ mode, rentangGelap }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const m: Mode = rentangGelap ? modePada(t, rentangGelap) : mode ?? 'terang';
  const p = palet(m);
  return (
    <div style={{ position: 'absolute', top: 42, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, opacity: 0.4 }}>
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
