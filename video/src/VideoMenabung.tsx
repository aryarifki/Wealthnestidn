// VideoMenabung — video #12 "Menabung Saja Tidak Membuatmu Kaya — Ini
// Matematikanya" (Format 2 Kinetik, tema TERANG; sampul gelap terpisah).
// PILOT skill fusi wealthnest-dynamic-illustration (BRAND Aturan Produksi
// #14): setiap kalimat membawa GERAK ISI dari katalog primitif yang TERUS
// bergerak selama ketukannya (bukan membeku sesudah draw-in), memakai
// komponen kit/dinamis.tsx di mana katalog memetakannya, di atas lapisan
// latar hidup LatarAmbienHidup (D1/D2) dan lapisan kamera berdiri.
// Model teks KELOMPOK FRASA (BRAND (s)): satu frame hanya memuat kelompok
// frasa yang sedang berjalan; bangun kumulatif per kata hanya di dalam
// kelompok; serah-terima enam jurus dirotasikan kontinu lintas seluruh
// video (indeks kelompok global g: varian = SIKLUS[g % 6]).
// Ilustrasi DOMINAN (BRAND (o) amendemen dominasi), posisi berotasi per
// kalimat (bawah/kanan/kiri/bawah/tengah... tanpa pengulangan berurutan),
// ilustrasi MEMIMPIN: terbangun mulai LEAD = awal kalimat - 0,35 dtk.
// Retensi tingkat frasa pada batas K11->K12, K12->K13, K18->K19.
import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, staticFile,
} from 'remotion';
import propsData from './propsMenabung.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  AntreanMengalir, Baris, BatangProgres, BlokFrasa, BrandingAtas, FPS,
  Kata, KeluarSerah, KurvaGambarDiri, LatarAmbienHidup, RetakanMenyebar,
  Sfx, TimbanganBerayun, TumpukanTumbuh, fmtID, palet, quartikKeluar,
  ramp, useT,
} from './kit';
import type { VarianSerah } from './kit';

type Kalimat = { start: number; end: number; words: { w: string; s: number; e: number }[] };
const KAL = (propsData as { sentences: Kalimat[] }).sentences;
export const DURASI_MENABUNG = (propsData as { durasi: number }).durasi;

const W = (i: number, k: number) => KAL[k].words[i].s;
const WE = (i: number, k: number) => KAL[k].words[i].e;
const AKHIR = (k: number) => (k + 1 < KAL.length ? KAL[k + 1].start : DURASI_MENABUNG + 0.45);
const serah = (k: number) => (k + 1 < KAL.length ? KAL[k + 1].start : DURASI_MENABUNG + 0.45);
const LEAD = (k: number) => Math.max(0.02, KAL[k].start - 0.35);
const P = palet('terang');
const SERAH_DUR = 0.7;
const SIKLUS: VarianSerah[] = ['susutNaik', 'geserKiri', 'susutJatuh', 'geserKanan', 'susutDasar', 'susutHilang'];
const VS = (g: number): VarianSerah => SIKLUS[g % 6];

/** AMPLOP KELUAR ilustrasi (gerbang 25, integritas teks lintas transisi):
 * ilustrasi mulai keluar tepat setelah kalimatnya sendiri berakhir dan
 * SELESAI 0,15 dtk sebelum kalimat berikut mulai — keluar tuntas sebelum
 * masuk, agar elemen yang bergerak tidak pernah melintasi teks yang masih
 * tampil pada frame mana pun. */
const KELUAR = (k: number) => {
  const akhir = serah(k) - 0.15;
  const mulai = Math.min(KAL[k].end + 0.03, akhir - 0.3);
  return { pada: mulai, dur: akhir - mulai };
};

const svgLebar = (top: number, height: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={900} height={height} viewBox={`0 0 900 ${height}`}
    style={{ position: 'absolute', left: 90, top, overflow: 'visible' }}>{isi}</svg>
);
const svgSisi = (left: number, top: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={470} height={820} viewBox={`0 0 470 820`}
    style={{ position: 'absolute', left, top, overflow: 'visible' }}>{isi}</svg>
);

/** LAPISAN KAMERA BERDIRI (pola #11 v2): push-in terukur + pan mengikuti
 * posisi ilustrasi; latar dan branding TIDAK ikut kamera. */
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

/** GERBANG MASUK ilustrasi: komponen kit tidak menyembunyikan dirinya
 * sebelum `mulai` (plat/timbangan/penghitung kit tampil statis), jadi
 * setiap akar ilustrasi dibungkus gerbang opacity ini. */
const Gerbang: React.FC<{ dari: number; children: React.ReactNode }> = ({ dari, children }) => {
  const t = useT();
  // Profil masuk dua tahap (gerbang 25): plafon 0,3 selama ilustrasi
  // sebelumnya masih menyelesaikan keluarnya, lalu naik penuh — ilustrasi
  // yang masuk tidak pernah opak di atas teks yang belum tuntas keluar.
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

// ===================== K1 — rajin menabung bisa jadi alasan tidak kaya (bawah)
// A6: buku tabungan RAKSASA terisi; koin jatuh berputar masuk celengan
// TERUS berulang selama ketukan (gerak isi); kata "tidak pernah kaya" slam.
const IlusK1: React.FC = () => {
  const t = useT();
  const masuk = ramp(t, LEAD(0), 0.45);
  return svgLebar(960, 560, (
    <>
      <g opacity={masuk} transform={`translate(0 ${(1 - masuk) * 30})`}>
        {/* buku tabungan raksasa */}
        <rect x={215} y={120} width={470} height={400} rx={26} fill={P.aksenWadah} stroke={P.teks} strokeWidth={9} />
        <rect x={215} y={120} width={86} height={400} rx={26} fill={P.aksen} />
        <rect x={330} y={180} width={300} height={34} rx={10} fill={P.kartu} opacity={0.85} />
        <rect x={330} y={240} width={240} height={34} rx={10} fill={P.kartu} opacity={0.65} />
        <rect x={330} y={300} width={270} height={34} rx={10} fill={P.kartu} opacity={0.5} />
        {/* celengan di atas buku: slot + lingkaran kaca */}
        <rect x={352} y={58} width={196} height={26} rx={13} fill={P.teks} />
      </g>
      {/* koin jatuh berulang masuk slot (loop 1,5 dtk, 3 koin bergeser fase) */}
      {[0, 1, 2].map((i) => {
        const fase = ((t - LEAD(0)) / 1.5 + i / 3) % 1;
        if (t < LEAD(0) || fase < 0) return null;
        const y = -30 + fase * 96;
        const op = fase > 0.86 ? 1 - (fase - 0.86) / 0.14 : 1;
        return (
          <g key={i} opacity={op * masuk} transform={`translate(450 ${y}) rotate(${fase * 160})`}>
            <circle r={30} fill={P.aksen} stroke={P.teks} strokeWidth={5} />
            <text textAnchor="middle" dy={10} fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={30} fill={P.aksenTeks}>Rp</text>
          </g>
        );
      })}
      {/* kilau di sudut buku berdenyut */}
      <g opacity={masuk * (0.45 + 0.35 * Math.sin(t * 2.6))}>
        <path d="M742 130 l10 26 26 10 -26 10 -10 26 -10 -26 -26 -10 26 -10 Z" fill={P.aksen} />
      </g>
    </>
  ));
};
const K1: React.FC = () => (
  <Kamera dari={KAL[0].start} akhir={AKHIR(0)} serahPada={serah(0)} ty={-14}>
    <BlokFrasa topAktif={400} masukPada={W(0, 0)} selesaiPada={WE(4, 0)} serahPada={W(5, 0)} varianSerah={VS(0)}>
      <Baris>
        <Kata at={W(0, 0)} size={92}>Rajin</Kata>
        <Kata at={W(1, 0)} size={92} color={P.aksen}>MENABUNG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 0)} size={56} font="Jakarta" color={P.sub}>bisa</Kata>
        <Kata at={W(3, 0)} size={56} font="Jakarta" color={P.sub}>jadi</Kata>
        <Kata at={W(4, 0)} size={80}>alasan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(5, 0)} selesaiPada={WE(9, 0)} serahPada={serah(0)} varianSerah={VS(1)}>
      <Baris>
        <Kata at={W(5, 0)} size={56} font="Jakarta" color={P.sub}>kenapa</Kata>
        <Kata at={W(6, 0)} size={56} font="Jakarta" color={P.sub}>kamu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 0)} size={118} color={P.neg}>TIDAK</Kata>
        <Kata at={W(8, 0)} size={118} color={P.neg}>PERNAH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 0)} size={150} mode="wipe">KAYA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(0).pada} dur={KELUAR(0).dur} varian="kiri"><Gerbang dari={LEAD(0)}>
      <IlusK1 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K2 — bukan buruk, bukan kurang disiplin (kanan)
// A3 ungkap topeng: garis pembagi menyapu; dua panel negasi BESAR terisi
// muncul dari baliknya, dicoret pada katanya; panel berayun mikro terus.
const IlusK2: React.FC = () => {
  const t = useT();
  const ayun = Math.sin(t * 1.7) * 1.4;
  const ayun2 = Math.sin(t * 1.7 + 1.2) * 1.4;
  return svgSisi(520, 430, (
    <>
      {/* garis pembagi vertikal menyapu turun lebih dulu */}
      <rect x={228} y={30} width={10} height={740 * ramp(t, LEAD(1), 0.5)} fill={P.teks} rx={5} />
      {/* panel atas: "buruk" — jempol turun besar dicoret */}
      <g opacity={ramp(t, W(2, 1), 0.35)} transform={`rotate(${ayun} 235 190)`}>
        <rect x={35} y={40} width={400} height={300} rx={26} fill={P.lapis2} stroke={P.teks} strokeWidth={8} />
        <path d="M150 250 v-90 l14 -52 a26 26 0 0 1 50 10 l-8 42 h84 a24 24 0 0 1 23 30 l-12 52 a24 24 0 0 1 -23 18 h-128 Z"
          fill={P.neg} transform="translate(-12 6) scale(1.05)" />
      </g>
      <Gambar d="M70 80 L400 300" dari={W(4, 1)} dur={0.35} warna={P.neg} lebar={15} />
      {/* panel bawah: pengukur disiplin kosong dicoret */}
      <g opacity={ramp(t, W(6, 1), 0.35)} transform={`rotate(${ayun2} 235 560)`}>
        <rect x={35} y={410} width={400} height={300} rx={26} fill={P.aksenWadah} stroke={P.teks} strokeWidth={8} />
        <path d="M105 620 a130 130 0 0 1 260 0" fill="none" stroke={P.teks} strokeWidth={16} strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = Math.PI + (i / 4) * Math.PI;
          return <line key={i} x1={235 + 108 * Math.cos(a)} y1={620 + 108 * Math.sin(a)} x2={235 + 128 * Math.cos(a)} y2={620 + 128 * Math.sin(a)} stroke={P.teks} strokeWidth={8} />;
        })}
        <line x1={235} y1={620} x2={176} y2={540} stroke={P.neg} strokeWidth={13} strokeLinecap="round" />
        <circle cx={235} cy={620} r={15} fill={P.teks} />
      </g>
      <Gambar d="M70 450 L400 670" dari={W(10, 1)} dur={0.35} warna={P.neg} lebar={15} />
    </>
  ));
};
const K2: React.FC = () => (
  <Kamera dari={KAL[1].start} akhir={AKHIR(1)} serahPada={serah(1)} tx={-20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 1)} selesaiPada={WE(4, 1)} serahPada={W(5, 1)} varianSerah={VS(2)}>
      <Baris>
        <Kata at={W(0, 1)} size={72}>Bukan</Kata>
        <Kata at={W(1, 1)} size={48} font="Jakarta" color={P.sub}>karena</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 1)} size={64}>menabung</Kata>
        <Kata at={W(3, 1)} size={44} font="Jakarta" color={P.sub}>itu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 1)} size={104} color={P.neg}>BURUK,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(5, 1)} selesaiPada={WE(10, 1)} serahPada={serah(1)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(5, 1)} size={50} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(6, 1)} size={64}>bukan</Kata>
        <Kata at={W(7, 1)} size={44} font="Jakarta" color={P.sub}>karena</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 1)} size={56}>kamu</Kata>
        <Kata at={W(9, 1)} size={56}>kurang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 1)} size={88} mode="wipe">DISIPLIN.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(1).pada} dur={KELUAR(1).dur} varian="kanan"><Gerbang dari={LEAD(1)}>
      <IlusK2 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K3 — matematika bekerja diam-diam (kiri) =======
