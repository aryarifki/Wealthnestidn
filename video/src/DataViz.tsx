import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from 'remotion';

// Komponen visual data Wealthnest: semua bentuk DIBENTUK DARI DATA sungguhan.
// Nilai masuk sebagai props; batang, garis, dan angka menghitung dirinya dari data.
// Sumber data produksi: infrastruktur IDX Adryan (deb-arya) + transparency.idx.co.id.

export const INK = '#173F35';
export const AMBER = '#F5A623';
export const UP = '#1FA84A';
export const DOWN = '#E5484D';
export const SAGE = '#DCE8DC';

export type BarDatum = { label: string; value: number; display: string; tone: 'up' | 'down' | 'neutral' };

export const BarData: React.FC<{ data: BarDatum[]; source: string; width?: number; height?: number }> = ({ data, source, width = 900, height = 560 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...data.map((d) => d.value));
  const barW = Math.min(150, (width - 80) / data.length - 36);
  const totalW = data.length * (barW + 36) - 36;
  const startX = (width - totalW) / 2;
  return (
    <div style={{ width, position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', height, position: 'relative', borderBottom: `5px solid ${INK}` }}>
        {data.map((d, i) => {
          const grow = spring({ frame: frame - 8 - i * 7, fps, config: { damping: 16, stiffness: 90 } });
          const h = Math.max(6, (d.value / max) * (height - 110));
          const color = d.tone === 'up' ? UP : d.tone === 'down' ? DOWN : '#8C7A5B';
          return (
            <div key={i} style={{ position: 'absolute', left: startX + i * (barW + 36), bottom: 0, width: barW, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: INK, opacity: grow, marginBottom: 8, whiteSpace: 'nowrap' }}>{d.display}</div>
              <div style={{ width: barW, height: h * grow, backgroundColor: color, borderRadius: '12px 12px 0 0' }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', marginTop: 14, position: 'relative', height: 44 }}>
        {data.map((d, i) => (
          <div key={i} style={{ position: 'absolute', left: startX + i * (barW + 36), width: barW, textAlign: 'center', fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 36, color: INK }}>{d.label}</div>
        ))}
      </div>
      <div style={{ fontSize: 24, color: '#5A6B60', marginTop: 6 }}>Sumber: {source}</div>
    </div>
  );
};

export const LineData: React.FC<{ points: number[]; source: string; width?: number; height?: number; color?: string }> = ({ points, source, width = 900, height = 480, color = INK }) => {
  const frame = useCurrentFrame();
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const stepX = width / (points.length - 1);
  const coords = points.map((p, i) => [i * stepX, height - 40 - ((p - min) / range) * (height - 110)] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const total = 1000;
  const drawn = interpolate(frame, [10, 70], [0, total], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const last = coords[coords.length - 1];
  const headT = Math.min(1, Math.max(0, (frame - 10) / 60));
  const headIdx = headT * (coords.length - 1);
  const hi = Math.floor(headIdx);
  const hf = headIdx - hi;
  const head = hi >= coords.length - 1 ? last : ([coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf] as const);
  return (
    <div style={{ width }}>
      <svg width={width} height={height}>
        <line x1="0" y1={height - 34} x2={width} y2={height - 34} stroke={INK} strokeWidth="5" />
        <path d={dAttr} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" pathLength={total} strokeDasharray={total} strokeDashoffset={total - drawn} />
        <circle cx={head[0]} cy={head[1]} r="15" fill={AMBER} stroke={INK} strokeWidth="5" />
      </svg>
      <div style={{ fontSize: 24, color: '#5A6B60', marginTop: 6 }}>Sumber: {source}</div>
    </div>
  );
};

export const AngkaBerjalan: React.FC<{ to: number; prefix?: string; suffix?: string; size?: number }> = ({ to, prefix = '', suffix = '', size = 120 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [6, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = 1 - Math.pow(1 - t, 3);
  const val = Math.round(to * eased);
  return (
    <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color: INK }}>
      {prefix}{val.toLocaleString('id-ID')}{suffix}
    </div>
  );
};

// Sampel lab: data contoh hanya untuk menguji komponen, ditandai jelas.
export const ContohData916: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{ backgroundColor: AMBER, padding: '16px 42px', borderRadius: 14, transform: 'rotate(-2deg)', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 62, color: INK }}>DIVIDEN PER LEMBAR</div>
    </div>
    <div style={{ position: 'absolute', top: 330, left: 90 }}>
      <BarData
        data={[
          { label: '2022', value: 245, display: 'Rp245', tone: 'neutral' },
          { label: '2023', value: 310, display: 'Rp310', tone: 'up' },
          { label: '2024', value: 287, display: 'Rp287', tone: 'down' },
          { label: '2025', value: 352, display: 'Rp352', tone: 'up' },
        ]}
        source="DATA CONTOH untuk uji komponen (bukan data emiten)"
      />
    </div>
    <div style={{ position: 'absolute', bottom: 150, right: 40 }}>
      <Img src={staticFile('maskot-tunjuk.png')} style={{ width: 330 }} />
    </div>
  </AbsoluteFill>
);
