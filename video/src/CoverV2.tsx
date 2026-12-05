import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FontStyles, useFontsReady } from './fonts';

// Template sampul gaya BRAND.md v2: judul Archivo Black raksasa, maskot besar
// terangkat mengisi bidang bawah-tengah, tanpa ruang kosong besar di tengah.

const INK = '#173F35';
const AMBER = '#F5A623';
const RED = '#E5484D';
const GREEN = '#1FA84A';
const PAPER = '#F7F5EF';

export const CoverVideo2: React.FC = () => {
  useFontsReady(["'Archivo Black' 118px", "800 46px 'Baloo'", "700 40px 'Baloo'"]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#DCE8DC', fontFamily: "'Plus Jakarta Sans', sans-serif", overflow: 'hidden' }}>
      <FontStyles />
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        <circle cx="920" cy="240" r="330" fill="#FFF7E8" />
        <circle cx="120" cy="1560" r="260" fill="#FFF7E8" />
      </svg>
      <div style={{ position: 'absolute', top: 120, left: 72, transform: 'rotate(-2deg)', backgroundColor: '#F5A623', padding: '14px 34px', borderRadius: 12 }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 46, color: '#173F35' }}>PSIKOLOGI UANG</span>
      </div>
      <div style={{ position: 'absolute', top: 290, left: 72, right: 60, fontFamily: "'Archivo Black', sans-serif", fontSize: 118, lineHeight: 1.12, color: '#173F35' }}>
        JUAL SAHAM NAIK, PELUK SAHAM <span style={{ color: '#E5484D' }}>NYUNGSEP?</span>
      </div>
      <Img src={staticFile('maskot-tunjuk.png')} style={{ position: 'absolute', width: 850, right: -30, bottom: 120 }} />
      <div style={{ position: 'absolute', bottom: 64, left: 72, backgroundColor: '#173F35', padding: '14px 30px', borderRadius: 999 }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 40, color: '#F7F5EF' }}>Wealthnest IDN • Psikologi Uang</span>
      </div>
      <Img src={staticFile('logo-mark.png')} style={{ position: 'absolute', top: 48, right: 52, width: 104 }} />
    </AbsoluteFill>
  );
};

// Variasi dominan-grafik v3 (koreksi pemilik kanal): tipografi jauh lebih
// tebal dan terbaca sekilas (Archivo Black 150px + outline gelap tebal),
// TANPA banner seri, maskot pose lompat dinamis sebagai aksen aksi di kanan.
const OUTLINE_SHADOW = [
  '6px 0 0 #0D241D', '-6px 0 0 #0D241D', '0 6px 0 #0D241D', '0 -6px 0 #0D241D',
  '4px 4px 0 #0D241D', '-4px 4px 0 #0D241D', '4px -4px 0 #0D241D', '-4px -4px 0 #0D241D',
  '0 14px 30px rgba(13,36,29,0.55)',
].join(', ');

export const CoverVideo3: React.FC = () => {
  useFontsReady(["'Archivo Black' 126px", "'Archivo Black' 68px", "800 56px 'Baloo'", "700 40px 'Baloo'"]);
  const titleStyle: React.CSSProperties = {
    fontFamily: "'Archivo Black', sans-serif",
    WebkitTextStroke: '8px #0D241D',
    textShadow: OUTLINE_SHADOW,
    paintOrder: 'stroke fill',
  } as React.CSSProperties;
  return (
    <AbsoluteFill style={{ backgroundColor: INK, fontFamily: "'Plus Jakarta Sans', sans-serif", overflow: 'hidden' }}>
      <FontStyles />
      <Img src={staticFile('panels3/pola-s3.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 940, background: 'linear-gradient(to bottom, rgba(13,36,29,0.72) 0%, rgba(13,36,29,0.34) 55%, rgba(13,36,29,0) 100%)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 820, background: 'linear-gradient(to top, rgba(13,36,29,0.66) 0%, rgba(13,36,29,0.28) 55%, rgba(13,36,29,0) 100%)' }} />
      {/* chip ticker kiri atas */}
      <div style={{ position: 'absolute', top: 60, left: 56, display: 'flex', alignItems: 'center', backgroundColor: INK, borderRadius: 999, padding: '18px 38px', boxShadow: '0 12px 30px rgba(13,36,29,0.45)' }}>
        <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 68, lineHeight: 1, color: '#FFFFFF' }}>POLA</span>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 56, color: GREEN, marginLeft: 22 }}>+31,6%</span>
      </div>
      {/* judul raksasa ber-outline, terbaca pada ukuran kecil */}
      <div style={{ position: 'absolute', top: 296, left: 32, right: 32, textAlign: 'center', fontSize: 126, lineHeight: 1.14, letterSpacing: -4, color: PAPER, whiteSpace: 'nowrap', ...titleStyle }}>
        TIDUR 6 HARI,<br />MELEDAK <span style={{ color: AMBER, WebkitTextStroke: '8px #0D241D', textShadow: OUTLINE_SHADOW }}>32%</span>
      </div>
      {/* semburat sinar amber di belakang maskot */}
      <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5A623" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#F5A623" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="790" cy="1560" r="470" fill="url(#amberGlow)" />
      </svg>
      {/* maskot lompat dinamis: kanan, kaki menembus tepi bawah frame */}
      <Img src={staticFile('maskot-lompat.png')} style={{ position: 'absolute', width: 620, right: -36, bottom: -92, transform: 'rotate(-6deg)', filter: 'drop-shadow(0 18px 24px rgba(13,36,29,0.45))' }} />
      {/* pil kecil DATA BEI kiri bawah */}
      <div style={{ position: 'absolute', bottom: 84, left: 56, backgroundColor: INK, padding: '14px 32px', borderRadius: 999, boxShadow: '0 10px 24px rgba(13,36,29,0.4)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 40, color: PAPER }}>DATA BEI</span>
      </div>
      <Img src={staticFile('logo-mark.png')} style={{ position: 'absolute', top: 48, right: 52, width: 104 }} />
    </AbsoluteFill>
  );
};