// C5 diagram bertahap: simpul -> tepi -> label simbol, terbangun satu per
// satu; paket data berjalan menyusuri tepi TERUS berulang (gerak isi).
const IlusK3: React.FC = () => {
  const t = useT();
  const simpul: { x: number; y: number; r: number; isi: string; pada: number }[] = [
    { x: 235, y: 130, r: 74, isi: '%', pada: W(3, 2) },
    { x: 92, y: 380, r: 58, isi: '×', pada: W(5, 2) },
    { x: 378, y: 380, r: 58, isi: '+', pada: W(6, 2) },
    { x: 235, y: 620, r: 66, isi: '=', pada: W(8, 2) },
  ];
  const tepi: { d: string; pada: number }[] = [
    { d: 'M200 190 L120 330', pada: W(5, 2) + 0.1 },
    { d: 'M270 190 L350 330', pada: W(6, 2) + 0.1 },
    { d: 'M110 435 L200 565', pada: W(8, 2) + 0.1 },
    { d: 'M360 435 L270 565', pada: W(8, 2) + 0.2 },
  ];
  // paket data: titik yang berjalan menyusuri tepi pertama & ketiga, loop
  const paket = (x0: number, y0: number, x1: number, y1: number, fase: number) => {
    const u = ((t - W(8, 2)) / 2.2 + fase) % 1;
    if (t < W(8, 2) || u < 0) return null;
    return <circle cx={x0 + (x1 - x0) * u} cy={y0 + (y1 - y0) * u} r={13} fill={P.aksen} stroke={P.kartu} strokeWidth={4} />;
  };
  return svgSisi(90, 430, (
    <>
      {/* buku tabungan kecil di belakang diagram (konteks "di belakang tabunganmu") */}
      <g opacity={0.5 * ramp(t, LEAD(2), 0.4)}>
        <rect x={300} y={660} width={150} height={120} rx={14} fill={P.lapis3} stroke={P.garis} strokeWidth={5} />
        <rect x={300} y={660} width={34} height={120} fill={P.lapis4} />
      </g>
      {tepi.map((e, i) => (
        <Gambar key={i} d={e.d} dari={e.pada} dur={0.4} warna={P.garis} lebar={8} />
      ))}
      {paket(200, 190, 120, 330, 0)}
      {paket(110, 435, 200, 565, 0.5)}
      {simpul.map((s, i) => {
        const m = ramp(t, s.pada, 0.35);
        const denyut = 1 + 0.04 * Math.sin(t * 2.2 + i * 1.4);
        return (
          <g key={i} opacity={m} transform={`translate(${s.x} ${s.y}) scale(${m * denyut})`}>
            <circle r={s.r} fill={i === 0 ? P.aksen : P.kartu} stroke={P.teks} strokeWidth={7} />
            <text textAnchor="middle" dy={s.r * 0.36} fontFamily="Baloo, sans-serif" fontWeight={800}
              fontSize={s.r * 1.05} fill={i === 0 ? P.aksenTeks : P.teks}>{s.isi}</text>
          </g>
        );
      })}
    </>
  ));
};
const K3: React.FC = () => (
  <Kamera dari={KAL[2].start} akhir={AKHIR(2)} serahPada={serah(2)} tx={20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 2)} selesaiPada={WE(3, 2)} serahPada={W(4, 2)} varianSerah={VS(4)}>
      <Baris>
        <Kata at={W(0, 2)} size={64}>Masalahnya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 2)} size={48} font="Jakarta" color={P.sub}>ada</Kata>
        <Kata at={W(2, 2)} size={48} font="Jakarta" color={P.sub}>pada</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 2)} size={76} color={P.aksen}>MATEMATIKA</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(4, 2)} selesaiPada={WE(9, 2)} serahPada={serah(2)} varianSerah={VS(5)}>
      <Baris>
        <Kata at={W(4, 2)} size={48} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(5, 2)} size={62}>bekerja</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 2)} size={76} color={P.aksen}>DIAM-DIAM</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 2)} size={44} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(8, 2)} size={56}>belakang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 2)} size={66}>tabunganmu.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(2).pada} dur={KELUAR(2).dur} varian="hilang"><Gerbang dari={LEAD(2)}>
      <IlusK3 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K4 — diajari sejak kecil (bawah) ================
// C2 lokal: tumpukan balok koin bertambah mengikuti frasa ajaran, lalu
// TERUS bertambah perlahan (1 balok / 1,1 dtk) dengan penghitung balok.
const IlusK4: React.FC = () => {
  const t = useT();
  const awal = LEAD(3);
  const lajuLambat = Math.max(0, (t - W(10, 3)) / 1.1);
  const jumlah = Math.min(14, Math.floor(Math.max(0, (t - awal) / 0.55)) + Math.floor(lajuLambat));
  const pecahan = Math.min(1, Math.max(0, (t - awal) / 0.55) % 1);
  return (
    <div style={{ position: 'absolute', left: 90, top: 915, width: 900, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{
        fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 64, color: P.teks,
        opacity: ramp(t, awal, 0.3),
      }}>
        {Math.max(0, jumlah)} <span style={{ fontSize: 44, color: P.sub }}>koin tertumpuk</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, marginTop: 22, height: 470, justifyContent: 'flex-start' }}>
        {Array.from({ length: 14 }, (_, i) => {
          const tampil = i < jumlah ? 1 : i === jumlah ? pecahan : 0;
          if (tampil <= 0) return <div key={i} style={{ height: 36 }} />;
          return (
            <div key={i} style={{
              width: 340 - (i % 5) * 16, height: 36, borderRadius: 11, alignSelf: 'center',
              background: i % 3 === 2 ? P.aksen : P.lapis4, border: `3px solid ${P.garis}`,
              transform: `scale(${0.4 + 0.6 * tampil}) translateY(${(1 - tampil) * -26}px)`, opacity: tampil,
            }} />
          );
        })}
      </div>
    </div>
  );
};
const K4: React.FC = () => (
  <Kamera dari={KAL[3].start} akhir={AKHIR(3)} serahPada={serah(3)} ty={-12}>
    <BlokFrasa topAktif={390} masukPada={W(0, 3)} selesaiPada={WE(4, 3)} serahPada={W(5, 3)} varianSerah={VS(6)}>
      <Baris>
        <Kata at={W(0, 3)} size={76}>Kita</Kata>
        <Kata at={W(1, 3)} size={76}>semua</Kata>
        <Kata at={W(2, 3)} size={76}>diajari</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 3)} size={56} font="Jakarta" color={P.sub}>sejak</Kata>
        <Kata at={W(4, 3)} size={84} color={P.aksen}>KECIL:</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(5, 3)} selesaiPada={WE(9, 3)} serahPada={W(10, 3)} varianSerah={VS(7)}>
      <Baris>
        <Kata at={W(5, 3)} size={84}>sisihkan</Kata>
        <Kata at={W(6, 3)} size={84}>uang,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 3)} size={84}>simpan</Kata>
        <Kata at={W(8, 3)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(9, 3)} size={84} color={P.aksen}>BANK,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(10, 3)} selesaiPada={WE(14, 3)} serahPada={serah(3)} varianSerah={VS(8)}>
      <Baris>
        <Kata at={W(10, 3)} size={72}>biarkan</Kata>
        <Kata at={W(11, 3)} size={52} font="Jakarta" color={P.sub}>ia</Kata>
        <Kata at={W(12, 3)} size={88} color={P.pos}>BERTUMBUH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 3)} size={52} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(14, 3)} size={80}>aman.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(3).pada} dur={KELUAR(3).dur} varian="turun"><Gerbang dari={LEAD(3)}>
      <IlusK4 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K5 — EMPATI: dana darurat (tengah) ==============
// B5 denyut: perisai RAKSASA terisi berdenyut lub-dub selama ketukan;
// cincin napas mengembang berulang. Tanda "hidup dan aman".
const IlusK5: React.FC = () => {
  const t = useT();
  const m = ramp(t, LEAD(4), 0.45);
  // lub-dub: dua ketuk per siklus 1,6 dtk
  const fase = ((t - LEAD(4)) % 1.6) / 1.6;
  const lub = Math.exp(-Math.pow((fase - 0.08) * 9, 2)) + 0.6 * Math.exp(-Math.pow((fase - 0.3) * 9, 2));
  const skala = (0.55 + 0.45 * m) * (1 + 0.045 * lub);
  return svgLebar(985, 540, (
    <>
      {[0, 1].map((i) => {
        const u = ((t - LEAD(4)) / 1.6 + i / 2) % 1;
        if (t < LEAD(4)) return null;
        return (
          <circle key={i} cx={450} cy={255} r={120 + u * 130} fill="none"
            stroke={P.pos} strokeWidth={6} opacity={(1 - u) * 0.4 * m} />
        );
      })}
      <g opacity={m} transform={`translate(450 255) scale(${skala})`}>
        <path d="M0 -185 C 60 -150, 120 -138, 165 -140 C 165 30, 130 130, 0 190 C -130 130, -165 30, -165 -140 C -120 -138, -60 -150, 0 -185 Z"
          fill={P.pos} stroke={P.teks} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-72 0 l48 50 l96 -104" stroke={P.kartu} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ));
};
const K5: React.FC = () => (
  <Kamera dari={KAL[4].start} akhir={AKHIR(4)} serahPada={serah(4)} ty={-8}>
    <BlokFrasa topAktif={400} masukPada={W(0, 4)} selesaiPada={WE(3, 4)} serahPada={W(4, 4)} varianSerah={VS(9)}>
      <Baris>
        <Kata at={W(0, 4)} size={84}>Nasihat</Kata>
        <Kata at={W(1, 4)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(2, 4)} size={84}>tidak</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 4)} size={110} color={P.pos}>SALAH.</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(4, 4)} selesaiPada={WE(8, 4)} serahPada={W(9, 4)} varianSerah={VS(10)}>
      <Baris>
        <Kata at={W(4, 4)} size={88}>Tabungan</Kata>
        <Kata at={W(5, 4)} size={52} font="Jakarta" color={P.sub}>memang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 4)} size={80}>tempat</Kata>
        <Kata at={W(7, 4)} size={80}>paling</Kata>
        <Kata at={W(8, 4)} size={96} color={P.pos}>AMAN</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(9, 4)} selesaiPada={WE(11, 4)} serahPada={serah(4)} varianSerah={VS(11)}>
      <Baris>
        <Kata at={W(9, 4)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(10, 4)} size={88}>dana</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 4)} size={110} mode="wipe">DARURATMU.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(4).pada} dur={KELUAR(4).dur} varian="hilang"><Gerbang dari={LEAD(4)}>
      <IlusK5 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K6 — aman disimpan vs membangun kekayaan (bawah)
