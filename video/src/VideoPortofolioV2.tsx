// VideoPortofolioV2 — video #11 v2 "Semakin Sering Kamu Melihat Portofoliomu,
// Semakin Buruk Keputusanmu" (Format 2 Kinetik, tema TERANG).
// Bangun ulang di bawah amendemen aturan 2026-12-08:
// - MODEL TEKS FRASA: satu frame hanya memuat satu kelompok frasa; bangun
//   kumulatif per kata hanya DI DALAM kelompok; frasa sebelumnya keluar
//   (rotasi enam gerak di semua serah terima) sebelum frasa berikutnya masuk.
// - DOMINASI ILUSTRASI: ilustrasi tebal berisi, bobot visualnya melampaui
//   blok teks pada frame mapan.
// - RITME NAPAS: durSerah 0,7 dtk in-out; frasa mapan ditahan pada jeda
//   klausanya (serah terima jatuh pada awal kata frasa berikutnya).
// - Retensi tingkat frasa di 6 batas kalimat (frasa terakhir kalimat
//   sebelumnya menyusut 0,42 di pita atas, keluar saat frasa kedua kalimat
//   penerima masuk).
// Ilustrasi per TAHAP kalimat (posisi berotasi), kamera berdiri per kalimat.
import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, staticFile,
} from 'remotion';
import propsData from './propsPortofolioV2.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokFrasa, BrandingAtas, FPS, Kata, KeluarSerah,
  Sfx, palet, ramp, useT,
} from './kit';
import type { VarianSerah } from './kit';

type Kalimat = { start: number; end: number; words: { w: string; s: number; e: number }[] };
const KAL = (propsData as { sentences: Kalimat[] }).sentences;
export const DURASI_PORTOFOLIO_V2 = (propsData as { durasi: number }).durasi;

const W = (i: number, k: number) => KAL[k].words[i].s;
const WE = (i: number, k: number) => KAL[k].words[i].e;
const AKHIR = (k: number) => (k + 1 < KAL.length ? KAL[k + 1].start : DURASI_PORTOFOLIO_V2 + 0.45);
const serah = (k: number) => (k + 1 < KAL.length ? KAL[k + 1].start : DURASI_PORTOFOLIO_V2 + 0.45);
const LEAD = (k: number) => Math.max(0.05, KAL[k].start - 0.18);
const P = palet('terang');
const SERAH_DUR = 0.7;

// SVG lebar penuh zona aman (900 px) pada top tertentu.
const svgLebar = (top: number, height: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={900} height={height} viewBox={`0 0 900 ${height}`}
    style={{ position: 'absolute', left: 90, top, overflow: 'visible' }}>{isi}</svg>
);
// SVG sisi BESAR (470x820) untuk posisi kanan/kiri: massa ilustrasi dominan.
const svgSisi = (left: number, top: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={470} height={820} viewBox={`0 0 470 820`}
    style={{ position: 'absolute', left, top, overflow: 'visible' }}>{isi}</svg>
);
/** Figur orang sederhana (kepala + badan), terisi penuh. */
const Orang: React.FC<{ x: number; y: number; warna: string; pada: number; skala?: number }> =
  ({ x, y, warna, pada, skala = 1 }) => {
    const t = useT();
    const m = ramp(t, pada, 0.35);
    return (
      <g opacity={m} transform={`translate(${x} ${y + (1 - m) * 16}) scale(${skala})`}>
        <circle cx={0} cy={-26} r={13} fill={warna} />
        <path d="M-14 26 v-24 a14 12 0 0 1 28 0 v24 Z" fill={warna} />
      </g>
    );
  };
/** Kotak terisi yang tumbuh masuk pada `pada`. */
const Kotak: React.FC<{
  x: number; y: number; w: number; h: number; pada: number; isi: string; garis?: string; r?: number;
}> = ({ x, y, w, h, pada, isi, garis, r = 10 }) => {
  const t = useT();
  const m = ramp(t, pada, 0.32);
  if (m <= 0) return null;
  return (
    <rect x={x} y={y + (1 - m) * 14} width={w} height={h} rx={r} fill={isi}
      stroke={garis} strokeWidth={garis ? 5 : 0} opacity={m} />
  );
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

const Latar: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(120% 90% at 50% 0%, #FFFFFF 0%, ${P.bg} 55%, ${P.lapis3} 130%)`,
    }}
  >
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.55 }} />
  </AbsoluteFill>
);

/** LAPISAN KAMERA BERDIRI: push-in terukur kontinu + geser lambat
 * bereasing mengikuti penempatan ilustrasi; hadir pada setiap kalimat. */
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

// ===================== K1 — yang jarang membuka justru menang (bawah)
// Dua ponsel: kiri kecil grafik merah bergerigi (si rajin), kanan RAKSASA
// grafik hijau tenang + medali emas (si jarang). Massa kanan mendominasi.
const IlusK1: React.FC = () => {
  const t = useT();
  return svgLebar(985, 520, (
    <>
      {/* ponsel kecil si rajin: grafik merah bergerigi */}
      <g opacity={ramp(t, LEAD(0), 0.4)} transform={`translate(0 ${(1 - ramp(t, LEAD(0), 0.45)) * 26})`}>
        <rect x={110} y={90} width={215} height={390} rx={28} fill={P.kartu} stroke={P.teks} strokeWidth={8} />
        <rect x={128} y={140} width={179} height={250} rx={12} fill={P.lapis1} />
        <Gambar d="M128 200 L165 175 L195 235 L228 190 L258 260 L285 215 L307 285" dari={W(0, 0)} dur={0.8} warna={P.neg} lebar={9} />
        <circle cx={217} cy={440} r={13} fill={P.sub} />
      </g>
      {/* ponsel RAKSASA si jarang: grafik hijau tenang naik */}
      <g opacity={ramp(t, W(4, 0), 0.4)} transform={`translate(0 ${(1 - ramp(t, W(4, 0), 0.45)) * 34})`}>
        <rect x={420} y={10} width={330} height={500} rx={36} fill={P.kartu} stroke={P.teks} strokeWidth={9} />
        <rect x={442} y={64} width={286} height={330} rx={16} fill={P.lapis1} />
        <path d="M442 330 C 510 318, 545 285, 600 278 S 690 240, 728 232 L728 394 L442 394 Z"
          fill={P.pos} opacity={0.25 * ramp(t, W(8, 0), 0.4)} />
        <Gambar d="M442 330 C 510 318, 545 285, 600 278 S 690 240, 728 232" dari={W(8, 0)} dur={0.9} warna={P.pos} lebar={11} />
        <circle cx={585} cy={452} r={17} fill={P.sub} />
        <rect x={543} y={26} width={84} height={16} rx={8} fill={P.lapis4} />
      </g>
      {/* medali emas besar di sudut ponsel raksasa */}
      <g opacity={ramp(t, W(10, 0), 0.3)} transform={`translate(772 84) scale(${0.6 + 0.4 * ramp(t, W(10, 0), 0.35)})`}>
        <circle r={62} fill={P.aksen} />
        <circle r={46} fill="none" stroke={P.aksenTeks} strokeWidth={6} />
        <path d="M-20 0 l14 14 l28 -30" stroke={P.aksenTeks} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ));
};
const K1: React.FC = () => (
  <Kamera dari={KAL[0].start} akhir={AKHIR(0)} serahPada={serah(0)} ty={-14}>
    <BlokFrasa topAktif={400} masukPada={W(0, 0)} selesaiPada={WE(3, 0)} serahPada={W(4, 0)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 0)} size={84}>Investor</Kata>
        <Kata at={W(1, 0)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(2, 0)} size={84}>paling</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 0)} size={130} color={P.aksen}>JARANG</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(4, 0)} selesaiPada={WE(7, 0)} serahPada={W(8, 0)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(4, 0)} size={92}>membuka</Kata>
        <Kata at={W(5, 0)} size={110} color={P.aksen}>APLIKASI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 0)} size={76}>investasinya</Kata>
        <Kata at={W(7, 0)} size={76}>sering</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(8, 0)} selesaiPada={WE(12, 0)} serahPada={serah(0)} varianSerah="susutJatuh"
      retensiSampai={W(5, 1)} retensiNaik={170}>
      <Baris>
        <Kata at={W(8, 0)} size={110} color={P.pos}>MENGALAHKAN</Kata>
        <Kata at={W(9, 0)} size={76}>investor</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 0)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(11, 0)} size={52} font="Jakarta" color={P.sub}>paling</Kata>
        <Kata at={W(12, 0)} size={110} color={P.neg}>RAJIN.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(0)} dur={SERAH_DUR} varian="turun">
      <IlusK1 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K2 — bukan pintar, bukan beruntung (kanan) ====