// Variasi papan bukti Jejak Tape (video #4 BREN): panel detektif gelap
// MODE GELAP sebagai pahlawan visual, chip map folder emas, judul Archivo
// Black ber-outline tebal, angka +32,7% amber sebagai elemen tertajam.
const GOLD = '#E3B341';
const EMERALD_DEEP = '#05231B';

export const CoverVideo4: React.FC = () => {
  useFontsReady(["'Archivo Black' 168px", "'Archivo Black' 216px", "800 56px 'Baloo'", "800 42px 'Baloo'", "700 38px 'Baloo'"]);
  const titleStyle: React.CSSProperties = {
    fontFamily: "'Archivo Black', sans-serif",
    WebkitTextStroke: '9px #0D241D',
    textShadow: OUTLINE_SHADOW,
    paintOrder: 'stroke fill',
  } as React.CSSProperties;
  return (
    <AbsoluteFill style={{ backgroundColor: EMERALD_DEEP, fontFamily: "'Plus Jakarta Sans', sans-serif", overflow: 'hidden' }}>
      <FontStyles />
      <Img src={staticFile('panels4/bren-sdet.jpg')} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      {/* peredup keseluruhan + scrim atas/bawah untuk kontras teks */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(5,26,19,0.34)' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1080, background: 'linear-gradient(to bottom, rgba(4,22,16,0.66) 0%, rgba(4,22,16,0.38) 55%, rgba(4,22,16,0) 100%)' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 520, background: 'linear-gradient(to top, rgba(4,22,16,0.55) 0%, rgba(4,22,16,0) 100%)' }} />
      {/* chip map folder emas JEJAK TAPE kiri atas */}
      <div style={{ position: 'absolute', top: 64, left: 56 }}>
        <div style={{ width: 118, height: 26, backgroundColor: GOLD, borderRadius: '10px 16px 0 0', marginLeft: 12 }} />
        <div style={{ backgroundColor: GOLD, borderRadius: '4px 14px 14px 14px', padding: '12px 30px 14px', boxShadow: '0 12px 26px rgba(0,0,0,0.45)' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, letterSpacing: 2, color: '#0D241D' }}>JEJAK TAPE</span>
        </div>
      </div>
      {/* logo putih kanan atas (latar gelap) */}
      <Img src={staticFile('logo-mark-white.png')} style={{ position: 'absolute', top: 48, right: 52, width: 104 }} />
      {/* blok judul: ticker putih, angka amber tertajam, satu baris bukti */}
      <div style={{ position: 'absolute', top: 300, left: 56, right: 40 }}>
        <div style={{ fontSize: 168, lineHeight: 1.02, color: '#FFFFFF', whiteSpace: 'nowrap', ...titleStyle }}>BREN</div>
        <div style={{ fontSize: 216, lineHeight: 1.08, color: AMBER, whiteSpace: 'nowrap', ...titleStyle }}>+32,7%</div>
        <div style={{ marginTop: 28, fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 56, color: '#FFFFFF', whiteSpace: 'nowrap', textShadow: '0 4px 0 #0D241D, 0 10px 24px rgba(0,0,0,0.65)' }}>
          DIBORONG 1 PEMBELI · Rp53,5 M
        </div>
      </div>
      {/* maskot tunjuk besar kanan bawah, miring dinamis */}
      <Img src={staticFile('maskot-tunjuk.png')} style={{ position: 'absolute', width: 560, right: -14, bottom: 196, transform: 'rotate(-4deg)', filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.5))' }} />
      {/* pil gelap DATA BEI kiri bawah */}
      <div style={{ position: 'absolute', bottom: 84, left: 56, backgroundColor: '#0B3D2E', border: '2px solid rgba(227,179,65,0.65)', padding: '14px 32px', borderRadius: 999, boxShadow: '0 10px 24px rgba(0,0,0,0.45)' }}>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 38, color: PAPER }}>DATA BEI · 4 DES 2026</span>
      </div>
    </AbsoluteFill>
  );
};

export const CoverProfA916: React.FC = () => {
  useFontsReady(["126px 'Archivo Black'", "800 44px 'Baloo'", "700 40px 'Baloo'"]);
  return (
  <AbsoluteFill style={{ backgroundColor: PAPER, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden' }}>
    <FontStyles />
    <div style={{ position: 'absolute', top: 44, right: 44 }}>
      <Img src={staticFile('logo-mark.png')} style={{ width: 120 }} />
    </div>
    <div style={{ position: 'absolute', top: 110, left: 70, backgroundColor: AMBER, padding: '14px 36px', borderRadius: 12, transform: 'rotate(-2deg)', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: INK }}>
      PSIKOLOGI UANG
    </div>
    <div style={{ position: 'absolute', top: 235, left: 70, right: 60, fontFamily: "'Archivo Black', sans-serif", fontSize: 126, lineHeight: 1.14, color: INK }}>
      KENAPA KAMU<br /><span style={{ color: RED }}>PANIK</span><br />JUAL SAHAM?
    </div>
    <div style={{ position: 'absolute', bottom: 120, right: -30 }}>
      <Img src={staticFile('maskot-tunjuk.png')} style={{ width: 850 }} />
    </div>
    <div style={{ position: 'absolute', bottom: 130, left: 70, backgroundColor: INK, padding: '14px 36px', borderRadius: 999, fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 40, color: '#F7F5EF' }}>
      SERI PSIKOLOGI UANG
    </div>
  </AbsoluteFill>
  );
};
