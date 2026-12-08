// Video #11 — "SEMAKIN SERING KAMU MELIHAT PORTOFOLIOMU, SEMAKIN BURUK
// KEPUTUSANMU" (Seri Opini Kontra-Intuitif, Format 2 Kinetik). Produksi
// Format 2 PERTAMA di bawah tata bahasa visual baru (amendemen Adryan
// 2026-12-07 malam, BRAND.md Format 2 butir (o), (p), (q) + (g)/(j) hasil
// amendemen; KIT.md §6c): ilustrasi pembawa SETARA yang besar, posisinya
// BERVARIASI per bagian, MEMIMPIN masuknya ketukan (proses terbangunnya
// mulai ±0,35 dtk sebelum kata pertama, pada jeda antar kalimat), gerak
// ilustrasi spesifik per isi, varian retensiKonteks pada kesinambungan
// konteks, dan lapisan kamera berdiri (push-in + geser mengikuti posisi
// ilustrasi) pada setiap bagian. Komposisi dirancang bebas untuk cerita
// ini (bukan templat video sebelumnya); yang ditiru dari VideoKiyosaki
// HANYA pola pemuatan font (useFontsReady + <FontStyles />).
// Props: src/propsPortofolio.json dari timing-portofolio.json (VO Orus
// expressive, render per segmen sejajar sepertiga kata, QC tempo terukur;
// jeda batas ±0,5 dtk + jeda dramatis 0,7–1,0 dtk sebelum kalimat 18).
//
// PETA STORYBOARD (posisi ilustrasi dirotasikan, tak ada dua berurutan sama):
//   K1 bawah · K2 kanan · K3 kiri · K4 tengah · K5 atas · K6 bawah ·
//   K7 kanan · K8 kiri · K9 tengah · K10 bawah · K11 atas · K12 kanan ·
//   K13 kiri · K14 tengah · K15 bawah · K16 kanan · K17 kiri · K18 tengah
// KONTEKS & SERAH-TERIMA (retensi = blok menyusut-mengabu-naik-bertahan;
// keluar penuh enam jurus hanya pada pergantian konteks / saat blok
// konteks tertua digantikan):
//   Rantai A (frekuensi->angka merah): K1 retensi di b1, keluar b2
//     susutNaik; K2 retensi di b2, keluar b3 susutJatuh; K3 keluar b3
//     susutHilang (ganti konteks).
//   K4 keluar b4 geserKanan (ganti konteks).
//   Rantai B (mekanisme rasa sakit): K5 retensi b5, keluar b6 susutNaik;
//     K6 retensi b6, keluar b7 susutJatuh; K7 retensi b7, keluar b8
//     susutNaik; K8 retensi b8, keluar b9 geserKanan; K9 retensi b9,
//     keluar b10 geserKiri; K10 keluar b10 susutJatuh (ganti konteks).
//   Rantai C (bukti & skala waktu): K11 retensi b11, keluar b12
//     susutNaik; K12 retensi b12, keluar b13 susutJatuh; K13 keluar b13
//     geserKanan (ganti konteks).
//   Rantai D (jadwal): K14 retensi b14, keluar b15 geserKiri; K15 keluar
//     b15 susutDasar (ganti konteks).
//   Rantai E (kalimat kunci): K16 retensi b16, keluar b17 susutJatuh;
//     K17 keluar b17 susutNaik (ganti konteks ke penutup). K18 bertahan.
//   Urutan jurus keluar kronologis: naik, jatuh, hilang, kanan, naik,
//   jatuh, naik, kanan, kiri, jatuh, naik, jatuh, kanan, kiri, dasar,
//   jatuh, naik — enam jurus terpakai, tak ada dua berurutan sama.
//   CATATAN QC putaran 1 (7 Des malam): jurus keluar blok yang TERTAHAN
//   memakai varian ber-origin '0 0' (naik/jatuh/kiri/kanan) karena origin
//   susutDasar ('0 100%') dan susutHilang ('0 50%') menambatkan keadaan
//   tertahan pada tepi bawah/tengah blok sehingga blok konteks menabrak
//   blok aktif; retensiNaik tiap blok dihitung dari tinggi tinta terukur
//   (target dasar tinta tertahan <= awal tinta blok berikut - 20px).
import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame,
} from 'remotion';
import propsData from './propsPortofolio.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokKinetik, BrandingAtas, FPS, Kata, KeluarSerah,
  S, Sfx, palet, ramp, useT,
} from './kit';

type KataT = { text: string; start: number; end: number };
type Kal = { text: string; start: number; end: number; words: KataT[] };
const KAL = (propsData as unknown as { duration: number; sentences: Kal[] }).sentences;
export const DURASI_PORTOFOLIO = (propsData as unknown as { duration: number }).duration;
export const PORTOFOLIO_FRAMES = S(DURASI_PORTOFOLIO + 0.5);
const W = (i: number, s: number) => KAL[s].words[i].start;
const WE = (i: number, s: number) => KAL[s].words[i].end;
const AKHIR = (s: number) => KAL[s].end;
/** Ilustrasi mulai terbangun sedikit lebih dulu dari kata pertama. */
const LEAD = (s: number) => Math.max(0, KAL[s].start - 0.35);

const P = palet('terang');
const SERAH_DUR = 0.85;
/** Waktu mulai serah-terima/retensi bagian s (akhir kalimat + jeda singkat). */
const serah = (s: number) => AKHIR(s) + 0.02;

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

/** LAPISAN KAMERA BERDIRI (amendemen butir (j)): push-in terukur kontinu
 * + geser lambat bereasing mengikuti penempatan ilustrasi (tx, ty),
 * hadir pada setiap bagian; pelepasan lembut pada jendela serah bagian. */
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
const svgLebar = (
  top: number, height: number, isi: React.ReactNode,
): React.ReactNode => (
  <svg
    width={900} height={height} viewBox={`0 0 900 ${height}`}
    style={{ position: 'absolute', left: 90, top, overflow: 'visible' }}
  >
    {isi}
  </svg>
);
const svgSisi = (
  left: number, top: number, isi: React.ReactNode,
): React.ReactNode => (
  <svg
    width={340} height={620} viewBox="0 0 340 620"
    style={{ position: 'absolute', left, top, overflow: 'visible' }}
  >
    {isi}
  </svg>
);
/** Figur orang sederhana (kepala + badan). */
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
/** Kotak yang tumbuh masuk pada `pada`. */
const Kotak: React.FC<{
  x: number; y: number; w: number; h: number; pada: number; isi: string; garis?: string; r?: number;
}> = ({ x, y, w, h, pada, isi, garis, r = 10 }) => {
  const t = useT();
  const m = ramp(t, pada, 0.32);
  if (m <= 0) return null;
  return (
    <rect
      x={x} y={y + (1 - m) * 14} width={w} height={h} rx={r} fill={isi}
      stroke={garis} strokeWidth={garis ? 4 : 0} opacity={m}
    />
  );
};