// C3 TimbanganBerayun kit: ayunan fisik + ayunan mikro tak pernah nol.
const K6: React.FC = () => (
  <Kamera dari={KAL[5].start} akhir={AKHIR(5)} serahPada={serah(5)} ty={-12}>
    <BlokFrasa topAktif={390} masukPada={W(0, 5)} selesaiPada={WE(3, 5)} serahPada={W(4, 5)} varianSerah={VS(12)}>
      <Baris>
        <Kata at={W(0, 5)} size={56} font="Jakarta" color={P.sub}>Tapi</Kata>
        <Kata at={W(1, 5)} size={92} color={P.pos}>AMAN</Kata>
        <Kata at={W(2, 5)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 5)} size={92}>disimpan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(4, 5)} selesaiPada={WE(7, 5)} serahPada={W(8, 5)} varianSerah={VS(13)}>
      <Baris>
        <Kata at={W(4, 5)} size={88}>tidak</Kata>
        <Kata at={W(5, 5)} size={88}>sama</Kata>
        <Kata at={W(6, 5)} size={52} font="Jakarta" color={P.sub}>dengan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 5)} size={96} color={P.aksen}>CUKUP</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(8, 5)} selesaiPada={WE(10, 5)} serahPada={serah(5)} varianSerah={VS(14)}>
      <Baris>
        <Kata at={W(8, 5)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(9, 5)} size={84}>membangun</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 5)} size={120} mode="wipe">KEKAYAAN.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(5).pada} dur={KELUAR(5).dur} varian="turun"><Gerbang dari={LEAD(5)}>
      <div style={{ position: 'absolute', left: 130, top: 950 }}>
        <TimbanganBerayun mode="terang" mulai={LEAD(5)} miring={0.4} labelKiri="AMAN" labelKanan="KAYA" lebar={820} ukuranLabel={42} />
      </div>
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K7 — bunga tabungan 0,5% (kanan) ================
// A5 hitung naik lokal: penghitung persen quartic mendarat di 0,5% tepat
// di akhir frasa angka; tetesan bunga menetes terus ke cangkir kecil.
const IlusK7: React.FC = () => {
  const t = useT();
  const dari = W(7, 6);
  const sampai = WE(12, 6);
  const p = Math.min(1, Math.max(0, (t - dari) / Math.max(0.1, sampai - dari)));
  const nilai = 0.5 * quartikKeluar(p);
  const teksNilai = p >= 1 ? '0,5%' : `${nilai.toFixed(2).replace('.', ',')}%`;
  const darat = p >= 1 ? 1 + 0.05 * Math.exp(-6 * (t - sampai)) * Math.cos(13 * (t - sampai)) : 1;
  const masuk = ramp(t, LEAD(6), 0.35);
  return (
    <div style={{ position: 'absolute', left: 540, top: 560, width: 450, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: masuk }}>
      <div style={{
        fontFamily: 'Anton, sans-serif', fontSize: 190, color: P.teks, lineHeight: 1,
        transform: `scale(${darat})`, opacity: t >= dari ? 1 : 0,
      }}>
        {teksNilai}
      </div>
      <div style={{ fontFamily: "'Jakarta', sans-serif", fontSize: 46, fontWeight: 700, color: P.sub, marginTop: 10, opacity: t >= dari ? 1 : 0 }}>
        bunga per tahun
      </div>
      {/* tetesan bunga: tetes jatuh berulang ke cangkir */}
      <svg width={300} height={330} viewBox="0 0 300 330" style={{ marginTop: 26 }}>
        <path d="M60 250 h180 l-16 62 a18 18 0 0 1 -18 14 h-112 a18 18 0 0 1 -18 -14 Z" fill={P.lapis3} stroke={P.teks} strokeWidth={7} />
        <rect x={86} y={268} width={128} height={16} fill={P.aksen} opacity={0.75} />
        {[0, 1].map((i) => {
          const u = ((t - LEAD(6)) / 1.9 + i / 2) % 1;
          if (t < LEAD(6)) return null;
          return (
            <g key={i} opacity={u > 0.8 ? 0 : 0.9} transform={`translate(150 ${10 + u * 225})`}>
              <path d="M0 -16 C 10 2, 13 8, 0 18 C -13 8, -10 2, 0 -16 Z" fill={P.aksen} />
            </g>
          );
        })}
        <circle cx={150} cy={26} r={17} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
        <text x={150} y={35} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={22} fill={P.aksenWadahTeks}>%</text>
      </svg>
    </div>
  );
};
const K7: React.FC = () => (
  <Kamera dari={KAL[6].start} akhir={AKHIR(6)} serahPada={serah(6)} tx={-20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 6)} selesaiPada={WE(4, 6)} serahPada={W(5, 6)} varianSerah={VS(15)}>
      <Baris>
        <Kata at={W(0, 6)} size={72}>Bunga</Kata>
        <Kata at={W(1, 6)} size={64}>tabungan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 6)} size={44} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(3, 6)} size={62}>bank</Kata>
        <Kata at={W(4, 6)} size={62}>besar</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(5, 6)} selesaiPada={WE(6, 6)} serahPada={W(7, 6)} varianSerah={VS(16)}>
      <Baris>
        <Kata at={W(5, 6)} size={56} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(6, 6)} size={56} font="Jakarta" color={P.sub}>sekitar</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(7, 6)} selesaiPada={WE(12, 6)} serahPada={serah(6)} varianSerah={VS(17)}>
      <Baris>
        <Kata at={W(7, 6)} size={96} color={P.aksen}>NOL</Kata>
        <Kata at={W(8, 6)} size={96} color={P.aksen}>KOMA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 6)} size={96} color={P.aksen}>LIMA</Kata>
        <Kata at={W(10, 6)} size={96} color={P.aksen}>PERSEN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 6)} size={52} font="Jakarta" color={P.sub}>per</Kata>
        <Kata at={W(12, 6)} size={64}>tahun.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(6).pada} dur={KELUAR(6).dur} varian="hilang"><Gerbang dari={LEAD(6)}>
      <IlusK7 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K8 — harga naik 3% per tahun (bawah) ============
// A2 KurvaGambarDiri kit: kurva inflasi kumulatif 0 -> 3,0% menggambar
// diri; proyeksi putus-putus merayap sesudah garis utama selesai.
const IlusK8: React.FC = () => {
  const t = useT();
  const data = [0, 0.3, 0.55, 0.85, 1.1, 1.4, 1.65, 1.95, 2.2, 2.5, 2.75, 3.0];
  const selesaiGaris = W(3, 7) + 0.32 + (WE(7, 7) - W(3, 7));
  const rayap = Math.min(1, Math.max(0, (t - selesaiGaris) / 2.6));
  return (
    <div style={{ position: 'absolute', left: 100, top: 1010 }}>
      <KurvaGambarDiri
        mode="terang" data={data} mulai={W(3, 7)}
        durasi={Math.max(0.8, WE(7, 7) - W(3, 7))}
        formatNilai={(n) => `${n.toFixed(1).replace('.', ',')}%`}
        lebar={880} tinggi={400}
      />
      {/* proyeksi putus-putus: terus merayap naik sesudah garis utama */}
      <svg width={880} height={120} viewBox="0 0 880 120" style={{ position: 'absolute', left: 0, top: 6 }}>
        <path d="M790 108 L868 22" fill="none" stroke={P.neg} strokeWidth={7} strokeDasharray="12 12"
          pathLength={1} strokeDashoffset={1 - rayap} opacity={rayap > 0 ? 0.8 : 0} />
      </svg>
      <div style={{
        position: 'absolute', left: 8, top: 448, fontFamily: "'Jakarta', sans-serif",
        fontSize: 46, fontWeight: 700, color: P.sub, opacity: ramp(t, W(2, 7), 0.3),
      }}>
        kenaikan harga kumulatif per tahun
      </div>
    </div>
  );
};
const K8: React.FC = () => (
  <Kamera dari={KAL[7].start} akhir={AKHIR(7)} serahPada={serah(7)} ty={-14}>
    <BlokFrasa topAktif={400} masukPada={W(0, 7)} selesaiPada={WE(2, 7)} serahPada={W(3, 7)} varianSerah={VS(18)}>
      <Baris>
        <Kata at={W(0, 7)} size={56} font="Playfair" italic color={P.aksen}>Sementara</Kata>
        <Kata at={W(1, 7)} size={88}>harga-harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 7)} size={110} color={P.neg}>NAIK</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(3, 7)} selesaiPada={WE(7, 7)} serahPada={W(8, 7)} varianSerah={VS(19)}>
      <Baris>
        <Kata at={W(3, 7)} size={56} font="Jakarta" color={P.sub}>sekitar</Kata>
        <Kata at={W(4, 7)} size={110} color={P.neg}>TIGA</Kata>
        <Kata at={W(5, 7)} size={110} color={P.neg}>PERSEN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 7)} size={52} font="Jakarta" color={P.sub}>per</Kata>
        <Kata at={W(7, 7)} size={72}>tahun,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(8, 7)} selesaiPada={WE(11, 7)} serahPada={serah(7)} varianSerah={VS(20)}>
      <Baris>
        <Kata at={W(8, 7)} size={52} font="Jakarta" color={P.sub}>menurut</Kata>
        <Kata at={W(9, 7)} size={72}>data</Kata>
        <Kata at={W(10, 7)} size={88} color={P.aksen}>INFLASI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 7)} size={72}>terbaru.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(7).pada} dur={KELUAR(7).dur} varian="turun"><Gerbang dari={LEAD(7)}>
      <IlusK8 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K9 — uang berlari 0,5%, harga 6x (kiri) =========
