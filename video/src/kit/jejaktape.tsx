import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, S, palet } from './theme';
import { Maskot, Muncul } from './primitives';

// Papan bukti Jejak Tape (segmen pembeda BRAND): selalu mode GELAP palet
// Terminal. KEJUJURAN TAPE berlaku penuh di level data: chip, angka broker,
// dan vonis berasal dari query basis data hari produksi; sinyal flip-flop
// dilaporkan apa adanya — komponen ini tidak menghaluskan apa pun.

export type SinyalTape = { tgl: string; teks: string; jenis: 'pos' | 'neg' | 'net' };

const GELAP = palet('gelap');

export const ChipSinyalTape: React.FC<{
  sinyal: SinyalTape;
  menyalaPada: number;
  sorot?: boolean;
}> = ({ sinyal, menyalaPada, sorot }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const nyala = t >= menyalaPada;
  const pop = spring({ frame: frame - S(menyalaPada), fps: FPS, config: { damping: 13, stiffness: 210 } });
  const warna = sinyal.jenis === 'pos' ? GELAP.pos : sinyal.jenis === 'neg' ? GELAP.neg : GELAP.sub;
  return (
    <div style={{ width: 286, height: 128, backgroundColor: GELAP.lapis2, border: `${sorot && nyala ? 5 : 3}px solid ${nyala ? warna : GELAP.garisRedup}`, borderRadius: 16, padding: '14px 18px', opacity: nyala ? 1 : 0.22, transform: `scale(${nyala ? 0.8 + pop * 0.2 : 1})` }}>
      <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 23, color: GELAP.sub }}>{sinyal.tgl}</div>
      <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 29, color: warna, lineHeight: 1.12, marginTop: 4 }}>{sinyal.teks}</div>
    </div>
  );
};

/**
 * Kepala papan + kisi chip sinyal + maskot detektif + baris sumber.
 * Kartu bukti dan vonis dirender pemanggil di Sequence-nya masing-masing
 * (lihat KartuBuktiTape dan VonisTape) mengikuti timing kalimatnya.
 */
export const PapanJejakTape: React.FC<{
  periode: string;
  sinyal: SinyalTape[];
  sinyalPada: number[];
  indeksSorot?: number;
  sumber: string;
  denganMaskot?: boolean;
}> = ({ periode, sinyal, sinyalPada, indeksSorot, sumber, denganMaskot = true }) => (
  <>
    <Muncul delay={S(0.25)} style={{ position: 'absolute', top: 490, left: 90 }}>
      <div style={{ width: 650, backgroundColor: GELAP.lapis2, border: `3px solid ${GELAP.aksen}`, borderRadius: 16, padding: '15px 26px' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color: GELAP.aksen }}>JEJAK TAPE</span>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 23, color: GELAP.sub, marginTop: 2 }}>{periode}</div>
      </div>
    </Muncul>
    {denganMaskot && <Maskot pose="detektif" width={168} style={{ left: 795, top: 452 }} delay={S(0.5)} />}
    <div style={{ position: 'absolute', top: 660, left: 90, display: 'grid', gridTemplateColumns: 'repeat(3, 286px)', gap: 21 }}>
      {sinyal.map((s, i) => (
        <ChipSinyalTape key={i} sinyal={s} menyalaPada={sinyalPada[i]} sorot={i === indeksSorot} />
      ))}
    </div>
    <div style={{ position: 'absolute', top: 1312, left: 90, fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 22, color: GELAP.sub, opacity: 0.85 }}>
      {sumber}
    </div>
  </>
);

/** Kartu bukti gelap berbingkai nada (pola bukti A/B/C pada FUTR). */
export const KartuBuktiTape: React.FC<{
  judul: string;
  nada?: 'neg' | 'pos' | 'aksen';
  children: React.ReactNode;
}> = ({ judul, nada = 'neg', children }) => {
  const warna = nada === 'pos' ? GELAP.pos : nada === 'aksen' ? GELAP.aksen : GELAP.neg;
  return (
    <Muncul delay={S(0.25)}>
      <div style={{ width: 900, height: 180, backgroundColor: GELAP.lapis2, border: `4px solid ${warna}`, borderRadius: 20, padding: '22px 30px', boxShadow: '0 18px 44px rgba(0,0,0,0.45)' }}>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: GELAP.sub }}>{judul}</div>
        <div style={{ marginTop: 8 }}>{children}</div>
      </div>
    </Muncul>
  );
};

/** Blok vonis aksen penutup segmen (chip pendek, tanpa ramalan arah harga). */
export const VonisTape: React.FC<{ baris: string[]; label?: string }> = ({ baris, label = 'VONIS JEJAK TAPE' }) => (
  <div style={{ width: 900, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
    <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: GELAP.aksen, letterSpacing: 2 }}>{label}</span>
    <Muncul delay={S(0.3)}>
      <div style={{ backgroundColor: GELAP.aksen, borderRadius: 18, padding: '20px 40px', textAlign: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}>
        {baris.map((b, i) => (
          <div key={i} style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, color: GELAP.aksenTeks, lineHeight: 1.15 }}>{b}</div>
        ))}
      </div>
    </Muncul>
  </div>
);