// ===================== K1 — investor paling jarang membuka aplikasi =====
const IlusK1: React.FC = () => {
  const t = useT();
  const garis = ramp(t, LEAD(0) + 0.5, 1.6);
  return svgLebar(1255, 400, (
    <>
      {/* ponsel besar menggambar diri lebih dulu */}
      <Gambar d="M330 40 h240 a26 26 0 0 1 26 26 v300 a26 26 0 0 1 -26 26 h-240 a26 26 0 0 1 -26 -26 v-300 a26 26 0 0 1 26 -26 Z" dari={LEAD(0)} dur={0.7} lebar={8} />
      <Gambar d="M352 300 C 400 290, 420 210, 470 226 S 545 130, 572 150" dari={W(4, 0)} dur={1.1} warna={P.neg} lebar={7} />
      <line x1={352} y1={318} x2={572} y2={318} stroke={P.garis} strokeWidth={4} opacity={garis} />
      {/* mata besar di samping ponsel: menatap adalah tindakannya */}
      <g opacity={ramp(t, W(2, 0), 0.4)}>
        <path d="M640 190 C 690 120, 790 120, 850 190 C 790 260, 690 260, 640 190 Z" fill={P.kartu} stroke={P.teks} strokeWidth={7} />
        <circle cx={745} cy={190} r={34} fill={P.aksen} />
        <circle cx={745} cy={190} r={15} fill={P.teks} />
      </g>
      {/* titik notifikasi berdenyut di sudut ponsel */}
      <circle cx={588} cy={52} r={17} fill={P.neg} opacity={ramp(t, W(7, 0), 0.3)} />
      <circle cx={588} cy={52} r={17 + 7 * Math.abs(Math.sin(t * 4))} fill="none" stroke={P.neg} strokeWidth={4} opacity={0.45 * ramp(t, W(7, 0), 0.3)} />
    </>
  ));
};
const K1: React.FC = () => (
  <Kamera dari={KAL[0].start} akhir={AKHIR(0)} serahPada={serah(0)} ty={18}>
    <BlokKinetik topAktif={500} retensiPada={serah(0)} retensiNaik={410} serahPada={serah(1)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 0)} size={54} font="Jakarta" color={P.sub}>Investor</Kata>
        <Kata at={W(1, 0)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 0)} size={64} font="Playfair" italic color={P.aksen}>paling</Kata>
        <Kata at={W(3, 0)} size={170}>JARANG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 0)} size={92}>membuka</Kata>
        <Kata at={W(5, 0)} size={92}>aplikasi</Kata>
        <Kata at={W(6, 0)} size={84}>investasinya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 0)} size={64} font="Playfair" italic color={P.aksen}>sering</Kata>
        <Kata at={W(8, 0)} size={150} color={P.aksen}>MENGALAHKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 0)} size={84}>investor</Kata>
        <Kata at={W(10, 0)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(11, 0)} size={64} font="Playfair" italic color={P.aksen}>paling</Kata>
        <Kata at={W(12, 0)} size={96} color={P.pos}>rajin.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(0)} dur={SERAH_DUR} varian="naik">
      <IlusK1 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K2 — bukan pintar, bukan beruntung (kanan) =======
const IlusK2: React.FC = () => {
  const t = useT();
  const dadu = ramp(t, W(7, 1), 0.5);
  return svgSisi(650, 560, (
    <>
      {/* topi toga meluncur masuk dari atas */}
      <g opacity={ramp(t, LEAD(1), 0.45)} transform={`translate(0 ${(1 - ramp(t, LEAD(1), 0.45)) * -46})`}>
        <path d="M170 60 L310 130 L170 200 L30 130 Z" fill={P.lapis3} stroke={P.teks} strokeWidth={7} strokeLinejoin="round" />
        <path d="M95 165 v55 c0 26 150 26 150 0 v-55" fill="none" stroke={P.teks} strokeWidth={7} />
        <line x1={310} y1={130} x2={310} y2={215} stroke={P.aksen} strokeWidth={8} strokeLinecap="round" />
        <circle cx={310} cy={228} r={13} fill={P.aksen} />
      </g>
      <Gambar d="M70 250 L270 330" dari={W(4, 1) + 0.3} dur={0.3} warna={P.neg} lebar={12} />
      <Gambar d="M270 250 L70 330" dari={W(4, 1) + 0.48} dur={0.3} warna={P.neg} lebar={12} />
      {/* dadu berputar masuk dari kanan bawah */}
      <g opacity={dadu} transform={`translate(170 460) rotate(${(1 - dadu) * 120}) scale(${0.6 + 0.4 * dadu})`}>
        <rect x={-95} y={-95} width={190} height={190} rx={30} fill={P.kartu} stroke={P.teks} strokeWidth={7} />
        {[[-48, -48], [48, -48], [0, 0], [-48, 48], [48, 48]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={19} fill={P.aksen} />
        ))}
      </g>
      <Gambar d="M70 380 L270 545" dari={W(10, 1) - 0.15} dur={0.3} warna={P.neg} lebar={12} />
      <Gambar d="M270 380 L70 545" dari={W(10, 1) + 0.03} dur={0.3} warna={P.neg} lebar={12} />
    </>
  ));
};
const K2: React.FC = () => (
  <Kamera dari={KAL[1].start} akhir={AKHIR(1)} serahPada={serah(1)} tx={20}>
    <BlokKinetik topAktif={500} kiri={90} lebar={520} retensiPada={serah(1)} retensiNaik={360} serahPada={serah(2)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 1)} size={60} font="Playfair" italic color={P.aksen}>Bukan</Kata>
        <Kata at={W(1, 1)} size={48} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(2, 1)} size={48} font="Jakarta" color={P.sub}>mereka</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 1)} size={84}>lebih</Kata>
        <Kata at={W(4, 1)} size={118}>PINTAR,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 1)} size={56} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(6, 1)} size={56} font="Playfair" italic color={P.aksen}>bukan</Kata>
        <Kata at={W(7, 1)} size={48} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(8, 1)} size={48} font="Jakarta" color={P.sub}>mereka</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 1)} size={84}>lebih</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 1)} size={112} color={P.aksen}>BERUNTUNG.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(1)} dur={SERAH_DUR} varian="kanan">
      <IlusK2 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K3 — lebih jarang bertemu angka merah (kiri) =====
const IlusK3: React.FC = () => {
  const t = useT();
  return svgSisi(90, 560, (
    <>
      {/* strip kalender vertikal: kotak hari muncul satu per satu,
          hanya dua yang merah — pertemuan dengan merah itu jarang */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Kotak
          key={i} x={95} y={30 + i * 82} w={150} h={64}
          pada={LEAD(2) + i * 0.22}
          isi={i === 3 || i === 6 ? P.neg : P.lapis2}
          garis={i === 3 || i === 6 ? P.neg : P.garis}
        />
      ))}
      {/* kaca pembesar menyapu strip dari atas ke bawah */}
      <g transform={`translate(0 ${-40 + 430 * ramp(t, W(3, 2), Math.max(0.4, WE(6, 2) - W(3, 2)))})`} opacity={ramp(t, W(3, 2), 0.3)}>
        <circle cx={255} cy={80} r={52} fill="none" stroke={P.aksen} strokeWidth={9} />
        <line x1={292} y1={118} x2={330} y2={156} stroke={P.aksen} strokeWidth={11} strokeLinecap="round" />
      </g>
    </>
  ));
};
const K3: React.FC = () => (
  <Kamera dari={KAL[2].start} akhir={AKHIR(2)} serahPada={serah(2)} tx={-20}>
    <BlokKinetik topAktif={500} kiri={470} lebar={520} serahPada={serah(2)} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 2)} size={50} font="Jakarta" color={P.sub}>Mereka</Kata>
        <Kata at={W(1, 2)} size={50} font="Jakarta" color={P.sub}>hanya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 2)} size={84}>lebih</Kata>
        <Kata at={W(3, 2)} size={128} color={P.aksen}>JARANG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 2)} size={92}>bertemu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 2)} size={112}>ANGKA</Kata>
        <Kata at={W(6, 2)} size={112} color={P.neg}>MERAH.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(2)} dur={SERAH_DUR} varian="hilang">
      <IlusK3 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K4 — EMPATI: tiga momen membuka portofolio =======
