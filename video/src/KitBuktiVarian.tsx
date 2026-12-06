import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import {
  BrandingAtas, DaftarPeriksa, GrafikBatang, GrafikGaris, Kartu, KartuBandingkan,
  LatarAdegan, Maskot, Muncul, Stempel, TumpukanPenghitung, fmtID, palet, S,
} from './kit';

// BUKTI VARIASI KIT: tiga kombinasi varian yang TIDAK dipakai video FUTR —
// latar lain, mode gelap untuk grafik garis, layout perbandingan bertumpuk,
// tumpukan penghitung + daftar periksa, batang 4 kolom, pose maskot lain,
// varian masuk 'kiri'/'naik'. Angka di sini data contoh perakitan (still
// bukti internal, tidak diterbitkan). Tiga adegan @90 frame; still diambil
// di frame global 45 / 135 / 225 (tengah tiap adegan).

export const KIT_VARIAN_FRAMES = 270;
const P = palet('terang');
const PD = palet('gelap');

// Varian A: GELAP bg-19, grafik GARIS mode gelap (FUTR: garis hanya terang),
// perbandingan BERTUMPUK (FUTR: sejajar), maskot 'ide', masuk 'kiri'.
const VarianA: React.FC = () => (
  <>
    <LatarAdegan bg={19} />
    <BrandingAtas mode="gelap" />
    <Muncul delay={S(0.15)} varian="kiri" style={{ position: 'absolute', top: 500, left: 90 }}>
      <Kartu mode="gelap" style={{ width: 900, height: 400 }}>
        <div style={{ padding: '24px 34px 0', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: PD.teks }}>PENUTUPAN — TURUN 6 SESI</div>
        <GrafikGaris mode="gelap" data={[520, 480, 455, 390, 340, 300]} labels={['A', 'B', 'C', 'D', 'E', 'F']} dari={0.25} sampai={1.25} warna={PD.neg} tinggi={300} labelAkhir="−42%" />
      </Kartu>
    </Muncul>
    <div style={{ position: 'absolute', top: 990, left: 90 }}>
      <KartuBandingkan
        layout="bertumpuk"
        mode="gelap"
        mulaiPada={0.45}
        jedaAntar={0.35}
        varianMasuk="kiri"
        items={[
          { judul: 'VOLUME', vonis: 'TURUN 42%', nada: 'neg' },
          { judul: 'ASING', vonis: 'JUAL BERSIH', nada: 'neg' },
        ]}
      />
    </div>
    <Maskot pose="ide" width={150} style={{ left: 812, top: 1300 }} delay={S(0.7)} />
  </>
);

// Varian B: terang bg-08 (FUTR tidak memakai bg-07/08/09), TUMPUKAN penghitung
// data kecil + DAFTAR PERIKSA (arketipe yang tidak ada di FUTR), maskot 'kaget'.
const VarianB: React.FC = () => (
  <>
    <LatarAdegan bg={8} />
    <BrandingAtas mode="terang" />
    <TumpukanPenghitung
      judul="DUA MINGGU SEPI — ANGKA KECIL"
      masukPada={0.1}
      baris={[
        { label: 'VOLUME (LEMBAR)', to: 12500000, mulai: 0.1, durasi: 0.8, format: fmtID, size: 50 },
        { label: 'FREKUENSI (KALI)', to: 1875, mulai: 0.45, durasi: 0.8, format: fmtID, size: 50 },
      ]}
    />
    <Muncul delay={S(0.3)} varian="naik" style={{ position: 'absolute', top: 1010, left: 90 }}>
      <DaftarPeriksa
        judul="SEBELUM MENGEJAR HARGA"
        mulaiPada={0.35}
        jedaAntar={0.3}
        items={[
          { teks: 'Ada katalis resmi yang bisa ditunjuk', status: 'tidak' },
          { teks: 'Tape dibaca, bukan ditebak', status: 'ya' },
          { teks: 'Urgensi kerumunan bukan sinyal', status: 'info' },
        ]}
      />
    </Muncul>
    <Maskot pose="kaget" width={132} style={{ left: 856, top: 1330 }} delay={S(0.8)} />
  </>
);

// Varian C: terang bg-07, grafik BATANG 4 kolom (FUTR: 2 kolom) + stempel
// varian aksen, perbandingan sejajar nada positif, masuk 'naik'.
const VarianC: React.FC = () => (
  <>
    <LatarAdegan bg={7} />
    <BrandingAtas mode="terang" />
    <Muncul delay={S(0.15)} varian="naik" style={{ position: 'absolute', top: 500, left: 90 }}>
      <GrafikBatang
        judul="VOLUME PER SESI (JT LEMBAR)"
        skalaMaks={55}
        garisMaks={{ nilai: 20, label: 'RATA-RATA SEPI: 20 JT' }}
        batang={[
          { label: 'SESI 1', nilai: 12, labelNilai: '12', nada: 'redup', tumbuhPada: 0.2 },
          { label: 'SESI 2', nilai: 30, labelNilai: '30', nada: 'redup', tumbuhPada: 0.4 },
          { label: 'SESI 3', nilai: 22, labelNilai: '22', nada: 'redup', tumbuhPada: 0.6 },
          { label: 'SESI 4', nilai: 48, labelNilai: '48', nada: 'aksen', posisiLabel: 'dalam', tumbuhPada: 0.8 },
        ]}
      />
    </Muncul>
    <Stempel text="VARIAN KIT" at={1.0} warna={P.aksen} size={40} style={{ position: 'absolute', top: 700, left: 590 }} />
    <div style={{ position: 'absolute', top: 1180, left: 90 }}>
      <KartuBandingkan
        layout="sejajar"
        mulaiPada={0.5}
        jedaAntar={0.35}
        items={[
          { judul: 'KATALIS', vonis: '✓ RESMI', nada: 'pos' },
          { judul: 'TAPE', vonis: '✓ AKUMULASI', nada: 'pos' },
        ]}
      />
    </div>
  </>
);

export const KitBuktiVarian: React.FC = () => {
  useFontsReady(['800 47px Baloo', '700 30px Baloo', '800 31px Jakarta', '700 36px Jakarta']);
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg, fontFamily: 'Jakarta, sans-serif' }}>
      <FontStyles />
      <Sequence from={0} durationInFrames={90}><VarianA /></Sequence>
      <Sequence from={90} durationInFrames={90}><VarianB /></Sequence>
      <Sequence from={180} durationInFrames={90}><VarianC /></Sequence>
    </AbsoluteFill>
  );
};