// Buku+toga (pintar) dan tapal kuda (beruntung) BESAR terisi, dicoret.
const IlusK2: React.FC = () => {
  const t = useT();
  return svgSisi(520, 430, (
    <>
      {/* buku terbuka besar + toga: kepintaran */}
      <g opacity={ramp(t, KAL[1].start + 0.1, 0.4)}>
        <path d="M235 120 C 180 92, 120 84, 55 96 v190 c 65 -12, 125 -4, 180 24 c 55 -28, 115 -36, 180 -24 v-190 c -65 -12, -125 -4, -180 24 Z"
          fill={P.kartu} stroke={P.teks} strokeWidth={8} strokeLinejoin="round" transform="translate(0 40)" />
        <path d="M235 160 v190" stroke={P.garis} strokeWidth={6} />
        <polygon points="235,18 385,66 235,114 85,66" fill={P.lapis3} stroke={P.teks} strokeWidth={7} strokeLinejoin="round" />
        <rect x={228} y={66} width={14} height={30} fill={P.teks} />
        <line x1={385} y1={66} x2={385} y2={140} stroke={P.aksen} strokeWidth={9} strokeLinecap="round" />
        <circle cx={385} cy={152} r={11} fill={P.aksen} />
      </g>
      <Gambar d="M70 60 L400 330" dari={W(4, 1)} dur={0.4} warna={P.neg} lebar={14} />
      {/* tapal kuda besar terisi: keberuntungan */}
      <g opacity={ramp(t, W(5, 1), 0.4)}>
        <path d="M130 640 v-70 a105 105 0 0 1 210 0 v70" fill="none" stroke={P.aksen} strokeWidth={40} strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={140 + i * 8} cy={520 + i * 42} r={8} fill={P.aksenTeks} opacity={0} />
        ))}
        <rect x={112} y={612} width={52} height={34} rx={8} fill={P.aksen} />
        <rect x={306} y={612} width={52} height={34} rx={8} fill={P.aksen} />
      </g>
      <Gambar d="M90 470 L380 720" dari={W(9, 1)} dur={0.4} warna={P.neg} lebar={14} />
    </>
  ));
};
const K2: React.FC = () => (
  <Kamera dari={KAL[1].start} akhir={AKHIR(1)} serahPada={serah(1)} tx={-20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 1)} selesaiPada={WE(4, 1)} serahPada={W(5, 1)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 1)} size={66}>Bukan</Kata>
        <Kata at={W(1, 1)} size={52} font="Jakarta" color={P.sub}>karena</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 1)} size={56}>mereka</Kata>
        <Kata at={W(3, 1)} size={56}>lebih</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 1)} size={110} color={P.aksen}>PINTAR,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(5, 1)} selesaiPada={WE(10, 1)} serahPada={serah(1)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(5, 1)} size={50} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(6, 1)} size={60}>bukan</Kata>
        <Kata at={W(7, 1)} size={48} font="Jakarta" color={P.sub}>karena</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 1)} size={56}>mereka</Kata>
        <Kata at={W(9, 1)} size={56}>lebih</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 1)} size={80} mode="wipe">BERUNTUNG.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(1)} dur={SERAH_DUR} varian="kanan">
      <IlusK2 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K3 — jarang bertemu angka merah (kiri) =======
// Ponsel RAKSASA berisi kisi hari: hijau mendominasi, merah hanya tiga.
const IlusK3: React.FC = () => {
  const t = useT();
  const merahSel = new Set([6, 13, 17]);
  return svgSisi(90, 430, (
    <>
      <g opacity={ramp(t, KAL[2].start + 0.15, 0.4)} transform={`translate(0 ${(1 - ramp(t, KAL[2].start + 0.15, 0.45)) * 28})`}>
        <rect x={35} y={20} width={400} height={760} rx={34} fill={P.kartu} stroke={P.teks} strokeWidth={9} />
        <rect x={175} y={42} width={120} height={18} rx={9} fill={P.lapis4} />
      </g>
      {Array.from({ length: 20 }, (_, i) => {
        const cx = 70 + (i % 4) * 86;
        const cy = 100 + Math.floor(i / 4) * 96;
        const merah = merahSel.has(i);
        return (
          <Kotak
            key={i} x={cx} y={cy} w={70} h={78}
            pada={LEAD(2) + 0.25 + i * 0.09}
            isi={merah ? P.neg : (i % 3 === 0 ? P.pos : P.lapis2)}
            garis={merah ? P.neg : undefined} r={12}
          />
        );
      })}
      {/* grafik tenang di dasar layar ponsel */}
      <Gambar d="M70 690 C 150 680, 200 655, 270 660 S 370 630, 400 622" dari={W(4, 2)} dur={0.8} warna={P.pos} lebar={9} />
    </>
  ));
};
const K3: React.FC = () => (
  <Kamera dari={KAL[2].start} akhir={AKHIR(2)} serahPada={serah(2)} tx={20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 2)} selesaiPada={WE(3, 2)} serahPada={W(4, 2)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 2)} size={64}>Mereka</Kata>
        <Kata at={W(1, 2)} size={52} font="Jakarta" color={P.sub}>hanya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 2)} size={56}>lebih</Kata>
        <Kata at={W(3, 2)} size={100} color={P.aksen}>JARANG</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(4, 2)} selesaiPada={WE(6, 2)} serahPada={serah(2)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(4, 2)} size={72}>bertemu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 2)} size={92}>ANGKA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 2)} size={92} color={P.neg}>MERAH.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(2)} dur={SERAH_DUR} varian="kiri">
      <IlusK3 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K4 — EMPATI: tiga momen (tengah) ==============
// Tiga vinyet BESAR terisi penuh berjajar di pita bawah-tengah.
const IlusK4: React.FC = () => {
  const t = useT();
  return svgLebar(1000, 500, (
    <>
      {/* bulan raksasa terisi: sebelum tidur */}
      <g opacity={ramp(t, W(6, 3), 0.4)}>
        <path d="M215 60 a130 130 0 1 0 82 225 a102 102 0 1 1 -82 -225 Z" fill={P.aksenWadah} stroke={P.aksen} strokeWidth={8} />
        <circle cx={150} cy={130} r={13} fill={P.aksen} />
        <circle cx={118} cy={235} r={10} fill={P.aksen} />
      </g>
      {/* lampu lalu lintas besar terisi di tengah */}
      <g opacity={ramp(t, W(9, 3), 0.4)}>
        <rect x={395} y={30} width={120} height={320} rx={26} fill={P.lapis3} stroke={P.teks} strokeWidth={8} />
        <circle cx={455} cy={100} r={36} fill={P.neg} opacity={ramp(t, W(10, 3), 0.25)} />
        <circle cx={455} cy={190} r={36} fill={P.lapis4} />
        <circle cx={455} cy={280} r={36} fill={P.pos} opacity={0.4} />
        <rect x={447} y={350} width={16} height={90} fill={P.teks} />
        <rect x={395} y={440} width={120} height={18} rx={9} fill={P.teks} />
      </g>
      {/* cangkir kopi besar terisi di kanan */}
      <g opacity={ramp(t, W(13, 3), 0.4)}>
        <path d="M640 170 h230 l-24 190 a24 24 0 0 1 -24 21 h-134 a24 24 0 0 1 -24 -21 Z" fill={P.kartu} stroke={P.teks} strokeWidth={8} />
        <rect x={652} y={196} width={206} height={34} fill={P.aksenWadah} />
        <path d="M870 205 c72 -6 72 100 0 104" fill="none" stroke={P.teks} strokeWidth={8} />
        <path d="M700 118 c-18 -28 18 -38 0 -66 M770 118 c-18 -28 18 -38 0 -66" stroke={P.sub} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t * 2.4)} />
      </g>
    </>
  ));
};
const K4: React.FC = () => (
  <Kamera dari={KAL[3].start} akhir={AKHIR(3)} serahPada={serah(3)} ty={10}>
    <BlokFrasa topAktif={380} masukPada={W(0, 3)} selesaiPada={WE(3, 3)} serahPada={W(4, 3)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 3)} size={66}>Kita</Kata>
        <Kata at={W(1, 3)} size={66}>semua</Kata>
        <Kata at={W(2, 3)} size={66}>pernah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 3)} size={84}>melakukannya:</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(4, 3)} selesaiPada={WE(5, 3)} serahPada={W(6, 3)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(4, 3)} size={150}>MEMBUKA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 3)} size={150} color={P.aksen}>PORTOFOLIO</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(6, 3)} selesaiPada={WE(11, 3)} serahPada={W(12, 3)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(6, 3)} size={84}>sebelum</Kata>
        <Kata at={W(7, 3)} size={84}>tidur,</Kata>
        <Kata at={W(8, 3)} size={52} font="Jakarta" color={P.sub}>di</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 3)} size={84}>lampu</Kata>
        <Kata at={W(10, 3)} size={84} color={P.neg}>merah,</Kata>
        <Kata at={W(11, 3)} size={52} font="Jakarta" color={P.sub}>di</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(12, 3)} selesaiPada={WE(15, 3)} serahPada={W(16, 3)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(12, 3)} size={84}>sela</Kata>
        <Kata at={W(13, 3)} size={84}>antrean</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 3)} size={84}>kopi,</Kata>
        <Kata at={W(15, 3)} size={60} font="Playfair" italic color={P.aksen}>seolah</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(16, 3)} selesaiPada={WE(18, 3)} serahPada={W(19, 3)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(16, 3)} size={88}>harga</Kata>
        <Kata at={W(17, 3)} size={52} font="Jakarta" color={P.sub}>bisa</Kata>
        <Kata at={W(18, 3)} size={88}>berubah</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(19, 3)} selesaiPada={WE(21, 3)} serahPada={serah(3)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(19, 3)} size={52} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(20, 3)} size={52} font="Jakarta" color={P.sub}>kita</Kata>
      </Baris>
      <Baris>
        <Kata at={W(21, 3)} size={96} color={P.aksen}>menatapnya.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(3)} dur={SERAH_DUR} varian="hilang">
      <IlusK4 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K5 — separuh hari merah (atas) ================