const IlusK4: React.FC = () => {
  const t = useT();
  return svgLebar(1180, 560, (
    <>
      {/* bulan di kiri: sebelum tidur */}
      <g opacity={ramp(t, W(6, 3), 0.4)}>
        <path d="M185 90 a95 95 0 1 0 60 165 a75 75 0 1 1 -60 -165 Z" fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
        <circle cx={130} cy={120} r={9} fill={P.aksen} />
        <circle cx={105} cy={200} r={7} fill={P.aksen} />
      </g>
      {/* lampu lalu lintas di tengah: di lampu merah */}
      <g opacity={ramp(t, W(9, 3), 0.4)}>
        <rect x={408} y={40} width={84} height={220} rx={20} fill={P.lapis3} stroke={P.teks} strokeWidth={6} />
        <circle cx={450} cy={88} r={24} fill={P.neg} opacity={ramp(t, W(10, 3), 0.25)} />
        <circle cx={450} cy={150} r={24} fill={P.lapis4} />
        <circle cx={450} cy={212} r={24} fill={P.pos} opacity={0.35} />
        <line x1={450} y1={260} x2={450} y2={330} stroke={P.teks} strokeWidth={8} />
      </g>
      {/* cangkir kopi di kanan: sela antrean kopi, uap naik */}
      <g opacity={ramp(t, W(13, 3), 0.4)}>
        <path d="M640 150 h170 l-18 130 a20 20 0 0 1 -20 17 h-96 a20 20 0 0 1 -20 -17 Z" fill={P.kartu} stroke={P.teks} strokeWidth={6} />
        <path d="M810 180 c55 -5 55 75 0 78" fill="none" stroke={P.teks} strokeWidth={6} />
        <path d="M680 105 c-14 -22 14 -30 0 -52 M735 105 c-14 -22 14 -30 0 -52" stroke={P.sub} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t * 2.4)} />
      </g>
      {/* ponsel kecil di bawah tengah: benda yang dibuka di semua momen */}
      <g opacity={ramp(t, W(4, 3), 0.4)} transform={`translate(0 ${(1 - ramp(t, W(4, 3), 0.4)) * 26})`}>
        <rect x={395} y={360} width={110} height={170} rx={16} fill={P.lapis1} stroke={P.teks} strokeWidth={6} />
        <path d="M412 470 C 435 462, 442 430, 462 442 S 492 405, 492 420" fill="none" stroke={P.neg} strokeWidth={5} />
        <circle cx={450} cy={512} r={7} fill={P.sub} />
      </g>
    </>
  ));
};
const K4: React.FC = () => (
  <Kamera dari={KAL[3].start} akhir={AKHIR(3)} serahPada={serah(3)} ty={10}>
    <BlokKinetik topAktif={320} serahPada={serah(3)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 3)} size={62}>Kita</Kata>
        <Kata at={W(1, 3)} size={62}>semua</Kata>
        <Kata at={W(2, 3)} size={62}>pernah</Kata>
        <Kata at={W(3, 3)} size={62}>melakukannya:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 3)} size={142}>MEMBUKA</Kata>
        <Kata at={W(5, 3)} size={142} color={P.aksen}>PORTOFOLIO</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 3)} size={74}>sebelum</Kata>
        <Kata at={W(7, 3)} size={74}>tidur,</Kata>
        <Kata at={W(8, 3)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(9, 3)} size={74}>lampu</Kata>
        <Kata at={W(10, 3)} size={74} color={P.neg}>merah,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 3)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(12, 3)} size={74}>sela</Kata>
        <Kata at={W(13, 3)} size={74}>antrean</Kata>
        <Kata at={W(14, 3)} size={74}>kopi,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(15, 3)} size={62} font="Playfair" italic color={P.aksen}>seolah</Kata>
        <Kata at={W(16, 3)} size={74}>harga</Kata>
        <Kata at={W(17, 3)} size={52} font="Jakarta" color={P.sub}>bisa</Kata>
        <Kata at={W(18, 3)} size={74}>berubah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(19, 3)} size={52} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(20, 3)} size={52} font="Jakarta" color={P.sub}>kita</Kata>
        <Kata at={W(21, 3)} size={84} color={P.aksen}>menatapnya.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(3)} dur={SERAH_DUR} varian="hilang">
      <IlusK4 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K5 — separuh hari dalam setahun merah (atas) =====
const IlusK5: React.FC = () => {
  const t = useT();
  const pola = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1];
  return svgLebar(120, 400, (
    <>
      {/* kisi 24 hari di pita atas: separuh berubah merah satu per satu */}
      {pola.map((merah, i) => (
        <Kotak
          key={i} x={6 + (i % 12) * 74} y={26 + Math.floor(i / 12) * 108} w={62} h={88}
          pada={LEAD(4) + i * 0.16}
          isi={merah ? P.neg : P.pos} garis={merah ? P.neg : P.pos} r={10}
        />
      ))}
      {/* panah tahun menggambar di bawah kisi: pasar akhirnya naik */}
      <Gambar d="M60 330 C 260 322, 420 300, 580 268 S 790 218, 845 200" dari={W(12, 4)} dur={1.0} warna={P.aksen} lebar={8} />
      <path d="M845 200 l-34 2 20 28 Z" fill={P.aksen} opacity={ramp(t, W(15, 4) - 0.2, 0.3)} />
    </>
  ));
};
const K5: React.FC = () => (
  <Kamera dari={KAL[4].start} akhir={AKHIR(4)} serahPada={serah(4)} ty={-18}>
    <BlokKinetik topAktif={560} retensiPada={serah(4)} retensiNaik={430} serahPada={serah(5)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 4)} size={62} font="Playfair" italic color={P.aksen}>Padahal</Kata>
        <Kata at={W(1, 4)} size={52} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(2, 4)} size={84}>setahun,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 4)} size={84}>hampir</Kata>
        <Kata at={W(4, 4)} size={140} color={P.aksen}>SEPARUH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 4)} size={96}>hari</Kata>
        <Kata at={W(6, 4)} size={96}>perdagangan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 4)} size={96}>berakhir</Kata>
        <Kata at={W(8, 4)} size={130} color={P.neg}>MERAH,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 4)} size={52} font="Jakarta" color={P.sub}>bahkan</Kata>
        <Kata at={W(10, 4)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(11, 4)} size={52} font="Jakarta" color={P.sub}>tahun</Kata>
        <Kata at={W(12, 4)} size={52} font="Jakarta" color={P.sub}>ketika</Kata>
        <Kata at={W(13, 4)} size={52} font="Jakarta" color={P.sub}>pasar</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 4)} size={80}>akhirnya</Kata>
        <Kata at={W(15, 4)} size={120} color={P.pos}>NAIK.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(4)} dur={SERAH_DUR} varian="naik">
      <IlusK5 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K6 — angka merah terasa seperti kerugian ==========
const IlusK6: React.FC = () => {
  const t = useT();
  return svgLebar(1120, 400, (
    <>
      {/* grafik tangga turun besar: setiap anak tangga adalah hari merah */}
      <Gambar d="M70 60 H240 V130 H410 V200 H580 V270 H750" dari={LEAD(5)} dur={1.5} warna={P.neg} lebar={10} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={240 + i * 170} cy={130 + i * 70} r={13} fill={P.neg} opacity={ramp(t, LEAD(5) + 0.4 + i * 0.38, 0.25)} />
      ))}
      {/* hati dengan retakan yang menyebar di ujung tangga */}
      <g opacity={ramp(t, W(5, 5), 0.4)}>
        <path d="M800 250 c-38 -44 -108 -12 -108 38 c0 38 44 62 108 108 c64 -46 108 -70 108 -108 c0 -50 -70 -82 -108 -38 Z" fill={P.aksenWadah} stroke={P.neg} strokeWidth={6} />
      </g>
      <Gambar d="M800 262 l-14 34 l26 18 l-18 34" dari={W(6, 5)} dur={0.55} warna={P.neg} lebar={6} />
    </>
  ));
};
const K6: React.FC = () => (
  <Kamera dari={KAL[5].start} akhir={AKHIR(5)} serahPada={serah(5)} ty={18}>
    <BlokKinetik topAktif={500} retensiPada={serah(5)} serahPada={serah(6)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 5)} size={88}>Setiap</Kata>
        <Kata at={W(1, 5)} size={118}>ANGKA</Kata>
        <Kata at={W(2, 5)} size={118} color={P.neg}>MERAH</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 5)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(4, 5)} size={80}>terasa</Kata>
        <Kata at={W(5, 5)} size={80}>seperti</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 5)} size={168} color={P.neg}>KERUGIAN,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 5)} size={56} font="Playfair" italic color={P.aksen}>meski</Kata>
        <Kata at={W(8, 5)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(9, 5)} size={52} font="Jakarta" color={P.sub}>tidak</Kata>
        <Kata at={W(10, 5)} size={80}>menjual</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 5)} size={80}>satu</Kata>
        <Kata at={W(12, 5)} size={80}>lembar</Kata>
        <Kata at={W(13, 5)} size={80}>pun.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(5)} dur={SERAH_DUR} varian="turun">
      <IlusK6 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K7 — kerugian terasa dua kali lebih sakit ========