// A2 dua garis lokal: garis uang landai dan garis harga menanjak berlari
// bersamaan; jurang terisi negatif; keduanya TERUS merayap sesudah gambar
// utama selesai (perpanjangan menggambar lambat).
const IlusK9: React.FC = () => {
  const t = useT();
  const dari = W(2, 8);
  const durUtama = Math.max(0.6, WE(7, 8) - dari);
  const pUtama = ramp(t, dari, durUtama);
  const pLanjut = Math.min(1, Math.max(0, (t - (dari + durUtama)) / Math.max(0.6, WE(11, 8) - (dari + durUtama))));
  const masuk = ramp(t, LEAD(8), 0.35);
  return svgSisi(90, 430, (
    <>
      <g opacity={masuk}>
        <path d="M40 700 L40 90 M40 700 L430 700" stroke={P.garis} strokeWidth={7} fill="none" />
        {/* bidang jurang di antara garis harga (curam) dan garis uang (landai) */}
        <path d="M60 640 C 170 555, 300 415, 400 295 L400 622 C 300 648, 170 662, 60 668 Z"
          fill={P.neg} opacity={0.22 * pUtama} />
        {/* garis harga menanjak curam + perpanjangannya */}
        <path d="M60 640 C 170 555, 300 415, 400 295" fill="none" stroke={P.neg} strokeWidth={10}
          strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pUtama} />
        <path d="M400 295 C 415 278, 425 262, 432 244" fill="none" stroke={P.neg} strokeWidth={10}
          strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pLanjut} />
        {/* garis uang landai + perpanjangannya */}
        <path d="M60 668 C 170 662, 300 648, 400 622" fill="none" stroke={P.aksen} strokeWidth={10}
          strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pUtama} />
        <path d="M400 622 C 415 618, 425 614, 432 608" fill="none" stroke={P.aksen} strokeWidth={10}
          strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pLanjut} />
        <circle cx={400 + 32 * pLanjut} cy={295 - 51 * pLanjut} r={13} fill={P.neg} stroke={P.kartu} strokeWidth={4} opacity={pUtama} />
        <circle cx={400 + 32 * pLanjut} cy={622 - 14 * pLanjut} r={13} fill={P.aksen} stroke={P.kartu} strokeWidth={4} opacity={pUtama} />
        <text x={388} y={268} textAnchor="end" fontFamily="'Jakarta', sans-serif" fontSize={40} fontWeight={700} fill={P.neg} opacity={pUtama}>harga 3%</text>
        <text x={238} y={596} fontFamily="'Jakarta', sans-serif" fontSize={40} fontWeight={700} fill={P.aksen} opacity={pUtama}>uangmu 0,5%</text>
      </g>
    </>
  ));
};
const K9: React.FC = () => (
  <Kamera dari={KAL[8].start} akhir={AKHIR(8)} serahPada={serah(8)} tx={20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 8)} selesaiPada={WE(4, 8)} serahPada={W(5, 8)} varianSerah={VS(21)}>
      <Baris>
        <Kata at={W(0, 8)} size={60}>Artinya</Kata>
        <Kata at={W(1, 8)} size={60}>uangmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 8)} size={72}>berlari</Kata>
        <Kata at={W(3, 8)} size={64}>setengah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 8)} size={84} color={P.aksen}>PERSEN,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(5, 8)} selesaiPada={WE(7, 8)} serahPada={W(8, 8)} varianSerah={VS(22)}>
      <Baris>
        <Kata at={W(5, 8)} size={50} font="Playfair" italic color={P.aksen}>sementara</Kata>
        <Kata at={W(6, 8)} size={64}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 8)} size={72}>berlari</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(8, 8)} selesaiPada={WE(11, 8)} serahPada={serah(8)} varianSerah={VS(23)}>
      <Baris>
        <Kata at={W(8, 8)} size={120} color={P.neg}>ENAM</Kata>
        <Kata at={W(9, 8)} size={84} color={P.neg}>KALI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 8)} size={60}>lebih</Kata>
        <Kata at={W(11, 8)} size={84} mode="wipe">CEPAT.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(8).pada} dur={KELUAR(8).dur} varian="hilang"><Gerbang dari={LEAD(8)}>
      <IlusK9 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K10 — selisih kecil menjadi jurang (tengah) =====
// C4 fase awal: pelat grafik selisih; jarum tekanan naik; retak MIKRO
// tunggal merayap pada kata "jurang"; titik benturan berdenyut sesudahnya.
const IlusK10: React.FC = () => {
  const t = useT();
  const masuk = ramp(t, LEAD(9), 0.4);
  const retak = ramp(t, W(12, 9), 0.85);
  const denyut = t > W(12, 9) + 0.85 ? 1 + 0.16 * Math.sin((t - W(12, 9)) * 5.3) : 1;
  return svgLebar(990, 520, (
    <>
      <g opacity={masuk}>
        <rect x={90} y={30} width={720} height={440} rx={24} fill={P.lapis2} stroke={P.garis} strokeWidth={5} />
        {/* dua garis selisih di dalam pelat */}
        <path d="M130 380 C 300 350, 520 250, 770 130" fill="none" stroke={P.neg} strokeWidth={9} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ramp(t, W(0, 9), 1.6)} />
        <path d="M130 400 C 320 392, 540 372, 770 350" fill="none" stroke={P.aksen} strokeWidth={9} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ramp(t, W(0, 9), 1.6)} />
        {/* jarum tekanan kecil di sudut pelat */}
        <g transform="translate(196 128)">
          <path d="M-58 22 A 62 62 0 0 1 58 22" fill="none" stroke={P.garis} strokeWidth={9} />
          <line x1={0} y1={22} x2={0} y2={-34} stroke={P.neg} strokeWidth={7} strokeLinecap="round"
            transform={`rotate(${-58 + 116 * quartikKeluar(Math.min(1, Math.max(0, (t - LEAD(9)) / 2.4)))})`} />
          <circle r={9} fill={P.teks} />
        </g>
        {/* retak mikro tunggal dari tepi atas pelat */}
        <path d="M520 30 L506 92 L528 138 L510 196" fill="none" stroke={P.teks} strokeWidth={6}
          strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - retak} />
        <circle cx={520} cy={30} r={11 * denyut} fill={P.neg} opacity={retak > 0 ? 0.9 : 0} />
      </g>
    </>
  ));
};
const K10: React.FC = () => (
  <Kamera dari={KAL[9].start} akhir={AKHIR(9)} serahPada={serah(9)} ty={-8}>
    <BlokFrasa topAktif={400} masukPada={W(0, 9)} selesaiPada={WE(3, 9)} serahPada={W(4, 9)} varianSerah={VS(24)}>
      <Baris>
        <Kata at={W(0, 9)} size={80}>Setiap</Kata>
        <Kata at={W(1, 9)} size={80}>tahun</Kata>
        <Kata at={W(2, 9)} size={80}>selisihnya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 9)} size={96} color={P.aksen}>KECIL,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(4, 9)} selesaiPada={WE(6, 9)} serahPada={W(7, 9)} varianSerah={VS(25)}>
      <Baris>
        <Kata at={W(4, 9)} size={84}>nyaris</Kata>
        <Kata at={W(5, 9)} size={84}>tidak</Kata>
        <Kata at={W(6, 9)} size={84}>terasa.</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(7, 9)} selesaiPada={WE(9, 9)} serahPada={W(10, 9)} varianSerah={VS(26)}>
      <Baris>
        <Kata at={W(7, 9)} size={96}>Sepuluh</Kata>
        <Kata at={W(8, 9)} size={96}>tahun</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 9)} size={80}>kemudian,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(10, 9)} selesaiPada={WE(13, 9)} serahPada={serah(9)} varianSerah={VS(27)}>
      <Baris>
        <Kata at={W(10, 9)} size={80}>selisih</Kata>
        <Kata at={W(11, 9)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(12, 9)} size={80}>menjadi</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 9)} size={140} color={P.neg}>JURANG.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(9).pada} dur={KELUAR(9).dur} varian="kanan"><Gerbang dari={LEAD(9)}>
      <IlusK10 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K11 — contoh sepuluh juta rupiah (kanan) ========
// C2 TumpukanTumbuh kit: penghitung + tumpukan berjalan sepanjang kalimat;
// cincin putus-putus berputar lambat mengelilingi tumpukan pada kata
// "tidak pernah kamu sentuh" (tabungan yang tak tersentuh).
const K11: React.FC = () => {
  const t = useT();
  const cincin = ramp(t, W(10, 10), 0.5);
  return (
    <Kamera dari={KAL[10].start} akhir={AKHIR(10)} serahPada={serah(10)} tx={-20}>
      <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 10)} selesaiPada={WE(4, 10)} serahPada={W(5, 10)} varianSerah={VS(28)}>
        <Baris>
          <Kata at={W(0, 10)} size={64}>Ambil</Kata>
          <Kata at={W(1, 10)} size={64}>contoh</Kata>
        </Baris>
        <Baris>
          <Kata at={W(2, 10)} size={76} color={P.aksen}>SEPULUH</Kata>
          <Kata at={W(3, 10)} size={76} color={P.aksen}>JUTA</Kata>
        </Baris>
        <Baris>
          <Kata at={W(4, 10)} size={72}>rupiah</Kata>
        </Baris>
      </BlokFrasa>
      <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(5, 10)} selesaiPada={WE(9, 10)} serahPada={W(10, 10)} varianSerah={VS(29)}>
        <Baris>
          <Kata at={W(5, 10)} size={48} font="Jakarta" color={P.sub}>yang</Kata>
          <Kata at={W(6, 10)} size={58}>kamu</Kata>
          <Kata at={W(7, 10)} size={58}>simpan</Kata>
        </Baris>
        <Baris>
          <Kata at={W(8, 10)} size={62}>hari</Kata>
          <Kata at={W(9, 10)} size={62}>ini</Kata>
        </Baris>
      </BlokFrasa>
      <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(10, 10)} selesaiPada={WE(14, 10)} serahPada={serah(10)} varianSerah={VS(30)}
        retensiSampai={W(3, 11)} retensiNaik={170}>
        <Baris>
          <Kata at={W(10, 10)} size={50} font="Playfair" italic color={P.aksen}>dan</Kata>
          <Kata at={W(11, 10)} size={62}>tidak</Kata>
          <Kata at={W(12, 10)} size={62}>pernah</Kata>
        </Baris>
        <Baris>
          <Kata at={W(13, 10)} size={58}>kamu</Kata>
          <Kata at={W(14, 10)} size={72} mode="wipe">SENTUH.</Kata>
        </Baris>
      </BlokFrasa>
      <KeluarSerah pada={KELUAR(10).pada} dur={KELUAR(10).dur} varian="naik"><Gerbang dari={LEAD(10)}>
        {/* Bungkus skala 0,85 + geser kiri: label penghitung akhir
            "Rp10.000.000" (12 glif pada 92px) semula berpusat di x±828 dan
            tepi kanannya keluar bingkai pada frame mapan (temuan QC final
            2026-12-08, RENCANA-QC-FINAL titik awas 1). Sesudah skala, tepi
            kanan label ±955 dan dasar tumpukan tetap di atas jalur K12. */}
        <div style={{ position: 'absolute', inset: 0, transform: 'translateX(-70px) scale(0.85)', transformOrigin: '50% 50%' }}>
        <div style={{ position: 'absolute', left: 545, top: 600 }}>
          <TumpukanTumbuh
            mode="terang" ke={10000000} mulai={W(2, 10)}
            durasi={Math.max(1.2, WE(13, 10) - W(2, 10))}
            jumlahBlok={8} format={(n) => `Rp${fmtID(n)}`}
          />
        </div>
        <svg width={520} height={700} viewBox="0 0 520 700"
          style={{ position: 'absolute', left: 520, top: 570, overflow: 'visible', opacity: cincin }}>
          <ellipse cx={260} cy={350} rx={238} ry={322} fill="none" stroke={P.aksen} strokeWidth={5}
            strokeDasharray="16 14" strokeDashoffset={-t * 22} opacity={0.65} />
        </svg>
        </div>
      </Gerbang></KeluarSerah>
    </Kamera>
  );
};