// Kisi 24 hari BESAR terisi penuh di pita atas + panah tahun tebal.
const IlusK5: React.FC = () => {
  const t = useT();
  const pola = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1];
  return svgLebar(235, 430, (
    <>
      {pola.map((merah, i) => (
        <Kotak
          key={i} x={6 + (i % 12) * 74} y={8 + Math.floor(i / 12) * 168} w={64} h={150}
          pada={LEAD(4) + i * 0.16}
          isi={merah ? P.neg : P.pos} garis={merah ? P.neg : P.pos} r={12}
        />
      ))}
      <Gambar d="M40 405 C 260 398, 430 378, 590 345 S 800 300, 852 282" dari={W(12, 4)} dur={1.0} warna={P.aksen} lebar={11} />
      <path d="M852 282 l-42 2 25 34 Z" fill={P.aksen} opacity={ramp(t, W(15, 4) - 0.2, 0.3)} />
    </>
  ));
};
const K5: React.FC = () => (
  <Kamera dari={KAL[4].start} akhir={AKHIR(4)} serahPada={serah(4)} ty={-18}>
    <BlokFrasa topAktif={760} masukPada={W(0, 4)} selesaiPada={WE(3, 4)} serahPada={W(4, 4)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 4)} size={64} font="Playfair" italic color={P.aksen}>Padahal</Kata>
        <Kata at={W(1, 4)} size={52} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(2, 4)} size={88}>setahun,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 4)} size={88}>hampir</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(4, 4)} selesaiPada={WE(7, 4)} serahPada={W(8, 4)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(4, 4)} size={150} color={P.aksen}>SEPARUH</Kata>
        <Kata at={W(5, 4)} size={100}>hari</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 4)} size={100}>perdagangan</Kata>
        <Kata at={W(7, 4)} size={100}>berakhir</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(8, 4)} selesaiPada={WE(11, 4)} serahPada={W(12, 4)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(8, 4)} size={140} color={P.neg}>MERAH,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 4)} size={52} font="Jakarta" color={P.sub}>bahkan</Kata>
        <Kata at={W(10, 4)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(11, 4)} size={72}>tahun</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(12, 4)} selesaiPada={WE(15, 4)} serahPada={serah(4)} varianSerah="susutDasar"
      retensiSampai={W(4, 5)} retensiNaik={430}>
      <Baris>
        <Kata at={W(12, 4)} size={72}>ketika</Kata>
        <Kata at={W(13, 4)} size={72}>pasar</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 4)} size={84}>akhirnya</Kata>
        <Kata at={W(15, 4)} size={130} color={P.pos}>NAIK.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(4)} dur={SERAH_DUR} varian="naik">
      <IlusK5 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K6 — angka merah = kerugian (bawah) ===========
// Tangga turun dari BALOK TERISI tebal + hati besar terisi retak.
const IlusK6: React.FC = () => {
  const t = useT();
  return svgLebar(1000, 500, (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={ramp(t, LEAD(5) + i * 0.35, 0.3)}>
          <rect x={40 + i * 150} y={40 + i * 95} width={190} height={52} rx={10} fill={P.neg} opacity={1 - i * 0.16} />
        </g>
      ))}
      <Gambar d="M40 130 H230 V225 H380 V320 H530 V415 H640" dari={LEAD(5)} dur={1.4} warna={P.teks} lebar={7} />
      {/* hati besar terisi dengan retakan menyebar */}
      <g opacity={ramp(t, W(5, 5), 0.4)}>
        <path d="M745 415 c-55 -64 -158 -18 -158 55 c0 55 64 90 158 157 c94 -67 158 -102 158 -157 c0 -73 -103 -119 -158 -55 Z"
          fill={P.aksenWadah} stroke={P.neg} strokeWidth={8} />
      </g>
      <Gambar d="M745 428 l-20 50 l38 26 l-26 50" dari={W(6, 5)} dur={0.55} warna={P.neg} lebar={8} />
    </>
  ));
};
const K6: React.FC = () => (
  <Kamera dari={KAL[5].start} akhir={AKHIR(5)} serahPada={serah(5)} ty={18}>
    <BlokFrasa topAktif={400} masukPada={W(0, 5)} selesaiPada={WE(3, 5)} serahPada={W(4, 5)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 5)} size={92}>Setiap</Kata>
        <Kata at={W(1, 5)} size={120}>ANGKA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 5)} size={120} color={P.neg}>MERAH</Kata>
        <Kata at={W(3, 5)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(4, 5)} selesaiPada={WE(7, 5)} serahPada={W(8, 5)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(4, 5)} size={84}>terasa</Kata>
        <Kata at={W(5, 5)} size={84}>seperti</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 5)} size={150} color={P.neg}>KERUGIAN,</Kata>
        <Kata at={W(7, 5)} size={58} font="Playfair" italic color={P.aksen}>meski</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(8, 5)} selesaiPada={WE(11, 5)} serahPada={W(12, 5)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(8, 5)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(9, 5)} size={52} font="Jakarta" color={P.sub}>tidak</Kata>
        <Kata at={W(10, 5)} size={88}>menjual</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 5)} size={88}>satu</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(12, 5)} selesaiPada={WE(13, 5)} serahPada={serah(5)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(12, 5)} size={130}>LEMBAR</Kata>
        <Kata at={W(13, 5)} size={130}>PUN.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(5)} dur={SERAH_DUR} varian="turun">
      <IlusK6 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K7 — dua kali lebih sakit (kanan) =============
// Timbangan raksasa terisi: beban rugi dua balok, untung satu.
const IlusK7: React.FC = () => {
  const t = useT();
  const miring = -11 * ramp(t, W(4, 6), 0.7);
  return svgSisi(520, 430, (
    <>
      <g opacity={ramp(t, LEAD(6), 0.4)}>
        <rect x={196} y={120} width={26} height={560} rx={12} fill={P.lapis3} stroke={P.teks} strokeWidth={7} />
        <path d="M110 730 H310 L210 640 Z" fill={P.lapis2} stroke={P.teks} strokeWidth={7} strokeLinejoin="round" />
      </g>
      <g opacity={ramp(t, LEAD(6), 0.4)} transform={`rotate(${miring} 210 150)`}>
        <rect x={30} y={138} width={360} height={22} rx={11} fill={P.teks} />
        <line x1={80} y1={160} x2={80} y2={225} stroke={P.teks} strokeWidth={7} />
        <path d="M15 225 H145 A65 30 0 0 1 15 225 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={7} />
        <line x1={340} y1={160} x2={340} y2={225} stroke={P.teks} strokeWidth={7} />
        <path d="M275 225 H405 A65 30 0 0 1 275 225 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={7} />
      </g>
      {[0, 1].map((i) => (
        <g key={i} opacity={ramp(t, W(4 + i, 6), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(4 + i, 6), 0.45)) * -56})`}>
          <rect x={32} y={172 - i * 46} width={98} height={42} rx={9} fill={P.neg} opacity={1 - i * 0.22} />
        </g>
      ))}
      <g opacity={ramp(t, W(9, 6), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(9, 6), 0.45)) * -56})`}>
        <rect x={292} y={172} width={98} height={42} rx={9} fill={P.pos} />
      </g>
      {/* angka 2x besar terisi di bawah timbangan */}
      <g opacity={ramp(t, W(5, 6), 0.35)}>
        <circle cx={210} cy={790} r={4} fill="none" />
      </g>
    </>
  ));
};
const K7: React.FC = () => (
  <Kamera dari={KAL[6].start} akhir={AKHIR(6)} serahPada={serah(6)} tx={20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 6)} selesaiPada={WE(3, 6)} serahPada={W(4, 6)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 6)} size={56} font="Playfair" italic color={P.aksen}>Dan</Kata>
        <Kata at={W(1, 6)} size={64}>kerugian</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 6)} size={48} font="Jakarta" color={P.sub}>memang</Kata>
        <Kata at={W(3, 6)} size={64}>terasa</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(4, 6)} selesaiPada={WE(7, 6)} serahPada={W(8, 6)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(4, 6)} size={110} color={P.aksen}>DUA</Kata>
        <Kata at={W(5, 6)} size={110} mode="wipe">KALI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 6)} size={58}>lebih</Kata>
        <Kata at={W(7, 6)} size={62} color={P.neg}>menyakitkan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(8, 6)} selesaiPada={WE(11, 6)} serahPada={W(12, 6)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(8, 6)} size={48} font="Jakarta" color={P.sub}>daripada</Kata>
        <Kata at={W(9, 6)} size={66} color={P.pos}>keuntungan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 6)} size={48} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(11, 6)} size={48} font="Jakarta" color={P.sub}>besar</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(12, 6)} selesaiPada={WE(13, 6)} serahPada={serah(6)} varianSerah="susutNaik"
      retensiSampai={W(4, 7)} retensiNaik={110}>
      <Baris>
        <Kata at={W(12, 6)} size={48} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 6)} size={100}>SAMA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(6)} dur={SERAH_DUR} varian="kanan">
      <IlusK7 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K8 — menjadwalkan rasa sakit (kiri) ===========