const IlusK7: React.FC = () => {
  const t = useT();
  const miring = -9 * ramp(t, W(4, 6), 0.7);
  return svgSisi(650, 560, (
    <>
      {/* timbangan besar: beban rugi di kiri dua kali beban untung */}
      <g opacity={ramp(t, LEAD(6), 0.4)}>
        <line x1={170} y1={60} x2={170} y2={470} stroke={P.teks} strokeWidth={10} strokeLinecap="round" />
        <path d="M105 500 H235 L170 440 Z" fill={P.lapis3} stroke={P.teks} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <g opacity={ramp(t, LEAD(6), 0.4)} transform={`rotate(${miring} 170 92)`}>
        <line x1={28} y1={92} x2={312} y2={92} stroke={P.teks} strokeWidth={9} strokeLinecap="round" />
        <line x1={62} y1={92} x2={62} y2={150} stroke={P.teks} strokeWidth={5} />
        <path d="M12 150 H112 A50 22 0 0 1 12 150 Z" fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
        <line x1={278} y1={92} x2={278} y2={150} stroke={P.teks} strokeWidth={5} />
        <path d="M228 150 H328 A50 22 0 0 1 228 150 Z" fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
      </g>
      {/* balok beban jatuh ke piringan: rugi dua balok, untung satu */}
      <g opacity={ramp(t, W(4, 6), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(4, 6), 0.45)) * -60})`}>
        <rect x={22} y={104} width={80} height={34} rx={7} fill={P.neg} />
      </g>
      <g opacity={ramp(t, W(5, 6), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(5, 6), 0.45)) * -60})`}>
        <rect x={22} y={70} width={80} height={34} rx={7} fill={P.neg} opacity={0.75} />
      </g>
      <g opacity={ramp(t, W(9, 6), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(9, 6), 0.45)) * -60})`}>
        <rect x={238} y={104} width={80} height={34} rx={7} fill={P.pos} />
      </g>
    </>
  ));
};
const K7: React.FC = () => (
  <Kamera dari={KAL[6].start} akhir={AKHIR(6)} serahPada={serah(6)} tx={20}>
    <BlokKinetik topAktif={500} kiri={90} lebar={520} retensiPada={serah(6)} retensiNaik={410} serahPada={serah(7)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 6)} size={56} font="Playfair" italic color={P.aksen}>Dan</Kata>
        <Kata at={W(1, 6)} size={64}>kerugian</Kata>
        <Kata at={W(2, 6)} size={52} font="Jakarta" color={P.sub}>memang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 6)} size={80}>terasa</Kata>
        <Kata at={W(4, 6)} size={120} color={P.aksen}>DUA</Kata>
        <Kata at={W(5, 6)} size={120} mode="wipe">KALI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 6)} size={80}>lebih</Kata>
        <Kata at={W(7, 6)} size={104} color={P.neg}>MENYAKITKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 6)} size={52} font="Jakarta" color={P.sub}>daripada</Kata>
        <Kata at={W(9, 6)} size={76} color={P.pos}>keuntungan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 6)} size={48} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(11, 6)} size={48} font="Jakarta" color={P.sub}>besar</Kata>
        <Kata at={W(12, 6)} size={48} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(13, 6)} size={48} font="Jakarta" color={P.sub}>sama.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(6)} dur={SERAH_DUR} varian="kanan">
      <IlusK7 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K8 — menjadwalkan rasa sakit sendiri (kiri) ======
const IlusK8: React.FC = () => {
  const t = useT();
  return svgSisi(90, 560, (
    <>
      {/* papan jadwal menggambar diri */}
      <Gambar d="M40 60 h260 a14 14 0 0 1 14 14 v470 a14 14 0 0 1 -14 14 h-260 a14 14 0 0 1 -14 -14 v-470 a14 14 0 0 1 14 -14 Z" dari={LEAD(7)} dur={0.6} lebar={7} />
      <line x1={26} y1={150} x2={314} y2={150} stroke={P.garis} strokeWidth={5} opacity={ramp(t, LEAD(7) + 0.4, 0.3)} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={26} y1={245 + i * 88} x2={314} y2={245 + i * 88} stroke={P.garisRedup} strokeWidth={4} opacity={ramp(t, LEAD(7) + 0.5 + i * 0.14, 0.3)} />
      ))}
      {/* pin janji rasa sakit menghantam baris jadwal satu per satu */}
      {[0, 1, 2, 3].map((i) => {
        const m = ramp(t, W(9, 7) + i * 0.34, 0.22);
        if (m <= 0) return null;
        return (
          <g key={i} transform={`translate(70 ${196 + i * 88}) scale(${1.5 - 0.5 * m})`} opacity={m}>
            <circle r={17} fill={P.neg} />
            <circle cy={-4} r={6} fill={P.kartu} />
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={112} y={182 + i * 88} width={150 - i * 18} height={20} rx={9} fill={P.lapis3} opacity={ramp(t, W(9, 7) + i * 0.34 + 0.15, 0.3)} />
      ))}
    </>
  ));
};
const K8: React.FC = () => (
  <Kamera dari={KAL[7].start} akhir={AKHIR(7)} serahPada={serah(7)} tx={-20}>
    <BlokKinetik topAktif={550} kiri={470} lebar={520} retensiPada={serah(7)} retensiNaik={450} serahPada={serah(8)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 7)} size={56} font="Playfair" italic color={P.aksen}>Maka</Kata>
        <Kata at={W(1, 7)} size={72}>semakin</Kata>
        <Kata at={W(2, 7)} size={72}>sering</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 7)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(4, 7)} size={92}>MEMBUKA</Kata>
        <Kata at={W(5, 7)} size={92}>APLIKASI</Kata>
        <Kata at={W(6, 7)} size={52} font="Jakarta" color={P.sub}>itu,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 7)} size={72}>semakin</Kata>
        <Kata at={W(8, 7)} size={72}>sering</Kata>
        <Kata at={W(9, 7)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 7)} size={78} color={P.aksen}>MENJADWALKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 7)} size={80}>rasa</Kata>
        <Kata at={W(12, 7)} size={80} color={P.neg}>sakitmu</Kata>
        <Kata at={W(13, 7)} size={80}>sendiri.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(7)} dur={SERAH_DUR} varian="kiri">
      <IlusK8 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K9 — rasa sakit berbisik (tengah) ================
const IlusK9: React.FC = () => {
  const t = useT();
  const gelombang = (cx: number, cy: number, pada: number) => (
    <g opacity={ramp(t, pada, 0.3)}>
      {[0, 1, 2].map((i) => (
        <circle
          key={i} cx={cx} cy={cy} r={26 + i * 26 + 5 * Math.sin(t * 3 - i)}
          fill="none" stroke={P.aksen} strokeWidth={5} opacity={0.65 - i * 0.18}
        />
      ))}
    </g>
  );
  return svgLebar(1050, 560, (
    <>
      {/* gelembung bisikan besar menggambar diri di tengah */}
      <Gambar d="M250 60 h400 a40 40 0 0 1 40 40 v190 a40 40 0 0 1 -40 40 h-290 l-70 78 v-78 h-40 a40 40 0 0 1 -40 -40 v-190 a40 40 0 0 1 40 -40 Z" dari={LEAD(8)} dur={0.7} lebar={7} />
      {gelombang(450, 195, W(6, 8))}
      <circle cx={450} cy={195} r={17} fill={P.aksen} opacity={ramp(t, W(6, 8), 0.3)} />
      {/* tiga chip dorongan berbisik muncul mengikuti kata-katanya */}
      <g opacity={ramp(t, W(9, 8), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(9, 8), 0.3)) * 22})`}>
        <rect x={120} y={400} width={170} height={92} rx={16} fill={P.neg} />
        <path d="M205 424 v34 m-13 -12 l13 14 l13 -14" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={ramp(t, W(10, 8), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(10, 8), 0.3)) * 22})`}>
        <rect x={365} y={400} width={170} height={92} rx={16} fill={P.aksen} />
        <path d="M398 432 h84 m-16 -13 l16 13 l-16 13 M502 460 h-84 m16 -13 l-16 13 l16 13" stroke={P.aksenTeks} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g opacity={ramp(t, W(11, 8), 0.3)} transform={`translate(0 ${(1 - ramp(t, W(11, 8), 0.3)) * 22})`}>
        <rect x={610} y={400} width={170} height={92} rx={16} fill={P.lapis3} stroke={P.teks} strokeWidth={5} />
        <path d="M700 416 l-22 34 h16 l-8 26 l30 -38 h-17 l10 -22 Z" fill={P.aksen} />
      </g>
    </>
  ));
};
const K9: React.FC = () => (
  <Kamera dari={KAL[8].start} akhir={AKHIR(8)} serahPada={serah(8)} ty={10}>
    <BlokKinetik topAktif={530} retensiPada={serah(8)} serahPada={serah(9)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 8)} size={100}>Rasa</Kata>
        <Kata at={W(1, 8)} size={100} color={P.neg}>sakit</Kata>
        <Kata at={W(2, 8)} size={52} font="Jakarta" color={P.sub}>itu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 8)} size={84}>tidak</Kata>
        <Kata at={W(4, 8)} size={84}>pernah</Kata>
        <Kata at={W(5, 8)} size={120} color={P.aksen}>DIAM.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 8)} size={62} font="Playfair" italic color={P.aksen}>Ia</Kata>
        <Kata at={W(7, 8)} size={84}>berbisik</Kata>
        <Kata at={W(8, 8)} size={84}>menyuruhmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 8)} size={100} color={P.neg}>MENJUAL,</Kata>
        <Kata at={W(10, 8)} size={100} color={P.aksen}>BERPINDAH,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 8)} size={76}>melakukan</Kata>
        <Kata at={W(12, 8)} size={76}>sesuatu</Kata>
        <Kata at={W(13, 8)} size={52} font="Jakarta" color={P.sub}>apa</Kata>
        <Kata at={W(14, 8)} size={76}>pun.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(8)} dur={SERAH_DUR} varian="hilang">
      <IlusK9 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K10 — yang diawasi adalah emosi (bawah) ==========
const IlusK10: React.FC = () => {
  const t = useT();
  return svgLebar(1230, 420, (
    <>
      {/* cermin oval besar: pantulannya bukan grafik, melainkan denyut */}
      <Gambar d="M450 30 a150 185 0 1 0 0.01 0 Z" dari={LEAD(9)} dur={0.8} lebar={8} />
      <line x1={450} y1={408} x2={450} y2={395} stroke={P.teks} strokeWidth={10} strokeLinecap="round" opacity={0} />
      <Gambar d="M345 215 h55 l16 -42 l26 84 l18 -42 h65" dari={W(14, 9)} dur={0.8} warna={P.neg} lebar={8} />
      <circle cx={450} cy={215} r={10} fill={P.neg} opacity={ramp(t, WE(15, 9) - 0.1, 0.25)} />
      {/* gedung perusahaan kecil memudar di sisi: bukan dia yang diawasi */}
      <g opacity={0.7 * ramp(t, LEAD(9), 0.5)}>
        <rect x={90} y={180} width={150} height={190} fill={P.lapis2} stroke={P.sub} strokeWidth={5} />
        {[0, 1, 2].map((r) => [0, 1].map((c) => (
          <rect key={`${r}${c}`} x={112 + c * 52} y={205 + r * 52} width={34} height={34} fill={P.lapis4} />
        )))}
      </g>
      <Gambar d="M105 160 L225 390" dari={W(12, 9)} dur={0.35} warna={P.sub} lebar={8} />
      {/* mata pengawas di sisi kanan menatap cermin */}
      <g opacity={ramp(t, W(10, 9), 0.4)}>
        <path d="M640 250 C 690 180, 800 180, 855 250 C 800 320, 690 320, 640 250 Z" fill={P.kartu} stroke={P.teks} strokeWidth={7} />
        <circle cx={748} cy={250} r={32} fill={P.aksen} />
        <circle cx={748} cy={250} r={14} fill={P.teks} />
      </g>
    </>
  ));
};
const K10: React.FC = () => (
  <Kamera dari={KAL[9].start} akhir={AKHIR(9)} serahPada={serah(9)} ty={18}>
    <BlokKinetik topAktif={500} serahPada={serah(9)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 9)} size={98}>Memeriksa</Kata>
        <Kata at={W(1, 9)} size={98} color={P.aksen}>portofolio</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 9)} size={52} font="Jakarta" color={P.sub}>memang</Kata>
        <Kata at={W(3, 9)} size={76}>terasa</Kata>
        <Kata at={W(4, 9)} size={76}>seperti</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 9)} size={110}>TANGGUNG</Kata>
        <Kata at={W(6, 9)} size={110}>JAWAB</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 9)} size={56} font="Playfair" italic color={P.aksen}>padahal</Kata>
        <Kata at={W(8, 9)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(9, 9)} size={52} font="Jakarta" color={P.sub}>sedang</Kata>
        <Kata at={W(10, 9)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(11, 9)} size={72}>awasi</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 9)} size={88}>bukan</Kata>
        <Kata at={W(13, 9)} size={88}>perusahaanmu,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 9)} size={56} font="Playfair" italic color={P.aksen}>melainkan</Kata>
        <Kata at={W(15, 9)} size={98} mode="wipe">EMOSIMU</Kata>
        <Kata at={W(16, 9)} size={88}>sendiri.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(9)} dur={SERAH_DUR} varian="turun">
      <IlusK10 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K11 — pola peneliti puluhan tahun (atas) =========
const IlusK11: React.FC = () => {
  const t = useT();
  return svgLebar(120, 400, (
    <>
      {/* buku riset terbuka menggambar diri di pita atas */}
      <Gambar d="M450 70 C 380 35, 300 30, 215 45 v270 c 85 -15, 165 -10, 235 25 c 70 -35, 150 -40, 235 -25 v-270 c -85 -15, -165 -10, -235 25 Z" dari={LEAD(10)} dur={0.7} lebar={7} />
      <line x1={450} y1={70} x2={450} y2={340} stroke={P.garis} strokeWidth={5} opacity={ramp(t, LEAD(10) + 0.5, 0.3)} />
      {/* garis temuan di halaman kiri menggambar */}
      <Gambar d="M255 250 C 300 240, 320 190, 355 200 S 415 140, 425 150" dari={W(8, 10)} dur={0.9} warna={P.aksen} lebar={6} />
      {/* baris-baris catatan di halaman kanan */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={495} y={110 + i * 52} width={150 - i * 16} height={16} rx={8} fill={P.lapis3} opacity={ramp(t, W(3, 10) + i * 0.22, 0.3)} />
      ))}
      {/* kaca pembesar meluncur memeriksa halaman */}
      <g opacity={ramp(t, W(15, 10), 0.35)} transform={`translate(${-30 + 30 * ramp(t, W(15, 10), 0.6)} 0)`}>
        <circle cx={745} cy={215} r={62} fill="none" stroke={P.teks} strokeWidth={8} />
        <line x1={788} y1={258} x2={838} y2={308} stroke={P.teks} strokeWidth={11} strokeLinecap="round" />
      </g>
    </>
  ));
};
const K11: React.FC = () => (
  <Kamera dari={KAL[10].start} akhir={AKHIR(10)} serahPada={serah(10)} ty={-18}>
    <BlokKinetik topAktif={560} retensiPada={serah(10)} durRetensi={0.85} retensiNaik={440} serahPada={serah(11)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 10)} size={88}>Peneliti</Kata>
        <Kata at={W(1, 10)} size={88}>perilaku</Kata>
        <Kata at={W(2, 10)} size={88}>keuangan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 10)} size={88}>menemukan</Kata>
        <Kata at={W(4, 10)} size={110} color={P.aksen}>POLA</Kata>
        <Kata at={W(5, 10)} size={88}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 10)} size={52} font="Jakarta" color={P.sub}>sejak</Kata>
        <Kata at={W(7, 10)} size={78}>puluhan</Kata>
        <Kata at={W(8, 10)} size={78}>tahun</Kata>
        <Kata at={W(9, 10)} size={78}>lalu:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 10)} size={74}>investor</Kata>
        <Kata at={W(11, 10)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(12, 10)} size={74}>paling</Kata>
        <Kata at={W(13, 10)} size={74}>sering</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 10)} size={74}>menilai</Kata>
        <Kata at={W(15, 10)} size={74}>hasilnya</Kata>
        <Kata at={W(16, 10)} size={74}>adalah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(17, 10)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(18, 10)} size={74}>paling</Kata>
        <Kata at={W(19, 10)} size={74}>mudah</Kata>
        <Kata at={W(20, 10)} size={88} color={P.neg}>MENJUAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(21, 10)} size={52} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(22, 10)} size={74}>saat</Kata>
        <Kata at={W(23, 10)} size={110} color={P.neg}>TERBURUK.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(10)} dur={SERAH_DUR} varian="naik">
      <IlusK11 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K12 — perusahaan tak bekerja lebih cepat ========
const IlusK12: React.FC = () => {
  const t = useT();
  const sudut = -30 + 50 * ramp(t, LEAD(11), Math.max(1, WE(11, 11) - LEAD(11)));
  return svgSisi(650, 560, (
    <>
      {/* gedung perusahaan menggambar diri */}
      <Gambar d="M70 500 v-330 a12 12 0 0 1 12 -12 h176 a12 12 0 0 1 12 12 v330" dari={LEAD(11)} dur={0.6} lebar={7} />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <rect key={`${r}${c}`} x={100 + c * 58} y={200 + r * 72} width={40} height={44} fill={P.lapis4} opacity={ramp(t, LEAD(11) + 0.4 + (r * 3 + c) * 0.13, 0.3)} />
      )))}
      <line x1={52} y1={500} x2={288} y2={500} stroke={P.teks} strokeWidth={8} strokeLinecap="round" opacity={ramp(t, LEAD(11) + 0.5, 0.3)} />
      {/* jam besar di atas gedung: jarumnya bergerak lambat sekali */}
      <circle cx={170} cy={88} r={58} fill={P.kartu} stroke={P.teks} strokeWidth={7} opacity={ramp(t, W(5, 11), 0.35)} />
      <g opacity={ramp(t, W(5, 11), 0.35)}>
        <line x1={170} y1={88} x2={170 + 40 * Math.sin(sudut * Math.PI / 180)} y2={88 - 40 * Math.cos(sudut * Math.PI / 180)} stroke={P.aksen} strokeWidth={7} strokeLinecap="round" />
        <circle cx={170} cy={88} r={8} fill={P.teks} />
      </g>
      {/* garis grafik di dasar gedung menggambar pelan */}
      <Gambar d="M84 462 C 130 455, 150 430, 185 438 S 240 408, 256 416" dari={W(9, 11)} dur={0.9} warna={P.aksen} lebar={6} />
    </>
  ));
};
const K12: React.FC = () => (
  <Kamera dari={KAL[11].start} akhir={AKHIR(11)} serahPada={serah(11)} tx={20}>
    <BlokKinetik topAktif={530} kiri={90} lebar={520} retensiPada={serah(11)} retensiNaik={410} serahPada={serah(12)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 11)} size={76}>Perusahaan</Kata>
        <Kata at={W(1, 11)} size={50} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(2, 11)} size={50} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(3, 11)} size={76}>miliki</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 11)} size={76}>tidak</Kata>
        <Kata at={W(5, 11)} size={108} color={P.aksen}>BEKERJA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 11)} size={76}>lebih</Kata>
        <Kata at={W(7, 11)} size={76}>cepat</Kata>
        <Kata at={W(8, 11)} size={52} font="Jakarta" color={P.sub}>karena</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 11)} size={50} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(10, 11)} size={76}>menatap</Kata>
        <Kata at={W(11, 11)} size={90}>GRAFIKNYA.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(11)} dur={SERAH_DUR} varian="kanan">
      <IlusK12 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K13 — kuartal & tahun vs menit (kiri) ============
const IlusK13: React.FC = () => {
  const t = useT();
  const lambat = -20 + 35 * ramp(t, LEAD(12), Math.max(1, WE(13, 12) - LEAD(12)));
  const cepat = (t - LEAD(12)) * 260;
  return svgSisi(90, 560, (
    <>
      {/* jam kalender besar di atas: jarum nyaris tak bergerak */}
      <circle cx={170} cy={150} r={105} fill={P.kartu} stroke={P.teks} strokeWidth={8} opacity={ramp(t, LEAD(12), 0.4)} />
      <g opacity={ramp(t, LEAD(12), 0.4)}>
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={170 + 78 * Math.sin(i * Math.PI / 2)} cy={150 - 78 * Math.cos(i * Math.PI / 2)} r={7} fill={P.sub} />
        ))}
        <line x1={170} y1={150} x2={170 + 62 * Math.sin(lambat * Math.PI / 180)} y2={150 - 62 * Math.cos(lambat * Math.PI / 180)} stroke={P.aksen} strokeWidth={8} strokeLinecap="round" />
        <circle cx={170} cy={150} r={10} fill={P.teks} />
      </g>
      {/* jam menit kecil di bawah: jarumnya berputar cepat terus */}
      <circle cx={170} cy={430} r={72} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={7} opacity={ramp(t, W(8, 12), 0.35)} />
      <g opacity={ramp(t, W(8, 12), 0.35)}>
        <line x1={170} y1={430} x2={170 + 52 * Math.sin(cepat * Math.PI / 180)} y2={430 - 52 * Math.cos(cepat * Math.PI / 180)} stroke={P.aksenWadahTeks} strokeWidth={7} strokeLinecap="round" />
        <circle cx={170} cy={430} r={8} fill={P.aksenWadahTeks} />
      </g>
      {/* garis pemisah skala waktu */}
      <line x1={40} y1={300} x2={300} y2={300} stroke={P.garis} strokeWidth={5} strokeDasharray="3 14" strokeLinecap="round" opacity={ramp(t, W(3, 12), 0.3)} />
    </>
  ));
};
const K13: React.FC = () => (
  <Kamera dari={KAL[12].start} akhir={AKHIR(12)} serahPada={serah(12)} tx={-20}>
    <BlokKinetik topAktif={500} kiri={470} lebar={520} serahPada={serah(12)} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 12)} size={70}>Mereka</Kata>
        <Kata at={W(1, 12)} size={70} color={P.pos}>bertumbuh</Kata>
        <Kata at={W(2, 12)} size={52} font="Jakarta" color={P.sub}>dalam</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 12)} size={66}>hitungan</Kata>
        <Kata at={W(4, 12)} size={86} color={P.aksen}>KUARTAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 12)} size={56} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(6, 12)} size={86} color={P.aksen}>TAHUN,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 12)} size={56} font="Playfair" italic color={P.aksen}>sementara</Kata>
        <Kata at={W(8, 12)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(9, 12)} size={62}>menilai</Kata>
        <Kata at={W(10, 12)} size={62}>mereka</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 12)} size={52} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(12, 12)} size={62}>hitungan</Kata>
        <Kata at={W(13, 12)} size={90} color={P.neg}>MENIT.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(12)} dur={SERAH_DUR} varian="kiri">
      <IlusK13 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K14 — tetapkan jadwal membosankan (tengah) =======
const IlusK14: React.FC = () => {
  const t = useT();
  const tutup = ramp(t, W(13, 13), 0.5);
  return svgLebar(1180, 580, (
    <>
      {/* kalender jadwal besar menggambar diri di tengah */}
      <Gambar d="M190 40 h520 a22 22 0 0 1 22 22 v330 a22 22 0 0 1 -22 22 h-520 a22 22 0 0 1 -22 -22 v-330 a22 22 0 0 1 22 -22 Z" dari={LEAD(13)} dur={0.65} lebar={8} />
      <line x1={168} y1={130} x2={732} y2={130} stroke={P.garis} strokeWidth={6} opacity={ramp(t, LEAD(13) + 0.45, 0.3)} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (
        <rect key={`${r}${c}`} x={205 + c * 100} y={160 + r * 78} width={76} height={58} rx={10} fill={P.lapis2} opacity={ramp(t, LEAD(13) + 0.5 + (r * 5 + c) * 0.07, 0.3)} />
      )))}
      {/* dua tanggal dilingkari: sebulan sekali, sekuartal sekali */}
      <circle cx={243} cy={189} r={46} fill="none" stroke={P.aksen} strokeWidth={8} opacity={ramp(t, W(7, 13), 0.3)} strokeDasharray={`${ramp(t, W(7, 13), 0.45) * 290} 320`} transform="rotate(-80 243 189)" strokeLinecap="round" />
      <circle cx={643} cy={345} r={46} fill="none" stroke={P.pos} strokeWidth={8} opacity={ramp(t, W(10, 13), 0.3)} strokeDasharray={`${ramp(t, W(10, 13), 0.45) * 290} 320`} transform="rotate(-80 643 345)" strokeLinecap="round" />
      {/* ponsel di bawah menutup: berputar menjauh dan meredup */}
      <g opacity={(1 - 0.75 * tutup) * ramp(t, LEAD(13) + 0.55, 0.4)} transform={`translate(450 460) rotate(${tutup * 24}) translate(-450 -460) translate(0 ${tutup * 34})`}>
        <rect x={398} y={400} width={104} height={120} rx={15} fill={P.lapis1} stroke={P.teks} strokeWidth={6} />
        <path d="M412 482 C 432 475, 440 452, 455 460 S 486 432, 488 446" fill="none" stroke={P.neg} strokeWidth={5} />
      </g>
    </>
  ));
};
const K14: React.FC = () => (
  <Kamera dari={KAL[13].start} akhir={AKHIR(13)} serahPada={serah(13)} ty={10}>
    <BlokKinetik topAktif={500} retensiPada={serah(13)} retensiNaik={360} serahPada={serah(14)} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 13)} size={56} font="Playfair" italic color={P.aksen}>Jadi</Kata>
        <Kata at={W(1, 13)} size={88}>tetapkan</Kata>
        <Kata at={W(2, 13)} size={118} color={P.aksen}>JADWAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 13)} size={148}>MEMBOSANKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 13)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(5, 13)} size={80}>melihat</Kata>
        <Kata at={W(6, 13)} size={80}>portofoliomu:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 13)} size={84} color={P.pos}>SEBULAN</Kata>
        <Kata at={W(8, 13)} size={84}>sekali,</Kata>
        <Kata at={W(9, 13)} size={56} font="Playfair" italic color={P.aksen}>atau</Kata>
        <Kata at={W(10, 13)} size={84} color={P.pos}>SEKUARTAL</Kata>
        <Kata at={W(11, 13)} size={84}>sekali</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 13)} size={52} font="Jakarta" color={P.sub}>lalu</Kata>
        <Kata at={W(13, 13)} size={100} mode="wipe">TUTUP</Kata>
        <Kata at={W(14, 13)} size={88}>aplikasinya.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(13)} dur={SERAH_DUR} varian="hilang">
      <IlusK14 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K15 — uang bekerja tanpa penonton (bawah) ========
const IlusK15: React.FC = () => {
  const t = useT();
  const tumbuh = ramp(t, W(6, 14), Math.max(0.5, WE(7, 14) - W(6, 14)));
  return svgLebar(1120, 400, (
    <>
      {/* tumpukan koin tumbuh satu per satu */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} opacity={ramp(t, LEAD(14) + i * 0.3, 0.3)} transform={`translate(0 ${(1 - ramp(t, LEAD(14) + i * 0.3, 0.35)) * -26})`}>
          <ellipse cx={330} cy={330 - i * 34} rx={105} ry={26} fill={i % 2 ? P.aksenWadah : P.lapis3} stroke={P.aksen} strokeWidth={5} />
        </g>
      ))}
      {/* tunas tumbuh dari koin teratas: uang yang bekerja */}
      <Gambar d="M330 296 C 330 250, 322 225, 300 200" dari={W(6, 14)} dur={0.6} warna={P.pos} lebar={8} />
      <Gambar d="M330 296 C 332 245, 345 220, 368 205" dari={W(6, 14) + 0.2} dur={0.6} warna={P.pos} lebar={8} />
      <path d="M300 200 c-30 -6 -44 -26 -46 -52 c30 4 46 24 46 52 Z" fill={P.pos} opacity={tumbuh} />
      <path d="M368 205 c4 -30 24 -44 50 -46 c-4 30 -24 44 -50 46 Z" fill={P.pos} opacity={tumbuh} />
      {/* kursi penonton kosong di kanan: memang tidak ada yang menonton */}
      <g opacity={ramp(t, W(8, 14), 0.4)}>
        <path d="M600 210 v110 M600 260 h150 M750 210 v110 M600 320 h150" stroke={P.sub} strokeWidth={9} strokeLinecap="round" fill="none" />
        <line x1={600} y1={210} x2={750} y2={210} stroke={P.sub} strokeWidth={9} strokeLinecap="round" />
      </g>
      {/* busur matahari kecil terbit di belakang koin */}
      <Gambar d="M180 330 a150 150 0 0 1 300 0" dari={LEAD(14) + 0.3} dur={0.9} warna={P.aksen} lebar={6} />
    </>
  ));
};
const K15: React.FC = () => (
  <Kamera dari={KAL[14].start} akhir={AKHIR(14)} serahPada={serah(14)} ty={18}>
    <BlokKinetik topAktif={500} serahPada={serah(14)} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 14)} size={52} font="Jakarta" color={P.sub}>Di</Kata>
        <Kata at={W(1, 14)} size={80}>antara</Kata>
        <Kata at={W(2, 14)} size={80}>dua</Kata>
        <Kata at={W(3, 14)} size={80}>jadwal</Kata>
        <Kata at={W(4, 14)} size={52} font="Jakarta" color={P.sub}>itu,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 14)} size={84}>biarkan</Kata>
        <Kata at={W(6, 14)} size={118} color={P.pos}>UANGMU</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 14)} size={148} color={P.aksen}>BEKERJA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 14)} size={80}>tanpa</Kata>
        <Kata at={W(9, 14)} size={108}>PENONTON.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(14)} dur={SERAH_DUR} varian="turun">
      <IlusK15 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K16 — KALIMAT KUNCI 1 (kanan) ====================
const IlusK16: React.FC = () => {
  const t = useT();
  const geserPupil = 14 * Math.sin((t - LEAD(15)) * 0.9);
  return svgSisi(650, 560, (
    <>
      {/* menara pengawas menggambar diri */}
      <Gambar d="M95 540 l28 -260 h94 l28 260 M110 380 h120 M102 460 h136" dari={LEAD(15)} dur={0.7} lebar={8} />
      {/* mata pengawas besar di puncak menara */}
      <g opacity={ramp(t, W(2, 15), 0.4)}>
        <path d="M60 190 C 115 105, 225 105, 280 190 C 225 275, 115 275, 60 190 Z" fill={P.kartu} stroke={P.teks} strokeWidth={8} />
        <circle cx={170 + geserPupil} cy={190} r={40} fill={P.aksen} />
        <circle cx={170 + geserPupil} cy={190} r={18} fill={P.teks} />
        <circle cx={170 + geserPupil + 12} cy={176} r={7} fill={P.kartu} />
      </g>
      {/* berkas cahaya menyapu dari mata ke bawah */}
      <path d="M120 260 L40 470 h260 L220 260 Z" fill={P.aksenWadah} opacity={0.5 * ramp(t, W(3, 15), 0.4)} />
    </>
  ));
};
const K16: React.FC = () => (
  <Kamera dari={KAL[15].start} akhir={AKHIR(15)} serahPada={serah(15)} tx={20}>
    <BlokKinetik topAktif={500} kiri={90} lebar={520} retensiPada={serah(15)} serahPada={serah(16)} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 15)} size={96}>Portofoliomu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 15)} size={76}>tidak</Kata>
        <Kata at={W(2, 15)} size={104} color={P.aksen}>KEKURANGAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 15)} size={126}>PENGAWASAN.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(15)} dur={SERAH_DUR} varian="kanan">
      <IlusK16 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K17 — KALIMAT KUNCI 2 (kiri) =====================
const IlusK17: React.FC = () => {
  const t = useT();
  return svgSisi(90, 560, (
    <>
      {/* kerumunan penonton: figur-figur bermunculan memenuhi sisi */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Orang
          key={i}
          x={70 + (i % 3) * 100} y={150 + Math.floor(i / 3) * 170}
          warna={i % 3 === 0 ? P.sub : (i % 2 ? P.lapis4 : P.aksenWadah)} pada={LEAD(16) + i * 0.16} skala={1.9}
        />
      ))}
      {/* kerucut sorotan dari atas menyapu kerumunan */}
      <path d="M170 20 L40 560 h260 Z" fill={P.aksen} opacity={0.13 * ramp(t, LEAD(16) + 0.4, 0.4)} />
    </>
  ));
};
const K17: React.FC = () => (
  <Kamera dari={KAL[16].start} akhir={AKHIR(16)} serahPada={serah(16)} tx={-20}>
    <BlokKinetik topAktif={500} kiri={470} lebar={520} serahPada={serah(16)} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 16)} size={70} font="Playfair" italic color={P.aksen}>Ia</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 16)} size={128}>KELEBIHAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 16)} size={148} mode="wipe">PENONTON.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(16)} dur={SERAH_DUR} varian="kiri">
      <IlusK17 />
    </KeluarSerah>
  </Kamera>
);

// ===================== K18 — PENUTUP (tengah) ===========================
const IlusK18: React.FC = () => {
  const t = useT();
  const goyang = Math.sin((t - W(13, 17)) * 18) * 7 * Math.max(0, 1 - (t - W(13, 17)) / 0.8) * (t > W(13, 17) ? 1 : 0);
  return svgLebar(1225, 580, (
    <>
      {/* ponsel besar di tengah dengan pita penanda buku */}
      <Gambar d="M340 30 h220 a24 24 0 0 1 24 24 v420 a24 24 0 0 1 -24 24 h-220 a24 24 0 0 1 -24 -24 v-420 a24 24 0 0 1 24 -24 Z" dari={LEAD(17)} dur={0.65} lebar={8} />
      <path
        d={`M505 30 v${118 * ramp(t, W(0, 17), 0.4)} l-26 22 l-26 -22 v-${118 * ramp(t, W(0, 17), 0.4)}`}
        fill={P.aksen} opacity={ramp(t, W(0, 17), 0.3)}
      />
      {/* grafik tenang di layar: kepala dingin */}
      <Gambar d="M352 330 C 410 322, 440 300, 490 306 S 560 282, 572 288" dari={W(19, 17)} dur={0.9} warna={P.pos} lebar={7} />
      <circle cx={450} cy={205} r={52} fill="none" stroke={P.aksen} strokeWidth={7} opacity={ramp(t, W(21, 17), 0.35)} />
      <path d="M428 205 l16 16 l30 -34" stroke={P.aksen} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ramp(t, W(22, 17), 0.3)} />
      {/* lonceng kecil di samping ponsel berayun pada kata ikuti */}
      <g transform={`rotate(${goyang} 690 120)`} opacity={ramp(t, W(13, 17) - 0.3, 0.35)}>
        <path d="M690 78 a46 46 0 0 1 46 46 c0 22 8 30 14 38 h-120 c6 -8 14 -16 14 -38 a46 46 0 0 1 46 -46 Z" fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
        <circle cx={690} cy={178} r={11} fill={P.aksen} />
      </g>
    </>
  ));
};
const K18: React.FC = () => (
  <Kamera dari={KAL[17].start} akhir={AKHIR(17)} ty={10}>
    <BlokKinetik topAktif={270}>
      <Baris>
        <Kata at={W(0, 17)} size={96}>Simpan</Kata>
        <Kata at={W(1, 17)} size={80}>video</Kata>
        <Kata at={W(2, 17)} size={52} font="Jakarta" color={P.sub}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 17)} size={52} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(4, 17)} size={84}>pengingat</Kata>
        <Kata at={W(5, 17)} size={76}>setiap</Kata>
        <Kata at={W(6, 17)} size={76}>kali</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 17)} size={80}>jarimu</Kata>
        <Kata at={W(8, 17)} size={80} color={P.neg}>gatal</Kata>
        <Kata at={W(9, 17)} size={84}>membuka</Kata>
        <Kata at={W(10, 17)} size={84}>aplikasi</Kata>
        <Kata at={W(11, 17)} size={52} font="Jakarta" color={P.sub}>itu,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 17)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(13, 17)} size={116} mode="wipe">IKUTI</Kata>
        <Kata at={W(14, 17)} size={88}>akun</Kata>
        <Kata at={W(15, 17)} size={52} font="Jakarta" color={P.sub}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(16, 17)} size={52} font="Jakarta" color={P.sub}>kalau</Kata>
        <Kata at={W(17, 17)} size={52} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(18, 17)} size={52} font="Jakarta" color={P.sub}>ingin</Kata>
        <Kata at={W(19, 17)} size={84}>berinvestasi</Kata>
      </Baris>
      <Baris>
        <Kata at={W(20, 17)} size={52} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(21, 17)} size={84}>kepala</Kata>
        <Kata at={W(22, 17)} size={84} color={P.pos}>dingin,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(23, 17)} size={80}>bukan</Kata>
        <Kata at={W(24, 17)} size={52} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(25, 17)} size={80}>jadwal</Kata>
        <Kata at={W(26, 17)} size={80}>mengecek</Kata>
      </Baris>
      <Baris>
        <Kata at={W(27, 17)} size={52} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(28, 17)} size={84} color={P.neg}>menyiksa.</Kata>
      </Baris>
    </BlokKinetik>
    <IlusK18 />
  </Kamera>
);

// ===================== CUES SFX =====================
type Cue = { at: number; berkas: string; vol: number };
const CUES: Cue[] = [
  { at: LEAD(0) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(3, 0), berkas: 'pop.wav', vol: 0.45 },
  { at: W(8, 0), berkas: 'pop.wav', vol: 0.5 },
  { at: LEAD(1) + 0.05, berkas: 'pop.wav', vol: 0.35 },
  { at: W(4, 1) + 0.35, berkas: 'klik.wav', vol: 0.45 },
  { at: W(10, 1), berkas: 'klik.wav', vol: 0.45 },
  { at: LEAD(2) + 0.05, berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(3, 2), berkas: 'pop.wav', vol: 0.4 },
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
export const VideoPortofolio: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const totalDetik = DURASI_PORTOFOLIO + 0.5;
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <Latar />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 /><K9 />
      <K10 /><K11 /><K12 /><K13 /><K14 /><K15 /><K16 /><K17 /><K18 />
      <BrandingAtas mode="terang" />
      <BatangProgres selesaiPada={DURASI_PORTOFOLIO} />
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
      <Audio src={staticFile('narasi-portofolio.wav')} volume={1} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.at} src={`sfx/${c.berkas}`} volume={c.vol} />
      ))}
    </AbsoluteFill>
  );
};

export default VideoPortofolio;