// ===================== K12 — sepuluh tahun lagi: Rp10,5 juta (bawah) ===
// A5 hitung naik berat lokal: penghitung quartic lambat dari
// Rp10.000.000 ke Rp10.511.401 selama frasa angkanya; batang tumbuh di
// jalur panjang (ujung jalur = keranjang K13, tanpa figur) merayap terus.
const IlusK12: React.FC = () => {
  const t = useT();
  const dari = W(9, 11);
  const sampai = WE(14, 11);
  const p = Math.min(1, Math.max(0, (t - dari) / Math.max(0.1, sampai - dari)));
  const nilai = 10000000 + (10511401 - 10000000) * quartikKeluar(p);
  const darat = p >= 1 ? 1 + 0.04 * Math.exp(-6 * (t - sampai)) * Math.cos(13 * (t - sampai)) : 1;
  const lebarIsi = 900 * 0.038 * quartikKeluar(p) + (p >= 1 ? Math.min(10, (t - sampai) * 3) : 0);
  const masuk = ramp(t, LEAD(11), 0.35);
  return (
    <div style={{ position: 'absolute', left: 90, top: 1000, width: 900, opacity: masuk }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <svg width={86} height={86} viewBox="0 0 86 86">
          <rect x={6} y={14} width={74} height={66} rx={10} fill={P.kartu} stroke={P.teks} strokeWidth={6} />
          <rect x={6} y={14} width={74} height={20} fill={P.aksenWadah} />
          <line x1={24} y1={4} x2={24} y2={20} stroke={P.teks} strokeWidth={7} strokeLinecap="round" />
          <line x1={62} y1={4} x2={62} y2={20} stroke={P.teks} strokeWidth={7} strokeLinecap="round" />
          <text x={43} y={66} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={34} fill={P.teks}>10</text>
        </svg>
        <div style={{
          fontFamily: 'Anton, sans-serif', fontSize: 104, color: P.teks, lineHeight: 1,
          transform: `scale(${darat})`, transformOrigin: '0 50%', opacity: t >= dari ? 1 : 0,
        }}>
          Rp{fmtID(nilai)}
        </div>
      </div>
      {/* jalur tumbuh: isi aksen merayap di jalur panjang menuju keranjang */}
      <div style={{ marginTop: 44, position: 'relative', width: 900, height: 40 }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 20, background: P.lapis3 }} />
        <div style={{
          position: 'absolute', left: 0, top: 0, height: 40, borderRadius: 20,
          width: Math.max(14, lebarIsi), background: P.aksen, opacity: t >= dari ? 1 : 0,
        }} />
        <svg width={64} height={64} viewBox="0 0 64 64" style={{ position: 'absolute', right: -6, top: -14, opacity: 0.85 }}>
          <path d="M10 22 h44 l-6 30 a8 8 0 0 1 -8 6 h-16 a8 8 0 0 1 -8 -6 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={4} />
          <path d="M20 22 l8 -12 M44 22 l-8 -12" stroke={P.teks} strokeWidth={4} strokeLinecap="round" />
        </svg>
      </div>
      <div style={{
        marginTop: 16, fontFamily: "'Jakarta', sans-serif", fontSize: 44,
        fontWeight: 700, color: P.sub, opacity: t >= dari ? 1 : 0,
      }}>
        pertumbuhan tabungan dalam 10 tahun
      </div>
    </div>
  );
};
const K12: React.FC = () => (
  <Kamera dari={KAL[11].start} akhir={AKHIR(11)} serahPada={serah(11)} ty={-14}>
    <BlokFrasa topAktif={400} masukPada={W(0, 11)} selesaiPada={WE(2, 11)} serahPada={W(3, 11)} varianSerah={VS(31)}>
      <Baris>
        <Kata at={W(0, 11)} size={96}>Sepuluh</Kata>
        <Kata at={W(1, 11)} size={96}>tahun</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 11)} size={80}>lagi,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(3, 11)} selesaiPada={WE(8, 11)} serahPada={W(9, 11)} varianSerah={VS(32)}>
      <Baris>
        <Kata at={W(3, 11)} size={80}>tabungan</Kata>
        <Kata at={W(4, 11)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(5, 11)} size={52} font="Jakarta" color={P.sub}>hanya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 11)} size={80}>tumbuh</Kata>
        <Kata at={W(7, 11)} size={72}>menjadi</Kata>
        <Kata at={W(8, 11)} size={52} font="Jakarta" color={P.sub}>sekitar</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(9, 11)} selesaiPada={WE(14, 11)} serahPada={serah(11)} varianSerah={VS(33)}
      retensiSampai={W(6, 12)} retensiNaik={170}>
      <Baris>
        <Kata at={W(9, 11)} size={88} color={P.aksen}>SEPULUH</Kata>
        <Kata at={W(10, 11)} size={88} color={P.aksen}>JUTA</Kata>
        <Kata at={W(11, 11)} size={88} color={P.aksen}>LIMA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 11)} size={88} color={P.aksen}>RATUS</Kata>
        <Kata at={W(13, 11)} size={88} color={P.aksen}>RIBU</Kata>
        <Kata at={W(14, 11)} size={88}>rupiah.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(11).pada} dur={KELUAR(11).dur} varian="hilang"><Gerbang dari={LEAD(11)}>
      <IlusK12 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K13 — keranjang belanja Rp13,4 juta (kiri) ======
// A2 varian label harga: keranjang RAKSASA terisi; label harganya naik
// menyusuri sisi keranjang melintasi garis batas Rp10,5 JT (level K12)
// sambil penghitung label berjalan ke Rp13.439.164; keranjang bergoyang.
const IlusK13: React.FC = () => {
  const t = useT();
  const dari = W(12, 12);
  const sampai = WE(18, 12);
  const p = Math.min(1, Math.max(0, (t - dari) / Math.max(0.1, sampai - dari)));
  const nilai = 10000000 + (13439164 - 10000000) * quartikKeluar(p);
  const yLabel = 600 - 330 * quartikKeluar(p);
  const goyang = Math.sin(t * 1.9) * 1.6;
  const masuk = ramp(t, LEAD(12), 0.4);
  return svgSisi(90, 430, (
    <>
      <g opacity={masuk}>
        {/* garis batas level tabungan K12 */}
        <line x1={16} y1={342} x2={454} y2={342} stroke={P.aksen} strokeWidth={5} strokeDasharray="14 10" opacity={ramp(t, W(6, 12), 0.3)} />
        <text x={454} y={250} textAnchor="end" fontFamily="'Jakarta', sans-serif" fontSize={36} fontWeight={700} fill={P.aksen} opacity={ramp(t, W(6, 12), 0.3)}>Rp10,5 JT</text>
        <g transform={`rotate(${goyang} 235 560)`}>
          {/* barang belanjaan */}
          <g opacity={ramp(t, W(3, 12), 0.35)}>
            <rect x={120} y={300} width={86} height={130} rx={10} fill={P.kartu} stroke={P.teks} strokeWidth={6} />
            <rect x={120} y={300} width={86} height={34} fill={P.neg} />
            <path d="M225 430 c-6 -52 26 -84 66 -84 c34 0 52 26 44 56 c28 -8 44 10 40 30 c-4 22 -30 30 -52 24 c-30 14 -84 4 -98 -26 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
            <circle cx={150} cy={452} r={24} fill={P.kartu} stroke={P.teks} strokeWidth={5} />
            <circle cx={205} cy={458} r={24} fill={P.kartu} stroke={P.teks} strokeWidth={5} />
            <rect x={318} y={330} width={44} height={100} rx={12} fill={P.pos} stroke={P.teks} strokeWidth={5} />
          </g>
          {/* keranjang */}
          <path d="M70 440 h330 l-34 240 a26 26 0 0 1 -26 22 h-210 a26 26 0 0 1 -26 -22 Z" fill={P.lapis3} stroke={P.teks} strokeWidth={8} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={92 + i * 4} y1={500 + i * 52} x2={378 - i * 4} y2={500 + i * 52} stroke={P.garis} strokeWidth={6} />
          ))}
          <path d="M120 440 l-34 -74 M350 440 l34 -74" stroke={P.teks} strokeWidth={9} strokeLinecap="round" />
          <circle cx={150} cy={742} r={17} fill={P.teks} />
          <circle cx={320} cy={742} r={17} fill={P.teks} />
        </g>
        {/* label harga yang naik melintasi garis batas */}
        <g opacity={t >= dari ? 1 : 0} transform={`translate(145 ${yLabel})`}>
          <rect x={0} y={0} width={320} height={84} rx={14} fill={P.neg} stroke={P.kartu} strokeWidth={4} />
          <text x={160} y={57} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={44} fill="#FFFFFF">
            Rp{fmtID(nilai)}
          </text>
        </g>
      </g>
    </>
  ));
};
const K13: React.FC = () => (
  <Kamera dari={KAL[12].start} akhir={AKHIR(12)} serahPada={serah(12)} tx={20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 12)} selesaiPada={WE(5, 12)} serahPada={W(6, 12)} varianSerah={VS(34)}>
      <Baris>
        <Kata at={W(0, 12)} size={56} font="Jakarta" color={P.sub}>Tapi</Kata>
        <Kata at={W(1, 12)} size={64}>keranjang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 12)} size={64}>belanja</Kata>
        <Kata at={W(3, 12)} size={44} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 12)} size={58}>hari</Kata>
        <Kata at={W(5, 12)} size={58}>ini</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(6, 12)} selesaiPada={WE(8, 12)} serahPada={W(9, 12)} varianSerah={VS(35)}>
      <Baris>
        <Kata at={W(6, 12)} size={62}>berharga</Kata>
        <Kata at={W(7, 12)} size={66} color={P.aksen}>SEPULUH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 12)} size={66} color={P.aksen}>JUTA,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(9, 12)} selesaiPada={WE(11, 12)} serahPada={W(12, 12)} varianSerah={VS(36)}>
      <Baris>
        <Kata at={W(9, 12)} size={62}>harganya</Kata>
        <Kata at={W(10, 12)} size={56}>sudah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 12)} size={62}>menjadi</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(12, 12)} selesaiPada={WE(16, 12)} serahPada={W(17, 12)} varianSerah={VS(37)}>
      <Baris>
        <Kata at={W(12, 12)} size={72} color={P.neg}>TIGA</Kata>
        <Kata at={W(13, 12)} size={72} color={P.neg}>BELAS</Kata>
        <Kata at={W(14, 12)} size={72} color={P.neg}>JUTA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(15, 12)} size={72} color={P.neg}>EMPAT</Kata>
        <Kata at={W(16, 12)} size={72} color={P.neg}>RATUS</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(17, 12)} selesaiPada={WE(18, 12)} serahPada={serah(12)} varianSerah={VS(38)}>
      <Baris>
        <Kata at={W(17, 12)} size={72} color={P.neg}>RIBU</Kata>
        <Kata at={W(18, 12)} size={72}>rupiah.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(12).pada} dur={KELUAR(12).dur} varian="turun"><Gerbang dari={LEAD(12)}>
      <IlusK13 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K14 — daya beli menyusut seperlima (bawah) ======
