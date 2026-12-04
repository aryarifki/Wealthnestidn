import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FontStyles, useFontsReady } from './fonts';

// Template sampul gaya BRAND.md v2: judul Archivo Black raksasa, maskot besar
// terangkat mengisi bidang bawah-tengah, tanpa ruang kosong besar di tengah.

const INK = '#173F35';
const AMBER = '#F5A623';
const RED = '#E5484D';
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
