// VideoJudi — video #14 "Pasar Bukan Meja Judi" (Format 2 Kinetik,
// Mode Terminal GELAP). Paket produksi Gemini (dinilai LULUS GRIM,
// format disetujui Adryan 2026-12-09). Pola perakitan VideoMenabung:
// teks KELOMPOK FRASA (BRAND (s)), ilustrasi DOMINAN berotasi posisi
// (BRAND (o)), ilustrasi MEMIMPIN (LEAD = awal kalimat - 0,35 dtk;
// kalimat 1 dikunci sesudah jeda latar kosong 0,8 dtk paket baris 0),
// lapisan kamera berdiri per kalimat, latar hidup LatarAmbienHidup
// mode gelap di luar kamera, SFX per gerak dengan penawar S2.
// Jurus keluar frasa mengikuti peta storyboard paket persis (siklus
// enam jurus kontinu, tanpa pengulangan berurutan).
import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, staticFile,
} from 'remotion';
import propsData from './propsJudi.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokFrasa, BrandingAtas, FPS,
  Kata, KeluarSerah, LatarAmbienHidup, Sfx, palet, ramp, useT,
} from './kit';
import type { VarianSerah } from './kit';

type Kalimat = { start: number; end: number; words: { w: string; s: number; e: number }[] };
const KAL = (propsData as { sentences: Kalimat[] }).sentences;
export const DURASI_JUDI = (propsData as { durasi: number }).durasi;

const W = (i: number, k: number) => KAL[k].words[i].s;
const WE = (i: number, k: number) => KAL[k].words[i].e;
const serah = (k: number) => (k + 1 < KAL.length ? KAL[k + 1].start : DURASI_JUDI + 0.45);
// Ilustrasi memimpin 0,35 dtk; kalimat 1 tidak boleh mulai sebelum
// jeda latar kosong 0,8 dtk selesai (perbaikan GRIM atas paket).
const LEAD = (k: number) => {
  if (k === 0) return 0.82;
  if (KAL[k - 1].end >= KAL[k].start - 0.05) return KAL[k].start + 0.05;
  return Math.max(0.02, KAL[k].start - 0.35);
};
const P = palet('gelap');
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

/** Satu kelompok frasa: kata-kata teks paket ditimkan merata di atas
 * rentang kata narasi [dari..sampai] kalimat k. */
