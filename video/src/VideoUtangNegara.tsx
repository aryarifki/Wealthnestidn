// VideoUtangNegara — video #15 "Utang Negara" (Format 2 Kinetik,
// Mode Terminal TERANG; variasi dari #14 yang gelap). Pola perakitan
// VideoJudi: teks KELOMPOK FRASA (BRAND (s)), ilustrasi DOMINAN berotasi
// posisi (BRAND (o): BAWAH/KANAN/KIRI/ATAS/TENGAH bergantian, tanpa dua
// kalimat berurutan sama), ilustrasi MEMIMPIN (LEAD = awal kalimat
// - 0,35 dtk; kalimat 1 sesudah jeda latar kosong 0,8 dtk), lapisan
// kamera berdiri per kalimat, latar hidup LatarAmbienHidup mode terang
// di luar kamera, SFX per gerak dengan penawar S2 (gerbang 23).
// Jurus keluar frasa: siklus enam jurus kontinu, tidak pernah sama dua
// serah berurutan (peta di storyboard-video-15-utang-negara.md).
// Data layar: Kemenkeu/DJPPR — utang pemerintah 31 Mar 2026
// Rp9.920,42 T (40,75% PDB); APBN 2026 pendapatan 3.153,6 / belanja
// 3.842,7 / defisit 689,1 / bunga 599,44 (semua triliun rupiah).
import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, staticFile,
} from 'remotion';
import propsData from './propsUtangNegara.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokFrasa, BrandingAtas, FPS, Kata,
  KeluarSerah, LatarAmbienHidup, RetakanMenyebar, Sfx,
  TimbanganBerayun, TumpukanTumbuh, fmtID, palet, ramp, useT,
} from './kit';
import type { VarianSerah } from './kit';

type Kalimat = { start: number; end: number; words: { w: string; s: number; e: number }[] };
const KAL = (propsData as { sentences: Kalimat[] }).sentences;
export const DURASI_UTANG = (propsData as { durasi: number }).durasi;

const W = (i: number, k: number) => KAL[k].words[i].s;
const WE = (i: number, k: number) => KAL[k].words[i].e;
const serah = (k: number) => (k + 1 < KAL.length ? KAL[k + 1].start : DURASI_UTANG + 0.45);
const LEAD = (k: number) => {
  if (k === 0) return 0.82;
  if (KAL[k - 1].end >= KAL[k].start - 0.05) return KAL[k].start + 0.05;
  return Math.max(0.02, KAL[k].start - 0.35);
};
const P = palet('terang');
const SERAH_DUR = 0.7;

/** AMPLOP KELUAR ilustrasi (gerbang 25): keluar tuntas sebelum masuk. */
const KELUAR = (k: number) => {
  const akhir = serah(k) - 0.15;
  const mulai = Math.min(KAL[k].end + 0.03, akhir - 0.3);
  return { pada: mulai, dur: Math.max(0.3, akhir - mulai) };
};

const svgLebar = (top: number, height: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={900} height={height} viewBox={`0 0 900 ${height}`}
    style={{ position: 'absolute', left: 90, top, overflow: 'visible' }}>{isi}</svg>
);
const svgSisi = (left: number, top: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={470} height={820} viewBox="0 0 470 820"
    style={{ position: 'absolute', left, top, overflow: 'visible' }}>{isi}</svg>
);