// Papan jadwal RAKSASA terisi penuh di sisi kiri.
const IlusK8: React.FC = () => {
  const t = useT();
  return svgSisi(90, 430, (
    <>
      <g opacity={ramp(t, KAL[7].start + 0.05, 0.4)}>
        <rect x={25} y={30} width={400} height={700} rx={24} fill={P.kartu} stroke={P.teks} strokeWidth={8} />
        <rect x={25} y={30} width={400} height={110} rx={24} fill={P.aksenWadah} />
        <line x1={25} y1={140} x2={425} y2={140} stroke={P.teks} strokeWidth={6} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={55} y={185 + i * 130} width={340} height={86} rx={14} fill={P.lapis2} opacity={ramp(t, LEAD(7) + 0.4 + i * 0.16, 0.3)} />
      ))}
      {/* pin rasa sakit menghantam baris jadwal satu per satu */}
      {[0, 1, 2, 3].map((i) => {
        const m = ramp(t, W(9, 7) + i * 0.34, 0.22);
        if (m <= 0) return null;
        return (
          <g key={i} transform={`translate(105 ${228 + i * 130}) scale(${1.6 - 0.6 * m})`} opacity={m}>
            <circle r={24} fill={P.neg} />
            <circle cy={-6} r={9} fill={P.kartu} />
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={155} y={212 + i * 130} width={200 - i * 24} height={26} rx={13} fill={P.lapis4} opacity={ramp(t, W(9, 7) + i * 0.34 + 0.15, 0.3)} />
      ))}
    </>
  ));
};
const K8: React.FC = () => (
  <Kamera dari={KAL[7].start} akhir={AKHIR(7)} serahPada={serah(7)} tx={-20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 7)} selesaiPada={WE(3, 7)} serahPada={W(4, 7)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 7)} size={56} font="Playfair" italic color={P.aksen}>Maka</Kata>
        <Kata at={W(1, 7)} size={66}>semakin</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 7)} size={66}>sering</Kata>
        <Kata at={W(3, 7)} size={46} font="Jakarta" color={P.sub}>kamu</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(4, 7)} selesaiPada={WE(7, 7)} serahPada={W(8, 7)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(4, 7)} size={92}>MEMBUKA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 7)} size={72}>aplikasi</Kata>
        <Kata at={W(6, 7)} size={46} font="Jakarta" color={P.sub}>itu,</Kata>
        <Kata at={W(7, 7)} size={60}>semakin</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(8, 7)} selesaiPada={WE(11, 7)} serahPada={W(12, 7)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(8, 7)} size={60}>sering</Kata>
        <Kata at={W(9, 7)} size={46} font="Jakarta" color={P.sub}>kamu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 7)} size={58} color={P.aksen}>MENJADWALKAN</Kata>
        <Kata at={W(11, 7)} size={66}>rasa</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(12, 7)} selesaiPada={WE(13, 7)} serahPada={serah(7)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(12, 7)} size={84} color={P.neg}>sakitmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 7)} size={84}>sendiri.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(7)} dur={SERAH_DUR} varian="kiri">
      <IlusK8 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K9 — rasa sakit berbisik (tengah) ==============
