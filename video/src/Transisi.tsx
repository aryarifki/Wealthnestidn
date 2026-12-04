import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from 'remotion';

// Perpustakaan transisi khas Wealthnest IDN (aset brand, BRAND.md v2).
// Setiap komposisi 90 frame: adegan A (sage) -> transisi -> adegan B (kertas).

const INK = '#173F35';
const AMBER = '#F5A623';
const SAGE = '#DCE8DC';
const PAPER = '#F7F5EF';

const Adegan: React.FC<{ bg: string; teks: string }> = ({ bg, teks }) => (
  <AbsoluteFill style={{ backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 84, color: INK }}>{teks}</div>
  </AbsoluteFill>
);

const useT = () => {
  const frame = useCurrentFrame();
  return interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
};

export const TransisiSapuanAmber: React.FC = () => {
  const t = useT();
  const x = interpolate(t, [0, 1], [-140, 140]);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Adegan bg={SAGE} teks="ADEGAN A" />
      <AbsoluteFill style={{ transform: `translateX(${x}%)` }}>
        <Adegan bg={PAPER} teks="ADEGAN B" />
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: -100, bottom: -100, width: 300, left: `${x - 12}%`, backgroundColor: AMBER, transform: 'rotate(6deg)', boxShadow: '0 0 60px rgba(23,63,53,0.3)' }} />
    </AbsoluteFill>
  );
};

export const TransisiUsapanBulu: React.FC = () => {
  const t = useT();
  const x = interpolate(t, [0, 1], [-160, 160]);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Adegan bg={SAGE} teks="ADEGAN A" />
      <AbsoluteFill style={{ transform: `translateX(${x + 20}%)` }}>
        <Adegan bg={PAPER} teks="ADEGAN B" />
      </AbsoluteFill>
      <svg style={{ position: 'absolute', top: '18%', left: `${x - 8}%`, transform: 'rotate(24deg)' }} width="340" height="760" viewBox="0 0 340 760">
        <path d="M170 10 C 300 160, 320 420, 170 750 C 20 420, 40 160, 170 10 Z" fill="#B5762E" />
        <path d="M170 60 L170 700" stroke="#8A5A20" strokeWidth="10" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M170 ${130 + i * 66} q ${i % 2 ? 66 : -66} 26 ${i % 2 ? 118 : -118} 8`} stroke="#8A5A20" strokeWidth="7" fill="none" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const TransisiGeserPapan: React.FC = () => {
  const t = useT();
  const x = interpolate(t, [0, 1], [130, -130]);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Adegan bg={SAGE} teks="ADEGAN A" />
      {t > 0.5 && <Adegan bg={PAPER} teks="ADEGAN B" />}
      <div style={{ position: 'absolute', top: 90, bottom: 90, width: '86%', left: `${x}%`, backgroundColor: '#FFFFFF', borderRadius: 28, border: `6px solid ${INK}`, boxShadow: '0 24px 60px rgba(23,63,53,0.3)' }}>
        <div style={{ position: 'absolute', bottom: 26, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18 }}>
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: INK }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: '#1FA84A' }} />
          <div style={{ width: 120, height: 22, borderRadius: 10, backgroundColor: '#E5484D' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const TransisiDorongMaskot: React.FC = () => {
  const t = useT();
  const scale = interpolate(t, [0, 0.5, 1], [0.4, 3.4, 3.4]);
  const opacityB = interpolate(t, [0.55, 0.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Adegan bg={SAGE} teks="ADEGAN A" />
      <AbsoluteFill style={{ opacity: opacityB }}>
        <Adegan bg={PAPER} teks="ADEGAN B" />
      </AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - opacityB }}>
        <Img src={staticFile('maskot-jelaskan.png')} style={{ width: 620, transform: `scale(${scale})` }} />
      </div>
    </AbsoluteFill>
  );
};
