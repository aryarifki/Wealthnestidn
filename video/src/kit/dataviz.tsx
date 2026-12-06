import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FPS, Mode, fmtID, palet } from './theme';
import { Kartu, Muncul, Sitiran } from './primitives';

// Arketipe grafik data (aturan Visual Data BRAND: komponen menerima data
// sungguhan dan membentuk dirinya). Empat varian dalam satu keluarga:
// 'garis' (deret menggambar diri), 'batang' (batang tumbuh + garis maks),
// 'tumpukan' (baris penghitung bertumpuk), 'datar' (pita datar sempit).
// Pilih varian per adegan di storyboard dan ROTASI antar video (cek variasi).

// ---------- Penghitung ----------

/**
 * Angka menghitung: mulai BERSAMAAN dengan frasa angkanya (antisipasi
 * <=0,3 dtk), mendarat tepat di nilai akhir frasa. `mulai`/`durasi` dalam
 * detik lokal adegan. Pasangkan tik-koin.wav + ding lewat Sfx di pemanggil.
 */
export const PenghitungAngka: React.FC<{
  to: number;
  mulai: number;
  durasi: number;
  format: (n: number) => string;
  size?: number;
  color?: string;
}> = ({ to, mulai, durasi, format, size = 64, color }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = interpolate(t, [mulai, mulai + durasi], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  return <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color: color ?? palet('terang').teks }}>{format(to * p)}</span>;
};

/** Format nilai ratusan-juta menjadi "RpX,XX M" (pola FUTR: nilai dalam satuan 100 = Rp juta). */
export const rpM = (v: number) => 'Rp' + (v / 100).toFixed(2).replace('.', ',') + ' M';

// ---------- Varian 'garis' ----------