/** LAPISAN KAMERA BERDIRI: push-in terukur + pan mengikuti posisi ilustrasi. */
const Kamera: React.FC<{
  dari: number; akhir: number; serahPada?: number; tx?: number; ty?: number;
  children: React.ReactNode;
}> = ({ dari, akhir, serahPada, tx = 0, ty = 0, children }) => {
  const t = useT();
  const target = Math.min(1 + 0.011 * Math.max(0, akhir - dari), 1.03);
  const u = Math.min(1, Math.max(0, (t - dari) / Math.max(0.1, akhir - dari)));
  const licin = u * u * (3 - 2 * u);
  let skala = 1 + (target - 1) * licin;
  let gx = tx * licin;
  let gy = ty * licin;
  if (serahPada !== undefined && t > serahPada) {
    const k = Math.min(1, (t - serahPada) / SERAH_DUR);
    const e = k * k * (3 - 2 * k);
    skala = skala + (1 - skala) * e;
    gx = gx * (1 - e);
    gy = gy * (1 - e);
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px) scale(${skala})`, transformOrigin: '50% 46%' }}>
      {children}
    </AbsoluteFill>
  );
};

/** GERBANG MASUK ilustrasi dua tahap (gerbang 25). */
const Gerbang: React.FC<{ dari: number; children: React.ReactNode }> = ({ dari, children }) => {
  const t = useT();
  const op = 0.3 * ramp(t, dari, 0.25) + 0.7 * ramp(t, dari + 0.25, 0.3);
  return (
    <div style={{ opacity: op, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {children}
    </div>
  );
};

/** Jalur SVG yang menggambar dirinya mulai pada `dari`. */
const Gambar: React.FC<{
  d: string; dari: number; dur: number; warna?: string; lebar?: number; isi?: string;
}> = ({ d, dari, dur, warna, lebar = 7, isi = 'none' }) => {
  const t = useT();
  const p = ramp(t, dari, dur);
  return (
    <path
      d={d} fill={isi} stroke={warna ?? P.teks} strokeWidth={lebar} strokeLinecap="round"
      strokeLinejoin="round" pathLength={1} strokeDasharray={1}
      strokeDashoffset={1 - p} opacity={p <= 0 ? 0 : 1}
    />
  );
};

/** Label cerita di dalam ilustrasi (Jakarta 700). */
const Lb: React.FC<{
  x: number; y: number; size?: number; warna?: string; anchor?: string; children: React.ReactNode;
}> = ({ x, y, size = 46, warna, anchor = 'middle', children }) => (
  <text x={x} y={y} fontFamily="Jakarta" fontWeight={700} fontSize={size}
    fill={warna ?? P.sub} textAnchor={anchor as 'middle'}>{children}</text>
);

/** Easing quartic-out untuk penghitung dan gerak mendarat. */
const q4 = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 4);

/** Penghitung angka SVG: mulai bersamaan frasa angkanya, mendarat di akhir frasa. */
const HitungTeks: React.FC<{
  x: number; y: number; dari: number; sampai: number; ke: number;
  format: (n: number) => string; size?: number; warna?: string; anchor?: string; font?: string;
}> = ({ x, y, dari, sampai, ke, format, size = 84, warna, anchor = 'middle', font = 'Anton' }) => {
  const t = useT();
  const v = ke * q4(ramp(t, dari, Math.max(0.1, sampai - dari)));
  return (
    <text x={x} y={y} fontFamily={font} fontWeight={font === 'Anton' ? 400 : 800} fontSize={size}
      fill={warna ?? P.teks} textAnchor={anchor as 'middle'} opacity={t < dari ? 0 : 1}>
      {format(v)}
    </text>
  );
};

type KataF = { t: string; size: number; warna?: string; wipe?: boolean };
const Fr: React.FC<{
  k: number; dari: number; sampai: number; top: number; kiri?: number; lebar?: number;
  serahPada?: number; varian?: VarianSerah; baris: KataF[][];
}> = ({ k, dari, sampai, top, kiri, lebar, serahPada, varian, baris }) => {
  const semua = baris.flat();
  const span = sampai - dari + 1;
  const atUntuk = (j: number) =>
    W(Math.min(sampai, dari + Math.floor((j * span) / semua.length)), k);
  const offsets = baris.map((_, bi) => baris.slice(0, bi).reduce((a, r) => a + r.length, 0));
  return (
    <BlokFrasa topAktif={top} kiri={kiri} lebar={lebar} masukPada={W(dari, k)}
      selesaiPada={WE(sampai, k)} serahPada={serahPada} varianSerah={varian ?? 'susutNaik'} durSerah={SERAH_DUR}>
      {baris.map((b, bi) => (
        <Baris key={bi} gap={16}>
          {b.map((w, wi) => (
            <Kata key={wi} at={atUntuk(offsets[bi] + wi)} size={w.size} color={w.warna ?? (w.wipe ? P.aksenTeks : P.teks)}
              mode={w.wipe ? 'wipe' : 'pop'} blok={w.wipe ? P.aksen : undefined}>
              {w.t}
            </Kata>
          ))}
        </Baris>
      ))}
    </BlokFrasa>
  );
};

// ============================ K1 — tumpukan uang + penghitung (BAWAH)
const K1: React.FC = () => (
  <Kamera dari={LEAD(0)} akhir={KAL[0].end} serahPada={serah(0)} ty={16}>
    <Fr k={0} dari={0} sampai={1} top={400} serahPada={W(2, 0)} varian="susutNaik"
      baris={[[{ t: 'UTANG', size: 150 }, { t: 'INDONESIA', size: 150 }]]} />
    <Fr k={0} dari={2} sampai={6} top={400} serahPada={serah(0)} varian="geserKiri"
      baris={[[{ t: 'HAMPIR', size: 126 }, { t: 'SEPULUH', size: 126 }, { t: 'RIBU', size: 126 }],
              [{ t: 'TRILIUN', size: 150, wipe: true }, { t: 'RUPIAH', size: 150 }]]} />
    <Gerbang dari={LEAD(0)}>
      <KeluarSerah pada={KELUAR(0).pada} dur={KELUAR(0).dur} varian="turun">
        <TumpukanTumbuh mode="terang" ke={9920} mulai={LEAD(0) + 0.35} durasi={2.1} jumlahBlok={6}
          format={(n) => `Rp${fmtID(n)}`} label="TRILIUN RUPIAH"
          style={{ position: 'absolute', left: 316, top: 950, width: 400, transform: 'scale(1.12)', transformOrigin: 'top left' }} />
      </KeluarSerah>
    </Gerbang>
  </Kamera>
);

// ============================ K2 — papan retak "BANGKRUT?" (KANAN)
const IlusK2: React.FC = () => {
  const t = useT();
  const op = ramp(t, LEAD(1) + 0.2, 0.4);
  return (
    <>
      <RetakanMenyebar mode="terang" mulai={LEAD(1)} tekanan={0.92} lebar={470}
        style={{ position: 'absolute', left: 505, top: 610, transform: 'scale(1.08)', transformOrigin: 'top left' }} />
      <div style={{
        position: 'absolute', left: 505, top: 695, width: 508, textAlign: 'center',
        fontFamily: 'Anton', fontSize: 62, color: P.neg, opacity: op,
      }}>BANGKRUT?</div>
    </>
  );
};
const K2: React.FC = () => (
  <Kamera dari={LEAD(1)} akhir={KAL[1].end} serahPada={serah(1)} tx={-18}>
    <Fr k={1} dari={0} sampai={2} top={430} kiri={90} lebar={400} serahPada={W(3, 1)} varian="susutJatuh"
      baris={[[{ t: 'ANGKA', size: 112 }, { t: 'SEBESAR', size: 104 }], [{ t: 'ITU', size: 112 }]]} />
    <Fr k={1} dari={3} sampai={5} top={430} kiri={90} lebar={400} serahPada={W(6, 1)} varian="geserKanan"
      baris={[[{ t: 'TERDENGAR', size: 80 }, { t: 'SEPERTI', size: 104 }], [{ t: 'TANDA', size: 104 }]]} />
    <Fr k={1} dari={6} sampai={8} top={430} kiri={90} lebar={400} serahPada={serah(1)} varian="susutDasar"
      baris={[[{ t: 'NEGARA', size: 112 }, { t: 'MAU', size: 112 }],
              [{ t: 'BANGKRUT', size: 88, warna: P.neg }]]} />
    <Gerbang dari={LEAD(1)}><KeluarSerah pada={KELUAR(1).pada} dur={KELUAR(1).dur} varian="kanan"><IlusK2 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K3 — dompet vs brankas kas (KIRI)
const IlusK3: React.FC = () => {
  const t = useT();
  const L = LEAD(2);
  const brankas = ramp(t, L, 0.55);
  const dompet = ramp(t, W(8, 2), 0.45);
  const neq = ramp(t, W(5, 2), 0.3);
  return svgSisi(90, 500, (
    <g>
      <g transform={`translate(255 ${150 - (1 - brankas) * 60})`} opacity={brankas}>
        <rect x={0} y={0} width={195} height={310} rx={18} fill={P.lapis3} stroke={P.garis} strokeWidth={4} />
        <rect x={22} y={26} width={151} height={258} rx={10} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={3} />
        <circle cx={98} cy={155} r={36} fill="none" stroke={P.aksen} strokeWidth={9} />
        <circle cx={98} cy={155} r={9} fill={P.aksen} />
        <Lb x={98} y={352} size={38} warna={P.teks}>KAS NEGARA</Lb>
      </g>
      <g transform={`translate(${(1 - dompet) * -190} 0)`} opacity={dompet}>
        <rect x={8} y={330} width={155} height={108} rx={16} fill={P.aksenWadah} stroke={P.garisRedup} strokeWidth={3} />
        <rect x={8} y={330} width={155} height={34} rx={16} fill={P.lapis4} />
        <circle cx={128} cy={392} r={11} fill={P.aksen} />
        <Lb x={86} y={486} size={36} warna={P.teks}>DOMPETMU</Lb>
      </g>
      <text x={212} y={330} fontFamily="Anton" fontSize={104} fill={P.neg} textAnchor="middle"
        opacity={neq} transform={`scale(${0.7 + 0.3 * neq})`} style={{ transformOrigin: '212px 300px' }}>≠</text>
    </g>
  ));
};
const K3: React.FC = () => (
  <Kamera dari={LEAD(2)} akhir={KAL[2].end} serahPada={serah(2)} tx={18}>
    <Fr k={2} dari={0} sampai={4} top={430} kiri={590} lebar={400} serahPada={W(5, 2)} varian="susutHilang"
      baris={[[{ t: 'PADAHAL', size: 100 }, { t: 'CARA', size: 100 }],
              [{ t: 'MEMBACA', size: 104 }, { t: 'UTANG', size: 104 }, { t: 'NEGARA', size: 104 }]]} />
    <Fr k={2} dari={5} sampai={7} top={430} kiri={590} lebar={400} serahPada={W(8, 2)} varian="susutNaik"
      baris={[[{ t: 'TIDAK', size: 112, warna: P.neg }, { t: 'BISA', size: 112 }],
              [{ t: 'DISAMAKAN', size: 80 }]]} />
    <Fr k={2} dari={8} sampai={11} top={430} kiri={590} lebar={400} serahPada={serah(2)} varian="geserKiri"
      baris={[[{ t: 'DENGAN', size: 110 }, { t: 'UTANG', size: 110 }],
              [{ t: 'DI', size: 110 }, { t: 'DOMPETMU', size: 92 }]]} />
    <Gerbang dari={LEAD(2)}><KeluarSerah pada={KELUAR(2).pada} dur={KELUAR(2).dur} varian="kiri"><IlusK3 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K4 — kartu data resmi + stempel (ATAS)
const IlusK4: React.FC = () => {
  const t = useT();
  const L = LEAD(3);
  const masuk = ramp(t, L, 0.5);
  const stempel = ramp(t, W(9, 3), 0.25);
  return svgLebar(290, 500, (
    <g transform={`translate(0 ${(1 - masuk) * -50})`} opacity={masuk}>
      <rect x={60} y={30} width={780} height={410} rx={24} fill={P.kartu} stroke={P.garisRedup} strokeWidth={3} />
      <path d="M60 54 a24 24 0 0 1 24 -24 h732 a24 24 0 0 1 24 24 v62 h-780 z" fill={P.aksenWadah} />
      <Lb x={100} y={90} size={40} warna={P.aksenWadahTeks} anchor="start">DATA RESMI · DJPPR KEMENKEU</Lb>
      <rect x={100} y={150} width={340} height={72} rx={14} fill={P.lapis2} />
      <Lb x={270} y={200} size={42} warna={P.teks}>31 MARET 2026</Lb>
      <HitungTeks x={430} y={338} dari={W(7, 3)} sampai={WE(8, 3)} ke={9920.42} size={92}
        format={(n) => `Rp${n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
      <Lb x={430} y={404} size={42}>TRILIUN RUPIAH</Lb>
      <g transform="rotate(-9 716 320)" opacity={stempel}
        style={{ transform: `rotate(-9deg) scale(${0.65 + 0.35 * stempel})`, transformOrigin: '716px 320px' }}>
        <rect x={611} y={278} width={210} height={84} rx={10} fill="none" stroke={P.neg} strokeWidth={6} />
        <Lb x={716} y={338} size={50} warna={P.neg}>DJPPR</Lb>
      </g>
    </g>
  ));
};
const K4: React.FC = () => (
  <Kamera dari={LEAD(3)} akhir={KAL[3].end} serahPada={serah(3)} ty={-16}>
    <Fr k={3} dari={0} sampai={3} top={950} serahPada={W(4, 3)} varian="susutJatuh"
      baris={[[{ t: 'PER', size: 138 }, { t: '31', size: 138 }, { t: 'MARET', size: 138 }, { t: '2026', size: 138 }]]} />
    <Fr k={3} dari={4} sampai={6} top={950} serahPada={W(7, 3)} varian="geserKanan"
      baris={[[{ t: 'UTANG', size: 126 }, { t: 'PEMERINTAH', size: 126 }],
              [{ t: 'TERCATAT', size: 126 }]]} />
    <Fr k={3} dari={7} sampai={9} top={950} serahPada={serah(3)} varian="susutDasar"
      baris={[[{ t: '9.920', size: 168, warna: P.aksen }, { t: 'TRILIUN', size: 150 }],
              [{ t: 'RUPIAH', size: 150 }]]} />
    <Gerbang dari={LEAD(3)}><KeluarSerah pada={KELUAR(3).pada} dur={KELUAR(3).dur} varian="hilang"><IlusK4 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K5 — timbangan belanja vs pendapatan (BAWAH)
const K5: React.FC = () => (
  <Kamera dari={LEAD(4)} akhir={KAL[4].end} serahPada={serah(4)} ty={16}>
    <Fr k={4} dari={0} sampai={3} top={390} serahPada={W(4, 4)} varian="susutHilang"
      baris={[[{ t: 'KENAPA', size: 122 }, { t: 'BISA', size: 122 }],
              [{ t: 'SEBESAR', size: 122 }, { t: 'ITU?', size: 122, warna: P.aksen }]]} />
    <Fr k={4} dari={4} sampai={7} top={390} serahPada={W(8, 4)} varian="susutNaik"
      baris={[[{ t: 'KARENA', size: 112 }, { t: 'HAMPIR', size: 112 }],
              [{ t: 'SETIAP', size: 112 }, { t: 'TAHUN', size: 112 }]]} />
    <Fr k={4} dari={8} sampai={13} top={390} serahPada={serah(4)} varian="geserKiri"
      baris={[[{ t: 'BELANJA', size: 118, warna: P.aksen }, { t: 'NEGARA', size: 118 }],
              [{ t: 'LEBIH', size: 112 }, { t: 'BESAR', size: 112 }],
              [{ t: 'DARIPADA', size: 104 }, { t: 'PENDAPATANNYA', size: 96 }]]} />
    <Gerbang dari={LEAD(4)}>
      <KeluarSerah pada={KELUAR(4).pada} dur={KELUAR(4).dur} varian="turun">
        <TimbanganBerayun mode="terang" mulai={LEAD(4)} miring={-0.55}
          labelKiri="BELANJA" labelKanan="PENDAPATAN" lebar={860} ukuranLabel={40}
          style={{ position: 'absolute', left: 110, top: 930 }} />
      </KeluarSerah>
    </Gerbang>
  </Kamera>
);

// ============================ K6 — dua batang banding APBN (KANAN)
const IlusK6: React.FC = () => {
  const t = useT();
  const tumbuhB = q4(ramp(t, W(6, 5), 1.15));
  const tumbuhP = q4(ramp(t, W(11, 5), 0.95));
  const hB = 350 * tumbuhB;
  const hP = 287 * tumbuhP;
  return svgSisi(520, 520, (
    <g>
      <rect x={78} y={700 - hB} width={112} height={Math.max(2, hB)} rx={8} fill={P.aksen} />
      <rect x={268} y={700 - hP} width={112} height={Math.max(2, hP)} rx={8} fill={P.lapis4} stroke={P.garis} strokeWidth={3} />
      <HitungTeks x={134} y={700 - hB - 22} dari={W(6, 5)} sampai={W(6, 5) + 1.15} ke={3843} size={58} format={(n) => fmtID(n)} />
      <HitungTeks x={324} y={700 - hP - 22} dari={W(11, 5)} sampai={W(11, 5) + 0.95} ke={3154} size={58} format={(n) => fmtID(n)} />
      <line x1={40} y1={700} x2={430} y2={700} stroke={P.garis} strokeWidth={5} />
      <Lb x={124} y={748} size={33} warna={P.teks}>BELANJA</Lb>
      <Lb x={334} y={748} size={33} warna={P.teks}>PENDAPATAN</Lb>
      <Lb x={235} y={800} size={32}>TRILIUN RUPIAH</Lb>
    </g>
  ));
};
const K6: React.FC = () => (
  <Kamera dari={LEAD(5)} akhir={KAL[5].end} serahPada={serah(5)} tx={-18}>
    <Fr k={5} dari={0} sampai={2} top={430} kiri={90} lebar={400} serahPada={W(3, 5)} varian="susutJatuh"
      baris={[[{ t: 'TAHUN', size: 118 }, { t: '2026', size: 118 }], [{ t: 'SAJA', size: 118 }]]} />
    <Fr k={5} dari={3} sampai={7} top={430} kiri={90} lebar={400} serahPada={W(8, 5)} varian="geserKanan"
      baris={[[{ t: 'NEGARA', size: 104 }, { t: 'BERENCANA', size: 80 }],
              [{ t: 'BELANJA', size: 104, warna: P.aksen }, { t: '3.843', size: 112 }],
              [{ t: 'TRILIUN', size: 104 }]]} />
    <Fr k={5} dari={8} sampai={12} top={430} kiri={90} lebar={400} serahPada={serah(5)} varian="susutDasar"
      baris={[[{ t: 'SEMENTARA', size: 80 }, { t: 'PENDAPATAN', size: 72 }],
              [{ t: 'HANYA', size: 108 }, { t: '3.154', size: 108 }],
              [{ t: 'TRILIUN', size: 104 }]]} />
    <Gerbang dari={LEAD(5)}><KeluarSerah pada={KELUAR(5).pada} dur={KELUAR(5).dur} varian="kanan"><IlusK6 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K7 — jurang defisit + jembatan (KIRI)
const IlusK7: React.FC = () => {
  const t = useT();
  const L = LEAD(6);
  const masuk = ramp(t, L, 0.5);
  const label = ramp(t, W(4, 6), 0.35);
  return svgSisi(90, 520, (
    <g opacity={masuk}>
      <path d="M0 250 h150 v420 h-150 z" fill={P.lapis3} />
      <path d="M320 170 h150 v500 h-150 z" fill={P.lapis3} />
      <path d="M0 250 h150 l-24 60 h-126 z" fill={P.lapis4} />
      <path d="M320 170 h150 l-24 60 h-126 z" fill={P.lapis4} />
      <Gambar d="M150 250 L320 170" dari={W(10, 6)} dur={0.7} warna={P.aksen} lebar={11} />
      <Gambar d="M196 224 v44 M235 206 v44 M274 188 v44" dari={W(10, 6) + 0.35} dur={0.4} warna={P.aksen} lebar={6} />
      <g opacity={label}>
        <Lb x={235} y={420} size={44} warna={P.neg}>DEFISIT</Lb>
        <Lb x={235} y={478} size={52} warna={P.teks}>Rp689 T</Lb>
      </g>
      <Lb x={75} y={726} size={34}>PENDAPATAN</Lb>
      <Lb x={395} y={726} size={34}>BELANJA</Lb>
    </g>
  ));
};
const K7: React.FC = () => (
  <Kamera dari={LEAD(6)} akhir={KAL[6].end} serahPada={serah(6)} tx={18}>
    <Fr k={6} dari={0} sampai={3} top={430} kiri={590} lebar={400} serahPada={W(4, 6)} varian="susutHilang"
      baris={[[{ t: 'SELISIH', size: 100 }, { t: '689', size: 108, warna: P.aksen }],
              [{ t: 'TRILIUN', size: 100 }, { t: 'ITU', size: 108 }]]} />
    <Fr k={6} dari={4} sampai={5} top={430} kiri={590} lebar={400} serahPada={W(6, 6)} varian="susutNaik"
      baris={[[{ t: 'DISEBUT', size: 100 }, { t: 'DEFISIT', size: 100, wipe: true }]]} />
    <Fr k={6} dari={6} sampai={9} top={430} kiri={590} lebar={400} serahPada={W(10, 6)} varian="geserKiri"
      baris={[[{ t: 'DAN', size: 100 }, { t: 'DEFISIT', size: 100 }],
              [{ t: 'HAMPIR', size: 100 }, { t: 'SELALU', size: 100 }]]} />
    <Fr k={6} dari={10} sampai={13} top={430} kiri={590} lebar={400} serahPada={serah(6)} varian="susutJatuh"
      baris={[[{ t: 'DITUTUP', size: 104 }, { t: 'DENGAN', size: 110 }],
              [{ t: 'UTANG', size: 124, warna: P.pos }, { t: 'BARU', size: 124, warna: P.pos }]]} />
    <Gerbang dari={LEAD(6)}><KeluarSerah pada={KELUAR(6).pada} dur={KELUAR(6).dur} varian="kiri"><IlusK7 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K8 — roda SBN lama → baru (TENGAH)
const IlusK8: React.FC = () => {
  const t = useT();
  const L = LEAD(7);
  const kartuLama = ramp(t, W(2, 7), 0.4);
  const kartuBaru = ramp(t, W(11, 7), 0.4);
  const putar = ((t * 42) % 360);
  return svgLebar(920, 480, (
    <g>
      <circle cx={450} cy={225} r={148} fill="none" stroke={P.garisRedup} strokeWidth={5} strokeDasharray="14 12" />
      <g transform={`rotate(${putar} 450 225)`}>
        <path d="M450 62 l26 30 h-52 z" fill={P.aksen} />
        <circle cx={450} cy={373} r={17} fill={P.aksen} />
      </g>
      <g opacity={kartuLama} transform={`translate(${(1 - kartuLama) * -40} 0)`}>
        <rect x={36} y={135} width={252} height={180} rx={18} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={3} />
        <Lb x={162} y={212} size={52} warna={P.teks}>SBN LAMA</Lb>
        <Lb x={162} y={272} size={36} warna={P.neg}>JATUH TEMPO</Lb>
      </g>
      <g opacity={kartuBaru} transform={`translate(${(1 - kartuBaru) * 40} 0)`}>
        <rect x={612} y={135} width={252} height={180} rx={18} fill={P.aksenWadah} />
        <Lb x={738} y={212} size={52} warna={P.aksenWadahTeks}>SBN BARU</Lb>
        <Lb x={738} y={272} size={36} warna={P.aksenWadahTeks}>TERBIT</Lb>
      </g>
      <Lb x={450} y={440} size={36}>utang lama diganti utang baru</Lb>
    </g>
  ));
};
const K8: React.FC = () => (
  <Kamera dari={LEAD(7)} akhir={KAL[7].end} serahPada={serah(7)}>
    <Fr k={7} dari={0} sampai={1} top={340} serahPada={W(2, 7)} varian="geserKanan"
      baris={[[{ t: 'TAMBAH', size: 132 }, { t: 'LAGI', size: 132 }]]} />
    <Fr k={7} dari={2} sampai={6} top={340} serahPada={W(7, 7)} varian="susutDasar"
      baris={[[{ t: 'UTANG', size: 122 }, { t: 'LAMA', size: 122 }],
              [{ t: 'YANG', size: 112 }, { t: 'JATUH', size: 112 }, { t: 'TEMPO', size: 112, warna: P.neg }]]} />
    <Fr k={7} dari={7} sampai={8} top={340} serahPada={W(9, 7)} varian="susutHilang"
      baris={[[{ t: 'HARUS', size: 128 }, { t: 'DIBAYAR', size: 128 }]]} />
    <Fr k={7} dari={9} sampai={13} top={340} serahPada={serah(7)} varian="susutNaik"
      baris={[[{ t: 'SERINGNYA', size: 106 }, { t: 'DENGAN', size: 106 }],
              [{ t: 'MENERBITKAN', size: 112 }, { t: 'UTANG', size: 112 }, { t: 'BARU', size: 112, warna: P.pos }]]} />
    <Gerbang dari={LEAD(7)}><KeluarSerah pada={KELUAR(7).pada} dur={KELUAR(7).dur} varian="dasar"><IlusK8 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K9 — irisan bunga seperlima pendapatan (ATAS)
const IlusK9: React.FC = () => {
  const t = useT();
  const L = LEAD(8);
  const masuk = ramp(t, L, 0.5);
  const iris = ramp(t, W(6, 8), 0.85);
  const cx = 320; const cy = 280; const r = 195;
  const a0 = -Math.PI / 2;
  const a1 = a0 + (Math.PI * 2 / 5) * iris;
  const x1 = cx + r * Math.cos(a0); const y1 = cy + r * Math.sin(a0);
  const x2 = cx + r * Math.cos(a1); const y2 = cy + r * Math.sin(a1);
  const am = a0 + (Math.PI / 5) * iris;
  const lx = cx + r * 0.62 * Math.cos(am); const ly = cy + r * 0.62 * Math.sin(am);
  return svgLebar(270, 580, (
    <g opacity={masuk}>
      <circle cx={cx} cy={cy} r={r} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
      {iris > 0.01 && (
        <path d={`M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={P.aksen} />
      )}
      {iris > 0.75 && (
        <text x={lx} y={ly + 16} fontFamily="Anton" fontSize={52} fill={P.aksenTeks} textAnchor="middle">1/5</text>
      )}
      <g opacity={iris}>
        <Lb x={560} y={238} size={48} warna={P.teks} anchor="start">BUNGA</Lb>
        <Lb x={560} y={306} size={42} warna={P.aksen} anchor="start">Rp599 TRILIUN</Lb>
      </g>
      <Lb x={cx} y={545} size={38}>PENDAPATAN NEGARA SETAHUN</Lb>
    </g>
  ));
};
const K9: React.FC = () => (
  <Kamera dari={LEAD(8)} akhir={KAL[8].end} serahPada={serah(8)} ty={-16}>
    <Fr k={8} dari={0} sampai={3} top={960} serahPada={W(4, 8)} varian="geserKiri"
      baris={[[{ t: 'BUNGANYA', size: 122 }, { t: 'SAJA', size: 122 }],
              [{ t: 'TAHUN', size: 122 }, { t: 'INI', size: 122 }]]} />
    <Fr k={8} dari={4} sampai={5} top={960} serahPada={W(6, 8)} varian="susutJatuh"
      baris={[[{ t: '599', size: 190, warna: P.aksen }, { t: 'TRILIUN', size: 150 }]]} />
    <Fr k={8} dari={6} sampai={7} top={960} serahPada={W(8, 8)} varian="geserKanan"
      baris={[[{ t: 'HAMPIR', size: 130 }, { t: 'SEPERLIMA', size: 130 }]]} />
    <Fr k={8} dari={8} sampai={10} top={960} serahPada={serah(8)} varian="susutDasar"
      baris={[[{ t: 'SELURUH', size: 120 }, { t: 'PENDAPATAN', size: 120 }, { t: 'NEGARA', size: 120 }]]} />
    <Gerbang dari={LEAD(8)}><KeluarSerah pada={KELUAR(8).pada} dur={KELUAR(8).dur} varian="hilang"><IlusK9 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K10 — tangga blok tahunan (BAWAH)
const IlusK10: React.FC = () => {
  const t = useT();
  const L = LEAD(9);
  const tahun = [2021, 2022, 2023, 2024, 2025, 2026];
  return svgLebar(1000, 480, (
    <g>
      {tahun.map((th, i) => {
        const h = 56 + i * 54;
        const naik = ramp(t, L + 0.15 + i * 0.27, 0.42);
        const denyut = i === 5 ? 1 + 0.02 * Math.sin(t * 3.2) : 1;
        return (
          <g key={th} transform={`translate(0 ${(1 - naik) * 60})`} opacity={naik} style={{ transform: `scale(${denyut})`, transformOrigin: `${120 + i * 136}px 430px` }}>
            <rect x={58 + i * 136} y={430 - h} width={124} height={h} rx={8}
              fill={i === 5 ? P.aksen : P.lapis3} stroke={P.garisRedup} strokeWidth={2} />
            <circle cx={120 + i * 136} cy={430 - h - 24} r={15} fill={i === 5 ? P.aksen : P.lapis4} stroke={P.garis} strokeWidth={2} />
            <Lb x={120 + i * 136} y={472} size={33}>{th}</Lb>
          </g>
        );
      })}
      <line x1={30} y1={432} x2={870} y2={432} stroke={P.garis} strokeWidth={4} />
    </g>
  ));
};
const K10: React.FC = () => (
  <Kamera dari={LEAD(9)} akhir={KAL[9].end} serahPada={serah(9)} ty={16}>
    <Fr k={9} dari={0} sampai={2} top={400} serahPada={W(3, 9)} varian="susutHilang"
      baris={[[{ t: 'JADI', size: 126 }, { t: 'UTANG', size: 126 }, { t: 'MEMBESAR', size: 126 }]]} />
    <Fr k={9} dari={3} sampai={6} top={400} serahPada={W(7, 9)} varian="susutNaik"
      baris={[[{ t: 'BUKAN', size: 118 }, { t: 'KARENA', size: 118 }],
              [{ t: 'SATU', size: 118 }, { t: 'KEJADIAN', size: 118 }]]} />
    <Fr k={9} dari={7} sampai={10} top={400} serahPada={W(11, 9)} varian="geserKiri"
      baris={[[{ t: 'TAPI', size: 112 }, { t: 'KARENA', size: 112 }],
              [{ t: 'SELISIH', size: 112, warna: P.aksen }, { t: 'KECIL', size: 112 }]]} />
    <Fr k={9} dari={11} sampai={14} top={400} serahPada={serah(9)} varian="susutJatuh"
      baris={[[{ t: 'YANG', size: 120 }, { t: 'DIULANG', size: 120 }],
              [{ t: 'SETIAP', size: 120 }, { t: 'TAHUN', size: 120 }]]} />
    <Gerbang dari={LEAD(9)}><KeluarSerah pada={KELUAR(9).pada} dur={KELUAR(9).dur} varian="turun"><IlusK10 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K11 — slip gaji + jam berhenti (KANAN)
const IlusK11: React.FC = () => {
  const t = useT();
  const L = LEAD(10);
  const slip = ramp(t, L, 0.5);
  const beku = WE(13, 10);
  const tJam = Math.min(t, beku);
  const angM = (tJam * 47) % 360;
  const angH = (tJam * 47 / 12) % 360;
  const chip = ramp(t, W(10, 10), 0.3);
  const rad = (a: number) => (a - 90) * Math.PI / 180;
  return svgSisi(520, 540, (
    <g>
      <g opacity={slip} transform={`translate(0 ${(1 - slip) * -46})`}>
        <rect x={36} y={52} width={264} height={308} rx={16} fill={P.kartu} stroke={P.garisRedup} strokeWidth={3} />
        <Lb x={66} y={112} size={40} warna={P.teks} anchor="start">SLIP GAJI</Lb>
        <rect x={66} y={140} width={204} height={16} rx={8} fill={P.lapis3} />
        <rect x={66} y={176} width={164} height={16} rx={8} fill={P.lapis3} />
        <rect x={66} y={212} width={184} height={16} rx={8} fill={P.lapis3} />
        <rect x={66} y={262} width={204} height={40} rx={10} fill={P.aksenWadah} />
        <path d="M84 330 q40 26 84 0 t84 0" fill="none" stroke={P.aksen} strokeWidth={6} />
      </g>
      <g>
        <circle cx={330} cy={580} r={108} fill={P.lapis2} stroke={P.garis} strokeWidth={4} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = rad(i * 30);
          return <line key={i} x1={330 + 88 * Math.cos(a)} y1={580 + 88 * Math.sin(a)}
            x2={330 + 100 * Math.cos(a)} y2={580 + 100 * Math.sin(a)} stroke={P.garis} strokeWidth={4} />;
        })}
        <line x1={330} y1={580} x2={330 + 58 * Math.cos(rad(angH))} y2={580 + 58 * Math.sin(rad(angH))} stroke={P.teks} strokeWidth={9} strokeLinecap="round" />
        <line x1={330} y1={580} x2={330 + 84 * Math.cos(rad(angM))} y2={580 + 84 * Math.sin(rad(angM))} stroke={P.aksen} strokeWidth={6} strokeLinecap="round" />
        <circle cx={330} cy={580} r={9} fill={P.teks} />
      </g>
      <g opacity={chip}>
        <rect x={238} y={392} width={184} height={58} rx={14} fill={P.neg} />
        <Lb x={330} y={432} size={34} warna="#FFFFFF">PENSIUN</Lb>
      </g>
    </g>
  ));
};
const K11: React.FC = () => (
  <Kamera dari={LEAD(10)} akhir={KAL[10].end} serahPada={serah(10)} tx={-18}>
    <Fr k={10} dari={0} sampai={4} top={430} kiri={90} lebar={400} serahPada={W(5, 10)} varian="geserKanan"
      baris={[[{ t: 'SEKARANG', size: 92 }, { t: 'BEDANYA', size: 104 }],
              [{ t: 'DENGAN', size: 104 }, { t: 'UTANG', size: 104 }, { t: 'PRIBADI', size: 104 }]]} />
    <Fr k={10} dari={5} sampai={8} top={430} kiri={90} lebar={400} serahPada={W(9, 10)} varian="susutDasar"
      baris={[[{ t: 'UTANGMU', size: 104 }, { t: 'DIBAYAR', size: 104 }],
              [{ t: 'DARI', size: 110 }, { t: 'GAJIMU', size: 110, warna: P.aksen }]]} />
    <Fr k={10} dari={9} sampai={14} top={430} kiri={90} lebar={400} serahPada={serah(10)} varian="susutHilang"
      baris={[[{ t: 'DAN', size: 100 }, { t: 'BERHENTI', size: 92, warna: P.neg }],
              [{ t: 'SAAT', size: 100 }, { t: 'KAMU', size: 100 }],
              [{ t: 'BERHENTI', size: 92, warna: P.neg }, { t: 'BEKERJA', size: 104 }]]} />
    <Gerbang dari={LEAD(10)}><KeluarSerah pada={KELUAR(10).pada} dur={KELUAR(10).dur} varian="kanan"><IlusK11 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K12 — titik warga berkumpul jadi pajak (KIRI)
const hashT = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const IlusK12: React.FC = () => {
  const t = useT();
  const L = LEAD(11);
  const titik = Array.from({ length: 70 }, (_, i) => {
    const sx = 16 + hashT(i + 1) * 268;
    const sy = 90 + hashT(i + 101) * 560;
    const col = i % 7; const row = Math.floor(i / 7);
    const ex = 34 + col * 40; const ey = 120 + row * 50;
    const p = q4(ramp(t, L + hashT(i + 201) * 0.55, 1.7));
    return { x: sx + (ex - sx) * p, y: sy + (ey - sy) * p, p };
  });
  const kal = ramp(t, W(7, 11), 0.5);
  return svgSisi(90, 520, (
    <g>
      {titik.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={12.5} fill={i % 5 === 0 ? P.pos : P.aksen} opacity={0.25 + 0.75 * d.p} />
      ))}
      <Lb x={164} y={716} size={42} warna={P.teks}>PAJAK</Lb>
      <g opacity={kal} transform={`translate(322 150)`}>
        <rect x={0} y={30} width={132} height={150} rx={12} fill={P.kartu} stroke={P.garis} strokeWidth={3} />
        <rect x={0} y={30} width={132} height={42} rx={12} fill={P.aksenWadah} />
        <circle cx={34} cy={18} r={9} fill="none" stroke={P.garis} strokeWidth={5} />
        <circle cx={98} cy={18} r={9} fill="none" stroke={P.garis} strokeWidth={5} />
        <text x={66} y={148} fontFamily="Anton" fontSize={76} fill={P.aksen} textAnchor="middle">∞</text>
        <Lb x={66} y={228} size={30}>TANPA AKHIR</Lb>
      </g>
    </g>
  ));
};
const K12: React.FC = () => (
  <Kamera dari={LEAD(11)} akhir={KAL[11].end} serahPada={serah(11)} tx={18}>
    <Fr k={11} dari={0} sampai={2} top={430} kiri={590} lebar={400} serahPada={W(3, 11)} varian="susutNaik"
      baris={[[{ t: 'UTANG', size: 112 }, { t: 'NEGARA', size: 112 }], [{ t: 'DIBAYAR', size: 104 }]]} />
    <Fr k={11} dari={3} sampai={6} top={430} kiri={590} lebar={400} serahPada={W(7, 11)} varian="geserKiri"
      baris={[[{ t: 'DARI', size: 118 }, { t: 'PAJAK', size: 118, warna: P.aksen }],
              [{ t: 'JUTAAN', size: 118 }, { t: 'ORANG', size: 118 }]]} />
    <Fr k={11} dari={7} sampai={12} top={430} kiri={590} lebar={400} serahPada={serah(11)} varian="susutJatuh"
      baris={[[{ t: 'DAN', size: 100 }, { t: 'NEGARA', size: 100 }],
              [{ t: 'TIDAK', size: 100 }, { t: 'PUNYA', size: 100 }],
              [{ t: 'TANGGAL', size: 104 }, { t: 'PENSIUN', size: 104 }]]} />
    <Gerbang dari={LEAD(11)}><KeluarSerah pada={KELUAR(11).pada} dur={KELUAR(11).dur} varian="kiri"><IlusK12 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K13 — toko ditutup vs gedung negara (TENGAH)
const IlusK13: React.FC = () => {
  const t = useT();
  const L = LEAD(12);
  const masuk = ramp(t, L, 0.5);
  const tutup = ramp(t, W(5, 12), 0.45);
  const gedung = ramp(t, L + 0.3, 0.6);
  const cahaya = 0.75 + 0.25 * Math.sin(t * 2.1);
  return svgLebar(920, 500, (
    <g>
      <g opacity={masuk * (1 - tutup * 0.5)}>
        <path d="M70 190 l30 -62 h240 l30 62 z" fill={P.aksen} />
        <rect x={86} y={190} width={268} height={238} rx={8} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
        <rect x={176} y={286} width={88} height={142} fill={P.lapis4} />
        <rect x={104} y={212} width={66} height={56} fill={P.kartu} stroke={P.garisRedup} strokeWidth={2} />
        <rect x={270} y={212} width={66} height={56} fill={P.kartu} stroke={P.garisRedup} strokeWidth={2} />
        <g opacity={tutup}>
          <rect x={110} y={96} width={220} height={66} rx={10} fill={P.neg} />
          <Lb x={220} y={142} size={42} warna="#FFFFFF">TUTUP</Lb>
          <line x1={196} y1={300} x2={252} y2={412} stroke={P.sub} strokeWidth={8} />
          <line x1={252} y1={300} x2={196} y2={412} stroke={P.sub} strokeWidth={8} />
        </g>
        {tutup < 0.5 && <Lb x={220} y={142} size={42} warna={P.sub}>TOKO</Lb>}
      </g>
      <g opacity={gedung}>
        <path d="M540 128 l150 -72 l150 72 z" fill={P.lapis4} stroke={P.garisRedup} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={566 + i * 72} y={140} width={36} height={238} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={2} />
        ))}
        <rect x={540} y={378} width={300} height={30} fill={P.lapis3} />
        <rect x={524} y={408} width={332} height={22} fill={P.lapis4} />
        <circle cx={690} cy={252} r={46} fill="none" stroke={P.aksen} strokeWidth={5} opacity={cahaya} />
        <Lb x={690} y={478} size={40} warna={P.teks}>NEGARA</Lb>
      </g>
    </g>
  ));
};
const K13: React.FC = () => (
  <Kamera dari={LEAD(12)} akhir={KAL[12].end} serahPada={serah(12)}>
    <Fr k={12} dari={0} sampai={3} top={340} serahPada={W(4, 12)} varian="geserKanan"
      baris={[[{ t: 'UTANG', size: 118 }, { t: 'PERUSAHAAN', size: 118 }],
              [{ t: 'BISA', size: 112 }, { t: 'MEMBUATNYA', size: 112 }]]} />
    <Fr k={12} dari={4} sampai={6} top={340} serahPada={W(7, 12)} varian="susutDasar"
      baris={[[{ t: 'BANGKRUT', size: 126, warna: P.neg }, { t: 'DAN', size: 118 }],
              [{ t: 'DITUTUP', size: 126, warna: P.neg }]]} />
    <Fr k={12} dari={7} sampai={10} top={340} serahPada={W(11, 12)} varian="susutHilang"
      baris={[[{ t: 'NEGARA', size: 120 }, { t: 'TIDAK', size: 120 }, { t: 'BISA', size: 120 }],
              [{ t: 'DILIKUIDASI', size: 120 }]]} />
    <Fr k={12} dari={11} sampai={14} top={340} serahPada={serah(12)} varian="susutNaik"
      baris={[[{ t: 'SEPERTI', size: 118 }, { t: 'TOKO', size: 118 }],
              [{ t: 'YANG', size: 118 }, { t: 'GAGAL', size: 118 }]]} />
    <Gerbang dari={LEAD(12)}><KeluarSerah pada={KELUAR(12).pada} dur={KELUAR(12).dur} varian="dasar"><IlusK13 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K14 — dua kantong + garis jaminan (BAWAH)
const IlusK14: React.FC = () => {
  const t = useT();
  const L = LEAD(13);
  const k1 = ramp(t, L, 0.4);
  const k2 = ramp(t, L + 0.25, 0.4);
  const jamin = ramp(t, W(10, 13), 0.4);
  const kantong = (cx: number, isi: string, label: string, teksLabel: string, op: number) => (
    <g opacity={op}>
      <rect x={cx - 42} y={52} width={84} height={40} rx={10} fill={P.garis} />
      <path d={`M${cx - 105} 130 q0 -38 42 -52 l126 0 q42 14 42 52 l0 130 q0 88 -105 88 q-105 0 -105 -88 z`}
        fill={isi} stroke={P.garisRedup} strokeWidth={3} />
      <Lb x={cx} y={262} size={58} warna={teksLabel}>{label}</Lb>
    </g>
  );
  return svgLebar(1030, 430, (
    <g>
      <line x1={368} y1={215} x2={532} y2={215} stroke={jamin > 0.5 ? P.aksen : P.garis}
        strokeWidth={7} strokeDasharray="13 11" />
      {kantong(250, P.lapis3, 'BUMN', P.teks, k1)}
      {kantong(650, P.aksenWadah, 'NEGARA', P.aksenWadahTeks, k2)}
      <g opacity={jamin} transform={`scale(${0.7 + 0.3 * jamin})`} style={{ transformOrigin: '450px 130px' }}>
        <rect x={322} y={102} width={256} height={58} rx={14} fill={P.aksen} />
        <Lb x={450} y={142} size={33} warna={P.aksenTeks}>JAMINAN RESMI</Lb>
      </g>
    </g>
  ));
};
const K14: React.FC = () => (
  <Kamera dari={LEAD(13)} akhir={KAL[13].end} serahPada={serah(13)} ty={16}>
    <Fr k={13} dari={0} sampai={2} top={400} serahPada={W(3, 13)} varian="geserKiri"
      baris={[[{ t: 'UTANG', size: 130 }, { t: 'BUMN', size: 130, warna: P.aksen }, { t: 'PUN', size: 130 }]]} />
    <Fr k={13} dari={3} sampai={5} top={400} serahPada={W(6, 13)} varian="susutJatuh"
      baris={[[{ t: 'BUKAN', size: 126, warna: P.neg }, { t: 'UTANG', size: 126 }, { t: 'NEGARA', size: 126 }]]} />
    <Fr k={13} dari={6} sampai={9} top={400} serahPada={W(10, 13)} varian="geserKanan"
      baris={[[{ t: 'KECUALI', size: 112 }, { t: 'PEMERINTAH', size: 112 }],
              [{ t: 'SECARA', size: 112 }, { t: 'RESMI', size: 112 }]]} />
    <Fr k={13} dari={10} sampai={10} top={400} serahPada={serah(13)} varian="susutDasar"
      baris={[[{ t: 'MENJAMINNYA', size: 138, warna: P.aksen }]]} />
    <Gerbang dari={LEAD(13)}><KeluarSerah pada={KELUAR(13).pada} dur={KELUAR(13).dur} varian="turun"><IlusK14 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K15 — aliran melingkar warga ↔ negara (ATAS)
const IlusK15: React.FC = () => {
  const t = useT();
  const L = LEAD(14);
  const simpul = ramp(t, L, 0.45);
  const koinAtas = [0, 1, 2].map((i) => {
    const u = ((t * 0.22 + i / 3) % 1);
    const x = (1 - u) * (1 - u) * 180 + 2 * (1 - u) * u * 450 + u * u * 720;
    const y = (1 - u) * (1 - u) * 168 + 2 * (1 - u) * u * 26 + u * u * 168;
    return { x, y };
  });
  const koinBawah = [0, 1].map((i) => {
    const u = ((t * 0.18 + i / 2) % 1);
    const x = (1 - u) * (1 - u) * 720 + 2 * (1 - u) * u * 450 + u * u * 180;
    const y = (1 - u) * (1 - u) * 352 + 2 * (1 - u) * u * 494 + u * u * 352;
    return { x, y };
  });
  return svgLebar(290, 560, (
    <g>
      <Gambar d="M180 168 Q450 26 720 168" dari={L} dur={0.7} warna={P.garis} lebar={5} />
      <Gambar d="M720 352 Q450 494 180 352" dari={L + 0.2} dur={0.7} warna={P.garis} lebar={5} />
      <g opacity={simpul}>
        <circle cx={180} cy={260} r={96} fill={P.aksenWadah} />
        <Lb x={180} y={278} size={46} warna={P.aksenWadahTeks}>WARGA</Lb>
        <circle cx={720} cy={260} r={96} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
        <Lb x={720} y={278} size={42} warna={P.teks}>NEGARA</Lb>
      </g>
      {koinAtas.map((c, i) => (
        <circle key={`a${i}`} cx={c.x} cy={c.y} r={19} fill={P.aksen} stroke={P.aksenWadahTeks} strokeWidth={2} opacity={simpul} />
      ))}
      {koinBawah.map((c, i) => (
        <circle key={`b${i}`} cx={c.x} cy={c.y} r={19} fill={P.pos} opacity={simpul * 0.85} />
      ))}
    </g>
  ));
};
const K15: React.FC = () => (
  <Kamera dari={LEAD(14)} akhir={KAL[14].end} serahPada={serah(14)} ty={-16}>
    <Fr k={14} dari={0} sampai={5} top={960} serahPada={W(6, 14)} varian="susutHilang"
      baris={[[{ t: 'DAN', size: 112 }, { t: 'INI', size: 112 }, { t: 'YANG', size: 112 }, { t: 'PALING', size: 112 }],
              [{ t: 'SERING', size: 118 }, { t: 'TERLEWAT', size: 118, warna: P.aksen }]]} />
    <Fr k={14} dari={6} sampai={9} top={960} serahPada={W(10, 14)} varian="susutNaik"
      baris={[[{ t: 'SEBAGIAN', size: 118 }, { t: 'BESAR', size: 118 }],
              [{ t: 'UTANG', size: 118 }, { t: 'NEGARA', size: 118 }]]} />
    <Fr k={14} dari={10} sampai={11} top={960} serahPada={W(12, 14)} varian="geserKiri"
      baris={[[{ t: 'JUSTRU', size: 126 }, { t: 'DIPINJAM', size: 126 }]]} />
    <Fr k={14} dari={12} sampai={14} top={960} serahPada={serah(14)} varian="susutJatuh"
      baris={[[{ t: 'DARI', size: 120 }, { t: 'WARGANYA', size: 120, warna: P.pos }, { t: 'SENDIRI', size: 120, warna: P.pos }]]} />
    <Gerbang dari={LEAD(14)}><KeluarSerah pada={KELUAR(14).pada} dur={KELUAR(14).dur} varian="hilang"><IlusK15 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K16 — batang 87% SBN + chip pembeli (KANAN)
const IlusK16: React.FC = () => {
  const t = useT();
  const isi = q4(ramp(t, W(3, 15), 1.4));
  const hIsi = 560 * 0.87 * isi;
  const angka = ramp(t, W(3, 15) + 0.85, 0.4);
  const chip = (y: number, pada: number, label: string, size = 36) => {
    const m = ramp(t, pada, 0.35);
    return (
      <g opacity={m} transform={`translate(${(1 - m) * 44} 0)`}>
        <rect x={238} y={y} width={216} height={88} rx={16} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={3} />
        <Lb x={346} y={y + 57} size={size} warna={P.teks}>{label}</Lb>
      </g>
    );
  };
  return svgSisi(520, 520, (
    <g>
      <rect x={70} y={130} width={122} height={560} rx={10} fill={P.lapis2} stroke={P.garis} strokeWidth={3} />
      <rect x={70} y={690 - hIsi} width={122} height={Math.max(2, hIsi)} rx={10} fill={P.aksen} />
      <text x={131} y={102} fontFamily="Anton" fontSize={88} fill={P.teks} textAnchor="middle" opacity={angka}>87%</text>
      <Lb x={131} y={742} size={42} warna={P.teks}>SBN</Lb>
      <Lb x={206} y={700} size={28} anchor="start">0</Lb>
      <Lb x={206} y={420} size={28} anchor="start">50</Lb>
      <Lb x={206} y={140} size={28} anchor="start">100</Lb>
      {chip(168, W(12, 15), 'BANK')}
      {chip(300, W(13, 15), 'DANA PENSIUN', 26)}
      {chip(432, W(16, 15), 'MASYARAKAT', 30)}
      <Lb x={346} y={600} size={30}>PEMBELI SBN</Lb>
    </g>
  ));
};
const K16: React.FC = () => (
  <Kamera dari={LEAD(15)} akhir={KAL[15].end} serahPada={serah(15)} tx={-18}>
    <Fr k={15} dari={0} sampai={5} top={420} kiri={90} lebar={400} serahPada={W(6, 15)} varian="geserKanan"
      baris={[[{ t: 'DELAPAN', size: 96 }, { t: 'PULUH', size: 96 }, { t: 'TUJUH', size: 96 }],
              [{ t: 'PERSEN', size: 104, warna: P.aksen }, { t: 'UTANG', size: 104 }, { t: 'ITU', size: 104 }]]} />
    <Fr k={15} dari={6} sampai={9} top={420} kiri={90} lebar={400} serahPada={W(10, 15)} varian="susutDasar"
      baris={[[{ t: 'BERBENTUK', size: 80 }, { t: 'SURAT', size: 104 }],
              [{ t: 'BERHARGA', size: 88 }, { t: 'NEGARA', size: 104 }]]} />
    <Fr k={15} dari={10} sampai={12} top={420} kiri={90} lebar={400} serahPada={W(13, 15)} varian="susutHilang"
      baris={[[{ t: 'YANG', size: 110 }, { t: 'DIBELI', size: 110 }], [{ t: 'BANK', size: 118, warna: P.aksen }]]} />
    <Fr k={15} dari={13} sampai={14} top={420} kiri={90} lebar={400} serahPada={W(15, 15)} varian="susutNaik"
      baris={[[{ t: 'DANA', size: 118 }, { t: 'PENSIUN', size: 100 }]]} />
    <Fr k={15} dari={15} sampai={19} top={420} kiri={90} lebar={400} serahPada={serah(15)} varian="geserKiri"
      baris={[[{ t: 'DAN', size: 102 }, { t: 'MASYARAKAT', size: 72 }],
              [{ t: 'LEWAT', size: 102 }, { t: 'OBLIGASI', size: 88 }, { t: 'RITEL', size: 102 }]]} />
    <Gerbang dari={LEAD(15)}><KeluarSerah pada={KELUAR(15).pada} dur={KELUAR(15).dur} varian="kanan"><IlusK16 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K17 — pengukur rasio vs batas UU (KIRI)
const IlusK17: React.FC = () => {
  const t = useT();
  const cx = 235; const cy = 430; const r = 185;
  const pol = (v: number, rr: number) => {
    const a = (180 - (v / 60) * 180) * Math.PI / 180;
    return { x: cx + rr * Math.cos(a), y: cy - rr * Math.sin(a) };
  };
  const p0 = pol(0, r); const p60 = pol(60, r);
  const p54 = pol(54, r);
  const selesaiJarum = WE(12, 16);
  const pJarum = q4(ramp(t, W(9, 16), Math.max(0.1, selesaiJarum - W(9, 16))));
  let nilai = 40.75 * pJarum;
  if (t > selesaiJarum) nilai += Math.sin((t - selesaiJarum) * 6.5) * Math.exp(-(t - selesaiJarum) * 2.2) * 1.6;
  const ujung = pol(Math.max(0, nilai), r - 34);
  return svgSisi(90, 660, (
    <g>
      <path d={`M${p0.x} ${p0.y} A${r} ${r} 0 0 1 ${p60.x} ${p60.y}`} fill="none" stroke={P.lapis4} strokeWidth={30} />
      <path d={`M${p54.x} ${p54.y} A${r} ${r} 0 0 1 ${p60.x} ${p60.y}`} fill="none" stroke={P.neg} strokeWidth={30} />
      {[0, 15, 30, 45, 60].map((v) => {
        const a = pol(v, r + 26); const b = pol(v, r - 22);
        return (
          <g key={v}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={P.garis} strokeWidth={4} />
            <Lb x={pol(v, r + 52).x} y={pol(v, r + 52).y + 10} size={30}>{v}</Lb>
          </g>
        );
      })}
      <Lb x={392} y={300} size={31} warna={P.neg}>BATAS UU</Lb>
      <line x1={cx} y1={cy} x2={ujung.x} y2={ujung.y} stroke={P.teks} strokeWidth={9} strokeLinecap="round"
        opacity={ramp(t, W(9, 16), 0.2)} />
      <circle cx={cx} cy={cy} r={15} fill={P.teks} />
      <text x={cx} y={672} fontFamily="Anton" fontSize={80} fill={P.aksen} textAnchor="middle"
        opacity={ramp(t, W(9, 16), 0.3)}>40,75%</text>
      <Lb x={cx} y={724} size={34}>DARI PDB</Lb>
    </g>
  ));
};
const K17: React.FC = () => (
  <Kamera dari={LEAD(16)} akhir={KAL[16].end} serahPada={serah(16)} tx={18}>
    <Fr k={16} dari={0} sampai={1} top={420} kiri={590} lebar={400} serahPada={W(2, 16)} varian="susutJatuh"
      baris={[[{ t: 'KARENA', size: 120 }, { t: 'ITU', size: 120 }]]} />
    <Fr k={16} dari={2} sampai={4} top={420} kiri={590} lebar={400} serahPada={W(5, 16)} varian="geserKanan"
      baris={[[{ t: 'UKURANNYA', size: 80 }, { t: 'BUKAN', size: 104 }],
              [{ t: 'TRILIUNNYA', size: 72 }]]} />
    <Fr k={16} dari={5} sampai={8} top={380} kiri={90} lebar={900} serahPada={W(9, 16)} varian="susutDasar"
      baris={[[{ t: 'MELAINKAN', size: 100 }, { t: 'PERBANDINGANNYA', size: 88 }],
              [{ t: 'DENGAN', size: 100 }, { t: 'EKONOMI', size: 100 }]]} />
    <Fr k={16} dari={9} sampai={12} top={420} kiri={590} lebar={400} serahPada={W(13, 16)} varian="susutHilang"
      baris={[[{ t: '40,75', size: 138, warna: P.aksen }, { t: 'PERSEN', size: 120 }],
              [{ t: 'DARI', size: 118 }, { t: 'PDB', size: 118 }]]} />
    <Fr k={16} dari={13} sampai={17} top={420} kiri={90} lebar={900} serahPada={W(18, 16)} varian="susutNaik"
      baris={[[{ t: 'DI', size: 104 }, { t: 'BAWAH', size: 104 }, { t: 'BATAS', size: 104 }],
              [{ t: 'UNDANG-UNDANG', size: 96 }]]} />
    <Fr k={16} dari={18} sampai={19} top={420} kiri={590} lebar={400} serahPada={serah(16)} varian="geserKiri"
      baris={[[{ t: 'SEBESAR', size: 100 }, { t: '60', size: 118, warna: P.neg }, { t: 'PERSEN', size: 118 }]]} />
    <Gerbang dari={LEAD(16)}><KeluarSerah pada={KELUAR(16).pada} dur={KELUAR(16).dur} varian="kiri"><IlusK17 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K18 — kacamata penilai (TENGAH)
const IlusK18: React.FC = () => {
  const t = useT();
  const turun = q4(ramp(t, W(7, 17), 0.6));
  return svgLebar(950, 460, (
    <g>
      <text x={450} y={310} fontFamily="Anton" fontSize={190} fill={P.sub} textAnchor="middle"
        opacity={0.45} style={{ filter: 'blur(3px)' }}>9.920</text>
      <g transform={`translate(0 ${(1 - turun) * -90})`} opacity={turun}>
        <circle cx={322} cy={238} r={108} fill={P.kartu} fillOpacity={0.3} stroke={P.teks} strokeWidth={11} />
        <circle cx={578} cy={238} r={108} fill={P.kartu} fillOpacity={0.3} stroke={P.teks} strokeWidth={11} />
        <path d="M430 218 q20 -22 40 0" fill="none" stroke={P.teks} strokeWidth={11} />
        <line x1={214} y1={218} x2={120} y2={168} stroke={P.teks} strokeWidth={11} strokeLinecap="round" />
        <line x1={686} y1={218} x2={780} y2={168} stroke={P.teks} strokeWidth={11} strokeLinecap="round" />
        <text x={322} y={264} fontFamily="Anton" fontSize={62} fill={P.aksen} textAnchor="middle">RASIO</text>
      </g>
    </g>
  ));
};
const K18: React.FC = () => (
  <Kamera dari={LEAD(17)} akhir={KAL[17].end} serahPada={serah(17)}>
    <Fr k={17} dari={0} sampai={1} top={340} serahPada={W(2, 17)} varian="susutJatuh"
      baris={[[{ t: 'ITU', size: 122 }, { t: 'BUKAN', size: 122 }]]} />
    <Fr k={17} dari={2} sampai={6} top={340} serahPada={W(7, 17)} varian="geserKanan"
      baris={[[{ t: 'BERARTI', size: 112 }, { t: 'UTANGNYA', size: 112 }],
              [{ t: 'SEHAT', size: 112, warna: P.pos }, { t: 'ATAU', size: 104 }, { t: 'BURUK', size: 112, warna: P.neg }]]} />
    <Fr k={17} dari={7} sampai={9} top={340} serahPada={W(10, 17)} varian="susutDasar"
      baris={[[{ t: 'ITU', size: 112 }, { t: 'BERARTI', size: 112 }],
              [{ t: 'CARA', size: 112 }, { t: 'MENILAINYA', size: 112 }]]} />
    <Fr k={17} dari={10} sampai={11} top={340} serahPada={serah(17)} varian="geserKiri"
      baris={[[{ t: 'BERBEDA', size: 168, warna: P.aksen }]]} />
    <Gerbang dari={LEAD(17)}><KeluarSerah pada={KELUAR(17).pada} dur={KELUAR(17).dur} varian="dasar"><IlusK18 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K19 — nol memudar, rasio menyala (BAWAH)
const IlusK19: React.FC = () => {
  const t = useT();
  const chip = ramp(t, W(8, 18), 0.35);
  const nol1 = 1 - ramp(t, W(10, 18), 0.5);
  const nol2 = 1 - ramp(t, W(12, 18), 0.5);
  return svgLebar(1030, 420, (
    <g>
      <g opacity={chip} transform={`scale(${0.7 + 0.3 * chip})`} style={{ transformOrigin: '450px 76px' }}>
        <rect x={348} y={42} width={204} height={68} rx={15} fill={P.aksen} />
        <Lb x={450} y={90} size={40} warna={P.aksenTeks}>RASIO</Lb>
      </g>
      <text x={238} y={330} fontFamily="Anton" fontSize={225} fill={P.teks} textAnchor="middle">9</text>
      <text x={352} y={330} fontFamily="Anton" fontSize={225} fill={P.teks} textAnchor="middle">.</text>
      <text x={462} y={330} fontFamily="Anton" fontSize={225} fill={P.teks} textAnchor="middle">9</text>
      <text x={572} y={330} fontFamily="Anton" fontSize={225} fill={P.teks} textAnchor="middle">2</text>
      <text x={682} y={330} fontFamily="Anton" fontSize={225} fill={P.sub} textAnchor="middle" opacity={nol1}>0</text>
      <text x={450} y={392} fontFamily="Jakarta" fontWeight={700} fontSize={36} fill={P.sub} textAnchor="middle" opacity={nol2}>
        triliun rupiah
      </text>
    </g>
  ));
};
const K19: React.FC = () => (
  <Kamera dari={LEAD(18)} akhir={KAL[18].end} serahPada={serah(18)} ty={16}>
    <Fr k={18} dari={0} sampai={6} top={400} serahPada={W(7, 18)} varian="susutHilang"
      baris={[[{ t: 'LAIN', size: 108 }, { t: 'KALI', size: 108 }, { t: 'ANGKA', size: 108 }],
              [{ t: 'RIBUAN', size: 108 }, { t: 'TRILIUN', size: 108 }, { t: 'ITU', size: 108 }, { t: 'LEWAT', size: 108 }]]} />
    <Fr k={18} dari={7} sampai={8} top={400} serahPada={W(9, 18)} varian="susutNaik"
      baris={[[{ t: 'TANYAKAN', size: 134 }, { t: 'RASIONYA', size: 134, warna: P.aksen }]]} />
    <Fr k={18} dari={9} sampai={12} top={400} serahPada={serah(18)} varian="geserKiri"
      baris={[[{ t: 'SEBELUM', size: 118 }, { t: 'PANIK', size: 118, warna: P.neg }],
              [{ t: 'PADA', size: 118 }, { t: 'NOLNYA', size: 118 }]]} />
    <Gerbang dari={LEAD(18)}><KeluarSerah pada={KELUAR(18).pada} dur={KELUAR(18).dur} varian="turun"><IlusK19 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K20 — penutup: simpan + kepala dingin (TENGAH)
const IlusK20: React.FC = () => {
  const t = useT();
  const simpan = ramp(t, W(0, 19), 0.35);
  const turun = q4(ramp(t, W(10, 19), 1.25));
  const merkuri = 218 * (1 - turun * 0.82);
  const salju = [0, 1, 2, 3, 4, 5].map((i) => {
    const yy = ((t * 26 + i * 61) % 300);
    const xx = 700 + i * 30 + Math.sin(t * 1.6 + i * 2.2) * 12;
    return { x: xx, y: 60 + yy, o: ramp(t, W(10, 19), 0.5) * (1 - yy / 340) };
  });
  return svgLebar(1000, 440, (
    <g>
      <g opacity={simpan} transform={`scale(${0.7 + 0.3 * simpan})`} style={{ transformOrigin: '400px 160px' }}>
        <path d="M338 52 h124 v228 l-62 -46 l-62 46 z" fill={P.aksen} />
      </g>
      <g>
        <rect x={606} y={52} width={30} height={238} rx={15} fill={P.kartu} stroke={P.garis} strokeWidth={3} />
        <rect x={613} y={290 - merkuri} width={16} height={Math.max(4, merkuri)} rx={8} fill={P.aksen} />
        <circle cx={621} cy={322} r={36} fill={P.aksen} />
        <line x1={652} y1={80} x2={676} y2={80} stroke={P.neg} strokeWidth={5} />
        <line x1={652} y1={262} x2={676} y2={262} stroke={P.pos} strokeWidth={5} />
      </g>
      {salju.map((s, i) => (
        <g key={i} opacity={s.o} stroke={P.sub} strokeWidth={4} strokeLinecap="round">
          <line x1={s.x - 10} y1={s.y} x2={s.x + 10} y2={s.y} />
          <line x1={s.x} y1={s.y - 10} x2={s.x} y2={s.y + 10} />
        </g>
      ))}
    </g>
  ));
};
const K20: React.FC = () => (
  <Kamera dari={LEAD(19)} akhir={KAL[19].end}>
    <Fr k={19} dari={0} sampai={2} top={360} serahPada={W(3, 19)} varian="susutNaik"
      baris={[[{ t: 'SIMPAN', size: 136 }, { t: 'VIDEO', size: 136 }, { t: 'INI', size: 136 }]]} />
    <Fr k={19} dari={3} sampai={6} top={360} serahPada={W(7, 19)} varian="geserKiri"
      baris={[[{ t: 'DAN', size: 132 }, { t: 'IKUTI', size: 132, wipe: true }, { t: 'AKUN', size: 132, wipe: true }, { t: 'INI', size: 132, wipe: true }]]} />
    <Fr k={19} dari={7} sampai={9} top={360} serahPada={W(10, 19)} varian="susutJatuh"
      baris={[[{ t: 'UNTUK', size: 122 }, { t: 'MEMBACA', size: 122 }, { t: 'UANG', size: 122 }]]} />
    <Fr k={19} dari={10} sampai={12} top={360}
      baris={[[{ t: 'DENGAN', size: 128 }, { t: 'KEPALA', size: 128 }],
              [{ t: 'DINGIN', size: 140, warna: P.aksen }]]} />
    <Gerbang dari={LEAD(19)}><IlusK20 /></Gerbang>
  </Kamera>
);

// ===================== SFX (terikat pada SETIAP gerak) =================
// Penawar S2 (gerbang 23): rangkaian beruntun memakai alternasi sampel +
// tangga volume menurun; kompensasi offset audio diukur pada berkas
// final jalur Kaggle (gerbang 22) dan dicatat di laporan produksi.
const CUES: { t: number; f: string; v?: number }[] = (() => {
  const c: { t: number; f: string; v?: number }[] = [];
  const add = (t: number, f: string, v = 0.4) => { if (t > 0.85) c.push({ t, f, v }); };
  const ticks = (dari: number, sampai: number, langkah: number, v: number) => {
    const rentang = sampai - dari;
    if (rentang <= langkah * 0.5) return;
    const n = Math.max(2, Math.round(rentang / langkah));
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const f = 1 - Math.pow(1 - u, 0.25);
      add(dari + rentang * f, i % 2 ? 'klik.wav' : 'tik-koin.wav', +(v * (1 - 0.45 * u)).toFixed(3));
    }
  };
  for (let k = 0; k < 20; k++) {
    add(LEAD(k), 'pop.wav', 0.3);
    if (k > 0) add(KAL[k].start, 'geser-kertas.wav', 0.14);
  }
  // K1: koin per blok tumpukan (tangga menurun) + tik penghitung + ding
  [0, 1, 2, 3, 4, 5].forEach((i) => add(LEAD(0) + 0.35 + i * 0.12, 'koin.wav', +(0.3 - i * 0.02).toFixed(3)));
  ticks(W(2, 0), WE(6, 0), 0.42, 0.15);
  add(WE(6, 0), 'ding.wav', 0.5);
  // K2: retakan menyebar (geser-kertas kasar bertangga) + turun
  add(LEAD(1) + 1.15, 'geser-kertas.wav', 0.38); add(LEAD(1) + 1.75, 'geser-kertas.wav', 0.3);
  add(W(6, 1), 'turun.wav', 0.4);
  // K3: ding tanda ≠ + pop dompet
  add(W(5, 2), 'ding.wav', 0.4); add(W(8, 2), 'pop.wav', 0.35);
  // K4: tik penghitung kartu + klik stempel
  ticks(W(7, 3), WE(8, 3), 0.35, 0.15);
  add(W(9, 3), 'klik.wav', 0.55);
  // K5: klik timbangan mulai berayun + geser saat frasa belanja
  add(LEAD(4) + 0.6, 'klik.wav', 0.3); add(W(8, 4), 'geser-kertas.wav', 0.22);
  // K6: naik per batang + ding akhir
  add(W(6, 5), 'naik.wav', 0.35); add(W(11, 5), 'naik.wav', 0.3); add(WE(12, 5), 'ding.wav', 0.4);
  // K7: pop label defisit + whoosh jembatan
  add(W(4, 6), 'pop.wav', 0.35); add(W(10, 6), 'whoosh.wav', 0.3);
  // K8: klik putaran roda (jarak tak seragam) + pop SBN baru
  [0.8, 1.7, 2.75].forEach((d, i) => add(LEAD(7) + d, 'klik.wav', +(0.24 - i * 0.03).toFixed(3)));
  add(W(11, 7), 'pop.wav', 0.4);
  // K9: naik irisan + ding label bunga
  add(W(6, 8), 'naik.wav', 0.35); add(W(8, 8), 'ding.wav', 0.4);
  // K10: koin per anak tangga (tangga menurun) + ding
  [0, 1, 2, 3, 4, 5].forEach((i) => add(LEAD(9) + 0.15 + i * 0.27, 'koin.wav', +(0.27 - i * 0.02).toFixed(3)));
  add(W(11, 9), 'ding.wav', 0.35);
  // K11: klik jarum jam + klik berhenti/pensiun
  add(W(9, 10), 'klik.wav', 0.3); add(W(13, 10), 'klik.wav', 0.45);
  // K12: tik titik berkumpul + ding pensiun
  ticks(LEAD(11) + 0.3, W(6, 11), 0.3, 0.12);
  add(W(11, 11), 'ding.wav', 0.35);
  // K13: turun toko meredup + klik rantai + ding gedung
  add(W(5, 12), 'turun.wav', 0.35); add(W(6, 12), 'klik.wav', 0.4); add(W(7, 12), 'ding.wav', 0.3);
  // K14: pop dua kantong + ding garis jaminan
  add(LEAD(13), 'pop.wav', 0.34); add(LEAD(13) + 0.25, 'pop.wav', 0.28);
  add(W(10, 13), 'ding.wav', 0.5);
  // K15: koin aliran melingkar + naik
  [0.5, 1.5, 2.5].forEach((d, i) => add(LEAD(14) + d, 'koin.wav', +(0.26 - i * 0.03).toFixed(3)));
  add(W(10, 14), 'naik.wav', 0.3);
  // K16: tik isi batang + ding penuh + klik chip bergiliran
  ticks(W(3, 15), W(3, 15) + 1.4, 0.3, 0.15);
  add(W(3, 15) + 1.45, 'ding.wav', 0.45);
  add(W(12, 15), 'klik.wav', 0.32); add(W(13, 15), 'klik.wav', 0.29); add(W(16, 15), 'klik.wav', 0.26);
  // K17: tik jarum pengukur + ding berhenti
  ticks(W(9, 16), WE(12, 16), 0.28, 0.14);
  add(WE(12, 16) + 0.15, 'ding.wav', 0.5);
  // K18: geser kacamata turun + ding fokus
  add(W(7, 17), 'geser-kertas.wav', 0.25); add(W(10, 17), 'ding.wav', 0.4);
  // K19: pop chip rasio + turun nol memudar
  add(W(8, 18), 'pop.wav', 0.4); add(W(10, 18), 'turun.wav', 0.3); add(W(12, 18), 'turun.wav', 0.26);
  // K20: klik simpan + lonceng ikuti + ding dingin
  add(W(0, 19), 'klik.wav', 0.45);
  add(W(4, 19), 'lonceng.wav', 0.6);
  add(W(10, 19), 'ding.wav', 0.35);
  return c;
})();

// ===================== KOMPOSISI UTAMA ================================
const VideoUtangNegara: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const durMusik = Math.ceil(DURASI_UTANG) + 2;
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <LatarAmbienHidup mode="terang" periode={18} />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 /><K9 /><K10 />
      <K11 /><K12 /><K13 /><K14 /><K15 /><K16 /><K17 /><K18 /><K19 /><K20 />
      <BrandingAtas mode="terang" />
      <BatangProgres selesaiPada={KAL[19].start} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      <Audio
        src={staticFile('sfx/musik-latar.wav')}
        volume={(f) => {
          const t = f / FPS;
          const masuk = interpolate(t, [0, 0.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const keluar = interpolate(t, [durMusik - 1.5, durMusik - 0.5], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return 0.15 * masuk * keluar;
        }}
        loop
      />
      <Audio src={staticFile('narasi-utang-negara.wav')} />
    </AbsoluteFill>
  );
};
export default VideoUtangNegara;

export const UTANG_FRAMES = Math.ceil((DURASI_UTANG + 0.5) * FPS);
export { VideoUtangNegara };
