import React from 'react';
import { FPS, Mode, palet } from './theme';
import { Kartu, Muncul, VarianMasuk } from './primitives';

export type ItemBanding = {
  judul: string;
  vonis: string;
  nada?: 'neg' | 'pos' | 'netral';
};

export type LayoutBanding = 'sejajar' | 'bertumpuk';

/**
 * Kartu perbandingan: dua (atau lebih) kartu vonis berpasangan.
 * 'sejajar' = berdampingan kiri-kanan (pola FUTR adegan FOMO);
 * 'bertumpuk' = tumpukan penuh-lebar judul-kiri/vonis-kanan.
 * Rotasikan layout antar video (cek variasi di KIT.md).
 */
export const KartuBandingkan: React.FC<{
  items: ItemBanding[];
  layout?: LayoutBanding;
  mode?: Mode;
  mulaiPada?: number;
  jedaAntar?: number;
  varianMasuk?: VarianMasuk;
  lebar?: number;
}> = ({ items, layout = 'sejajar', mode = 'terang', mulaiPada = 0.3, jedaAntar = 0.8, varianMasuk = 'pop', lebar }) => {
  const p = palet(mode);
  const warnaNada = (n?: ItemBanding['nada']) => (n === 'pos' ? p.pos : n === 'netral' ? p.sub : p.neg);
  if (layout === 'bertumpuk') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: lebar ?? 900 }}>
        {items.map((it, i) => (
          <Muncul key={i} delay={Math.round((mulaiPada + i * jedaAntar) * FPS)} varian={varianMasuk}>
            <Kartu mode={mode} style={{ padding: '22px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: p.teks }}>{it.judul}</span>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: warnaNada(it.nada) }}>{it.vonis}</span>
            </Kartu>
          </Muncul>
        ))}
      </div>
    );
  }
  const total = lebar ?? 900;
  const lebarKartu = (total - (items.length - 1) * 20) / items.length;
  return (
    <div style={{ display: 'flex', gap: 20, width: total }}>
      {items.map((it, i) => (
        <Muncul key={i} delay={Math.round((mulaiPada + i * jedaAntar) * FPS)} varian={varianMasuk}>
          <Kartu mode={mode} style={{ width: lebarKartu, height: 185, padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: p.teks }}>{it.judul}</div>
            <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: warnaNada(it.nada), marginTop: 6 }}>{it.vonis}</div>
          </Kartu>
        </Muncul>
      ))}
    </div>
  );
};