// C4 RetakanMenyebar kit penuh: retakan bercabang di pelat; figur daya
// beli riil (Rp7.821.470, dari blok verifikasi naskah) menyusut di atas.
const IlusK14: React.FC = () => {
  const t = useT();
  const susut = 1 - 0.09 * ramp(t, LEAD(13) + 1.15, 1.3);
  return (
    <>
      <div style={{
        position: 'absolute', left: 90, top: 868, width: 900, textAlign: 'center',
        transform: `scale(${susut})`, opacity: ramp(t, LEAD(13), 0.35),
      }}>
        <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 88, color: P.neg }}>Rp7.821.470</span>
        <div style={{ fontFamily: "'Jakarta', sans-serif", fontSize: 46, fontWeight: 700, color: P.sub, marginTop: 2 }}>
          daya beli riil yang tersisa
        </div>
      </div>
      <div style={{ position: 'absolute', left: 197, top: 1045, transform: 'scale(0.72)', transformOrigin: '0 0' }}>
        <RetakanMenyebar mode="terang" mulai={LEAD(13)} tekanan={0.9} lebar={950} />
      </div>
    </>
  );
};
const K14: React.FC = () => (
  <Kamera dari={KAL[13].start} akhir={AKHIR(13)} serahPada={serah(13)} ty={-12}>
    <BlokFrasa topAktif={390} masukPada={W(0, 13)} selesaiPada={WE(4, 13)} serahPada={W(5, 13)} varianSerah={VS(39)}>
      <Baris>
        <Kata at={W(0, 13)} size={84}>Uangmu</Kata>
        <Kata at={W(1, 13)} size={84} color={P.pos}>BERTAMBAH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 13)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(3, 13)} size={52} font="Jakarta" color={P.sub}>atas</Kata>
        <Kata at={W(4, 13)} size={72}>kertas,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(5, 13)} selesaiPada={WE(8, 13)} serahPada={W(9, 13)} varianSerah={VS(40)}>
      <Baris>
        <Kata at={W(5, 13)} size={52} font="Playfair" italic color={P.aksen}>tetapi</Kata>
        <Kata at={W(6, 13)} size={80}>daya</Kata>
        <Kata at={W(7, 13)} size={80}>belinya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 13)} size={92} color={P.neg}>MENYUSUT</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(9, 13)} selesaiPada={WE(11, 13)} serahPada={serah(13)} varianSerah={VS(41)}>
      <Baris>
        <Kata at={W(9, 13)} size={72}>lebih</Kata>
        <Kata at={W(10, 13)} size={52} font="Jakarta" color={P.sub}>dari</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 13)} size={110} mode="wipe">SEPERLIMA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(13).pada} dur={KELUAR(13).dur} varian="hilang"><Gerbang dari={LEAD(13)}>
      <IlusK14 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K15 — deposito berlari di samping inflasi (kanan)
// C3 TimbanganBerayun kit miring kecil: deposito nyaris setara inflasi,
// berlari di sampingnya, bukan meninggalkannya.
const K15: React.FC = () => (
  <Kamera dari={KAL[14].start} akhir={AKHIR(14)} serahPada={serah(14)} tx={-20}>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(0, 14)} selesaiPada={WE(4, 14)} serahPada={W(5, 14)} varianSerah={VS(42)}>
      <Baris>
        <Kata at={W(0, 14)} size={56} font="Jakarta" color={P.sub}>Bahkan</Kata>
        <Kata at={W(1, 14)} size={68}>deposito</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 14)} size={58}>bank</Kata>
        <Kata at={W(3, 14)} size={58}>besar</Kata>
        <Kata at={W(4, 14)} size={48} font="Jakarta" color={P.sub}>pun,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(5, 14)} selesaiPada={WE(8, 14)} serahPada={W(9, 14)} varianSerah={VS(43)}>
      <Baris>
        <Kata at={W(5, 14)} size={56} font="Jakarta" color={P.sub}>setelah</Kata>
        <Kata at={W(6, 14)} size={64}>pajak</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 14)} size={60}>bunganya</Kata>
        <Kata at={W(8, 14)} size={68}>dipotong,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={90} lebar={400} masukPada={W(9, 14)} selesaiPada={WE(14, 14)} serahPada={W(15, 14)} varianSerah={VS(44)}>
      <Baris>
        <Kata at={W(9, 14)} size={48} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(10, 14)} size={62}>sanggup</Kata>
        <Kata at={W(11, 14)} size={66} color={P.aksen}>BERLARI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 14)} size={48} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(13, 14)} size={62}>samping</Kata>
        <Kata at={W(14, 14)} size={66} color={P.neg}>INFLASI,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={430} kiri={50} lebar={560} masukPada={W(15, 14)} selesaiPada={WE(16, 14)} serahPada={serah(14)} varianSerah={VS(45)}>
      <Baris>
        <Kata at={W(15, 14)} size={52} font="Jakarta" color={P.sub}>bukan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(16, 14)} size={62} mode="wipe">MENINGGALKANNYA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(14).pada} dur={KELUAR(14).dur} varian="hilang"><Gerbang dari={LEAD(14)}>
      <div style={{ position: 'absolute', left: 515, top: 900 }}>
        <TimbanganBerayun mode="terang" mulai={LEAD(14)} miring={0.14} labelKiri="DEPOSITO" labelKanan="INFLASI" lebar={500} ukuranLabel={42} />
      </div>
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K16 — tabungan adalah tempat parkir (tengah) ====
// B6 berubah wujud: buku tabungan berubah menjadi rambu parkir pada kata
// "parkir"; rambu kemudian berayun seperti tertiup angin.
const IlusK16: React.FC = () => {
  const t = useT();
  const m = ramp(t, W(3, 15), 0.8);
  const ayun = t > W(4, 15) ? Math.sin((t - W(4, 15)) * 1.8) * 3.2 : 0;
  const masuk = ramp(t, LEAD(15), 0.4);
  return svgLebar(980, 520, (
    <>
      <g opacity={masuk}>
        {/* garis tanah parkir putus-putus */}
        <line x1={120} y1={470} x2={780} y2={470} stroke={P.garis} strokeWidth={7} strokeDasharray="26 18" opacity={m} />
        {/* buku tabungan memudar */}
        <g opacity={1 - m} transform={`scale(${1 - 0.12 * m})`} style={{ transformOrigin: '450px 260px' }}>
          <rect x={265} y={90} width={370} height={330} rx={22} fill={P.aksenWadah} stroke={P.teks} strokeWidth={8} />
          <rect x={265} y={90} width={66} height={330} rx={22} fill={P.aksen} />
          <rect x={360} y={140} width={220} height={28} rx={9} fill={P.kartu} opacity={0.85} />
          <rect x={360} y={196} width={180} height={28} rx={9} fill={P.kartu} opacity={0.6} />
          <rect x={360} y={252} width={200} height={28} rx={9} fill={P.kartu} opacity={0.45} />
        </g>
        {/* rambu parkir berayun */}
        <g opacity={m} transform={`rotate(${ayun * m} 450 120)`}>
          <rect x={438} y={150} width={24} height={320} fill={P.garis} />
          <rect x={330} y={30} width={240} height={240} rx={30} fill={P.aksen} stroke={P.teks} strokeWidth={8} />
          <text x={450} y={215} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={185} fill={P.aksenTeks}>P</text>
        </g>
        {/* mobil kecil terparkir */}
        <g opacity={m} transform={`translate(${(1 - m) * 60} 0)`}>
          <path d="M596 470 l10 -44 a16 16 0 0 1 16 -12 h120 a16 16 0 0 1 14 9 l16 47 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={6} />
          <rect x={640} y={382} width={86} height={34} rx={9} fill={P.lapis4} stroke={P.teks} strokeWidth={6} />
          <circle cx={632} cy={472} r={15} fill={P.teks} />
          <circle cx={742} cy={472} r={15} fill={P.teks} />
        </g>
      </g>
    </>
  ));
};
const K16: React.FC = () => (
  <Kamera dari={KAL[15].start} akhir={AKHIR(15)} serahPada={serah(15)} ty={-8}>
    <BlokFrasa topAktif={400} masukPada={W(0, 15)} selesaiPada={WE(4, 15)} serahPada={W(5, 15)} varianSerah={VS(46)}>
      <Baris>
        <Kata at={W(0, 15)} size={56} font="Playfair" italic color={P.aksen}>Maka</Kata>
        <Kata at={W(1, 15)} size={84}>tabungan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 15)} size={52} font="Jakarta" color={P.sub}>adalah</Kata>
        <Kata at={W(3, 15)} size={76}>tempat</Kata>
        <Kata at={W(4, 15)} size={92} color={P.aksen}>PARKIR,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={400} masukPada={W(5, 15)} selesaiPada={WE(7, 15)} serahPada={serah(15)} varianSerah={VS(47)}>
      <Baris>
        <Kata at={W(5, 15)} size={52} font="Jakarta" color={P.sub}>bukan</Kata>
        <Kata at={W(6, 15)} size={80}>mesin</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 15)} size={92} mode="wipe">PERTUMBUHAN.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(15).pada} dur={KELUAR(15).dur} varian="hilang"><Gerbang dari={LEAD(15)}>
      <IlusK16 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K17 — parkir dana darurat, sisanya bekerja (bawah)