// Gelembung bisikan RAKSASA terisi + tiga chip dorongan besar.
const IlusK9: React.FC = () => {
  const t = useT();
  const gelombang = (cx: number, cy: number, pada: number) => (
    <g opacity={ramp(t, pada, 0.3)}>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={cx} cy={cy} r={34 + i * 36 + 6 * Math.sin(t * 3 - i)}
          fill="none" stroke={P.aksen} strokeWidth={8} opacity={0.7 - i * 0.2} />
      ))}
    </g>
  );
  return svgLebar(1000, 500, (
    <>
      <g opacity={ramp(t, LEAD(8), 0.4)}>
        <path d="M180 20 h540 a48 48 0 0 1 48 48 v190 a48 48 0 0 1 -48 48 h-330 l-92 96 v-96 h-70 a48 48 0 0 1 -48 -48 v-190 a48 48 0 0 1 48 -48 Z"
          fill={P.aksenWadah} stroke={P.aksen} strokeWidth={8} />
      </g>
      {gelombang(450, 165, W(6, 8))}
      <circle cx={450} cy={165} r={24} fill={P.aksen} opacity={ramp(t, W(6, 8), 0.3)} />
      {/* tiga chip dorongan besar terisi */}
      <g opacity={ramp(t, W(9, 8), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(9, 8), 0.3)) * 22})`}>
        <rect x={60} y={360} width={230} height={120} rx={20} fill={P.neg} />
        <path d="M175 392 v52 m-19 -18 l19 21 l19 -21" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={ramp(t, W(10, 8), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(10, 8), 0.3)) * 22})`}>
        <rect x={335} y={360} width={230} height={120} rx={20} fill={P.aksen} />
        <path d="M385 402 h110 m-21 -17 l21 17 l-21 17 M515 448 h-110 m21 -17 l-21 17 l21 17" stroke={P.aksenTeks} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={ramp(t, W(11, 8), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(11, 8), 0.3)) * 22})`}>
        <rect x={610} y={360} width={230} height={120} rx={20} fill={P.lapis3} stroke={P.teks} strokeWidth={6} />
        <path d="M732 382 l-30 46 h22 l-11 36 l41 -52 h-23 l13 -30 Z" fill={P.aksen} />
      </g>
    </>
  ));
};
const K9: React.FC = () => (
  <Kamera dari={KAL[8].start} akhir={AKHIR(8)} serahPada={serah(8)} ty={10}>
    <BlokFrasa topAktif={380} masukPada={W(0, 8)} selesaiPada={WE(3, 8)} serahPada={W(4, 8)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 8)} size={100}>Rasa</Kata>
        <Kata at={W(1, 8)} size={100} color={P.neg}>sakit</Kata>
        <Kata at={W(2, 8)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 8)} size={88}>tidak</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(4, 8)} selesaiPada={WE(6, 8)} serahPada={W(7, 8)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(4, 8)} size={88}>pernah</Kata>
        <Kata at={W(5, 8)} size={130} color={P.aksen}>DIAM.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 8)} size={62} font="Playfair" italic color={P.aksen}>Ia</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(7, 8)} selesaiPada={WE(10, 8)} serahPada={W(11, 8)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(7, 8)} size={88}>berbisik</Kata>
        <Kata at={W(8, 8)} size={88}>menyuruhmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 8)} size={104} color={P.neg}>MENJUAL,</Kata>
        <Kata at={W(10, 8)} size={104} color={P.aksen}>BERPINDAH,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(11, 8)} selesaiPada={WE(14, 8)} serahPada={serah(8)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(11, 8)} size={84}>melakukan</Kata>
        <Kata at={W(12, 8)} size={84}>sesuatu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 8)} size={52} font="Jakarta" color={P.sub}>apa</Kata>
        <Kata at={W(14, 8)} size={84}>pun.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(8)} dur={SERAH_DUR} varian="hilang">
      <IlusK9 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K10 — yang diawasi adalah emosi (bawah) =======
// Cermin oval RAKSASA terisi + mata pengawas besar + gedung pudar.
const IlusK10: React.FC = () => {
  const t = useT();
  return svgLebar(1000, 500, (
    <>
      {/* gedung kecil terisi memudar di kiri: bukan dia yang diawasi */}
      <g opacity={0.75 * ramp(t, KAL[9].start + 0.1, 0.5)}>
        <rect x={30} y={150} width={180} height={260} fill={P.lapis2} stroke={P.sub} strokeWidth={6} />
        {[0, 1, 2].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={56 + c * 62} y={180 + r * 66} width={42} height={42} fill={P.lapis4} />
        )))}
      </g>
      <Gambar d="M45 130 L195 430" dari={W(12, 9)} dur={0.35} warna={P.sub} lebar={10} />
      {/* cermin oval raksasa terisi di tengah: pantulannya denyut, bukan grafik */}
      <g opacity={ramp(t, KAL[9].start + 0.15, 0.4)}>
        <ellipse cx={450} cy={240} rx={185} ry={225} fill={P.kartu} stroke={P.teks} strokeWidth={9} />
        <ellipse cx={450} cy={240} rx={150} ry={190} fill={P.lapis1} />
      </g>
      <Gambar d="M330 250 h60 l18 -52 l30 104 l20 -52 h72" dari={W(14, 9)} dur={0.8} warna={P.neg} lebar={11} />
      <circle cx={450} cy={250} r={13} fill={P.neg} opacity={ramp(t, WE(15, 9) - 0.1, 0.25)} />
      {/* mata pengawas besar terisi di kanan */}
      <g opacity={ramp(t, W(10, 9), 0.4)}>
        <path d="M655 250 C 715 155, 845 155, 905 250 C 845 345, 715 345, 655 250 Z" fill={P.kartu} stroke={P.teks} strokeWidth={8} />
        <circle cx={780} cy={250} r={44} fill={P.aksen} />
        <circle cx={780} cy={250} r={19} fill={P.teks} />
      </g>
    </>
  ));
};
const K10: React.FC = () => (
  <Kamera dari={KAL[9].start} akhir={AKHIR(9)} serahPada={serah(9)} ty={18}>
    <BlokFrasa topAktif={400} masukPada={W(0, 9)} selesaiPada={WE(3, 9)} serahPada={W(4, 9)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 9)} size={100}>Memeriksa</Kata>
        <Kata at={W(1, 9)} size={100} color={P.aksen}>portofolio</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 9)} size={52} font="Jakarta" color={P.sub}>memang</Kata>
        <Kata at={W(3, 9)} size={80}>terasa</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(4, 9)} selesaiPada={WE(7, 9)} serahPada={W(8, 9)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(4, 9)} size={80}>seperti</Kata>
        <Kata at={W(5, 9)} size={112}>TANGGUNG</Kata>
        <Kata at={W(6, 9)} size={112}>JAWAB</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 9)} size={58} font="Playfair" italic color={P.aksen}>padahal</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(8, 9)} selesaiPada={WE(11, 9)} serahPada={W(12, 9)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(8, 9)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(9, 9)} size={52} font="Jakarta" color={P.sub}>sedang</Kata>
        <Kata at={W(10, 9)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 9)} size={84}>awasi</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(12, 9)} selesaiPada={WE(16, 9)} serahPada={serah(9)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(12, 9)} size={88}>bukan</Kata>
        <Kata at={W(13, 9)} size={88}>perusahaanmu,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 9)} size={58} font="Playfair" italic color={P.aksen}>melainkan</Kata>
        <Kata at={W(15, 9)} size={100} mode="wipe">EMOSIMU</Kata>
        <Kata at={W(16, 9)} size={88}>sendiri.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(9)} dur={SERAH_DUR} varian="turun">
      <IlusK10 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K11 — pola peneliti puluhan tahun (atas) =====
// Buku riset RAKSASA terisi terbuka + kaca pembesar besar.
const IlusK11: React.FC = () => {
  const t = useT();
  return svgLebar(235, 430, (
    <>
      <g opacity={ramp(t, LEAD(10), 0.4)}>
        <path d="M450 60 C 370 22, 275 16, 180 34 v300 c 95 -18, 190 -12, 270 26 c 80 -38, 175 -44, 270 -26 v-300 c -95 -18, -190 -12, -270 26 Z"
          fill={P.lapis3} stroke={P.teks} strokeWidth={8} strokeLinejoin="round" />
        <line x1={450} y1={60} x2={450} y2={360} stroke={P.garis} strokeWidth={6} />
      </g>
      {/* garis temuan tebal di halaman kiri */}
      <Gambar d="M225 265 C 275 252, 300 195, 340 208 S 405 140, 418 152" dari={W(8, 10)} dur={0.9} warna={P.aksen} lebar={10} />
      {/* baris catatan tebal terisi di halaman kanan */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={495} y={105 + i * 58} width={190 - i * 20} height={24} rx={12} fill={P.lapis3} opacity={ramp(t, W(3, 10) + i * 0.22, 0.3)} />
      ))}
      {/* kaca pembesar besar meluncur memeriksa */}
      <g opacity={ramp(t, W(15, 10), 0.35)} transform={`translate(${-36 + 36 * ramp(t, W(15, 10), 0.6)} 0)`}>
        <circle cx={740} cy={230} r={82} fill={P.aksenWadah} fillOpacity={0.35} stroke={P.teks} strokeWidth={10} />
        <line x1={798} y1={288} x2={862} y2={352} stroke={P.teks} strokeWidth={14} strokeLinecap="round" />
      </g>
    </>
  ));
};
const K11: React.FC = () => (
  <Kamera dari={KAL[10].start} akhir={AKHIR(10)} serahPada={serah(10)} ty={-18}>
    <BlokFrasa topAktif={760} masukPada={W(0, 10)} selesaiPada={WE(3, 10)} serahPada={W(4, 10)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 10)} size={88}>Peneliti</Kata>
        <Kata at={W(1, 10)} size={88}>perilaku</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 10)} size={88}>keuangan</Kata>
        <Kata at={W(3, 10)} size={88}>menemukan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(4, 10)} selesaiPada={WE(7, 10)} serahPada={W(8, 10)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(4, 10)} size={120} color={P.aksen}>POLA</Kata>
        <Kata at={W(5, 10)} size={88}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 10)} size={52} font="Jakarta" color={P.sub}>sejak</Kata>
        <Kata at={W(7, 10)} size={84}>puluhan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(8, 10)} selesaiPada={WE(11, 10)} serahPada={W(12, 10)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(8, 10)} size={84}>tahun</Kata>
        <Kata at={W(9, 10)} size={84}>lalu:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 10)} size={80}>investor</Kata>
        <Kata at={W(11, 10)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(12, 10)} selesaiPada={WE(15, 10)} serahPada={W(16, 10)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(12, 10)} size={84}>paling</Kata>
        <Kata at={W(13, 10)} size={84}>sering</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 10)} size={84}>menilai</Kata>
        <Kata at={W(15, 10)} size={84}>hasilnya</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(16, 10)} selesaiPada={WE(19, 10)} serahPada={W(20, 10)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(16, 10)} size={84}>adalah</Kata>
        <Kata at={W(17, 10)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(18, 10)} size={84}>paling</Kata>
        <Kata at={W(19, 10)} size={84}>mudah</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={760} masukPada={W(20, 10)} selesaiPada={WE(23, 10)} serahPada={serah(10)} varianSerah="susutNaik"
      retensiSampai={W(4, 11)} retensiNaik={430}>
      <Baris>
        <Kata at={W(20, 10)} size={130} color={P.neg}>MENJUAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(21, 10)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(22, 10)} size={80}>saat</Kata>
        <Kata at={W(23, 10)} size={120} color={P.neg}>TERBURUK.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(10)} dur={SERAH_DUR} varian="naik">
      <IlusK11 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K12 — perusahaan tak bekerja lebih cepat =====
// Gedung perusahaan RAKSASA terisi + jam besar berjarum lambat.
const IlusK12: React.FC = () => {
  const t = useT();
  const sudut = -30 + 50 * ramp(t, LEAD(11), Math.max(1, WE(11, 11) - LEAD(11)));
  return svgSisi(520, 430, (
    <>
      <g opacity={ramp(t, LEAD(11), 0.4)}>
        <rect x={60} y={300} width={330} height={470} rx={16} fill={P.lapis3} stroke={P.teks} strokeWidth={8} />
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={92 + c * 96} y={345 + r * 96} width={64} height={66} fill={P.aksenWadah} opacity={ramp(t, LEAD(11) + 0.4 + (r * 3 + c) * 0.13, 0.3)} />
        )))}
        <rect x={40} y={770} width={370} height={20} rx={10} fill={P.teks} />
      </g>
      {/* jam raksasa terisi di atas gedung */}
      <g opacity={ramp(t, W(5, 11), 0.35)}>
        <circle cx={225} cy={150} r={118} fill={P.lapis3} stroke={P.teks} strokeWidth={9} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={225 + 88 * Math.sin(i * Math.PI / 2)} cy={150 - 88 * Math.cos(i * Math.PI / 2)} r={9} fill={P.sub} />
        ))}
        <line x1={225} y1={150} x2={225 + 72 * Math.sin(sudut * Math.PI / 180)} y2={150 - 72 * Math.cos(sudut * Math.PI / 180)} stroke={P.aksen} strokeWidth={10} strokeLinecap="round" />
        <circle cx={225} cy={150} r={12} fill={P.teks} />
      </g>
      {/* garis grafik pelan di dasar gedung */}
      <Gambar d="M84 730 C 140 720, 165 690, 205 700 S 275 665, 300 675" dari={W(9, 11)} dur={0.9} warna={P.aksen} lebar={9} />
    </>
  ));
};
const K12: React.FC = () => (
  <Kamera dari={KAL[11].start} akhir={AKHIR(11)} serahPada={serah(11)} tx={20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 11)} selesaiPada={WE(3, 11)} serahPada={W(4, 11)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 11)} size={76}>Perusahaan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 11)} size={48} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(2, 11)} size={48} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(3, 11)} size={72}>miliki</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(4, 11)} selesaiPada={WE(7, 11)} serahPada={W(8, 11)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(4, 11)} size={72}>tidak</Kata>
        <Kata at={W(5, 11)} size={100} color={P.aksen}>BEKERJA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 11)} size={72}>lebih</Kata>
        <Kata at={W(7, 11)} size={72}>cepat</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(8, 11)} selesaiPada={WE(11, 11)} serahPada={serah(11)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(8, 11)} size={48} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(9, 11)} size={48} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(10, 11)} size={72}>menatap</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 11)} size={84}>GRAFIKNYA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(11)} dur={SERAH_DUR} varian="kanan">
      <IlusK12 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K13 — kuartal & tahun vs menit (kiri) ========
// Dua jam besar terisi: kalender lambat di atas, menit cepat di bawah.
const IlusK13: React.FC = () => {
  const t = useT();
  const lambat = -20 + 35 * ramp(t, LEAD(12), Math.max(1, WE(13, 12) - LEAD(12)));
  const cepat = (t - LEAD(12)) * 260;
  return svgSisi(90, 430, (
    <>
      <g opacity={ramp(t, KAL[12].start + 0.15, 0.4)}>
        <circle cx={235} cy={190} r={150} fill={P.lapis3} stroke={P.teks} strokeWidth={9} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={235 + 112 * Math.sin(i * Math.PI / 2)} cy={190 - 112 * Math.cos(i * Math.PI / 2)} r={10} fill={P.sub} />
        ))}
        <line x1={235} y1={190} x2={235 + 92 * Math.sin(lambat * Math.PI / 180)} y2={190 - 92 * Math.cos(lambat * Math.PI / 180)} stroke={P.aksen} strokeWidth={11} strokeLinecap="round" />
        <circle cx={235} cy={190} r={13} fill={P.teks} />
      </g>
      <line x1={70} y1={395} x2={400} y2={395} stroke={P.garis} strokeWidth={6} strokeDasharray="3 16" strokeLinecap="round" opacity={ramp(t, W(3, 12), 0.3)} />
      <g opacity={ramp(t, W(8, 12), 0.35)}>
        <circle cx={235} cy={580} r={118} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={9} />
        <line x1={235} y1={580} x2={235 + 84 * Math.sin(cepat * Math.PI / 180)} y2={580 - 84 * Math.cos(cepat * Math.PI / 180)} stroke={P.aksenWadahTeks} strokeWidth={10} strokeLinecap="round" />
        <circle cx={235} cy={580} r={11} fill={P.aksenWadahTeks} />
      </g>
    </>
  ));
};
const K13: React.FC = () => (
  <Kamera dari={KAL[12].start} akhir={AKHIR(12)} serahPada={serah(12)} tx={-20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 12)} selesaiPada={WE(3, 12)} serahPada={W(4, 12)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 12)} size={66}>Mereka</Kata>
        <Kata at={W(1, 12)} size={70} color={P.pos}>bertumbuh</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 12)} size={48} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(3, 12)} size={62}>hitungan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(4, 12)} selesaiPada={WE(6, 12)} serahPada={W(7, 12)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(4, 12)} size={92} color={P.aksen}>KUARTAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 12)} size={54} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(6, 12)} size={92} color={P.aksen}>TAHUN,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(7, 12)} selesaiPada={WE(10, 12)} serahPada={W(11, 12)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(7, 12)} size={56} font="Playfair" italic color={P.aksen}>sementara</Kata>
        <Kata at={W(8, 12)} size={48} font="Jakarta" color={P.sub}>kamu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 12)} size={62}>menilai</Kata>
        <Kata at={W(10, 12)} size={62}>mereka</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(11, 12)} selesaiPada={WE(13, 12)} serahPada={serah(12)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(11, 12)} size={48} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(12, 12)} size={62}>hitungan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 12)} size={96} color={P.neg}>MENIT.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(12)} dur={SERAH_DUR} varian="kiri">
      <IlusK13 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K14 — jadwal membosankan (tengah) =============
// Kalender RAKSASA terisi + dua tanggal dilingkari + ponsel menutup.
const IlusK14: React.FC = () => {
  const t = useT();
  const tutup = ramp(t, W(13, 13), 0.5);
  return svgLebar(1000, 500, (
    <>
      <g opacity={ramp(t, LEAD(13), 0.4)}>
        <rect x={70} y={15} width={760} height={400} rx={24} fill={P.kartu} stroke={P.teks} strokeWidth={8} />
        <rect x={70} y={15} width={760} height={86} rx={24} fill={P.aksenWadah} />
        <line x1={70} y1={101} x2={830} y2={101} stroke={P.teks} strokeWidth={6} />
      </g>
      {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (
        <rect key={`${r}${c}`} x={100 + c * 142} y={128 + r * 88} width={118} height={72} rx={12} fill={P.lapis2} opacity={ramp(t, LEAD(13) + 0.5 + (r * 5 + c) * 0.07, 0.3)} />
      )))}
      <circle cx={159} cy={164} r={52} fill="none" stroke={P.aksen} strokeWidth={10} opacity={ramp(t, W(7, 13), 0.3)} strokeDasharray={`${ramp(t, W(7, 13), 0.45) * 327} 360`} transform="rotate(-80 159 164)" strokeLinecap="round" />
      <circle cx={587} cy={340} r={52} fill="none" stroke={P.pos} strokeWidth={10} opacity={ramp(t, W(10, 13), 0.3)} strokeDasharray={`${ramp(t, W(10, 13), 0.45) * 327} 360`} transform="rotate(-80 587 340)" strokeLinecap="round" />
      {/* ponsel di bawah menutup dan menjauh */}
      <g opacity={(1 - 0.75 * tutup) * ramp(t, LEAD(13) + 0.55, 0.4)} transform={`translate(450 462) rotate(${tutup * 24}) translate(-450 -462) translate(0 ${tutup * 30})`}>
        <rect x={398} y={408} width={104} height={86} rx={15} fill={P.lapis1} stroke={P.teks} strokeWidth={6} />
        <path d="M412 470 C 432 463, 440 446, 455 452 S 486 428, 488 440" fill="none" stroke={P.neg} strokeWidth={5} />
      </g>
    </>
  ));
};
const K14: React.FC = () => (
  <Kamera dari={KAL[13].start} akhir={AKHIR(13)} serahPada={serah(13)} ty={10}>
    <BlokFrasa topAktif={380} masukPada={W(0, 13)} selesaiPada={WE(3, 13)} serahPada={W(4, 13)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 13)} size={56} font="Playfair" italic color={P.aksen}>Jadi</Kata>
        <Kata at={W(1, 13)} size={88}>tetapkan</Kata>
        <Kata at={W(2, 13)} size={118} color={P.aksen}>JADWAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 13)} size={140}>MEMBOSANKAN</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(4, 13)} selesaiPada={WE(7, 13)} serahPada={W(8, 13)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(4, 13)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(5, 13)} size={84}>melihat</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 13)} size={84}>portofoliomu:</Kata>
        <Kata at={W(7, 13)} size={84} color={P.pos}>sebulan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(8, 13)} selesaiPada={WE(11, 13)} serahPada={W(12, 13)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(8, 13)} size={84} color={P.pos}>SEKALI,</Kata>
        <Kata at={W(9, 13)} size={56} font="Playfair" italic color={P.aksen}>atau</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 13)} size={84} color={P.pos}>SEKUARTAL</Kata>
        <Kata at={W(11, 13)} size={84}>sekali</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(12, 13)} selesaiPada={WE(14, 13)} serahPada={serah(13)} varianSerah="susutHilang"
      retensiSampai={W(4, 14)} retensiNaik={110}>
      <Baris>
        <Kata at={W(12, 13)} size={52} font="Jakarta" color={P.sub}>lalu</Kata>
        <Kata at={W(13, 13)} size={110} mode="wipe">TUTUP</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 13)} size={92}>aplikasinya.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(13)} dur={SERAH_DUR} varian="hilang">
      <IlusK14 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K15 — uang bekerja tanpa penonton (bawah) ====
// Tumpukan koin RAKSASA + tunas besar + kursi penonton TERISI penuh.
const IlusK15: React.FC = () => {
  const t = useT();
  const tumbuh = ramp(t, W(6, 14), Math.max(0.5, WE(7, 14) - W(6, 14)));
  return svgLebar(1000, 500, (
    <>
      {/* busur matahari tebal terbit di belakang koin */}
      <Gambar d="M150 420 a210 210 0 0 1 420 0" dari={LEAD(14) + 0.3} dur={0.9} warna={P.aksen} lebar={9} />
      {/* tumpukan koin raksasa terisi */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} opacity={ramp(t, LEAD(14) + i * 0.3, 0.3)} transform={`translate(0 ${(1 - ramp(t, LEAD(14) + i * 0.3, 0.35)) * -30})`}>
          <ellipse cx={360} cy={430 - i * 48} rx={168} ry={38} fill={i % 2 ? P.aksenWadah : P.lapis3} stroke={P.aksen} strokeWidth={8} />
        </g>
      ))}
      {/* tunas besar tumbuh dari koin teratas */}
      <Gambar d="M360 380 C 360 320, 350 285, 322 252" dari={W(6, 14)} dur={0.6} warna={P.pos} lebar={11} />
      <Gambar d="M360 380 C 362 315, 380 282, 410 262" dari={W(6, 14) + 0.2} dur={0.6} warna={P.pos} lebar={11} />
      <path d="M322 252 c-42 -8 -62 -36 -64 -72 c42 6 64 34 64 72 Z" fill={P.pos} opacity={tumbuh} />
      <path d="M410 262 c6 -42 34 -62 72 -64 c-6 42 -34 62 -72 64 Z" fill={P.pos} opacity={tumbuh} />
      {/* kursi penonton TERISI penuh di kanan: tetap kosong */}
      <g opacity={ramp(t, W(8, 14), 0.4)} transform="translate(725 300) scale(1.25) translate(-725 -300)">
        <path d="M640 190 a55 55 0 0 1 55 -50 h60 a55 55 0 0 1 55 50 v70 h-170 Z" fill={P.lapis3} stroke={P.sub} strokeWidth={7} />
        <rect x={618} y={248} width={214} height={52} rx={20} fill={P.lapis4} stroke={P.sub} strokeWidth={6} />
        <rect x={640} y={300} width={26} height={110} fill={P.sub} />
        <rect x={784} y={300} width={26} height={110} fill={P.sub} />
        <rect x={618} y={410} width={214} height={16} rx={8} fill={P.sub} />
      </g>
    </>
  ));
};
const K15: React.FC = () => (
  <Kamera dari={KAL[14].start} akhir={AKHIR(14)} serahPada={serah(14)} ty={18}>
    <BlokFrasa topAktif={400} masukPada={W(0, 14)} selesaiPada={WE(3, 14)} serahPada={W(4, 14)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 14)} size={52} font="Jakarta" color={P.sub}>Di</Kata>
        <Kata at={W(1, 14)} size={84}>antara</Kata>
        <Kata at={W(2, 14)} size={84}>dua</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 14)} size={84}>jadwal</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(4, 14)} selesaiPada={WE(6, 14)} serahPada={W(7, 14)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(4, 14)} size={52} font="Jakarta" color={P.sub}>itu,</Kata>
        <Kata at={W(5, 14)} size={88}>biarkan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 14)} size={130} color={P.pos}>UANGMU</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(7, 14)} selesaiPada={WE(9, 14)} serahPada={serah(14)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(7, 14)} size={150} color={P.aksen}>BEKERJA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 14)} size={84}>tanpa</Kata>
        <Kata at={W(9, 14)} size={110}>PENONTON.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(14)} dur={SERAH_DUR} varian="turun">
      <IlusK15 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K16 — KALIMAT KUNCI 1 (kanan) =================
// Menara pengawas terisi + mata raksasa + berkas cahaya.
const IlusK16: React.FC = () => {
  const t = useT();
  const geserPupil = 16 * Math.sin((t - LEAD(15)) * 0.9);
  return svgSisi(520, 430, (
    <>
      <g opacity={ramp(t, LEAD(15), 0.4)}>
        <path d="M120 790 l36 -330 h148 l36 330 Z" fill={P.lapis3} stroke={P.teks} strokeWidth={8} strokeLinejoin="round" />
        <rect x={105} y={560} width={250} height={26} fill={P.lapis4} />
        <rect x={92} y={680} width={276} height={26} fill={P.lapis4} />
      </g>
      {/* berkas cahaya menyapu dari mata ke bawah */}
      <path d="M165 330 L60 720 h340 L295 330 Z" fill={P.aksenWadah} opacity={0.5 * ramp(t, W(3, 15), 0.4)} />
      {/* mata pengawas raksasa terisi di puncak */}
      <g opacity={ramp(t, W(2, 15), 0.4)}>
        <path d="M55 235 C 125 120, 335 120, 405 235 C 335 350, 125 350, 55 235 Z" fill={P.lapis3} stroke={P.teks} strokeWidth={9} />
        <circle cx={230 + geserPupil} cy={235} r={56} fill={P.aksen} />
        <circle cx={230 + geserPupil} cy={235} r={25} fill={P.teks} />
        <circle cx={230 + geserPupil + 16} cy={218} r={10} fill={P.kartu} />
      </g>
    </>
  ));
};
const K16: React.FC = () => (
  <Kamera dari={KAL[15].start} akhir={AKHIR(15)} serahPada={serah(15)} tx={20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 15)} selesaiPada={WE(1, 15)} serahPada={W(2, 15)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 15)} size={78}>Portofoliomu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 15)} size={76}>tidak</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(2, 15)} selesaiPada={WE(3, 15)} serahPada={serah(15)} varianSerah="susutDasar"
      retensiSampai={W(1, 16)} retensiNaik={110}>
      <Baris>
        <Kata at={W(2, 15)} size={86} color={P.aksen}>KEKURANGAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 15)} size={86}>PENGAWASAN.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(15)} dur={SERAH_DUR} varian="kanan">
      <IlusK16 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K17 — KALIMAT KUNCI 2 (kiri) ==================
// Kerumunan penonton BESAR terisi memenuhi sisi kiri + sorotan.
const IlusK17: React.FC = () => {
  const t = useT();
  return svgSisi(90, 430, (
    <>
      <path d="M235 10 L70 800 h330 Z" fill={P.aksen} opacity={0.14 * ramp(t, LEAD(16) + 0.4, 0.4)} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Orang
          key={i}
          x={110 + (i % 3) * 130} y={210 + Math.floor(i / 3) * 215}
          warna={i % 3 === 0 ? P.teks : (i % 2 ? P.sub : P.aksen)} pada={LEAD(16) + i * 0.16} skala={2.6}
        />
      ))}
    </>
  ));
};
const K17: React.FC = () => (
  <Kamera dari={KAL[16].start} akhir={AKHIR(16)} serahPada={serah(16)} tx={-20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 16)} selesaiPada={WE(0, 16)} serahPada={W(1, 16)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 16)} size={84} font="Playfair" italic color={P.aksen}>Ia</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(1, 16)} selesaiPada={WE(2, 16)} serahPada={serah(16)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(1, 16)} size={98}>KELEBIHAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 16)} size={112} mode="wipe">PENONTON.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(16)} dur={SERAH_DUR} varian="kiri">
      <IlusK17 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K18 — PENUTUP (tengah) ========================
// Ponsel RAKSASA terisi + penanda buku + grafik tenang + lonceng.
const IlusK18: React.FC = () => {
  const t = useT();
  const goyang = Math.sin((t - W(13, 17)) * 18) * 7 * Math.max(0, 1 - (t - W(13, 17)) / 0.8) * (t > W(13, 17) ? 1 : 0);
  return svgLebar(1000, 500, (
    <>
      <g opacity={ramp(t, LEAD(17), 0.4)} transform={`translate(0 ${(1 - ramp(t, LEAD(17), 0.45)) * 28})`}>
        <rect x={300} y={10} width={300} height={480} rx={34} fill={P.kartu} stroke={P.teks} strokeWidth={9} />
        <rect x={322} y={60} width={256} height={330} rx={14} fill={P.lapis1} />
      </g>
      <path
        d={`M520 10 v${130 * ramp(t, W(0, 17), 0.4)} l-28 24 l-28 -24 v-${130 * ramp(t, W(0, 17), 0.4)}`}
        fill={P.aksen} opacity={ramp(t, W(0, 17), 0.3)}
      />
      {/* grafik tenang di layar: kepala dingin */}
      <Gambar d="M340 320 C 405 310, 440 285, 495 292 S 565 265, 578 272" dari={W(19, 17)} dur={0.9} warna={P.pos} lebar={9} />
      <g opacity={ramp(t, W(21, 17), 0.35)}>
        <circle cx={450} cy={185} r={58} fill={P.aksenWadah} />
        <path d="M424 185 l18 18 l34 -38" stroke={P.aksen} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* lonceng besar terisi di samping ponsel */}
      <g transform={`rotate(${goyang} 720 130)`} opacity={ramp(t, W(13, 17) - 0.3, 0.35)}>
        <path d="M720 62 a58 58 0 0 1 58 58 c0 28 10 38 18 48 h-152 c8 -10 18 -20 18 -48 a58 58 0 0 1 58 -58 Z" fill={P.aksenWadah} stroke={P.aksen} strokeWidth={8} />
        <circle cx={720} cy={188} r={14} fill={P.aksen} />
      </g>
    </>
  ));
};
const K18: React.FC = () => (
  <Kamera dari={KAL[17].start} akhir={AKHIR(17)} ty={10}>
    <BlokFrasa topAktif={380} masukPada={W(0, 17)} selesaiPada={WE(3, 17)} serahPada={W(4, 17)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 17)} size={96}>Simpan</Kata>
        <Kata at={W(1, 17)} size={80}>video</Kata>
        <Kata at={W(2, 17)} size={52} font="Jakarta" color={P.sub}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 17)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(4, 17)} selesaiPada={WE(7, 17)} serahPada={W(8, 17)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(4, 17)} size={84}>pengingat</Kata>
        <Kata at={W(5, 17)} size={76}>setiap</Kata>
        <Kata at={W(6, 17)} size={76}>kali</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 17)} size={80}>jarimu</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(8, 17)} selesaiPada={WE(11, 17)} serahPada={W(12, 17)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(8, 17)} size={80} color={P.neg}>gatal</Kata>
        <Kata at={W(9, 17)} size={84}>membuka</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 17)} size={84}>aplikasi</Kata>
        <Kata at={W(11, 17)} size={52} font="Jakarta" color={P.sub}>itu,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(12, 17)} selesaiPada={WE(15, 17)} serahPada={W(16, 17)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(12, 17)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(13, 17)} size={116} mode="wipe">IKUTI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 17)} size={88}>akun</Kata>
        <Kata at={W(15, 17)} size={52} font="Jakarta" color={P.sub}>ini</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(16, 17)} selesaiPada={WE(19, 17)} serahPada={W(20, 17)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(16, 17)} size={52} font="Jakarta" color={P.sub}>kalau</Kata>
        <Kata at={W(17, 17)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(18, 17)} size={52} font="Jakarta" color={P.sub}>ingin</Kata>
      </Baris>
      <Baris>
        <Kata at={W(19, 17)} size={88}>berinvestasi</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(20, 17)} selesaiPada={WE(23, 17)} serahPada={W(24, 17)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(20, 17)} size={52} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(21, 17)} size={88}>kepala</Kata>
        <Kata at={W(22, 17)} size={88} color={P.pos}>dingin,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(23, 17)} size={80}>bukan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(24, 17)}>
      <Baris>
        <Kata at={W(24, 17)} size={52} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(25, 17)} size={80}>jadwal</Kata>
        <Kata at={W(26, 17)} size={80}>mengecek</Kata>
      </Baris>
      <Baris>
        <Kata at={W(27, 17)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(28, 17)} size={88} color={P.neg}>menyiksa.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={serah(17)} dur={SERAH_DUR} varian="hilang">
      <IlusK18 />
    </KeluarSerah>
  </Kamera>
);

// ===================== CUES SFX =====================
type Cue = { at: number; berkas: string; vol: number };
const CUES: Cue[] = [
  { at: LEAD(0) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(4, 0), berkas: 'pop.wav', vol: 0.45 },
  { at: W(10, 0), berkas: 'ding.wav', vol: 0.5 },
  { at: LEAD(1) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(4, 1), berkas: 'klik.wav', vol: 0.45 },
  { at: W(9, 1), berkas: 'klik.wav', vol: 0.45 },
  { at: LEAD(2) + 0.05, berkas: 'pop.wav', vol: 0.35 },
  { at: W(4, 2), berkas: 'pop.wav', vol: 0.4 },
  { at: W(6, 3), berkas: 'pop.wav', vol: 0.3 },
  { at: W(9, 3), berkas: 'klik.wav', vol: 0.4 },
  { at: W(13, 3), berkas: 'pop.wav', vol: 0.3 },
  { at: LEAD(4) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(15, 4), berkas: 'naik.wav', vol: 0.45 },
  { at: LEAD(5) + 0.05, berkas: 'turun.wav', vol: 0.35 },
  { at: W(6, 5), berkas: 'pop.wav', vol: 0.45 },
  { at: LEAD(6) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(4, 6), berkas: 'pop.wav', vol: 0.5 },
  { at: W(5, 6), berkas: 'pop.wav', vol: 0.4 },
  { at: LEAD(7) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(10, 7), berkas: 'klik.wav', vol: 0.5 },
  { at: LEAD(8) + 0.05, berkas: 'whoosh-bulu.wav', vol: 0.3 },
  { at: W(9, 8), berkas: 'turun.wav', vol: 0.4 },
  { at: W(10, 8), berkas: 'pop.wav', vol: 0.4 },
  { at: LEAD(9) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(15, 9), berkas: 'ding.wav', vol: 0.45 },
  { at: LEAD(10) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(15, 10), berkas: 'pop.wav', vol: 0.35 },
  { at: LEAD(11) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(5, 11), berkas: 'pop.wav', vol: 0.35 },
  { at: LEAD(12) + 0.05, berkas: 'klik.wav', vol: 0.3 },
  { at: W(13, 12), berkas: 'pop.wav', vol: 0.4 },
  { at: LEAD(13) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(7, 13), berkas: 'pop.wav', vol: 0.4 },
  { at: W(13, 13), berkas: 'klik.wav', vol: 0.5 },
  { at: LEAD(14) + 0.05, berkas: 'koin.wav', vol: 0.35 },
  { at: W(6, 14), berkas: 'naik.wav', vol: 0.35 },
  { at: LEAD(15) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(3, 15), berkas: 'pop.wav', vol: 0.45 },
  { at: LEAD(16) + 0.05, berkas: 'pop.wav', vol: 0.4 },
  { at: W(2, 16), berkas: 'ding.wav', vol: 0.5 },
  { at: W(0, 17), berkas: 'klik.wav', vol: 0.45 },
  { at: W(13, 17), berkas: 'lonceng.wav', vol: 0.5 },
  { at: W(22, 17), berkas: 'ding.wav', vol: 0.4 },
  ...Array.from({ length: 17 }, (_, s) => ({
    at: serah(s) + 0.05, berkas: 'whoosh-bulu.wav', vol: 0.2,
  })),
];

// ===================== KOMPOSISI =====================
export const VideoPortofolioV2: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const totalDetik = DURASI_PORTOFOLIO_V2 + 0.5;
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <Latar />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 /><K9 />
      <K10 /><K11 /><K12 /><K13 /><K14 /><K15 /><K16 /><K17 /><K18 />
      <BrandingAtas mode="terang" />
      <BatangProgres selesaiPada={DURASI_PORTOFOLIO_V2} />
      <Audio
        src={staticFile('sfx/musik-latar.wav')}
        volume={(f) => {
          const t = f / FPS;
          const total = totalDetik;
          const naik = interpolate(t, [0, 1.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const turun = interpolate(t, [total - 1.6, total - 0.15], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return 0.15 * naik * turun;
        }}
        loop
      />
      <Audio src={staticFile('narasi-portofolio-v2.wav')} volume={1} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.at} src={`sfx/${c.berkas}`} volume={c.vol} />
      ))}
    </AbsoluteFill>
  );
};

export default VideoPortofolioV2;
export const PORTOFOLIO_V2_FRAMES = Math.ceil((DURASI_PORTOFOLIO_V2 + 0.5) * FPS);
