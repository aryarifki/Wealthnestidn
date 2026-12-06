import React from 'react';
import { FPS, Mode, palet } from './theme';
import { Kartu, Muncul, VarianMasuk } from './primitives';

export type ItemPeriksa = { teks: string; status?: 'ya' | 'tidak' | 'info' };

/**
 * Daftar periksa pelajaran: baris terbangun satu per satu mengikuti urutan
 * narasi (pola papan tulis BRAND). status 'ya' = centang positif,
 * 'tidak' = silang negatif, 'info' = titik aksen netral. Setiap item yang
 * sudah muncul BERTAHAN sampai akhir adegan (aturan bangun kumulatif).
 */
export const DaftarPeriksa: React.FC<{
  items: ItemPeriksa[];
  mode?: Mode;
  judul?: string;
  mulaiPada?: number;
  jedaAntar?: number;
  varianMasuk?: VarianMasuk;
  lebar?: number;
}> = ({ items, mode = 'terang', judul, mulaiPada = 0.3, jedaAntar = 0.7, varianMasuk = 'naik', lebar = 900 }) => {
  const p = palet(mode);
  const ikon = (s?: ItemPeriksa['status']) => {
    if (s === 'tidak') return { bg: p.neg, glyph: '✗' };
    if (s === 'info') return { bg: p.aksen, glyph: '•' };
    return { bg: p.pos, glyph: '✓' };
  };
  return (
    <Kartu mode={mode} style={{ width: lebar, padding: '28px 34px' }}>
      {judul && (
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: p.teks, marginBottom: 10 }}>{judul}</div>
      )}
      {items.map((it, i) => {
        const ic = ikon(it.status);
        return (
          <Muncul key={i} delay={Math.round((mulaiPada + i * jedaAntar) * FPS)} varian={varianMasuk}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '13px 2px', borderBottom: i < items.length - 1 ? `3px solid ${p.lapis3}` : undefined }}>
              <span style={{ flexShrink: 0, width: 46, height: 46, borderRadius: '50%', backgroundColor: ic.bg, color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 28, lineHeight: 1 }}>
                {ic.glyph}
              </span>
              <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 32, color: p.teks, lineHeight: 1.3 }}>{it.teks}</span>
            </div>
          </Muncul>
        );
      })}
    </Kartu>
  );
};