// C1 AntreanMengalir kit: chip DANA mengalir lewat gerbang menjadi ASET,
// terus berputar selama ketukan.
const K17: React.FC = () => (
  <Kamera dari={KAL[16].start} akhir={AKHIR(16)} serahPada={serah(16)} ty={-12}>
    <BlokFrasa topAktif={390} masukPada={W(0, 16)} selesaiPada={WE(4, 16)} serahPada={W(5, 16)} varianSerah={VS(48)}>
      <Baris>
        <Kata at={W(0, 16)} size={88} color={P.aksen}>PARKIRLAH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 16)} size={72}>dana</Kata>
        <Kata at={W(2, 16)} size={80}>daruratmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 16)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(4, 16)} size={64}>sana,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(5, 16)} selesaiPada={WE(8, 16)} serahPada={W(9, 16)} varianSerah={VS(49)}>
      <Baris>
        <Kata at={W(5, 16)} size={52} font="Playfair" italic color={P.aksen}>lalu</Kata>
        <Kata at={W(6, 16)} size={76}>suruh</Kata>
        <Kata at={W(7, 16)} size={76}>sisanya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 16)} size={88} color={P.pos}>BEKERJA</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(9, 16)} selesaiPada={WE(13, 16)} serahPada={W(14, 16)} varianSerah={VS(50)}>
      <Baris>
        <Kata at={W(9, 16)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(10, 16)} size={84} color={P.aksen}>ASET</Kata>
        <Kata at={W(11, 16)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 16)} size={72}>sanggup</Kata>
        <Kata at={W(13, 16)} size={80}>berlari</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(14, 16)} selesaiPada={WE(17, 16)} serahPada={serah(16)} varianSerah={VS(51)}>
      <Baris>
        <Kata at={W(14, 16)} size={72}>lebih</Kata>
        <Kata at={W(15, 16)} size={88} color={P.pos}>CEPAT</Kata>
      </Baris>
      <Baris>
        <Kata at={W(16, 16)} size={52} font="Jakarta" color={P.sub}>dari</Kata>
        <Kata at={W(17, 16)} size={84} mode="wipe">HARGA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(16).pada} dur={KELUAR(16).dur} varian="hilang"><Gerbang dari={LEAD(16)}>
      <div style={{ position: 'absolute', left: 110, top: 1060 }}>
        <AntreanMengalir mode="terang" mulai={LEAD(16)} labelChip={['DANA', 'ASET']} lebar={860} />
      </div>
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K18 — bukan karena kurang rajin (kiri) ==========
// Empati penutup: jam besar yang jarumnya TERUS berputar (waktu dan
// kerajinan berlalu) + tumpukan koin yang tumbuh ajek di kakinya + lencana
// centang pembebas yang tergambar pada frasa kedua.
const IlusK18: React.FC = () => {
  const t = useT();
  const masuk = ramp(t, LEAD(17), 0.4);
  const berlalu = Math.max(0, t - LEAD(17));
  const jumlahBlok = Math.min(5, Math.floor(berlalu / 1.15));
  return svgSisi(90, 430, (
    <>
      <g opacity={masuk}>
        {/* muka jam */}
        <circle cx={235} cy={290} r={185} fill={P.kartu} stroke={P.teks} strokeWidth={9} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <line key={i}
              x1={235 + 152 * Math.sin(a)} y1={290 - 152 * Math.cos(a)}
              x2={235 + 168 * Math.sin(a)} y2={290 - 168 * Math.cos(a)}
              stroke={P.garis} strokeWidth={i % 3 === 0 ? 8 : 4} />
          );
        })}
        {/* jarum menit berputar cepat, jarum jam perlahan: waktu terus jalan */}
        <line x1={235} y1={290} x2={235} y2={168} stroke={P.aksen} strokeWidth={10} strokeLinecap="round"
          transform={`rotate(${berlalu * 42} 235 290)`} />
        <line x1={235} y1={290} x2={235} y2={205} stroke={P.teks} strokeWidth={13} strokeLinecap="round"
          transform={`rotate(${berlalu * 7} 235 290)`} />
        <circle cx={235} cy={290} r={14} fill={P.teks} />
        {/* lencana centang pembebas */}
        <g transform="translate(382 128)">
          <circle r={54} fill={P.pos} stroke={P.kartu} strokeWidth={7} opacity={ramp(t, W(3, 17), 0.3)} />
          <path d="M-26 2 l18 20 l36 -42" fill="none" stroke={P.kartu} strokeWidth={13} strokeLinecap="round"
            strokeLinejoin="round" pathLength={1} strokeDasharray={1}
            strokeDashoffset={1 - ramp(t, W(3, 17), 0.45)} />
        </g>
        {/* tumpukan koin ajek di kaki jam */}
        {Array.from({ length: 5 }, (_, i) => (
          <g key={i} opacity={i < jumlahBlok ? 1 : 0} transform={`translate(0 ${i < jumlahBlok ? 0 : 12})`}>
            <rect x={105} y={690 - i * 40} width={260 - (i % 3) * 22} height={34} rx={10}
              fill={i % 2 ? P.lapis4 : P.aksenWadah} stroke={P.garis} strokeWidth={4} />
          </g>
        ))}
      </g>
    </>
  ));
};
const K18: React.FC = () => (
  <Kamera dari={KAL[17].start} akhir={AKHIR(17)} serahPada={serah(17)} tx={20}>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(0, 17)} selesaiPada={WE(2, 17)} serahPada={W(3, 17)} varianSerah={VS(52)}>
      <Baris>
        <Kata at={W(0, 17)} size={76}>Kamu</Kata>
        <Kata at={W(1, 17)} size={76}>tidak</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 17)} size={88} color={P.neg}>TERTINGGAL</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={460} kiri={590} lebar={400} masukPada={W(3, 17)} selesaiPada={WE(6, 17)} serahPada={serah(17)} varianSerah={VS(53)}
      retensiSampai={W(4, 18)} retensiNaik={170}>
      <Baris>
        <Kata at={W(3, 17)} size={52} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(4, 17)} size={72}>kurang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 17)} size={80} color={P.pos}>RAJIN</Kata>
        <Kata at={W(6, 17)} size={72}>menabung.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(17).pada} dur={KELUAR(17).dur} varian="hilang"><Gerbang dari={LEAD(17)}>
      <IlusK18 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K19 — uangmu berlari lebih lambat (bawah) =======
// B4 lokus eksternal: bendera HARGA tertancap jauh di depan (goyang
// follow-through saat tertancap); penanda UANG merayap dari belakang dan
// tidak pernah menyusul; jejak putus-putus meregang.
const IlusK19: React.FC = () => {
  const t = useT();
  const masuk = ramp(t, LEAD(18), 0.35);
  const tancap = W(5, 18);
  const goyangFlag = t > tancap ? Math.sin((t - tancap) * 9) * Math.exp(-2.6 * (t - tancap)) * 7 : 0;
  const xUang = Math.min(430, 110 + Math.max(0, t - LEAD(18)) * 42);
  return svgLebar(1000, 500, (
    <>
      <g opacity={masuk}>
        <line x1={50} y1={330} x2={850} y2={330} stroke={P.garis} strokeWidth={8} strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={90 + i * 145} y1={330} x2={90 + i * 145} y2={356} stroke={P.garis} strokeWidth={6} />
        ))}
        {/* jejak penanda uang */}
        <line x1={110} y1={330} x2={xUang} y2={330} stroke={P.aksen} strokeWidth={6} strokeDasharray="12 12" opacity={0.7} />
        {/* penanda UANG merayap */}
        <g transform={`translate(${xUang} 330)`}>
          <circle cy={-52} r={34} fill={P.aksen} stroke={P.teks} strokeWidth={6} />
          <text y={-40} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={21} fill={P.aksenTeks}>UANG</text>
          <path d="M0 -18 L-10 8 L10 8 Z" fill={P.aksen} stroke={P.teks} strokeWidth={4} />
        </g>
        {/* bendera HARGA tertancap di depan */}
        <g opacity={ramp(t, tancap, 0.2)} transform={`rotate(${goyangFlag} 716 330)`}>
          <line x1={716} y1={330} x2={716} y2={140} stroke={P.teks} strokeWidth={9} strokeLinecap="round" />
          <path d="M716 140 h134 l-26 34 l26 34 h-134 Z" fill={P.neg} />
          <text x={774} y={188} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={30} fill="#FFFFFF">HARGA</text>
        </g>
        <text x={450} y={430} textAnchor="middle" fontFamily="'Jakarta', sans-serif" fontSize={44}
          fontWeight={700} fill={P.sub} opacity={ramp(t, W(6, 18), 0.3)}>
          jaraknya terus melebar
        </text>
      </g>
    </>
  ));
};
const K19: React.FC = () => (
  <Kamera dari={KAL[18].start} akhir={AKHIR(18)} serahPada={serah(18)} ty={-14}>
    <BlokFrasa topAktif={390} masukPada={W(0, 18)} selesaiPada={WE(4, 18)} serahPada={W(5, 18)} varianSerah={VS(54)}>
      <Baris>
        <Kata at={W(0, 18)} size={76}>Kamu</Kata>
        <Kata at={W(1, 18)} size={88} color={P.neg}>TERTINGGAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 18)} size={52} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(3, 18)} size={80}>uangmu</Kata>
        <Kata at={W(4, 18)} size={84} color={P.aksen}>BERLARI</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={390} masukPada={W(5, 18)} selesaiPada={WE(8, 18)} serahPada={serah(18)} varianSerah={VS(55)}>
      <Baris>
        <Kata at={W(5, 18)} size={72}>lebih</Kata>
        <Kata at={W(6, 18)} size={100} color={P.neg}>LAMBAT</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 18)} size={52} font="Jakarta" color={P.sub}>daripada</Kata>
        <Kata at={W(8, 18)} size={110} mode="wipe">HARGA.</Kata>
      </Baris>
    </BlokFrasa>
    <KeluarSerah pada={KELUAR(18).pada} dur={KELUAR(18).dur} varian="kiri"><Gerbang dari={LEAD(18)}>
      <IlusK19 />
    </Gerbang></KeluarSerah>
  </Kamera>
);

