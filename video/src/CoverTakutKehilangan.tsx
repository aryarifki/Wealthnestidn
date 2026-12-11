// Sampul "Kita Lebih Takut Kehilangan daripada Ingin Kaya" — Format 2 gelap.
// Teks persis paket Bagian G: TAKUT KEHILANGAN + daripada ingin kaya,
// angka pahlawan 13 poin IQ, timbangan timpang dominan, logo putih,
// strip sosial 0,4, sitiran Mani dkk. Science 2013. Tanpa nomor internal.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import { Glyph, palet } from './kit';

const P = palet('gelap');

export const CoverTakutKehilangan: React.FC = () => {
  useFontsReady(['40px Anton', '700 40px Jakarta', '800 40px Baloo']);
  const cx = 450, yL = 120, setengah = 330, miring = -8;
  const rad = (miring * Math.PI) / 180;
  const ki = { x: cx - setengah * Math.cos(rad), y: yL - setengah * Math.sin(rad) };
  const ka = { x: cx + setengah * Math.cos(rad), y: yL + setengah * Math.sin(rad) };
  const panci = (u: { x: number; y: number }, label: string, warna: string, beban: number) => (
    <g>
      <line x1={u.x} y1={u.y} x2={u.x - 105} y2={u.y + 150} stroke={P.garis} strokeWidth={6} />
      <line x1={u.x} y1={u.y} x2={u.x + 105} y2={u.y + 150} stroke={P.garis} strokeWidth={6} />
      {Array.from({ length: beban }).map((_, i) => (
        <rect key={i} x={u.x - 78 + (i % 2) * 18} y={u.y + 118 - i * 52} width={156 - (i % 2) * 36} height={48}
          rx={10} fill={warna} opacity={0.55 + i * 0.15} />
      ))}
      <path d={`M ${u.x - 150} ${u.y + 150} A 155 155 0 0 0 ${u.x + 150} ${u.y + 150} Z`}
        fill={P.aksenWadah} stroke={P.garis} strokeWidth={5} />
      <text x={u.x} y={u.y + 335} fontFamily="Jakarta" fontWeight={700} fontSize={44}
        fill={warna} textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <Img src={staticFile('bg-abstrak/bg-18.jpg')}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
      <div style={{ position: 'absolute', top: 44, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <Img src={staticFile('logo-mark-white.png')} style={{ width: 76, height: 76 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, opacity: 0.4 }}>
          <Glyph kind="ig" color={P.teks} /><Glyph kind="tt" color={P.teks} /><Glyph kind="yt" color={P.teks} />
          <span style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 30, color: P.teks }}>@wealthnestidn</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 250, left: 60, right: 60, textAlign: 'center' }}>
        <div style={{ fontFamily: 'Anton', fontSize: 215, lineHeight: 1.02, color: P.neg }}>TAKUT</div>
        <div style={{ fontFamily: 'Anton', fontSize: 168, lineHeight: 1.02, color: P.teks }}>KEHILANGAN</div>
        <div style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 58, color: P.sub, marginTop: 18 }}>
          daripada ingin kaya
        </div>
      </div>
      <svg width={900} height={700} viewBox="0 0 900 700"
        style={{ position: 'absolute', left: 90, top: 830, overflow: 'visible' }}>
        <line x1={cx} y1={yL} x2={cx} y2={560} stroke={P.teks} strokeWidth={16} />
        <path d={`M ${cx - 95} 640 L ${cx} 540 L ${cx + 95} 640 Z`} fill={P.lapis4} stroke={P.garis} strokeWidth={5} />
        <line x1={cx - 220} y1={640} x2={cx + 220} y2={640} stroke={P.garis} strokeWidth={8} />
        <line x1={ki.x} y1={ki.y} x2={ka.x} y2={ka.y} stroke={P.teks} strokeWidth={16} strokeLinecap="round" />
        <circle cx={cx} cy={yL} r={24} fill={P.aksen} />
        {panci(ki, 'KEHILANGAN', P.neg, 3)}
        {panci(ka, 'INGIN KAYA', P.aksen, 1)}
      </svg>
      <div style={{ position: 'absolute', left: 90, bottom: 150, display: 'flex', alignItems: 'baseline', gap: 18 }}>
        <span style={{ fontFamily: 'Baloo', fontWeight: 800, fontSize: 170, color: P.neg, lineHeight: 1 }}>-13</span>
        <span style={{ fontFamily: 'Jakarta', fontWeight: 800, fontSize: 42, color: P.teks }}>poin IQ</span>
      </div>
      <div style={{
        position: 'absolute', right: 90, bottom: 64, fontFamily: 'Jakarta', fontWeight: 700,
        fontSize: 32, color: P.sub,
      }}>Mani dkk., Science 2013</div>
    </AbsoluteFill>
  );
};