/** Garis deret yang menggambar dirinya dengan titik kepala berdenyut. */
export const GrafikGaris: React.FC<{
  data: number[];
  labels: string[];
  dari: number;
  sampai: number;
  mode?: Mode;
  warna?: string;
  tinggi?: number;
  labelAkhir?: string;
}> = ({ data, labels, dari, sampai, mode = 'terang', warna, tinggi = 300, labelAkhir }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const garis = warna ?? p.pos;
  const W = 900; const H = tinggi;
  const padL = 36; const padR = 150; const padT = 52; const padB = 56;
  const plotW = W - padL - padR; const plotH = H - padT - padB;
  const min = Math.min(...data); const max = Math.max(...data); const range = (max - min) * 1.15 || 1;
  const lo = min - (max - min) * 0.07;
  const stepX = plotW / (data.length - 1);
  const coords = data.map((v, i) => [padL + i * stepX, padT + (1 - (v - lo) / range) * plotH] as const);
  const dAttr = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
  const drawn = interpolate(t, [dari, sampai], [0, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headT = interpolate(t, [dari, sampai], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const headIdx = headT * (data.length - 1);
  const hi = Math.min(data.length - 2, Math.floor(headIdx));
  const hf = headIdx - hi;
  const head = [coords[hi][0] + (coords[hi + 1][0] - coords[hi][0]) * hf, coords[hi][1] + (coords[hi + 1][1] - coords[hi][1]) * hf];
  const pulse = 12 + Math.sin(frame / 5) * 3;
  const last = coords[coords.length - 1];
  return (
    <svg width={W} height={H}>
      <path d={dAttr} fill="none" stroke={garis} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 - drawn} />
      {coords.map((c, i) => (
        <g key={i} opacity={headIdx >= i - 0.05 ? 1 : 0}>
          <circle cx={c[0]} cy={c[1]} r="8" fill="#FFFFFF" stroke={p.teks} strokeWidth="5" />
          <text x={c[0]} y={H - 14} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="27" fill={p.sub}>{labels[i]}</text>
          <text x={c[0]} y={c[1] - 20} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="34" fill={p.teks}>{data[i]}</text>
        </g>
      ))}
      <circle cx={head[0]} cy={head[1]} r={pulse} fill={garis} stroke="#FFFFFF" strokeWidth="5" opacity={headT > 0.01 && headT < 0.999 ? 1 : 0} />
      {labelAkhir && (
        <text x={last[0] + 16} y={last[1] + 8} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="40" fill={garis} opacity={headT > 0.97 ? 1 : 0}>{labelAkhir}</text>
      )}
    </svg>
  );
};

// ---------- Varian 'batang' ----------

export type BatangData = {
  label: string;
  nilai: number;
  labelNilai: string;
  /** 'atas' = label di atas batang; 'dalam' = di dalam batang dekat alas. */
  posisiLabel?: 'atas' | 'dalam';
  nada?: 'aksen' | 'redup';
  tumbuhPada: number;
};

/**
 * Batang vertikal tumbuh sebanding nilai, dengan garis putus-putus nilai
 * maksimum pembanding + legenda di kiri-atas plot (posisi legenda adalah
 * perbaikan v2 FUTR: label garis TIDAK pernah digambar di bawah garisnya
 * karena batang yang tumbuh belakangan akan menimpanya).
 */
export const GrafikBatang: React.FC<{
  judul: string;
  batang: BatangData[];
  skalaMaks: number;
  garisMaks?: { nilai: number; label: string };
  chips?: { label: string; aktifPada?: number }[];
  mode?: Mode;
  sitiran?: string;
  lebarKartu?: number;
  /** Timpa posisi x batang (px, relatif kartu) bila tata letak otomatis tidak pas. */
  posisiX?: number[];
}> = ({ judul, batang, skalaMaks, garisMaks, chips, mode = 'terang', sitiran, lebarKartu = 900, posisiX }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const H = 400; const alas = H - 46;
  const skala = (v: number) => (v / skalaMaks) * 285;
  const tumbuh = (dari: number) => interpolate(t, [dari, dari + 1.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  const slotW = 760 / batang.length;
  const lebarBatang = Math.min(170, slotW * 0.55);
  const xBatang = (i: number) => posisiX?.[i] ?? 70 + slotW * i + (slotW - lebarBatang) / 2;
  const chip = (label: string, aktif: boolean) => (
    <span key={label} style={{ backgroundColor: aktif ? p.aksen : p.lapis2, borderRadius: 999, padding: '7px 22px', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 31, color: aktif ? p.aksenTeks : p.sub }}>{label}</span>
  );
  return (
    <Kartu mode={mode} style={{ width: lebarKartu, height: 600 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 34px 0' }}>
        <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: p.teks }}>{judul}</span>
        {chips && <div style={{ display: 'flex', gap: 10 }}>{chips.map((c) => chip(c.label, t >= (c.aktifPada ?? 0)))}</div>}
      </div>
      <svg width={lebarKartu} height={H} style={{ marginTop: 6 }}>
        {garisMaks && (
          <>
            <line x1={70} y1={alas - skala(garisMaks.nilai)} x2={840} y2={alas - skala(garisMaks.nilai)} stroke={p.neg} strokeWidth="3" strokeDasharray="10 8" />
            <line x1={74} y1={33} x2={128} y2={33} stroke={p.neg} strokeWidth="3" strokeDasharray="10 8" />
            <text x={140} y={42} fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="24" fill={p.neg}>{garisMaks.label}</text>
          </>
        )}
        {batang.map((b, i) => {
          const g = tumbuh(b.tumbuhPada);
          const h = skala(b.nilai) * g;
          const x = xBatang(i);
          const cx = x + lebarBatang / 2;
          const atas = alas - h;
          return (
            <g key={i}>
              <rect x={x} y={alas - h} width={lebarBatang} height={h} rx={10} fill={b.nada === 'aksen' ? p.aksen : p.lapis4} />
              <text
                x={cx}
                y={b.posisiLabel === 'dalam' ? alas - 53 : atas - 36}
                textAnchor="middle"
                fontFamily="Baloo, sans-serif"
                fontWeight={800}
                fontSize="36"
                fill={b.posisiLabel === 'dalam' ? '#FFFFFF' : p.teks}
                opacity={g}
              >
                {b.labelNilai}
              </text>
              <text x={cx} y={H - 8} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize="27" fill={p.sub}>{b.label}</text>
            </g>
          );
        })}
      </svg>
      {sitiran && <Sitiran mode={mode} teks={sitiran} style={{ padding: '0 34px' }} />}
    </Kartu>
  );
};

// ---------- Varian 'tumpukan' (baris penghitung) ----------

export type BarisHitung = {
  label: string;
  to: number;
  mulai: number;
  durasi: number;
  format: (n: number) => string;
  size?: number;
  color?: string;
};

/** Tumpukan baris label + penghitung di dalam satu kartu (pola "hari tergila"). */
export const TumpukanPenghitung: React.FC<{
  judul: string;
  baris: BarisHitung[];
  mode?: Mode;
  sitiran?: string;
  masukPada?: number;
  /** Tinggi kartu tetap (px) bila komposisi adegan menuntutnya. */
  tinggiKartu?: number;
}> = ({ judul, baris, mode = 'terang', sitiran, masukPada = 0.15, tinggiKartu }) => {
  const p = palet(mode);
  return (
    <Muncul delay={Math.round(masukPada * FPS)} style={{ position: 'absolute', top: 520, left: 90 }}>
      <Kartu mode={mode} style={{ width: 900, height: tinggiKartu, padding: '28px 34px' }}>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: p.teks }}>{judul}</div>
        {baris.map((b, i) => (
          <div key={i} style={i < baris.length - 1 ? { borderBottom: `3px solid ${p.lapis3}`, marginTop: i === 0 ? 8 : 0 } : undefined}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '20px 6px' }}>
              <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 29, color: p.sub }}>{b.label}</span>
              <PenghitungAngka to={b.to} mulai={b.mulai} durasi={b.durasi} format={b.format} size={b.size ?? 58} color={b.color ?? p.teks} />
            </div>
          </div>
        ))}
        {sitiran && <Sitiran mode={mode} teks={sitiran} style={{ marginTop: 2 }} />}
      </Kartu>
    </Muncul>
  );
};