// ===================== K20 — PENUTUP DINAMIS (tengah) ===================
// Penutup: buku besar terbuka; pita penanda jatuh masuk pada "Simpan";
// lonceng berayun pada "ikuti akun ini". Latar hidup lebih menonjol.
const IlusK20: React.FC = () => {
  const t = useT();
  const masuk = ramp(t, LEAD(19), 0.4);
  const jatuh = ramp(t, W(0, 19), 0.9);
  const ayunLonceng = t > W(11, 19)
    ? Math.sin((t - W(11, 19)) * 6.5) * Math.exp(-1.1 * (t - W(11, 19))) * 16 + Math.sin(t * 1.6) * 2
    : 0;
  return svgLebar(960, 540, (
    <>
      <g opacity={masuk}>
        {/* buku besar terbuka */}
        <path d="M450 120 C 360 78, 240 70, 130 92 L130 430 C 240 408, 360 416, 450 458 C 540 416, 660 408, 770 430 L770 92 C 660 70, 540 78, 450 120 Z"
          fill={P.kartu} stroke={P.teks} strokeWidth={8} strokeLinejoin="round" />
        <path d="M450 120 L450 458" stroke={P.garis} strokeWidth={6} />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={0.5}>
            <line x1={180} y1={160 + i * 62} x2={410} y2={140 + i * 62} stroke={P.garis} strokeWidth={7} strokeLinecap="round" />
            <line x1={490} y1={140 + i * 62} x2={720} y2={160 + i * 62} stroke={P.garis} strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}
        {/* pita penanda jatuh masuk ke buku */}
        <g transform={`translate(0 ${-330 * (1 - jatuh)})`} opacity={jatuh > 0 ? 1 : 0}>
          <path d="M560 60 h64 v300 l-32 -38 l-32 38 Z" fill={P.aksen} stroke={P.teks} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {/* lonceng berayun di sudut kanan atas buku */}
        <g transform={`translate(788 96) rotate(${ayunLonceng})`}>
          <path d="M0 -34 C 26 -34, 38 -14, 38 12 L38 26 L-38 26 L-38 12 C -38 -14, -26 -34, 0 -34 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
          <circle cy={40} r={10} fill={P.aksen} stroke={P.teks} strokeWidth={4} />
          <circle cy={-44} r={7} fill={P.teks} />
        </g>
      </g>
    </>
  ));
};
const K20: React.FC = () => (
  <Kamera dari={KAL[19].start} akhir={AKHIR(19)} ty={-8}>
    <BlokFrasa topAktif={380} masukPada={W(0, 19)} selesaiPada={WE(4, 19)} serahPada={W(5, 19)} varianSerah={VS(56)}>
      <Baris>
        <Kata at={W(0, 19)} size={100} color={P.aksen}>SIMPAN</Kata>
        <Kata at={W(1, 19)} size={76}>video</Kata>
        <Kata at={W(2, 19)} size={76}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 19)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(4, 19)} size={72}>pengingat</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(5, 19)} selesaiPada={WE(9, 19)} serahPada={W(10, 19)} varianSerah={VS(57)}>
      <Baris>
        <Kata at={W(5, 19)} size={52} font="Jakarta" color={P.sub}>saat</Kata>
        <Kata at={W(6, 19)} size={72}>saldo</Kata>
        <Kata at={W(7, 19)} size={80}>tabunganmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 19)} size={64}>terlihat</Kata>
        <Kata at={W(9, 19)} size={76}>menenangkan,</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(10, 19)} selesaiPada={WE(13, 19)} serahPada={W(14, 19)} varianSerah={VS(58)}>
      <Baris>
        <Kata at={W(10, 19)} size={52} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(11, 19)} size={88} color={P.aksen}>IKUTI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 19)} size={84}>akun</Kata>
        <Kata at={W(13, 19)} size={84}>ini</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(14, 19)} selesaiPada={WE(18, 19)} serahPada={W(19, 19)} varianSerah={VS(59)}>
      <Baris>
        <Kata at={W(14, 19)} size={52} font="Jakarta" color={P.sub}>kalau</Kata>
        <Kata at={W(15, 19)} size={72}>kamu</Kata>
        <Kata at={W(16, 19)} size={72}>ingin</Kata>
      </Baris>
      <Baris>
        <Kata at={W(17, 19)} size={76}>uangmu</Kata>
        <Kata at={W(18, 19)} size={84} color={P.neg}>BERHENTI</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(19, 19)} selesaiPada={WE(22, 19)} serahPada={W(23, 19)} varianSerah={VS(60)}>
      <Baris>
        <Kata at={W(19, 19)} size={80}>berlari</Kata>
        <Kata at={W(20, 19)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(21, 19)} size={76}>tempat</Kata>
      </Baris>
      <Baris>
        <Kata at={W(22, 19)} size={52} font="Playfair" italic color={P.aksen}>dan</Kata>
      </Baris>
    </BlokFrasa>
    <BlokFrasa topAktif={380} masukPada={W(23, 19)} selesaiPada={WE(25, 19)} varianSerah={VS(61)}>
      <Baris>
        <Kata at={W(23, 19)} size={80}>mulai</Kata>
        <Kata at={W(24, 19)} size={88} color={P.pos}>MENGEJAR</Kata>
      </Baris>
      <Baris>
        <Kata at={W(25, 19)} size={110} mode="wipe">HARGA.</Kata>
      </Baris>
    </BlokFrasa>
    <Gerbang dari={LEAD(19)}><IlusK20 /></Gerbang>
  </Kamera>
);

// ===================== SFX (terikat pada SETIAP gerak) =================
const CUES: { t: number; f: string; v?: number }[] = (() => {
  const c: { t: number; f: string; v?: number }[] = [];
  const add = (t: number, f: string, v = 0.4) => { if (t > 0.02) c.push({ t, f, v }); };
  // S2 (KIT §11 butir 23, anti SFX senapan mesin): rangkaian tik TIDAK boleh
  // sampel + volume + interval seragam. Penawar yang dipakai di semua
  // rangkaian ticks(): (a) alternasi dua sampel tik-koin/klik, (b) tangga
  // volume menurun 1 -> 0,55 x v awal, (c) interval mengikuti kurva gerak:
  // penghitung quartic ease-out bergerak cepat di awal lalu melambat menuju
  // pendaratan, jadi tik ditaruh pada pecahan NILAI yang merata (selang waktu
  // melebar). Kurva 'linear' (jarum jam K18 berputar berkecepatan tetap)
  // memakai selang konstan sesuai geraknya; penawar (a)+(b) tetap berlaku.
  const ticks = (dari: number, sampai: number, langkah: number, v: number,
                 kurva: 'quartic' | 'linear' = 'quartic') => {
    const rentang = sampai - dari;
    if (rentang <= langkah * 0.5) return;
    const n = Math.max(2, Math.round(rentang / langkah));
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const f = kurva === 'quartic' ? 1 - Math.pow(1 - u, 0.25) : u;
      add(dari + rentang * f, i % 2 ? 'klik.wav' : 'tik-koin.wav',
          +(v * (1 - 0.45 * u)).toFixed(3));
    }
  };
  for (let k = 0; k < 20; k++) {
    add(LEAD(k), 'pop.wav', 0.32);
    if (k > 0) add(KAL[k].start, 'whoosh-bulu.wav', 0.18);
  }
  // K1: koin jatuh berulang (tangga volume menurun, S2) + slam kata penutup hook
  [0.15, 1.65, 3.15, 4.65].forEach((d, i) => add(LEAD(0) + d, 'koin.wav', +(0.34 - i * 0.045).toFixed(3)));
  add(W(9, 0), 'turun.wav', 0.7);
  // K2: sapuan pembagi + dua coretan
  add(LEAD(1), 'geser-kertas.wav', 0.3);
  add(W(4, 1), 'klik.wav', 0.5); add(W(10, 1), 'klik.wav', 0.5);
  // K3: simpul diagram bermunculan
  [3, 5, 6, 8].forEach((i) => add(W(i, 2), 'klik.wav', 0.32));
  // K4: balok menumpuk
  ticks(LEAD(3), WE(14, 3), 0.55, 0.22);
  // K5: napas perisai
  add(LEAD(4), 'whoosh-bulu.wav', 0.25); add(W(9, 4), 'whoosh-bulu.wav', 0.22);
  // K6: timbangan mulai berayun
  add(LEAD(5), 'geser-kertas.wav', 0.28);
  // K7: penghitung persen + tetesan + ding pendaratan
  ticks(W(7, 6), WE(12, 6), 0.35, 0.2);
  add(WE(12, 6), 'ding.wav', 0.5);
  [0.2, 2.1, 4.0].forEach((d, i) => add(LEAD(6) + d, 'koin.wav', +(0.19 - i * 0.03).toFixed(3)));
  // K8: kurva menggambar
  add(W(3, 7), 'naik.wav', 0.4);
  // K9: dua garis berlari + jurang melebar
  add(W(2, 8), 'naik.wav', 0.35); add(W(8, 8), 'turun.wav', 0.3);
  // K10: jarum naik + retak (tanpa ding)
  add(LEAD(9), 'naik.wav', 0.22); add(W(12, 9), 'turun.wav', 0.35);
  // K11: penghitung tumpukan kit + ding
  ticks(LEAD(10), WE(13, 10), 0.55, 0.18);
  add(WE(13, 10), 'ding.wav', 0.45);
  // K12: penghitung berat + ding
  ticks(W(9, 11), WE(14, 11), 0.45, 0.2);
  add(WE(14, 11), 'ding.wav', 0.5);
  // K13: label harga naik + tik penghitung
  add(W(12, 12), 'naik.wav', 0.3);
  ticks(W(12, 12), WE(18, 12), 0.4, 0.18);
  add(WE(18, 12), 'ding.wav', 0.45);
  // K14: retakan menyebar (turun, tanpa ding)
  add(LEAD(13) + 1.15, 'turun.wav', 0.4); add(LEAD(13) + 2.3, 'turun.wav', 0.28);
  // K15: timbangan deposito
  add(LEAD(14), 'geser-kertas.wav', 0.25);
  // K16: perubahan wujud rambu pada kata "parkir"
  add(W(3, 15), 'klik.wav', 0.4);
  // K17: antrean mulai mengalir
  add(LEAD(16), 'geser-kertas.wav', 0.3); add(W(9, 16), 'pop.wav', 0.28);
  // K18: detak jam berjalan (jarum berputar linear; alternasi + tangga volume)
  ticks(LEAD(17), AKHIR(17) - 0.8, 0.5, 0.09, 'linear');
  // K19: bendera tertancap
  add(W(5, 18), 'klik.wav', 0.45);
  // K20: pita penanda + lonceng ikuti
  add(W(0, 19), 'geser-kertas.wav', 0.35);
  add(W(11, 19), 'lonceng.wav', 0.6);
  return c;
})();

// ===================== KOMPOSISI UTAMA ================================
const VideoMenabung: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const durMusik = Math.ceil(DURASI_MENABUNG) + 2;
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      {/* D1/D2 latar hidup: gradien bernapas + partikel melayang, DI LUAR
          kamera (lapisan latar tidak ikut lapisan kamera). */}
      <LatarAmbienHidup mode="terang" periode={16} />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 /><K9 /><K10 />
      <K11 /><K12 /><K13 /><K14 /><K15 /><K16 /><K17 /><K18 /><K19 /><K20 />
      <BrandingAtas mode="terang" />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      <Audio
        src={staticFile('sfx/musik-latar.wav')}
        volume={(f) => {
          const t = f / FPS;
          const masuk = interpolate(t, [0, 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const keluar = interpolate(t, [durMusik - 3, durMusik], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return 0.15 * masuk * keluar;
        }}
        loop
      />
      <Audio src={staticFile('narasi-menabung.wav')} />
    </AbsoluteFill>
  );
};
export default VideoMenabung;

export const MENABUNG_FRAMES = Math.ceil((DURASI_MENABUNG + 0.5) * FPS);
export { VideoMenabung };
