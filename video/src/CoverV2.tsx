import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

// Template sampul gaya BRAND.md v2: maskot profesor + banner amber + teks raksasa.

const INK = '#173F35';
const AMBER = '#F5A623';
const RED = '#E5484D';
const PAPER = '#F7F5EF';

export const CoverProfA916: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PAPER, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 44, right: 44 }}>
      <Img src={staticFile('logo-mark.png')} style={{ width: 120 }} />
    </div>
    <div style={{ position: 'absolute', top: 120, left: 70, backgroundColor: AMBER, padding: '12px 34px', borderRadius: 12, transform: 'rotate(-2deg)', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: INK }}>
      PSIKOLOGI UANG
    </div>
    <div style={{ position: 'absolute', top: 260, left: 70, right: 70, fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 118, lineHeight: 1.08, color: INK }}>
      KENAPA KAMU<br /><span style={{ color: RED }}>PANIK</span><br />JUAL SAHAM?
    </div>
    <div style={{ position: 'absolute', bottom: 0, right: 0 }}>
      <Img src={staticFile('maskot-tunjuk.png')} style={{ width: 560 }} />
    </div>
    <div style={{ position: 'absolute', bottom: 60, left: 70, backgroundColor: INK, padding: '14px 36px', borderRadius: 999, fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 40, color: '#F7F5EF' }}>
      SERI PSIKOLOGI UANG
    </div>
  </AbsoluteFill>
);