// ---------- Varian 'datar' ----------

/** Pita harga datar sempit dengan titik berjalan (pola "tidur berminggu-minggu"). */
export const GrafikDatar: React.FC<{
  labelAtas: string;
  labelBawah: string;
  mode?: Mode;
}> = ({ labelAtas, labelBawah, mode = 'terang' }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const W = 900; const H = 320;
  const pts: string[] = [];
  for (let x = 70; x <= 830; x += 10) {
    const y = 168 + Math.sin(x / 47) * 20 + Math.sin(x / 13.7) * 6;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const dotX = 70 + ((frame * 3.2) % 760);
  const dotY = 168 + Math.sin(dotX / 47) * 20 + Math.sin(dotX / 13.7) * 6;
  return (
    <svg width={W} height={H}>
      <line x1={60} y1={88} x2={840} y2={88} stroke={p.garis} strokeWidth="3" strokeDasharray="10 8" />
      <line x1={60} y1={248} x2={840} y2={248} stroke={p.garis} strokeWidth="3" strokeDasharray="10 8" />
      <text x={66} y={72} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="32" fill={p.sub}>{labelAtas}</text>
      <text x={66} y={282} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="32" fill={p.sub}>{labelBawah}</text>
      <polyline points={pts.join(' ')} fill="none" stroke={p.teks} strokeWidth="7" strokeLinecap="round" opacity={0.75} />
      <circle cx={dotX} cy={dotY} r="14" fill={p.aksen} stroke="#FFFFFF" strokeWidth="5" />
    </svg>
  );
};

export { fmtID };