type KataF = { t: string; size: number; warna?: string; wipe?: boolean };
const Fr: React.FC<{
  k: number; dari: number; sampai: number; top: number; kiri?: number; lebar?: number;
  serahPada?: number; varian?: VarianSerah; baris: KataF[][];
}> = ({ k, dari, sampai, top, kiri, lebar, serahPada, varian, baris }) => {
  const semua = baris.flat();
  const span = sampai - dari + 1;
  // at murni dari posisi kata (bi, wi): JANGAN pakai penghitung mutable —
  // render ganda Remotion/React membuatnya lari antar instance Fr.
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

// ============================ K1 — papan kandil + garis batas putus (BAWAH)
const IlusK1: React.FC = () => {
  const t = useT();
  const L = LEAD(0);
  const kandil = [0.52, 0.62, 0.55, 0.7, 0.63, 0.78, 0.7, 0.85, 0.76, 0.9];
  const putus = ramp(t, W(7, 0), 0.5);
  const miring = putus * 2.2;
  return svgLebar(980, 520, (
    <g transform={`rotate(${miring} 450 260)`}>
      <rect x={10} y={10} width={880} height={500} rx={26} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={3} />
      {kandil.map((h, i) => {
        const x = 70 + i * 80;
        const naik = i % 3 !== 2;
        const denyut = 1 + 0.05 * Math.sin(t * 5 + i * 1.3);
        const hh = 300 * h * denyut * ramp(t, L + i * 0.09, 0.4);
        return (
          <g key={i}>
            <line x1={x + 20} y1={440 - hh - 34} x2={x + 20} y2={452} stroke={naik ? P.pos : P.neg} strokeWidth={5} />
            <rect x={x} y={440 - hh} width={40} height={Math.max(26, hh * 0.62)} rx={6} fill={naik ? P.pos : P.neg} />
          </g>
        );
      })}
      <line x1={30} y1={300 - putus * 60} x2={450 - putus * 26} y2={300 - putus * 60} stroke={P.neg} strokeWidth={8} strokeDasharray="26 14" />
      <line x1={476 + putus * 26} y1={300 + putus * 66} x2={870} y2={300 + putus * 66} stroke={P.neg} strokeWidth={8} strokeDasharray="26 14" opacity={1 - putus * 0.25} />
      <Lb x={120} y={76} size={44} warna={P.neg} anchor="start">STOP LOSS</Lb>
    </g>
  ));
};
const K1: React.FC = () => (
  <Kamera dari={LEAD(0)} akhir={KAL[0].end} serahPada={serah(0)} ty={16}>
    <Fr k={0} dari={0} sampai={6} top={400} serahPada={W(7, 0)} varian="susutNaik"
      baris={[[{ t: 'PASAR', size: 140 }, { t: 'KEUANGAN', size: 140 }],
              [{ t: 'BUKAN', size: 138 }, { t: 'MEJA', size: 138 }, { t: 'JUDI', size: 138, wipe: true }]]} />
    <Fr k={0} dari={7} sampai={14} top={400} serahPada={serah(0)} varian="geserKiri"
      baris={[[{ t: 'SAMPAI', size: 128 }, { t: 'KAMU', size: 128 }, { t: 'MASUK', size: 128 }],
              [{ t: 'TANPA', size: 128, warna: P.neg }, { t: 'BATAS', size: 128 }, { t: 'RUGI', size: 128 }]]} />
    <Gerbang dari={LEAD(0)}><KeluarSerah pada={KELUAR(0).pada} dur={KELUAR(0).dur} varian="turun"><IlusK1 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K2 — dompet + bar saldo terkuras (KANAN)
const IlusK2: React.FC = () => {
  const t = useT();
  const L = LEAD(1);
  const kuras = ramp(t, L + 0.4, KAL[1].end - L - 1.2);
  const sisa = 1 - kuras * 0.999;
  const goyang = kuras > 0.97 ? Math.sin(t * 46) * 3 : 0;
  return svgSisi(520, 560, (
    <g transform={`translate(${goyang} 0)`}>
      <rect x={30} y={60} width={410} height={300} rx={30} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
      <rect x={30} y={60} width={410} height={86} rx={30} fill={P.lapis4} />
      <Lb x={60} y={122} size={48} anchor="start">SALDO</Lb>
      <Lb x={410} y={122} size={52} warna={sisa < 0.05 ? P.neg : P.teks} anchor="end">
        {`${Math.round(sisa * 100)}%`}
      </Lb>
      <rect x={60} y={190} width={350} height={64} rx={16} fill={P.lapis1} />
      <rect x={60} y={190} width={Math.max(6, 350 * sisa)} height={64} rx={16} fill={sisa < 0.05 ? P.neg : P.pos} />
      <rect x={60} y={286} width={350} height={44} rx={12} fill={P.lapis2} />
      {Array.from({ length: 7 }, (_, i) => {
        const f = ((t * 0.55 + i / 7) % 1);
        const x = 400 - f * 330;
        const y = 430 + Math.sin(f * 9 + i) * 16 + f * 190;
        return <circle key={i} cx={x} cy={y} r={17} fill={P.aksen} opacity={0.25 + 0.75 * ramp(t, L + 0.3, 0.5)} />;
      })}
      <path d="M70 640 q60 -34 120 0 t120 0 t120 0" fill="none" stroke={P.garisRedup} strokeWidth={5} />
      <Lb x={235} y={730} size={44}>koin mengalir keluar</Lb>
    </g>
  ));
};
const K2: React.FC = () => (
  <Kamera dari={LEAD(1)} akhir={KAL[1].end} serahPada={serah(1)} tx={-18}>
    <Fr k={1} dari={2} sampai={6} top={430} kiri={90} lebar={400} serahPada={W(7, 1)} varian="susutJatuh"
      baris={[[{ t: 'JUTAAN', size: 118 }, { t: 'ORANG', size: 118 }],
              [{ t: 'BUKA', size: 104 }, { t: 'GRAFIK', size: 104 }, { t: 'HARGA', size: 104 }]]} />
    <Fr k={1} dari={8} sampai={11} top={430} kiri={90} lebar={400} serahPada={W(12, 1)} varian="geserKanan"
      baris={[[{ t: 'NIAT', size: 118 }, { t: 'CARI', size: 118 }],
              [{ t: 'PENGHASILAN', size: 100, warna: P.pos }], [{ t: 'TAMBAHAN', size: 100, warna: P.pos }]]} />
    <Fr k={1} dari={12} sampai={20} top={430} kiri={90} lebar={400} serahPada={serah(1)} varian="susutDasar"
      baris={[[{ t: 'PULANG', size: 112 }, { t: 'DENGAN', size: 112 }, { t: 'SALDO', size: 112 }],
              [{ t: 'HABIS', size: 118, warna: P.neg }, { t: 'DALAM', size: 104 }, { t: 'HITUNGAN', size: 104 }, { t: 'JAM', size: 104 }]]} />
    <Gerbang dari={LEAD(1)}><KeluarSerah pada={KELUAR(1).pada} dur={KELUAR(1).dur} varian="kanan"><IlusK2 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K3 — tiga plakat instrumen + stempel NETRAL (KIRI)
const IlusK3: React.FC = () => {
  const t = useT();
  const L = LEAD(2);
  const plakat = (y: number, i: number, isi: React.ReactNode, label: string) => {
    const masuk = ramp(t, L + i * 0.28, 0.45);
    const ayun = Math.sin(t * 1.7 + i * 2.1) * 2;
    return (
      <g key={i} transform={`translate(0 ${(1 - masuk) * -60}) rotate(${ayun} 235 ${y + 100})`} opacity={masuk}>
        <rect x={35} y={y} width={400} height={200} rx={24} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
        {isi}
      </g>
    );
  };
  const stempel = ramp(t, W(8, 2), 0.3);
  return svgSisi(90, 470, (
    <g>
      {plakat(10, 0, (
        <path d="M90 130 L160 84 L215 108 L300 52 L360 76" fill="none" stroke={P.pos} strokeWidth={9} strokeLinecap="round" />
      ), 'SAHAM')}
      {plakat(250, 1, (
        <g fill={P.aksen}>
          <rect x={120} y={316} width={110} height={42} rx={9} />
          <rect x={245} y={316} width={110} height={42} rx={9} />
          <rect x={182} y={272} width={110} height={42} rx={9} />
        </g>
      ), 'KOMODITAS')}
      {plakat(490, 2, (
        <g fontFamily="Jakarta" fontWeight={800} fontSize={64}>
          <text x={110} y={592} fill={P.teks}>$</text>
          <text x={180} y={592} fill={P.sub}>/</text>
          <text x={235} y={592} fill={P.teks}>€</text>
          <path d="M310 552 h56 M348 534 l20 18 -20 18 M368 596 h-56 M330 578 l-20 18 20 18" stroke={P.aksen} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      ), 'VALUTA ASING')}
      <g transform={`rotate(-9 235 380)`} opacity={stempel} style={{ transform: `scale(${0.6 + 0.4 * stempel}) rotate(-9deg)`, transformOrigin: '235px 380px' }}>
        <rect x={95} y={330} width={280} height={100} rx={14} fill="none" stroke={P.pos} strokeWidth={8} />
        <Lb x={235} y={398} size={58} warna={P.pos}>NETRAL</Lb>
      </g>
    </g>
  ));
};
const K3: React.FC = () => (
  <Kamera dari={LEAD(2)} akhir={KAL[2].end} serahPada={serah(2)} tx={18}>
    <Fr k={2} dari={0} sampai={3} top={460} kiri={590} lebar={400} serahPada={W(4, 2)} varian="susutHilang"
      baris={[[{ t: 'MASALAHNYA', size: 104 }, { t: 'BUKAN', size: 118, warna: P.neg }],
              [{ t: 'PADA', size: 104 }, { t: 'INSTRUMENNYA', size: 96 }]]} />
    <Fr k={2} dari={6} sampai={10} top={460} kiri={590} lebar={400} serahPada={serah(2)} varian="susutNaik"
      baris={[[{ t: 'SAHAM', size: 118 }, { t: '·', size: 118 }, { t: 'KOMODITAS', size: 92 }],
              [{ t: 'VALUTA', size: 118 }, { t: 'ASING', size: 118 }]]} />
    <Gerbang dari={LEAD(2)}><KeluarSerah pada={KELUAR(2).pada} dur={KELUAR(2).dur} varian="kiri"><IlusK3 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K4 — otak + ticker berkedip + osiloskop (TENGAH)
const IlusK4: React.FC = () => {
  const t = useT();
  const L = LEAD(3);
  const tumbuh = ramp(t, L, 0.7);
  const rem = ramp(t, WE(13, 3) - 0.4, 0.5);
  const fase = t * (1 - rem * 0.92);
  const pts: string[] = [];
  for (let x = 0; x <= 560; x += 14) {
    const y = 262 + Math.sin(x * 0.055 + fase * 9) * 30 * (1 - rem * 0.75) + Math.sin(x * 0.013 + fase * 3) * 10;
    pts.push(`${x === 0 ? 'M' : 'L'}${170 + x} ${y}`);
  }
  const kedip = Math.floor(t / 0.4) % 2 === 0;
  return svgLebar(920, 560, (
    <g transform={`translate(450 280) scale(${0.7 + 0.3 * tumbuh}) translate(-450 -280)`} opacity={tumbuh}>
      <path d="M450 60 c-120 -44 -240 30 -252 140 c-8 74 30 118 24 176 c-6 66 44 124 116 128 c30 22 84 26 112 4 c28 22 82 18 112 -4 c72 -4 122 -62 116 -128 c-6 -58 32 -102 24 -176 c-12 -110 -132 -184 -252 -140 z"
        fill={P.lapis3} stroke={P.garisRedup} strokeWidth={4} />
      <rect x={196} y={110} width={230} height={86} rx={14} fill={kedip ? P.pos : P.lapis4} />
      <rect x={474} y={110} width={230} height={86} rx={14} fill={kedip ? P.lapis4 : P.neg} />
      <Lb x={311} y={168} size={50} warna={kedip ? '#052E1F' : P.sub}>+2,4%</Lb>
      <Lb x={589} y={168} size={50} warna={kedip ? P.sub : '#3D0A16'}>-1,8%</Lb>
      <path d={pts.join(' ')} fill="none" stroke={P.aksen} strokeWidth={7} strokeLinecap="round" />
      <line x1={170} y1={330} x2={730} y2={330} stroke={P.garisRedup} strokeWidth={3} />
      <Lb x={450} y={420} size={44}>{rem > 0.8 ? 'lalu mengerem' : 'detak mengikuti angka'}</Lb>
    </g>
  ));
};
const K4: React.FC = () => (
  <Kamera dari={LEAD(3)} akhir={KAL[3].end} serahPada={serah(3)}>
    <Fr k={3} dari={0} sampai={6} top={390} serahPada={W(7, 3)} varian="geserKiri"
      baris={[[{ t: 'MASALAHNYA', size: 140 }, { t: 'ADA', size: 140 }],
              [{ t: 'PADA', size: 120 }, { t: 'REAKSI', size: 120, warna: P.aksen }, { t: 'OTAK', size: 120 }]]} />
    <Fr k={3} dari={8} sampai={15} top={390} serahPada={serah(3)} varian="susutJatuh"
      baris={[[{ t: 'MELIHAT', size: 150 }, { t: 'ANGKA', size: 150 }],
              [{ t: 'HIJAU', size: 150, warna: P.pos }, { t: '&', size: 130 }, { t: 'MERAH', size: 150, warna: P.neg }],
              [{ t: 'SETIAP', size: 150 }, { t: 'DETIK', size: 150 }]]} />
    <Gerbang dari={LEAD(3)}><KeluarSerah pada={KELUAR(3).pada} dur={KELUAR(3).dur} varian="turun"><IlusK4 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K5 — tabung dopamin 55% -> 98% (ATAS)
const IlusK5: React.FC = () => {
  const t = useT();
  const L = LEAD(4);
  const lonjak = ramp(t, W(14, 4), 0.55);
  const level = 0.55 * ramp(t, L + 0.3, 1.1) + lonjak * 0.43;
  const gejolak = lonjak > 0 && lonjak < 1 ? Math.sin(t * 30) * 8 : Math.sin(t * 3) * 2;
  const tinggiIsi = 380 * Math.min(0.98, level);
  return svgLebar(250, 520, (
    <g>
      <rect x={330} y={60} width={240} height={420} rx={30} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={4} />
      <rect x={346} y={476 - tinggiIsi} width={208} height={tinggiIsi} rx={22} fill={P.aksen} opacity={0.92} />
      <ellipse cx={450} cy={476 - tinggiIsi + gejolak} rx={104} ry={14} fill={P.aksen} />
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={570} y1={480 - 380 * f} x2={606} y2={480 - 380 * f} stroke={P.garis} strokeWidth={4} />
      ))}
      <Lb x={306} y={330} size={56} anchor="end" warna={lonjak > 0.5 ? P.sub : P.teks}>55%</Lb>
      <Lb x={646} y={170} size={40} anchor="start" warna={P.aksen}>NYARIS</Lb>
      <Lb x={646} y={240} size={62} anchor="start" warna={P.aksen}>{`${Math.round(Math.min(0.98, level) * 100)}%`}</Lb>
    </g>
  ));
};
const K5: React.FC = () => (
  <Kamera dari={LEAD(4)} akhir={KAL[4].end} serahPada={serah(4)} ty={-14}>
    <Fr k={4} dari={5} sampai={13} top={930} serahPada={W(14, 4)} varian="geserKanan"
      baris={[[{ t: 'DOPAMIN', size: 150, warna: P.aksen }],
              [{ t: 'PALING', size: 128 }, { t: 'TINGGI', size: 128 }],
              [{ t: 'BUKAN', size: 100 }, { t: 'SAAT', size: 100 }, { t: 'MENANG', size: 100 }],
              [{ t: 'TERENCANA', size: 112 }]]} />
    <Fr k={4} dari={14} sampai={17} top={930} serahPada={serah(4)} varian="susutDasar"
      baris={[[{ t: 'MELAINKAN', size: 140 }, { t: 'SAAT', size: 140 }],
              [{ t: 'HAMPIR', size: 150, wipe: true }, { t: 'MENANG', size: 150, wipe: true }]]} />
    <Gerbang dari={LEAD(4)}><KeluarSerah pada={KELUAR(4).pada} dur={KELUAR(4).dur} varian="naik"><IlusK5 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K6 — kandil acak vs gulungan mesin (BAWAH)
const IlusK6: React.FC = () => {
  const t = useT();
  const L = LEAD(5);
  const masukKiri = ramp(t, L, 0.5);
  const masukKanan = ramp(t, L + 0.1, 0.5);
  const wujud = ramp(t, W(9, 5), 1.1);
  const simbol = ['7', '◆', '★', '7', '●', '◆'];
  return svgLebar(980, 520, (
    <g>
      <g transform={`translate(${(1 - masukKiri) * -460} 0)`} opacity={masukKiri}>
        <rect x={20} y={40} width={400} height={440} rx={24} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => {
          const h = 90 + 130 * Math.abs(Math.sin(t * 2.2 + i * 1.7));
          const naik = Math.sin(t * 2.2 + i * 1.7) > 0;
          return (
            <g key={i}>
              <line x1={76 + i * 58} y1={250 - h / 2 - 26} x2={76 + i * 58} y2={250 + h / 2 + 26} stroke={naik ? P.pos : P.neg} strokeWidth={5} />
              <rect x={58 + i * 58} y={250 - h / 2} width={36} height={h} rx={6} fill={naik ? P.pos : P.neg} />
            </g>
          );
        })}
        <Lb x={220} y={520} size={42}>GRAFIK</Lb>
      </g>
      <g transform={`translate(${(1 - masukKanan) * 460} 0)`} opacity={masukKanan}>
        <rect x={480} y={40} width={400} height={440} rx={24} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
        {[0, 1, 2].map((r) => {
          const geser = (t * 260 + r * 130) % 130;
          return (
            <g key={r}>
              <rect x={530 + r * 120} y={110} width={100} height={220} rx={14} fill={P.lapis1} />
              {[0, 1, 2].map((s) => {
                const idx = Math.abs(Math.floor((t * 2 + r * 2 + s) % simbol.length));
                return (
                  <text key={s} x={580 + r * 120} y={175 + s * 82 - geser * 0} fontFamily="Jakarta" fontWeight={800}
                    fontSize={54} fill={P.aksen} textAnchor="middle" opacity={1 - wujud}>
                    {simbol[(idx + s) % simbol.length]}
                  </text>
                );
              })}
              {[0, 1].map((s) => {
                const h = 60 + 60 * Math.abs(Math.sin(t * 2.2 + r + s * 2));
                const naik = Math.sin(t * 2.2 + r + s * 2) > 0;
                return (
                  <rect key={s} x={552 + r * 120 + s * 34} y={215 - h / 2} width={26} height={h} rx={5}
                    fill={naik ? P.pos : P.neg} opacity={wujud} />
                );
              })}
            </g>
          );
        })}
        <Lb x={680} y={470} size={42}>MESIN</Lb>
      </g>
    </g>
  ));
};
const K6: React.FC = () => (
  <Kamera dari={LEAD(5)} akhir={KAL[5].end} serahPada={serah(5)} ty={16}>
    <Fr k={5} dari={0} sampai={3} top={400} serahPada={W(4, 5)} varian="susutHilang"
      baris={[[{ t: 'POLA', size: 120 }, { t: 'HADIAH', size: 120 }, { t: 'ACAK', size: 120, warna: P.aksen }]]} />
    <Fr k={5} dari={6} sampai={13} top={400} serahPada={serah(5)} varian="susutNaik"
      baris={[[{ t: 'LAYAR', size: 132 }, { t: 'GRAFIK', size: 132 }],
              [{ t: 'TERASA', size: 112 }],
              [{ t: 'SEPERTI', size: 132 }, { t: 'MESIN', size: 132 }],
              [{ t: 'TARUHAN', size: 120, warna: P.neg }]]} />
    <Gerbang dari={LEAD(5)}><KeluarSerah pada={KELUAR(5).pada} dur={KELUAR(5).dur} varian="turun"><IlusK6 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K7 — ponsel + tombol BELI berdenyut (KANAN)
const IlusK7: React.FC = () => {
  const t = useT();
  const L = LEAD(6);
  const naik = ramp(t, L, 0.55);
  const tekan = Math.max(0, Math.sin(t * 2.6)) ** 6;
  return svgSisi(520, 520, (
    <g transform={`translate(0 ${(1 - naik) * 300})`} opacity={naik}>
      <rect x={85} y={30} width={300} height={620} rx={44} fill={P.lapis2} stroke={P.garis} strokeWidth={4} />
      <rect x={105} y={86} width={260} height={190} rx={16} fill={P.lapis1} />
      <path d="M120 240 L170 190 L215 214 L270 150 L320 176 L352 128" fill="none" stroke={P.pos} strokeWidth={7} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={105} y={300 + i * 52} width={260 - i * 52} height={30} rx={9} fill={P.lapis4} />
      ))}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={235} cy={520} r={26 + i * 22 + Math.sin(t * 2.6) * 4} fill="none"
          stroke={P.aksen} strokeWidth={4} opacity={0.5 - i * 0.14} />
      ))}
      <g transform={`translate(235 ${520 + tekan * 7})`}>
        <rect x={-140} y={-46} width={280} height={92} rx={46} fill={P.aksen} />
        <Lb x={0} y={13} size={37} warna={P.aksenTeks}>BELI SEKARANG</Lb>
      </g>
      <g transform={`translate(${150 + tekan * 40} ${428 - tekan * 26}) rotate(-18) scale(0.8)`}>
        <path d="M0 0 L0 74 M0 30 L26 58 M0 40 L-24 64 M0 52 L22 84" stroke={P.teks} strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
      <Lb x={235} y={716} size={42}>satu ketuk saja</Lb>
    </g>
  ));
};
const K7: React.FC = () => (
  <Kamera dari={LEAD(6)} akhir={KAL[6].end} serahPada={serah(6)} tx={-18}>
    <Fr k={6} dari={0} sampai={3} top={430} kiri={90} lebar={400} serahPada={W(4, 6)} varian="geserKiri"
      baris={[[{ t: 'WAJAR', size: 126 }, { t: 'JIKA', size: 126 }],
              [{ t: 'PEMULA', size: 118 }, { t: 'TERJEBAK', size: 118, warna: P.neg }]]} />
    <Fr k={6} dari={11} sampai={17} top={430} kiri={90} lebar={400} serahPada={serah(6)} varian="susutJatuh"
      baris={[[{ t: 'TOMBOL', size: 118 }, { t: 'BELI', size: 118, warna: P.aksen }],
              [{ t: 'SATU', size: 104 }, { t: 'SENTUHAN', size: 104 }],
              [{ t: 'TANPA', size: 104 }, { t: 'BERPIKIR', size: 104 }]]} />
    <Gerbang dari={LEAD(6)}><KeluarSerah pada={KELUAR(6).pada} dur={KELUAR(6).dur} varian="kanan"><IlusK7 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K8 — pilar profit + mahkota fatamorgana (KIRI)
const IlusK8: React.FC = () => {
  const t = useT();
  const L = LEAD(7);
  const tumbuh = ramp(t, L + 0.2, 0.9);
  const kedip = 0.35 + 0.65 * Math.abs(Math.sin(t * 3.4));
  return svgSisi(90, 520, (
    <g>
      <rect x={150} y={640 - 470 * tumbuh} width={170} height={470 * tumbuh} rx={14} fill={P.pos} />
      <rect x={150} y={640 - 470 * tumbuh} width={170} height={470 * tumbuh} rx={14} fill="#FFFFFF" opacity={0.1 + 0.08 * Math.sin(t * 5)} />
      <line x1={70} y1={640} x2={400} y2={640} stroke={P.garis} strokeWidth={5} />
      <g opacity={kedip * tumbuh} transform={`translate(235 ${640 - 470 * tumbuh - 66})`}>
        <path d="M-78 34 L-58 -22 L-20 12 L0 -34 L20 12 L58 -22 L78 34 Z" fill={P.aksen} />
        <circle cx={-58} cy={-30} r={8} fill={P.aksen} />
        <circle cx={0} cy={-44} r={9} fill={P.aksen} />
        <circle cx={58} cy={-30} r={8} fill={P.aksen} />
      </g>
      <Lb x={235} y={716} size={44}>untung pertama</Lb>
    </g>
  ));
};
const K8: React.FC = () => (
  <Kamera dari={LEAD(7)} akhir={KAL[7].end} serahPada={serah(7)} tx={18}>
    <Fr k={7} dari={0} sampai={5} top={460} kiri={590} lebar={400} serahPada={W(6, 7)} varian="geserKanan"
      baris={[[{ t: 'POSISI', size: 118 }, { t: 'PERTAMA', size: 118 }],
              [{ t: 'KEBETULAN', size: 104 }, { t: 'UNTUNG', size: 118, warna: P.pos }, { t: 'BESAR', size: 118, warna: P.pos }]]} />
    <Fr k={7} dari={6} sampai={12} top={460} kiri={590} lebar={400} serahPada={serah(7)} varian="susutDasar"
      baris={[[{ t: 'MUNCUL', size: 118 }, { t: 'ILUSI', size: 118, warna: P.aksen }],
              [{ t: 'MENAKLUKKAN', size: 100 }, { t: 'PASAR', size: 118 }]]} />
    <Gerbang dari={LEAD(7)}><KeluarSerah pada={KELUAR(7).pada} dur={KELUAR(7).dur} varian="kiri"><IlusK8 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K9 — kurva terjun + lantai retak (BAWAH)
const IlusK9: React.FC = () => {
  const t = useT();
  const L = LEAD(8);
  const jun = ramp(t, W(8, 8), 1.0);
  const kurva = `M40 150 C 240 ${150 - 60 * ramp(t, L, 0.8)}, 380 120, 500 ${150 + jun * 300} S 800 ${430 + jun * 40}, 860 460`;
  return svgLebar(980, 520, (
    <g>
      <Gambar d={kurva} dari={L} dur={KAL[8].end - L - 0.6} warna={jun > 0.4 ? P.neg : P.pos} lebar={9} />
      <line x1={30} y1={300} x2={870} y2={300} stroke={P.garis} strokeWidth={5} />
      {jun > 0.05 && (
        <g stroke={P.neg} strokeWidth={5} fill="none" opacity={jun}>
          <path d="M470 300 l26 44 l-18 30 M500 300 l-8 58 M530 300 l22 38 l-12 34" />
        </g>
      )}
      <rect x={30} y={330} width={840} height={150} fill={P.neg} opacity={0.1 + jun * 0.14} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={430 + i * 36} y={330 + ((t * 60 + i * 47) % 130)} width={13} height={19}
          fill={P.garis} opacity={jun * 0.8} transform={`rotate(${i * 37 + t * 20} ${436 + i * 36} 340)`} />
      ))}
      <Lb x={450} y={70} size={44}>SESAAT</Lb>
      <Lb x={450} y={514} size={44} warna={P.neg}>JURANG</Lb>
    </g>
  ));
};
const K9: React.FC = () => (
  <Kamera dari={LEAD(8)} akhir={KAL[8].end} serahPada={serah(8)} ty={16}>
    <Fr k={8} dari={1} sampai={4} top={400} serahPada={W(5, 8)} varian="susutHilang"
      baris={[[{ t: 'TANPA', size: 150, warna: P.neg }, { t: 'ATURAN', size: 150 }],
              [{ t: 'UKURAN', size: 150 }, { t: 'POSISI', size: 150 }]]} />
    <Fr k={8} dari={5} sampai={14} top={400} serahPada={serah(8)} varian="susutNaik"
      baris={[[{ t: 'SATU', size: 130 }, { t: 'KEMENANGAN', size: 130 }],
              [{ t: 'UMPAN', size: 140, warna: P.neg }, { t: 'KERUGIAN', size: 140 }],
              [{ t: 'LEBIH', size: 150 }, { t: 'DALAM', size: 150 }]]} />
    <Gerbang dari={LEAD(8)}><KeluarSerah pada={KELUAR(8).pada} dur={KELUAR(8).dur} varian="turun"><IlusK9 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K10 — grid kalkulator bercahaya (TENGAH)
const IlusK10: React.FC = () => {
  const t = useT();
  const L = LEAD(9);
  const pop = ramp(t, L, 0.4);
  return svgLebar(920, 560, (
    <g transform={`translate(450 280) scale(${0.8 + 0.2 * pop}) translate(-450 -280)`} opacity={pop}>
      <rect x={230} y={60} width={440} height={440} rx={30} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={4} />
      <rect x={262} y={92} width={376} height={104} rx={16} fill={P.lapis1} />
      <Lb x={606} y={166} size={62} anchor="end" warna={P.aksen}>50 → 100</Lb>
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={262 + c * 128} y={224 + r * 88} width={104} height={68} rx={13}
          fill={P.lapis4} opacity={0.75 + 0.25 * Math.sin(t * 2.4 + (r * 3 + c) * 0.9)} />
      )))}
      <text x={700} y={330} fontFamily="Anton" fontSize={170} fill={P.aksen} opacity={0.9 + 0.1 * Math.sin(t * 2.4)}>%</text>
      <text x={120} y={330} fontFamily="Anton" fontSize={150} fill={P.teks}>=</text>
    </g>
  ));
};
const K10: React.FC = () => (
  <Kamera dari={LEAD(9)} akhir={KAL[9].end} serahPada={serah(9)}>
    <Fr k={9} dari={0} sampai={3} top={390} serahPada={serah(9)} varian="geserKiri"
      baris={[[{ t: 'LIHAT', size: 160 }, { t: 'SAJA', size: 160 }],
              [{ t: 'MATEMATIKA', size: 150, warna: P.aksen }],
              [{ t: 'SEDERHANANYA', size: 140 }]]} />
    <Gerbang dari={LEAD(9)}><KeluarSerah pada={KELUAR(9).pada} dur={KELUAR(9).dur} varian="turun"><IlusK10 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K11 — dua batang -50% vs +100% (KANAN)
const IlusK11: React.FC = () => {
  const t = useT();
  const L = LEAD(10);
  const turun = ramp(t, W(3, 10), 0.8);
  const tumpuk = ramp(t, W(10, 10), 1.1);
  const hitung = Math.round(100 * (1 - (1 - tumpuk) ** 4));
  return svgSisi(520, 520, (
    <g>
      <line x1={40} y1={560} x2={430} y2={560} stroke={P.garis} strokeWidth={5} />
      <line x1={40} y1={170} x2={430} y2={170} stroke={P.aksen} strokeWidth={4} strokeDasharray="14 10" />
      <Lb x={44} y={140} size={46} anchor="start" warna={P.aksen}>IMPAS</Lb>
      <rect x={86} y={560 - 190 * turun} width={110} height={190 * turun} fill={P.neg} />
      <Lb x={141} y={620} size={48} warna={P.neg}>-50%</Lb>
      {[0, 1, 2, 3, 4].map((i) => {
        const vis = tumpuk * 5 > i;
        return vis ? (
          <rect key={i} x={274} y={560 - 78 * (i + 1) + 6} width={110} height={70} rx={8} fill={P.aksen}
            opacity={0.75 + i * 0.06} />
        ) : null;
      })}
      <Lb x={329} y={620} size={48} warna={P.aksen}>{`+${hitung}%`}</Lb>
      <Lb x={235} y={700} size={42}>modal yang sama</Lb>
    </g>
  ));
};
const K11: React.FC = () => (
  <Kamera dari={LEAD(10)} akhir={KAL[10].end} serahPada={serah(10)} tx={-18}>
    <Fr k={10} dari={2} sampai={7} top={430} kiri={90} lebar={400} serahPada={W(8, 10)} varian="susutJatuh"
      baris={[[{ t: 'RISIKO', size: 108 }, { t: '50%', size: 116, warna: P.neg }, { t: 'MODAL', size: 108 }],
              [{ t: 'DAN', size: 100 }, { t: 'KALAH', size: 100, warna: P.neg }]]} />
    <Fr k={10} dari={9} sampai={15} top={430} kiri={90} lebar={400} serahPada={serah(10)} varian="geserKanan"
      baris={[[{ t: 'BUTUH', size: 102 }, { t: 'UNTUNG', size: 102 }, { t: '100%', size: 110, wipe: true }],
              [{ t: 'HANYA', size: 96 }, { t: 'UNTUK', size: 96 }, { t: 'IMPAS', size: 102 }]]} />
    <Gerbang dari={LEAD(10)}><KeluarSerah pada={KELUAR(10).pada} dur={KELUAR(10).dur} varian="kanan"><IlusK11 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K12 — 10 kotak percobaan + kurva saldo (KIRI)
const IlusK12: React.FC = () => {
  const t = useT();
  const L = LEAD(11);
  const hasil = [-1, -1, 2, -1, 2, -1, -1, 2, -1, 2];
  let kumul = 0;
  const titik: string[] = ['M60 560'];
  hasil.forEach((h, i) => {
    kumul += h;
    titik.push(`L${104 + i * 34} ${560 - kumul * 26}`);
  });
  return svgSisi(90, 520, (
    <g>
      {hasil.map((h, i) => {
        const masuk = ramp(t, L + 0.25 + i * 0.22, 0.3);
        const x = 38 + (i % 5) * 80;
        const y = 90 + Math.floor(i / 5) * 118;
        return (
          <g key={i} opacity={masuk} transform={`translate(0 ${(1 - masuk) * 26})`}>
            <rect x={x} y={y} width={72} height={92} rx={11} fill={h > 0 ? P.pos : P.neg} />
            <Lb x={x + 36} y={y + 58} size={29} warna={h > 0 ? '#052E1F' : '#3D0A16'}>{h > 0 ? '+2%' : '-1%'}</Lb>
          </g>
        );
      })}
      <Gambar d={titik.join(' ')} dari={L + 0.5} dur={2.4} warna={P.pos} lebar={7} />
      <Lb x={378} y={560 - 2 * 26 - 30} size={48} warna={P.pos}>+2%</Lb>
      <Lb x={235} y={700} size={42}>10 percobaan</Lb>
    </g>
  ));
};
const K12: React.FC = () => (
  <Kamera dari={LEAD(11)} akhir={KAL[11].end} serahPada={serah(11)} tx={18}>
    <Fr k={11} dari={2} sampai={9} top={460} kiri={590} lebar={400} serahPada={W(10, 11)} varian="susutDasar"
      baris={[[{ t: 'RISIKO', size: 112 }, { t: 'DIKUNCI', size: 112 }, { t: '1%', size: 120, warna: P.pos }],
              [{ t: 'TARGET', size: 112 }, { t: '2%', size: 120, warna: P.pos }]]} />
    <Fr k={11} dari={11} sampai={16} top={460} kiri={590} lebar={400} serahPada={serah(11)} varian="susutHilang"
      baris={[[{ t: 'CUKUP', size: 112 }, { t: 'BENAR', size: 112 }, { t: '40%', size: 120 }],
              [{ t: 'UNTUK', size: 104 }, { t: 'BERTUMBUH', size: 94, wipe: true }]]} />
    <Gerbang dari={LEAD(11)}><KeluarSerah pada={KELUAR(11).pada} dur={KELUAR(11).dur} varian="kiri"><IlusK12 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K13 — garis waktu sebelum/sesudah klik (BAWAH)
const IlusK13: React.FC = () => {
  const t = useT();
  const L = LEAD(12);
  const bentang = ramp(t, L, 0.7);
  const paket = ((t - L - 0.6) % 2.6) / 2.6;
  return svgLebar(980, 520, (
    <g>
      <rect x={40} y={210} width={380 * bentang} height={110} rx={18} fill={P.lapis3} />
      <rect x={480} y={210} width={380 * bentang} height={110} rx={18} fill={P.lapis2} />
      <Lb x={230} y={278} size={48}>SEBELUM KLIK</Lb>
      <Lb x={670} y={278} size={48} warna={P.sub}>SESUDAH KLIK</Lb>
      <circle cx={450} cy={265} r={44} fill={P.aksen} />
      <path d="M436 265 h28 M452 251 l14 14 -14 14" stroke={P.aksenTeks} strokeWidth={7} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => {
        const nyala = ramp(t, W(6 + i * 2, 12) || L + 0.8 + i * 0.5, 0.3);
        return (
          <g key={i} transform={`translate(${110 + i * 120} 400)`} opacity={0.35 + 0.65 * nyala}>
            <rect x={-26} y={-6} width={52} height={44} rx={9} fill={nyala > 0.5 ? P.pos : P.lapis4} />
            <path d="M-14 -6 v-12 a14 14 0 0 1 28 0 v12" fill="none" stroke={nyala > 0.5 ? P.pos : P.garis} strokeWidth={7} />
          </g>
        );
      })}
      <circle cx={70 + paket * 760} cy={265} r={13} fill={P.teks} opacity={paket > 0 && paket < 1 ? 0.9 : 0} />
      <Lb x={450} y={120} size={44}>yang ditentukan dulu</Lb>
    </g>
  ));
};
const K13: React.FC = () => (
  <Kamera dari={LEAD(12)} akhir={KAL[12].end} serahPada={serah(12)} ty={16}>
    <Fr k={12} dari={1} sampai={3} top={400} serahPada={W(4, 12)} varian="susutNaik"
      baris={[[{ t: 'BERJUDI', size: 150, warna: P.neg }, { t: 'VS', size: 110 }],
              [{ t: 'BERTRANSAKSI', size: 140, warna: P.pos }]]} />
    <Fr k={12} dari={6} sampai={12} top={400} serahPada={serah(12)} varian="geserKiri"
      baris={[[{ t: 'APA', size: 132 }, { t: 'YANG', size: 132 }],
              [{ t: 'DITENTUKAN', size: 124 }],
              [{ t: 'SEBELUM', size: 116 }, { t: 'MENEKAN', size: 116 }],
              [{ t: 'TOMBOL', size: 124 }]]} />
    <Gerbang dari={LEAD(12)}><KeluarSerah pada={KELUAR(12).pada} dur={KELUAR(12).dur} varian="turun"><IlusK13 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K14 — grafik jatuh + panah harapan (ATAS)
const IlusK14: React.FC = () => {
  const t = useT();
  const L = LEAD(13);
  const jatuh = ramp(t, L, 0.5);
  return svgLebar(300, 560, (
    <g transform={`translate(0 ${(1 - jatuh) * -200})`} opacity={jatuh}>
      <rect x={190} y={70} width={520} height={400} rx={26} fill="#2A1218" stroke={P.neg} strokeWidth={3} />
      <Gambar d="M230 150 C 330 190, 420 260, 500 330 S 640 420, 672 436" dari={L + 0.2} dur={1.6} warna={P.neg} lebar={9} />
      <g transform={`translate(560 190) rotate(${Math.sin(t * 9) * 5})`}>
        <path d="M0 90 V-60 M-32 -28 L0 -62 L32 -28" fill="none" stroke={P.aksen} strokeWidth={11} strokeLinecap="round" />
      </g>
      <Lb x={450} y={530} size={46} warna={P.neg}>EMOSI</Lb>
      <g transform={`rotate(${-14 + Math.sin(t * 1.8) * 1.6} 450 60)`}>
        <rect x={240} y={36} width={420} height={16} rx={8} fill={P.garisRedup} />
      </g>
    </g>
  ));
};
const K14: React.FC = () => (
  <Kamera dari={LEAD(13)} akhir={KAL[13].end} serahPada={serah(13)} ty={-14}>
    <Fr k={13} dari={0} sampai={4} top={1020} serahPada={W(5, 13)} varian="susutJatuh"
      baris={[[{ t: 'PENJUDI', size: 150, warna: P.neg }, { t: 'MASUK', size: 150 }],
              [{ t: 'KARENA', size: 128 }, { t: 'DORONGAN', size: 128 }],
              [{ t: 'EMOSI', size: 140, warna: P.neg }]]} />
    <Fr k={13} dari={5} sampai={9} top={1020} serahPada={serah(13)} varian="geserKanan"
      baris={[[{ t: 'LALU', size: 150 }, { t: 'BERDOA', size: 150 }],
              [{ t: 'HARGA', size: 140 }, { t: 'BERBALIK', size: 140 }],
              [{ t: 'ARAH', size: 140 }]]} />
    <Gerbang dari={LEAD(13)}><KeluarSerah pada={KELUAR(13).pada} dur={KELUAR(13).dur} varian="naik"><IlusK14 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K15 — mesin alur tiga tahap (KANAN)
const IlusK15: React.FC = () => {
  const t = useT();
  const L = LEAD(14);
  const rakit = (i: number) => ramp(t, L + i * 0.5, 0.45);
  return svgSisi(520, 520, (
    <g>
      <g opacity={rakit(0)}>
        <path d="M235 60 l110 34 v110 c0 92 -52 152 -110 182 c-58 -30 -110 -90 -110 -182 v-110 z" fill={P.lapis3} stroke={P.pos} strokeWidth={6} />
        <path d="M180 215 l38 38 l74 -84" fill="none" stroke={P.pos} strokeWidth={11} strokeLinecap="round" />
        <Lb x={235} y={452} size={42}>batas rugi</Lb>
      </g>
      <g opacity={rakit(1)}>
        <rect x={90} y={486} width={290} height={96} rx={16} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={3} />
        <Lb x={235} y={548} size={44} warna={P.neg}>biaya -1%</Lb>
      </g>
      <g opacity={rakit(2)}>
        <Gambar d="M70 700 C 170 690, 240 660, 300 620 S 390 566, 410 540" dari={L + 1.1} dur={1.6} warna={P.pos} lebar={8} />
      </g>
      {[0, 1, 2, 3].map((i) => {
        const f = ((t * 0.4 + i / 4) % 1);
        const x = 90 + f * 290;
        const y = 636 - Math.max(0, f - 0.45) * 190;
        return <rect key={i} x={x} y={y} width={30} height={22} rx={6} fill={P.aksen} opacity={rakit(2)} />;
      })}
    </g>
  ));
};
const K15: React.FC = () => (
  <Kamera dari={LEAD(14)} akhir={KAL[14].end} serahPada={serah(14)} tx={-18}>
    <Fr k={14} dari={2} sampai={5} top={430} kiri={90} lebar={400} serahPada={W(6, 14)} varian="susutDasar"
      baris={[[{ t: 'HITUNG', size: 118 }, { t: 'BATAS', size: 118 }, { t: 'RUGI', size: 118, warna: P.pos }, { t: 'DULU', size: 118 }]]} />
    <Fr k={14} dari={7} sampai={10} top={430} kiri={90} lebar={400} serahPada={W(11, 14)} varian="susutHilang"
      baris={[[{ t: 'RUGI', size: 118 }, { t: 'KECIL', size: 118 }],
              [{ t: 'SEBAGAI', size: 110 }, { t: 'BIAYA', size: 110 }]]} />
    <Fr k={14} dari={12} sampai={14} top={430} kiri={90} lebar={400} serahPada={serah(14)} varian="susutNaik"
      baris={[[{ t: 'BIARKAN', size: 112 }, { t: 'PROBABILITAS', size: 96, warna: P.pos }],
              [{ t: 'BEKERJA', size: 112, warna: P.pos }]]} />
    <Gerbang dari={LEAD(14)}><KeluarSerah pada={KELUAR(14).pada} dur={KELUAR(14).dur} varian="kanan"><IlusK15 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K16 — cermin netral dua gelombang (TENGAH)
const IlusK16: React.FC = () => {
  const t = useT();
  const L = LEAD(15);
  const belah = ramp(t, L, 0.6);
  const buat = (mulaiX: number, kacau: boolean, warna: string) => {
    const pts: string[] = [];
    for (let x = 0; x <= 330; x += 11) {
      const y = kacau
        ? 280 + Math.sin(x * 0.09 + t * 7) * 62 + Math.sin(x * 0.031 + t * 11) * 30
        : 280 + Math.sin(x * 0.045 + t * 3.2) * 34;
      pts.push(`${x === 0 ? 'M' : 'L'}${mulaiX + x} ${y}`);
    }
    return <path d={pts.join(' ')} fill="none" stroke={warna} strokeWidth={7} strokeLinecap="round" />;
  };
  return svgLebar(920, 560, (
    <g>
      <rect x={70} y={90} width={330} height={380} rx={20} fill={P.lapis2} />
      <rect x={500} y={90} width={330} height={380} rx={20} fill={P.lapis2} />
      {buat(85, true, P.neg)}
      {buat(515, false, P.pos)}
      <rect x={436} y={40} width={28} height={480} rx={12} fill={P.lapis4} stroke={P.garis} strokeWidth={3}
        transform={`scale(1 ${belah})`} style={{ transformOrigin: '450px 40px' }} />
      <Lb x={235} y={530} size={42}>kacau</Lb>
      <Lb x={665} y={530} size={42}>teratur</Lb>
    </g>
  ));
};
const K16: React.FC = () => (
  <Kamera dari={LEAD(15)} akhir={KAL[15].end} serahPada={serah(15)}>
    <Fr k={15} dari={0} sampai={3} top={390} serahPada={W(4, 15)} varian="geserKiri"
      baris={[[{ t: 'PASAR', size: 140 }, { t: 'HANYALAH', size: 140 }],
              [{ t: 'CERMIN', size: 150, warna: P.aksen }, { t: 'NETRAL', size: 150 }]]} />
    <Fr k={15} dari={5} sampai={7} top={390} serahPada={serah(15)} varian="susutJatuh"
      baris={[[{ t: 'MEMANTULKAN', size: 150 }],
              [{ t: 'KUALITAS', size: 140 }],
              [{ t: 'KEPUTUSANMU', size: 130 }]]} />
    <Gerbang dari={LEAD(15)}><KeluarSerah pada={KELUAR(15).pada} dur={KELUAR(15).dur} varian="turun"><IlusK16 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K17 — dua jalur sebab-akibat (KIRI)
const IlusK17: React.FC = () => {
  const t = useT();
  const L = LEAD(16);
  const coret = ramp(t, W(5, 16), 0.45);
  const nyala = ramp(t, W(8, 16), 0.5);
  const alir = ((t * 130) % 330);
  return svgSisi(90, 520, (
    <g>
      <rect x={35} y={90} width={400} height={150} rx={20} fill={P.lapis2} />
      <Lb x={235} y={152} size={44}>PASAR → PENJUDI</Lb>
      <Lb x={235} y={206} size={40} warna={P.sub}>klaim yang keliru</Lb>
      <line x1={55} y1={225} x2={55 + 360 * coret} y2={105} stroke={P.neg} strokeWidth={10} strokeLinecap="round" />
      <rect x={35} y={330} width={400} height={190} rx={20} fill={P.lapis3} stroke={nyala > 0.4 ? P.aksen : P.garisRedup} strokeWidth={4} />
      <Lb x={235} y={396} size={44} warna={P.aksen}>TANPA ATURAN</Lb>
      <Lb x={235} y={452} size={44}>→ MEJA TARUHAN</Lb>
      <circle cx={70 + alir} cy={492} r={11} fill={P.teks} opacity={nyala} />
      <Lb x={235} y={600} size={42}>perilaku yang mengubahnya</Lb>
    </g>
  ));
};
const K17: React.FC = () => (
  <Kamera dari={LEAD(16)} akhir={KAL[16].end} serahPada={serah(16)} tx={18}>
    <Fr k={16} dari={0} sampai={6} top={460} kiri={590} lebar={400} serahPada={W(7, 16)} varian="geserKanan"
      baris={[[{ t: 'PASAR', size: 112 }, { t: 'TIDAK', size: 112, warna: P.neg }, { t: 'MENGUBAH', size: 112 }],
              [{ t: 'TRADER', size: 112 }, { t: 'MENJADI', size: 104 }, { t: 'PENJUDI', size: 112 }]]} />
    <Fr k={16} dari={7} sampai={15} top={460} kiri={590} lebar={400} serahPada={serah(16)} varian="susutDasar"
      baris={[[{ t: 'PERILAKUMU', size: 84 }, { t: 'TANPA', size: 96, wipe: true }, { t: 'ATURAN', size: 96, wipe: true }],
              [{ t: 'YANG', size: 84 }, { t: 'MENGUBAHNYA', size: 76 }]]} />
    <Gerbang dari={LEAD(16)}><KeluarSerah pada={KELUAR(16).pada} dur={KELUAR(16).dur} varian="kiri"><IlusK17 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K18 — kartu daftar periksa + gembok (BAWAH)
const IlusK18: React.FC = () => {
  const t = useT();
  const L = LEAD(17);
  const naik = ramp(t, L, 0.5);
  const centang = ramp(t, W(8, 17), 0.4);
  const kunci = ramp(t, W(10, 17), 0.4);
  return svgLebar(980, 520, (
    <g transform={`translate(0 ${(1 - naik) * 160})`} opacity={naik}>
      <rect x={190} y={50} width={520} height={400} rx={26} fill={P.lapis2} stroke={P.garisRedup} strokeWidth={3} />
      <Lb x={450} y={126} size={46}>RENCANA TRANSAKSI</Lb>
      {[0, 1].map((i) => (
        <g key={i} opacity={0.55}>
          <rect x={240} y={170 + i * 66} width={46} height={46} rx={9} fill="none" stroke={P.garis} strokeWidth={5} />
          <rect x={310} y={182 + i * 66} width={280 - i * 60} height={24} rx={10} fill={P.lapis4} />
        </g>
      ))}
      <rect x={240} y={302} width={46} height={46} rx={9} fill="none" stroke={P.pos} strokeWidth={5} />
      <path d="M250 325 l10 10 l20 -22" fill="none" stroke={P.pos} strokeWidth={7} strokeLinecap="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - centang} />
      <Lb x={310} y={338} size={44} anchor="start">BATAS RUGI TERTULIS</Lb>
      <g transform={`translate(620 330)`}>
        <circle r={34 + Math.sin(t * 3) * 4} fill="none" stroke={P.aksen} strokeWidth={4} opacity={kunci * 0.8} />
        <rect x={-27} y={-8} width={54} height={46} rx={9} fill={P.aksen} opacity={kunci} />
        <path d="M-15 -8 v-13 a15 15 0 0 1 30 0 v13" fill="none" stroke={P.aksen} strokeWidth={7} opacity={kunci} />
      </g>
    </g>
  ));
};
const K18: React.FC = () => (
  <Kamera dari={LEAD(17)} akhir={KAL[17].end} serahPada={serah(17)} ty={16}>
    <Fr k={17} dari={0} sampai={4} top={400} serahPada={W(5, 17)} varian="susutHilang"
      baris={[[{ t: 'SEBELUM', size: 150 }],
              [{ t: 'MENYALAHKAN', size: 140 }],
              [{ t: 'HARGA', size: 128 }, { t: 'YANG', size: 128 }, { t: 'LIAR', size: 128, warna: P.neg }]]} />
    <Fr k={17} dari={5} sampai={13} top={400} serahPada={serah(17)} varian="susutNaik"
      baris={[[{ t: 'PERIKSA', size: 132 }, { t: 'BATAS', size: 132 }],
              [{ t: 'RUGIMU', size: 120, warna: P.pos }],
              [{ t: 'SEBELUM', size: 132 }, { t: 'BUKA', size: 132 }],
              [{ t: 'POSISI', size: 120 }]]} />
    <Gerbang dari={LEAD(17)}><KeluarSerah pada={KELUAR(17).pada} dur={KELUAR(17).dur} varian="turun"><IlusK18 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K19 — timbangan perisai vs kompas (KANAN)
const IlusK19: React.FC = () => {
  const t = useT();
  const L = LEAD(18);
  const turun = ramp(t, L, 0.5);
  const ayun = Math.sin((t - L) * 2.2) * 3.2 * Math.exp(-(t - L) * 0.25) + Math.sin(t * 1.4) * 0.7;
  return svgSisi(520, 520, (
    <g transform={`translate(0 ${(1 - turun) * -160})`} opacity={turun}>
      <g transform={`rotate(${ayun - 7} 235 190)`}>
        <rect x={45} y={176} width={380} height={17} rx={8} fill={P.garis} />
        <path d="M90 193 l-34 92 h68 z" fill={P.lapis4} />
        <path d="M380 193 l-34 92 h68 z" fill={P.lapis4} />
        <ellipse cx={90} cy={292} rx={58} ry={15} fill={P.lapis3} />
        <ellipse cx={380} cy={292} rx={58} ry={15} fill={P.lapis3} />
      </g>
      <rect x={218} y={120} width={34} height={330} rx={10} fill={P.garis} />
      <path d="M235 450 l-52 66 h104 z" fill={P.lapis4} />
      <g transform="translate(90 218)">
        <path d="M0 -34 l30 10 v28 c0 26 -14 42 -30 52 c-16 -10 -30 -26 -30 -52 v-28 z" fill={P.pos} />
      </g>
      <g transform="translate(380 218)">
        <circle r={34} fill={P.lapis3} stroke={P.aksen} strokeWidth={5} />
        <g transform={`rotate(${t * 130})`}>
          <path d="M0 -26 L7 0 L0 26 L-7 0 Z" fill={P.aksen} />
        </g>
      </g>
      <Lb x={90} y={360} size={40}>BERTAHAN</Lb>
      <Lb x={380} y={360} size={40}>MENEBAK</Lb>
    </g>
  ));
};
const K19: React.FC = () => (
  <Kamera dari={LEAD(18)} akhir={KAL[18].end} serahPada={serah(18)} tx={-18}>
    <Fr k={18} dari={5} sampai={9} top={430} kiri={90} lebar={400} serahPada={W(10, 18)} varian="geserKiri"
      baris={[[{ t: 'BERTAHAN', size: 104, warna: P.pos }, { t: 'HIDUP', size: 110, warna: P.pos }],
              [{ t: 'JAUH', size: 110 }, { t: 'LEBIH', size: 110 }, { t: 'PENTING', size: 110 }]]} />
    <Fr k={18} dari={10} sampai={12} top={430} kiri={90} lebar={400} serahPada={serah(18)} varian="susutJatuh"
      baris={[[{ t: 'DARIPADA', size: 112 }, { t: 'SEKADAR', size: 112 }],
              [{ t: 'MENEBAK', size: 118 }, { t: 'ARAH', size: 118 }]]} />
    <Gerbang dari={LEAD(18)}><KeluarSerah pada={KELUAR(18).pada} dur={KELUAR(18).dur} varian="kanan"><IlusK19 /></KeluarSerah></Gerbang>
  </Kamera>
);

// ============================ K20 — kartu pengingat + lonceng (TENGAH)
const IlusK20: React.FC = () => {
  const t = useT();
  const L = LEAD(19);
  const besar = ramp(t, L, 0.55);
  const pita = ramp(t, W(0, 19), 0.5);
  const ayunLonceng = Math.sin((t - W(10, 19)) * 6) * 14 * Math.exp(-(Math.max(0, t - W(10, 19))) * 1.4) * ramp(t, W(10, 19), 0.1);
  return svgLebar(920, 560, (
    <g transform={`translate(450 290) scale(${0.82 + 0.18 * besar}) translate(-450 -290)`} opacity={besar}>
      <rect x={210} y={80} width={480} height={400} rx={28} fill={P.lapis2} stroke={P.aksen} strokeWidth={4} />
      <g transform={`translate(300 ${60 + (1 - pita) * -160})`} opacity={pita}>
        <path d="M0 0 h52 v120 l-26 -22 l-26 22 z" fill={P.neg} />
      </g>
      <g transform={`translate(450 215) rotate(${ayunLonceng})`}>
        <path d="M0 -58 c34 0 52 26 52 58 l10 30 h-124 l10 -30 c0 -32 18 -58 52 -58 z" fill={P.aksen} />
        <circle cy={48} r={13} fill={P.aksen} />
      </g>
      <g transform="translate(450 408)">
        <path d="M-120 26 h240 M-120 26 v-40 M120 26 v-40" stroke={P.garisRedup} strokeWidth={5} />
        {[-80, -40, 0, 40, 80].map((x, i) => (
          <rect key={i} x={x - 13} y={-58 + (i % 2) * 16} width={26} height={40} rx={6} fill={P.garisRedup} />
        ))}
      </g>
    </g>
  ));
};
const K20: React.FC = () => (
  <Kamera dari={LEAD(19)} akhir={DURASI_JUDI + 0.4} tx={0} ty={0}>
    <Fr k={19} dari={0} sampai={4} top={390} serahPada={W(9, 19)} varian="geserKanan"
      baris={[[{ t: 'SIMPAN', size: 120, warna: P.aksen }, { t: 'VIDEO', size: 120 }, { t: 'INI', size: 120 }],
              [{ t: 'SEBAGAI', size: 115 }, { t: 'PENGINGAT', size: 115 }]]} />
    <Fr k={19} dari={9} sampai={20} top={390}
      baris={[[{ t: 'IKUTI', size: 138, wipe: true }, { t: 'AKUN', size: 138, wipe: true }, { t: 'INI', size: 138, wipe: true }],
              [{ t: 'BERPIJAK', size: 150 }, { t: 'PADA', size: 150 }],
              [{ t: 'HITUNGAN', size: 140, warna: P.aksen }]]} />
    <Gerbang dari={LEAD(19)}><IlusK20 /></Gerbang>
  </Kamera>
);

// ===================== SFX (terikat pada SETIAP gerak) =================
// Penawar S2 (gerbang 23): rangkaian beruntun memakai alternasi sampel +
// tangga volume menurun; kompensasi offset AAC diukur terpisah (gerbang 22)
// dan TIDAK mengubah daftar ini (offset seragam diukur pada berkas final).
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
    if (k > 0) add(KAL[k].start, 'geser-kertas.wav', 0.16);
  }
  // K1: pop pembuka + turun saat garis putus
  add(W(7, 0), 'turun.wav', 0.55);
  // K2: koin keluar (tangga volume menurun) + turun saldo habis
  [0.3, 1.6, 2.9, 4.2].forEach((d, i) => add(LEAD(1) + d, 'koin.wav', +(0.3 - i * 0.04).toFixed(3)));
  add(WE(19, 1), 'turun.wav', 0.5);
  // K3: pop stagger plakat (volume menurun) + klik stempel
  [0, 1, 2].forEach((i) => add(LEAD(2) + i * 0.28, 'pop.wav', +(0.4 - i * 0.07).toFixed(3)));
  add(W(8, 2), 'klik.wav', 0.5);
  // K4: klik bergantian ticker (alternasi + tangga) + ding rem
  ticks(LEAD(3) + 0.3, WE(13, 3) - 0.5, 0.42, 0.16);
  add(WE(13, 3), 'ding.wav', 0.45);
  // K5: naik isi tabung + ding lonjakan
  add(LEAD(4) + 0.3, 'naik.wav', 0.35);
  add(W(16, 4), 'ding.wav', 0.55);
  // K6: tik-koin gulungan + pop wujud
  ticks(LEAD(5) + 0.3, WE(9, 5), 0.5, 0.15);
  add(W(9, 5), 'pop.wav', 0.4);
  // K7: pop ponsel + klik tombol berdenyut (jarak tak seragam)
  [0, 1.21, 2.42].forEach((d) => add(W(11, 6) + d * 0.4, 'klik.wav', 0.32));
  // K8: koin pilar + naik mahkota
  add(LEAD(7) + 0.4, 'koin.wav', 0.35); add(W(4, 7), 'naik.wav', 0.35);
  // K9: turun terjun + geser-kertas retak
  add(W(8, 8), 'turun.wav', 0.55); add(W(9, 8), 'geser-kertas.wav', 0.3);
  // K10: ding grid
  add(LEAD(9), 'ding.wav', 0.4);
  // K11: turun batang + tik tumpukan + ding impas
  add(W(3, 10), 'turun.wav', 0.5);
  ticks(W(10, 10), WE(12, 10), 0.4, 0.18);
  add(WE(12, 10), 'ding.wav', 0.5);
  // K12: klik stagger kotak (tangga) + naik kurva + ding
  [0, 1, 2, 3, 4].forEach((i) => add(LEAD(11) + 0.25 + i * 0.44, i % 2 ? 'klik.wav' : 'tik-koin.wav', +(0.3 - i * 0.03).toFixed(3)));
  add(WE(15, 11), 'ding.wav', 0.45);
  // K13: pop garis waktu + klik gembok bertahap
  [0, 1, 2].forEach((i) => add(LEAD(12) + 0.8 + i * 0.5, 'klik.wav', +(0.36 - i * 0.05).toFixed(3)));
  // K14: turun grafik jatuh
  add(LEAD(13) + 0.3, 'turun.wav', 0.5);
  // K15: klik modul + koin chip + naik kurva
  [0, 1, 2].forEach((i) => add(LEAD(14) + i * 0.5, 'klik.wav', 0.3));
  add(W(13, 14), 'naik.wav', 0.35);
  // K16: ding cermin
  add(LEAD(15) + 0.2, 'ding.wav', 0.35);
  // K17: geser-kertas coretan + ding jalur benar
  add(W(5, 16), 'geser-kertas.wav', 0.4); add(W(8, 16), 'ding.wav', 0.45);
  // K18: pop kartu + klik gembok
  add(LEAD(17), 'pop.wav', 0.35); add(W(10, 17), 'klik.wav', 0.5);
  // K19: ding timbangan + geser-kertas
  add(LEAD(18) + 0.4, 'ding.wav', 0.35); add(W(5, 18), 'geser-kertas.wav', 0.25);
  // K20: klik simpan + lonceng ikuti
  add(W(0, 19), 'klik.wav', 0.45);
  add(W(10, 19), 'lonceng.wav', 0.6);
  return c;
})();

// ===================== KOMPOSISI UTAMA ================================
const VideoJudi: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const durMusik = Math.ceil(DURASI_JUDI) + 2;
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <LatarAmbienHidup mode="gelap" periode={18} />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 /><K9 /><K10 />
      <K11 /><K12 /><K13 /><K14 /><K15 /><K16 /><K17 /><K18 /><K19 /><K20 />
      <BrandingAtas mode="gelap" />
      <BatangProgres selesaiPada={KAL[19].start} rentangGelap={{ dari: 0, sampai: DURASI_JUDI + 1 }} />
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
      <Audio src={staticFile('narasi-judi.wav')} />
    </AbsoluteFill>
  );
};
export default VideoJudi;

export const JUDI_FRAMES = Math.ceil((DURASI_JUDI + 0.5) * FPS);
export { VideoJudi };
