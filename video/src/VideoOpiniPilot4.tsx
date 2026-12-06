import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FontStyles } from './fonts';
import props from './propsOpini.json';
import {
  FPS, S, palet, BrandingAtas, BatangProgres, Sfx, PenghitungAngka,
  Kata, Baris, BlokKinetik, KeluarSerah, ramp, useT,
} from './kit';

// PILOT KINETIK Format 2 v4 — MODEL LENGKAP (koreksi Adryan 2026-12-07):
// pilot v1–v3 menjatuhkan lapisan secara bergantian (v3: ilustrasi hanya
// motif hias — pita, motif kutip, motif % — dan lapisan audio dianggap
// "uji visual murni", padahal menjatuhkan lapisan untuk pengujian BUKAN
// aturan kanal). v4 menerapkan SELURUH lapisan sekaligus pada segmen hook
// yang sama (K1–K4, 0–18,4 dtk, suara + timing yang disetujui):
//  1. Panggung tipografi persis model pilot v3: satu bagian = satu frame,
//     serah-terima batas (BlokKinetik serahPada), tangga tipe TANGGA_TIPE,
//     bangun kata per kata pada timing ASR, branding strip+handle TANPA
//     logo W, zona aman, tanpa anotasi produksi.
//  2. ILUSTRASI KAYA kelas IlustrasiProgram per bagian: adegan vektor
//     berlapis banyak elemen yang MEMBANGUN DIRINYA bertahap mengikuti
//     ketukan kalimatnya dan memikul klaim kalimat itu secara visual
//     (Aturan Produksi #11, pemahaman bisu):
//       K1 MesinKecil — mesin uang menggambar diri; koin kecil masuk,
//         keluar tetap koin kecil bertanda +10%, mahkota di atas pintu
//         keluar DICORET (investasi bukan mesin pengubah nasib).
//       K2 MenaraModal — tiga tumpukan koin meninggi bertahap; garis
//         datar "tetap" di tumpukan tengah, kurva majemuk melengkung
//         naik di tumpukan terakhir (tetap kaya -> makin kaya).
//       K3 PersamaanSederhana — persamaan visual 10% x MODAL = hasil
//         yang terakit token demi token di atas kertas grafik; hasil
//         dihitung penghitung +10% (tik-koin + ding).
//       K4 TekanPersen — rel rol penekan %: karung MODAL KECIL dan
//         MODAL BESAR masuk bergantian, rol % yang sama menekan
//         keduanya dan meninggalkan lencana "10%" BERUKURAN IDENTIK
//         (persen tidak peduli besarnya modal).
//  3. LAPISAN AUDIO PENUH: bed musik-latar.wav ±0,15 di bawah narasi
//     (aturan backsound terkunci) + isyarat SFX untuk SETIAP gerak
//     (masuk kata kunci, tahap bangun ilustrasi, penghitung, cap
//     lencana, serah-terima) — gerak tanpa suara adalah cacat produksi.
// Ilustrasi keempat bagian adalah ilustrasi khas cerita ini (kode lokal
// adegan per KIT.md §10); belum ada yang cukup generik untuk dipromosikan
// ke kit. Kandidat audit; v1/v2/v3 dan video #7 terbit tidak diubah.

export const PILOT4_FRAMES = S(18.4);
const KAL = props.sentences;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const W = (kal: number, idx: number) => KAL[kal].words[idx].start;
type P = ReturnType<typeof palet>;

/** Skala pop dengan overshoot terukur untuk token ilustrasi SVG. */
const popK = (t: number, at: number) =>
  interpolate(t, [at, at + 0.16, at + 0.3], [0, 1.13, 1], CLAMP);

const GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'240\' height=\'240\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E")';

const Latar: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #F9EDE1 55%, #E7D8CB 100%)',
      }}
    />
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />
  </>
);

// ===================== ILUSTRASI K1 · MesinKecil =====================
// Mesin uang yang MENGGAMBAR DIRINYA bertahap: sabuk berjalan + rangka
// tergambar (0,2-0,9), gir terpasang dan berputar (0,7+), corong masuk
// (1,0), koin kecil "MODAL KECIL" muncul di sabuk (1,5), berjalan masuk
// mulut mesin pada "mengubah" (2,02-2,62), mesin memproses (jendela
// menyala 2,66-3,05), koin keluar TETAP UKURAN SAMA bertanda +10% di
// nampan keluar (3,0-3,3), mahkota di atas pintu keluar dicoret pada
// "kaya." (3,34-3,62): mesin ini tidak mengubah siapa pun menjadi kaya.
const Gir: React.FC<{ cx: number; cy: number; r: number; muncul: number; rot: number; p: P }> = ({ cx, cy, r, muncul, rot, p }) => (
  <g opacity={muncul} transform={`rotate(${rot} ${cx} ${cy})`}>
    {Array.from({ length: 8 }).map((_, i) => (
      <rect key={i} x={cx - 4} y={cy - r - 10} width={8} height={14} rx={2.5} fill={p.lapis4} stroke={p.garis} strokeWidth={2.5} transform={`rotate(${i * 45} ${cx} ${cy})`} />
    ))}
    <circle cx={cx} cy={cy} r={r} fill={p.lapis4} stroke={p.garis} strokeWidth={4} />
    <circle cx={cx} cy={cy} r={r * 0.34} fill={p.lapis2} stroke={p.garis} strokeWidth={3.5} />
  </g>
);

const MesinKecil: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const sabuk = ramp(t, 0.2, 0.5);
  const rangka = ramp(t, 0.35, 0.55);
  const gir1 = ramp(t, 0.7, 0.3);
  const gir2 = ramp(t, 0.9, 0.3);
  const corong = ramp(t, 1.0, 0.4);
  const chip = ramp(t, 1.45, 0.3);
  const koinMuncul = ramp(t, 1.5, 0.2);
  const koinX = interpolate(t, [2.02, 2.62, 2.98, 3.3], [110, 262, 658, 762], {
    ...CLAMP, easing: (u: number) => u * u * (3 - 2 * u),
  });
  const koinO = koinMuncul * (1 - ramp(t, 2.6, 0.08) + ramp(t, 2.96, 0.08));
  const proses = ramp(t, 2.66, 0.2) * (1 - ramp(t, 3.05, 0.2));
  const nampan = ramp(t, 2.9, 0.3);
  const tanda = popK(t, 3.12);
  const mahkota = ramp(t, 3.34, 0.2);
  const coret = ramp(t, 3.4, 0.22);
  return (
    <svg style={{ position: 'absolute', left: 90, top: 1388 }} width="900" height="142" viewBox="0 0 900 142">
      {/* sabuk berjalan + rol-rolnya */}
      <line x1="50" y1="112" x2="850" y2="112" stroke={p.garis} strokeWidth="5" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - sabuk)} />
      {[90, 210, 690, 810].map((x) => (
        <circle key={x} cx={x} cy={112} r={7} fill={p.sub} opacity={ramp(t, 0.3, 0.4)} />
      ))}
      {/* rangka mesin menggambar diri */}
      <rect x="280" y="18" width="360" height="94" rx="10" fill={p.kartu} stroke={p.teks} strokeWidth="5" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - rangka)} />
      <rect x="306" y="42" width="120" height="48" rx="8" fill={p.lapis2} opacity={rangka} />
      <rect x="306" y="42" width="120" height="48" rx="8" fill={p.pos} opacity={0.28 * proses} />
      <Gir cx={500} cy={64} r={33} muncul={gir1} rot={t * 55} p={p} />
      <Gir cx={566} cy={44} r={23} muncul={gir2} rot={-t * 80} p={p} />
      {/* corong masuk di atas rangka kiri */}
      <polygon points="316,14 408,14 384,34 340,34" fill={p.aksenWadah} stroke={p.aksen} strokeWidth={3.5} opacity={corong} transform={`translate(0 ${(1 - corong) * -14})`} />
      {/* chip sisi masuk */}
      <text x="56" y="34" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={17} letterSpacing={1.5} fill={p.sub} opacity={chip}>MODAL KECIL</text>
      <path d="M96,44 L96,84" stroke={p.sub} strokeWidth={3} opacity={chip} />
      <path d="M88,76 L96,86 L104,76" fill="none" stroke={p.sub} strokeWidth={3} opacity={chip} />
      {/* nampan keluar */}
      <rect x="676" y="108" width="168" height="7" rx="3.5" fill={p.garis} opacity={nampan} />
      {/* koin yang berjalan: masuk kecil, keluar tetap kecil */}
      <g opacity={Math.max(0, Math.min(1, koinO))} transform={`translate(${koinX} 94)`}>
        <circle cx={0} cy={0} r={18} fill={p.aksenWadah} stroke={p.aksen} strokeWidth={3.5} />
        <text x={0} y={6} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={15} fill={p.aksenWadahTeks}>Rp</text>
      </g>
      {/* tanda hasil pada koin keluar: hanya +10% */}
      <text x="762" y="134" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={19} fill={p.pos} opacity={tanda}>+10%</text>
      {/* mahkota di atas pintu keluar, DICORET: bukan jalan menjadi kaya */}
      <g opacity={mahkota}>
        <path d="M702,69 L720,38 L742,58 L762,30 L782,58 L804,38 L822,69 Z" fill="none" stroke={p.neg} strokeWidth={5.5} strokeLinejoin="round" />
        <line x1="694" y1="20" x2="830" y2="78" stroke={p.neg} strokeWidth={6.5} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - coret)} />
      </g>
    </svg>
  );
};

// ===================== ILUSTRASI K2 · MenaraModal =====================
// Tiga tumpukan koin di atas landasan yang sama, meninggi bertahap
// mengikuti kalimat: tumpukan A (4 koin, 5,0) dan B (6 koin, 5,64)
// berdiri lebih dulu; tumpukan C (8 koin) menyusul pada "punya modal,"
// (6,68). Garis putus datar setinggi puncak B pada "tetap kaya," (7,28)
// = kekayaan yang bertahan di levelnya; pada "makin kaya." (8,56)
// tumpukan C tumbuh 4 koin lagi dan kurva majemuk menggambar dirinya
// melengkung naik dari puncak A ke atas puncak C. Kata penutup kalimat
// hidup sebagai label tipografi di bawah tumpukannya (pola v3).
const MenaraModal: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const dasar = ramp(t, 4.35, 0.5);
  const garisTetap = ramp(t, W(1, 9), 0.5);
  const kurva = ramp(t, W(1, 11) + 0.05, 0.85);
  const tumpukan = (cx: number, dari: number, jumlah: number) =>
    Array.from({ length: jumlah }).map((_, i) => {
      const m = ramp(t, dari + i * 0.09, 0.25);
      return (
        <g key={i} opacity={m} transform={`translate(0 ${(1 - m) * -16})`}>
          <ellipse cx={cx} cy={192 - i * 15} rx={58} ry={8.5} fill={p.aksenWadah} stroke={p.aksen} strokeWidth={3} />
          <ellipse cx={cx} cy={189 - i * 15} rx={58} ry={8.5} fill={p.aksenWadah} stroke={p.aksen} strokeWidth={3} />
        </g>
      );
    });
  return (
    <svg style={{ position: 'absolute', left: 90, top: 1240 }} width="900" height="290" viewBox="0 0 900 290">
      {/* kurva majemuk di belakang tumpukan */}
      <path d="M210,135 C330,122 380,102 450,102 C560,102 620,32 686,18" fill="none" stroke={p.pos} strokeWidth={6} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - kurva)} />
      {kurva > 0.92 && <path d="M662,10 L690,14 L682,38" fill="none" stroke={p.pos} strokeWidth={6} strokeLinecap="round" />}
      {/* garis datar "tetap" setinggi puncak tumpukan B */}
      <line x1="150" y1="105" x2="520" y2="105" stroke={p.sub} strokeWidth={3.5} strokeDasharray="10 9" pathLength={100} strokeDashoffset={0} opacity={garisTetap * 0.85} />
      {tumpukan(210, 5.0, 4)}
      {tumpukan(450, 5.64, 6)}
      {tumpukan(690, 6.68, 8)}
      {tumpukan(690, W(1, 12), 4).map((el, i) => (
        <g key={`c2-${i}`} transform="translate(0 -120)">{el}</g>
      ))}
      {/* landasan bersama; label kata penutup duduk di antara landasan
          dan garis tanah, tidak menabrak keduanya */}
      <rect x="110" y="196" width="680" height="12" rx="6" fill={p.lapis3} stroke={p.garis} strokeWidth={3.5} style={{ transform: `scaleX(${dasar})`, transformOrigin: '450px 202px' }} />
      <line x1="30" y1="278" x2="870" y2="278" stroke={p.garis} strokeWidth={4} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - dasar)} />
    </svg>
  );
};

// ===================== ILUSTRASI K3 · PersamaanSederhana =====================
// Persamaan visual di atas kertas grafik (grid menggambar dulu, 10,6):
// kartu "10%" pop pada "matematikanya" (11,94), tanda x tergambar
// (12,18), kartu tumpukan koin MODAL terakit (12,35), tanda = menyapu
// (12,55), lalu kartu HASIL terakit pada "sederhana." (12,58) dengan
// tumpukan yang sama + satu koin dan penghitung +10% yang menghitung
// bersamaan frasanya (12,62-12,98, tik-koin + ding). Matematikanya
// memang sederhana: tiga token dan selesai.
const PersamaanSederhana: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const grid = ramp(t, 10.6, 0.6);
  const kartu1 = popK(t, W(2, 3));
  const kali = ramp(t, 12.18, 0.22);
  const kartu2 = ramp(t, 12.3, 0.3);
  const sama = ramp(t, 12.55, 0.25);
  const kartu3 = ramp(t, W(2, 4), 0.3);
  const koinTumpuk = (cx: number, dari: number, jumlah: number, geser: number) =>
    Array.from({ length: jumlah }).map((_, i) => {
      const m = ramp(t, dari + i * 0.05, 0.18);
      return (
        <g key={i} opacity={m} transform={`translate(0 ${(1 - m) * -13})`}>
          <ellipse cx={cx} cy={302 - geser - i * 15} rx={52} ry={12} fill={p.aksenWadah} stroke={p.aksen} strokeWidth={3} />
        </g>
      );
    });
  return (
    <svg style={{ position: 'absolute', left: 90, top: 1020 }} width="900" height="500" viewBox="0 0 900 500">
      {/* kertas grafik */}
      <g opacity={0.55 * grid}>
        {Array.from({ length: 19 }).map((_, i) => (
          <line key={`v${i}`} x1={30 + i * 47} y1="26" x2={30 + i * 47} y2="452" stroke={p.garisRedup} strokeWidth={2} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`h${i}`} x1="30" y1={26 + i * 47} x2="876" y2={26 + i * 47} stroke={p.garisRedup} strokeWidth={2} />
        ))}
      </g>
      <line x1="30" y1="452" x2="876" y2="452" stroke={p.garis} strokeWidth={4.5} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - grid)} />
      {Array.from({ length: 18 }).map((_, i) => (
        <line key={`t${i}`} x1={54 + i * 47} y1="452" x2={54 + i * 47} y2="438" stroke={p.garis} strokeWidth={3} opacity={grid} />
      ))}
      {/* kartu 10% */}
      <g transform={`translate(130 245) scale(${kartu1}) translate(-130 -245)`} opacity={kartu1 > 0 ? 1 : 0}>
        <rect x="40" y="150" width="180" height="190" rx="18" fill={p.kartu} stroke={p.garis} strokeWidth={4} />
        <text x="130" y="276" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={92} fill={p.aksen}>10%</text>
      </g>
      {/* tanda kali */}
      <g opacity={kali} transform={`translate(262 245) scale(${0.6 + kali * 0.4}) translate(-262 -245)`}>
        <text x="262" y="282" textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={104} fill={p.teks}>×</text>
      </g>
      {/* kartu modal */}
      <g opacity={kartu2}>
        <rect x="330" y="150" width="180" height="190" rx="18" fill={p.kartu} stroke={p.garis} strokeWidth={4} />
        {koinTumpuk(420, 12.35, 5, 0)}
        <text x="420" y="330" textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={19} letterSpacing={1.5} fill={p.sub}>MODAL</text>
      </g>
      {/* tanda sama dengan */}
      <g opacity={sama}>
        <rect x="548" y="222" width="64" height="11" rx="5.5" fill={p.teks} style={{ transform: `scaleX(${sama})`, transformOrigin: '548px 227px' }} />
        <rect x="548" y="252" width="64" height="11" rx="5.5" fill={p.teks} style={{ transform: `scaleX(${sama})`, transformOrigin: '548px 257px' }} />
      </g>
      {/* kartu hasil: tumpukan yang sama + satu koin */}
      <g opacity={kartu3}>
        <rect x="640" y="150" width="180" height="190" rx="18" fill={p.aksenWadah} stroke={p.aksen} strokeWidth={4} />
        {koinTumpuk(730, W(2, 4) + 0.04, 6, 0)}
        <text x="730" y="330" textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={19} letterSpacing={1.5} fill={p.aksenWadahTeks}>HASIL</text>
      </g>
    </svg>
  );
};

// ===================== ILUSTRASI K4 · TekanPersen =====================
// Rel rol penekan persen: rel tergambar (13,6); karung MODAL KECIL
// meluncur masuk pada "persen," pertama (14,7); karung MODAL BESAR
// (1,42x) meluncur masuk pada "persen" kedua (15,46). Rol % yang sama
// kemudian berjalan menekan keduanya (15,9-16,7) dan meninggalkan
// lencana "10%" BERUKURAN IDENTIK di kedua karung — persen memperlakukan
// semua modal sama. Kedua lencana berdenyut sekali pada "modalmu."
const TekanPersen: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const rel = ramp(t, 13.6, 0.4);
  const kecil = ramp(t, W(3, 4), 0.45);
  const besar = ramp(t, W(3, 6), 0.45);
  // chip sisi muncul SETELAH karungnya hampir tiba, agar karung yang
  // meluncur tidak menabrak teks chip di tengah jalan
  const chipKecil = ramp(t, W(3, 4) + 0.4, 0.3);
  const chipBesar = ramp(t, W(3, 6) + 0.42, 0.3);
  const rolX = interpolate(t, [15.9, 16.7], [120, 745], { ...CLAMP, easing: (u: number) => u * u * (3 - 2 * u) });
  const rolO = ramp(t, 15.85, 0.15) * (1 - ramp(t, 16.8, 0.25));
  const lencana1 = popK(t, 16.05);
  const lencana2 = popK(t, 16.6);
  const denyut = interpolate(t, [16.96, 17.12, 17.3], [1, 1.18, 1], CLAMP);
  const karung = (isi: string, tepi: string) => (
    <>
      <path d="M174,84 C174,62 186,54 194,42 L199,30 C200.5,24 207.5,24 209,30 L214,42 C222,54 234,62 234,84 Z" fill={isi} stroke={tepi} strokeWidth={3.5} />
      <line x1="196" y1="36" x2="212" y2="36" stroke={tepi} strokeWidth={3} />
    </>
  );
  const lencana = (cx: number, cy: number, skala: number) => (
    <g transform={`translate(${cx} ${cy}) scale(${skala * denyut})`} opacity={skala > 0 ? 1 : 0}>
      <circle cx={0} cy={0} r={23} fill={p.pos} stroke="#FFFFFF" strokeWidth={3.5} />
      <text x={0} y={6.5} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={17} fill="#FFFFFF">10%</text>
    </g>
  );
  return (
    <svg style={{ position: 'absolute', left: 90, top: 1432 }} width="900" height="98" viewBox="0 0 900 98">
      <line x1="30" y1="84" x2="870" y2="84" stroke={p.garis} strokeWidth={5} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - rel)} />
      <rect x="24" y="72" width="8" height="24" rx="3" fill={p.garis} opacity={rel} />
      <rect x="868" y="72" width="8" height="24" rx="3" fill={p.garis} opacity={rel} />
      <text x="36" y="24" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={16} letterSpacing={1.5} fill={p.sub} opacity={chipKecil}>MODAL KECIL</text>
      <text x="864" y="24" textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={16} letterSpacing={1.5} fill={p.sub} opacity={chipBesar}>MODAL BESAR</text>
      {/* karung kecil meluncur dari kiri (skala 1,12x di alas yang sama) */}
      <g transform={`translate(${(1 - kecil) * -300} 0)`} opacity={kecil}>
        <g transform="translate(204 84) scale(1.12) translate(-204 -84)">
          {karung(p.lapis3, p.garis)}
        </g>
      </g>
      {/* karung besar meluncur dari kanan (skala 1,72x di alas yang sama) */}
      <g transform={`translate(${(1 - besar) * 300} 0)`} opacity={besar}>
        <g transform="translate(650 84) scale(1.72) translate(-204 -84)">
          {karung(p.aksenWadah, p.aksen)}
        </g>
      </g>
      {/* lencana 10% identik di kedua karung */}
      {lencana(204, 58, lencana1)}
      {lencana(650, 50, lencana2)}
      {/* rol penekan % berjalan menekan keduanya */}
      <g transform={`translate(${rolX} 0)`} opacity={rolO}>
        <g transform={`rotate(${(rolX - 120) * 1.85} 0 24)`}>
          <circle cx={0} cy={24} r={31} fill={p.aksenWadah} stroke={p.aksen} strokeWidth={4} />
          <circle cx={0} cy={24} r={22} fill="none" stroke={p.aksen} strokeWidth={2.5} strokeDasharray="5 6" />
        </g>
        <text x={0} y={35} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={32} fill={p.aksenWadahTeks}>%</text>
      </g>
    </svg>
  );
};

// ===================== BAGIAN 1 · K1 (0–3,68) =====================
// Blok dinaikkan dari topAktif v3 (420 -> 385) agar mahkota + coretan
// MesinKecil di pita ilustrasi tidak tertutup blok sapuan "KAYA.":
// ukuran kata dan tangga tipe tidak berubah (penyesuaian posisi yang
// sama seperti K4, diwajibkan lapisan ilustrasi kaya).
const BagianK1: React.FC = () => {
  const p = palet('terang');
  return (
    <>
      <KeluarSerah pada={3.86} dur={0.85}>
        <MesinKecil />
      </KeluarSerah>
      <BlokKinetik topAktif={385} serahPada={3.86} durSerah={0.85} arahSerah="atas" zIndex={2}>
        <Baris gap={26}>
          <Kata at={W(0, 0)} size={190} mode="slideL">INVESTASI</Kata>
        </Baris>
        <Baris gap={15} style={{ marginTop: 18 }}>
          <Kata at={W(0, 1)} size={92} font="Playfair" italic color={p.sub} mode="riseBlur">tidak</Kata>
          <Kata at={W(0, 2)} size={92} font="Playfair" italic color={p.sub} mode="riseBlur">dirancang</Kata>
          <Kata at={W(0, 3)} size={60} font="Jakarta" color={p.sub} mode="pudar">untuk</Kata>
          <Kata at={W(0, 4)} size={60} font="Jakarta" color={p.sub} mode="pudar">mengubah</Kata>
          <Kata at={W(0, 5)} size={60} font="Jakarta" color={p.sub} mode="pudar">orang</Kata>
        </Baris>
        <Baris style={{ marginTop: 14 }}>
          <Kata at={W(0, 6)} size={320} mode="pop">MISKIN</Kata>
        </Baris>
        <Baris gap={24} style={{ marginTop: 14 }}>
          <Kata at={W(0, 7)} size={80} font="Playfair" italic color={p.sub} mode="riseBlur">menjadi</Kata>
          <Kata at={W(0, 8)} size={265} mode="wipe" blok={p.aksen} color="#FFFFFF">KAYA.</Kata>
        </Baris>
      </BlokKinetik>
    </>
  );
};

// ===================== BAGIAN 2 · K2 (4,16–9,38) =====================
const BagianK2: React.FC = () => {
  const p = palet('terang');
  return (
    <>
      <KeluarSerah pada={9.6} dur={0.9}>
        <MenaraModal />
        {/* kata penutup kalimat hidup sebagai label tipografi di bawah
            tumpukannya masing-masing (pola v3, tanpa duplikasi blok) */}
        <div style={{ position: 'absolute', left: 440, top: 1458 }}>
          <Baris gap={14}>
            <Kata at={W(1, 9)} size={34} mode="pop">TETAP</Kata>
            <Kata at={W(1, 10)} size={34} mode="pop">KAYA,</Kata>
          </Baris>
        </div>
        <div style={{ position: 'absolute', left: 640, top: 1462 }}>
          <Kata at={W(1, 11)} size={36} font="Playfair" italic color={p.sub} mode="pudar">dan</Kata>
        </div>
        <div style={{ position: 'absolute', left: 706, top: 1458 }}>
          <Baris gap={14}>
            <Kata at={W(1, 12)} size={34} color={p.aksen} mode="pop">MAKIN</Kata>
            <Kata at={W(1, 13)} size={34} color={p.aksen} mode="pop">KAYA.</Kata>
          </Baris>
        </div>
      </KeluarSerah>
      <BlokKinetik topAktif={462} serahPada={9.6} durSerah={0.9} arahSerah="atasKiri" zIndex={2}>
        <Baris gap={26}>
          <Kata at={W(1, 0)} size={150} mode="slideR">INVESTASI</Kata>
        </Baris>
        <Baris gap={26} style={{ marginTop: 4 }}>
          <Kata at={W(1, 1)} size={150} mode="pop">DIRANCANG</Kata>
        </Baris>
        <Baris gap={12} style={{ marginTop: 18 }}>
          <Kata at={W(1, 2)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">untuk</Kata>
          <Kata at={W(1, 3)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">membuat</Kata>
          <Kata at={W(1, 4)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">orang</Kata>
          <Kata at={W(1, 5)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">yang</Kata>
          <Kata at={W(1, 6)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">sudah</Kata>
        </Baris>
        <Baris style={{ marginTop: 14 }}>
          <Kata at={W(1, 7)} size={200} mode="pop">PUNYA</Kata>
        </Baris>
        <Baris style={{ marginTop: 2 }}>
          <Kata at={W(1, 8)} size={200} mode="wipe" blok={p.aksenWadah} color={p.aksenWadahTeks}>MODAL,</Kata>
        </Baris>
      </BlokKinetik>
    </>
  );
};

// ===================== BAGIAN 3 · K3 (10,52–13,02) =====================
const BagianK3: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const garis = ramp(t, W(2, 4) + 0.1, 0.45);
  return (
    <>
      <KeluarSerah pada={13.2} dur={0.8}>
        <PersamaanSederhana />
        {/* penghitung hasil persamaan: menghitung bersamaan frasa
            "sederhana." dan mendarat di akhir frasa (aturan penghitung) */}
        <div
          style={{
            position: 'absolute', left: 796, top: 1136, backgroundColor: p.pos, borderRadius: 999,
            padding: '7px 22px', opacity: ramp(t, W(2, 4) + 0.04, 0.2),
            transform: `scale(${popK(t, W(2, 4) + 0.04)})`,
          }}
        >
          <PenghitungAngka to={10} mulai={W(2, 4) + 0.04} durasi={0.36} format={(n) => `+${Math.round(n)}%`} size={40} color="#FFFFFF" />
        </div>
      </KeluarSerah>
      <BlokKinetik topAktif={500} serahPada={13.2} durSerah={0.8} arahSerah="atasKanan" zIndex={2}>
        <Baris gap={16}>
          <Kata at={W(2, 0)} size={88} font="Playfair" italic mode="dropBlur">Kedengarannya</Kata>
          <Kata at={W(2, 1)} size={88} font="Playfair" italic mode="dropBlur">kejam,</Kata>
          <Kata at={W(2, 2)} size={64} font="Playfair" italic color={p.sub} mode="pudar">tapi</Kata>
        </Baris>
        <Baris style={{ marginTop: 24 }}>
          <Kata at={W(2, 3)} size={150} mode="slideL">MATEMATIKANYA</Kata>
        </Baris>
        <div style={{ position: 'relative', width: 'fit-content', marginTop: 14 }}>
          <Kata at={W(2, 4)} size={200} color={p.aksen} mode="pop">SEDERHANA.</Kata>
          <div style={{ position: 'absolute', left: 2, right: 2, bottom: -14, height: 9, backgroundColor: p.aksen, borderRadius: 5, transform: `scaleX(${garis})`, transformOrigin: '0 50%' }} />
        </div>
      </BlokKinetik>
    </>
  );
};

// ===================== BAGIAN 4 · K4 (13,52–17,48) =====================
// Blok teks dinaikkan dari topAktif v3 (566 -> 490) HANYA untuk memberi
// ilustrasi TekanPersen pitanya sendiri di bawah blok: di v3 ruang itu
// hanya diisi motif % di belakang teks, dan itulah kekurangan yang
// dikoreksi Adryan. Ukuran kata dan tangga tipe tidak berubah.
const BagianK4: React.FC = () => {
  const p = palet('terang');
  return (
    <>
      <TekanPersen />
      <BlokKinetik topAktif={490} zIndex={2}>
        <Baris gap={16}>
          <Kata at={W(3, 0)} size={104} mode="slideL">IMBAL</Kata>
          <Kata at={W(3, 1)} size={104} mode="slideL">HASIL</Kata>
          <Kata at={W(3, 2)} size={104} mode="pop">DIHITUNG</Kata>
        </Baris>
        <Baris gap={14} style={{ marginTop: 18 }}>
          <Kata at={W(3, 3)} size={72} font="Playfair" italic color={p.sub} mode="riseBlur">dalam</Kata>
          <Kata at={W(3, 4)} size={76} font="Playfair" italic color={p.sub} mode="riseBlur">persen,</Kata>
          <Kata at={W(3, 5)} size={60} font="Playfair" italic color={p.sub} mode="pudar">dan</Kata>
        </Baris>
        <Baris style={{ marginTop: 16 }}>
          <Kata at={W(3, 6)} size={110} mode="slideR">persen</Kata>
        </Baris>
        <Baris style={{ marginTop: 12 }}>
          <Kata at={W(3, 7)} size={240} color={p.neg} mode="pop">TIDAK</Kata>
        </Baris>
        <Baris style={{ marginTop: 4 }}>
          <Kata at={W(3, 8)} size={240} color={p.neg} mode="pop">PEDULI</Kata>
        </Baris>
        <Baris gap={13} style={{ marginTop: 18 }}>
          <Kata at={W(3, 9)} size={58} font="Jakarta" color={p.sub} mode="riseBlur">pada</Kata>
          <Kata at={W(3, 10)} size={58} font="Jakarta" color={p.sub} mode="riseBlur">besarnya</Kata>
          <Kata at={W(3, 11)} size={58} font="Jakarta" color={p.sub} mode="riseBlur">modalmu.</Kata>
        </Baris>
      </BlokKinetik>
    </>
  );
};

// ===================== PETA SFX · setiap gerak bersuara =====================
const CUES: { t: number; f: string; v: number }[] = [
  { t: 0.02, f: 'pop.wav', v: 0.4 }, // INVESTASI K1
  { t: 0.25, f: 'geser-kertas.wav', v: 0.16 }, // sabuk + rangka mesin menggambar
  { t: 0.72, f: 'klik.wav', v: 0.28 }, // gir 1 terpasang
  { t: 0.92, f: 'klik.wav', v: 0.28 }, // gir 2 terpasang
  { t: 1.05, f: 'klik.wav', v: 0.22 }, // corong masuk
  { t: 1.5, f: 'koin.wav', v: 0.3 }, // koin kecil muncul di sabuk
  { t: 2.02, f: 'koin.wav', v: 0.32 }, // koin berjalan masuk mesin
  { t: W(0, 6), f: 'pop.wav', v: 0.45 }, // MISKIN
  { t: 3.12, f: 'tik-koin.wav', v: 0.3 }, // koin keluar + tanda +10%
  { t: W(0, 8), f: 'pop.wav', v: 0.4 }, // KAYA.
  { t: 3.4, f: 'whoosh-bulu.wav', v: 0.25 }, // coretan mahkota
  { t: 3.86, f: 'geser-kertas.wav', v: 0.22 }, // serah-terima K1 -> K2
  { t: 4.35, f: 'geser-kertas.wav', v: 0.16 }, // landasan menara menggambar
  { t: W(1, 0) + 0.05, f: 'pop.wav', v: 0.4 }, // INVESTASI K2
  { t: 5.02, f: 'naik.wav', v: 0.22 }, // tumpukan A meninggi
  { t: 5.66, f: 'naik.wav', v: 0.22 }, // tumpukan B meninggi
  { t: W(1, 7), f: 'pop.wav', v: 0.45 }, // PUNYA
  { t: 6.7, f: 'naik.wav', v: 0.28 }, // tumpukan C meninggi
  { t: W(1, 9), f: 'pop.wav', v: 0.3 }, // label TETAP
  { t: W(1, 10), f: 'pop.wav', v: 0.3 }, // label KAYA,
  { t: 8.2, f: 'whoosh-bulu.wav', v: 0.2 }, // kurva majemuk menggambar
  { t: W(1, 12), f: 'naik.wav', v: 0.32 }, // tumpukan C tumbuh + MAKIN
  { t: 9.6, f: 'geser-kertas.wav', v: 0.22 }, // serah-terima K2 -> K3
  { t: 10.58, f: 'geser-kertas.wav', v: 0.15 }, // kertas grafik menggambar
  { t: W(2, 0), f: 'whoosh-bulu.wav', v: 0.22 }, // Kedengarannya
  { t: W(2, 3), f: 'pop.wav', v: 0.4 }, // MATEMATIKANYA + kartu 10%
  { t: 12.18, f: 'klik.wav', v: 0.28 }, // tanda x
  { t: 12.35, f: 'koin.wav', v: 0.28 }, // kartu MODAL terakit
  { t: 12.55, f: 'geser-kertas.wav', v: 0.2 }, // tanda =
  { t: W(2, 4), f: 'pop.wav', v: 0.45 }, // SEDERHANA. + kartu HASIL
  { t: W(2, 4) + 0.04, f: 'tik-koin.wav', v: 0.35 }, // penghitung +10% berjalan
  { t: W(2, 4) + 0.4, f: 'ding.wav', v: 0.4 }, // penghitung mendarat
  { t: 13.2, f: 'geser-kertas.wav', v: 0.22 }, // serah-terima K3 -> K4
  { t: 13.6, f: 'geser-kertas.wav', v: 0.16 }, // rel rol menggambar
  { t: W(3, 2), f: 'pop.wav', v: 0.4 }, // DIHITUNG
  { t: W(3, 4), f: 'whoosh-bulu.wav', v: 0.25 }, // karung kecil meluncur masuk
  { t: W(3, 6), f: 'whoosh-bulu.wav', v: 0.25 }, // karung besar meluncur masuk
  { t: W(3, 7), f: 'klik.wav', v: 0.4 }, // TIDAK
  { t: 15.9, f: 'geser-kertas.wav', v: 0.18 }, // rol % berjalan
  { t: 16.05, f: 'klik.wav', v: 0.35 }, // lencana 10% karung kecil tertekan
  { t: W(3, 8), f: 'pop.wav', v: 0.45 }, // PEDULI
  { t: 16.6, f: 'klik.wav', v: 0.35 }, // lencana 10% karung besar tertekan
  { t: 16.98, f: 'ding.wav', v: 0.35 }, // kedua lencana berdenyut pada "modalmu."
];

// ================== ZOOM SINEMATIK (perangkat referensi terukur) ==================
// Push-in perlahan selama pembangunan kalimat + pull-out lembut pada
// jendela serah-terima, hidup DI BAWAH gerak tipografi dan ilustrasi.
// Terukur dari reel referensi Unio (spesifikasi-gerak-format2-unio.md
// bagian Zoom): push-in +1-3% per beat pada jendela tahan, laju
// ±0,9-1,3%/dtk pada jendela paling statis (memorial). Batas total
// +3,0% per bagian. Pull-out pada serah-terima adalah pasangan
// pelengkap perangkat ini (di jendela tahan referensi tidak terukur
// karena transisinya berupa potongan/menyusut elemen). BUKAN zoom
// bolak-balik atau loop pada panel statis: satu arah, terikat beat,
// tidak pernah menggantikan gerak subjek. Latar, branding, dan batang
// progres TIDAK ikut diskala.
const ZoomBagian: React.FC<{
  dari: number; akhir: number; serah: number; durSerah: number;
  skalaLepas?: number; children: React.ReactNode;
}> = ({ dari, akhir, serah, durSerah, skalaLepas = 1, children }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const target = Math.min(1 + 0.011 * (akhir - dari), 1.03);
  let s = 1;
  if (t >= dari && t < akhir) {
    const u = (t - dari) / (akhir - dari);
    s = 1 + (target - 1) * (u * u * (3 - 2 * u));
  } else if (t >= akhir && t < serah) {
    s = target;
  } else if (t >= serah && t < serah + durSerah) {
    const u = (t - serah) / durSerah;
    const e = 1 - Math.pow(1 - u, 2);
    s = target + (skalaLepas - target) * e;
  } else if (t >= serah + durSerah) {
    s = skalaLepas;
  }
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: '540px 820px' }}>
      {children}
    </div>
  );
};

export const VideoOpiniPilot4: React.FC = () => {
  const frame = useCurrentFrame();
  const bedVol = interpolate(frame, [0, 20, PILOT4_FRAMES - 25, PILOT4_FRAMES], [0, 0.15, 0.15, 0], CLAMP);
  return (
    <AbsoluteFill style={{ backgroundColor: palet('terang').bg }}>
      <FontStyles />
      <Latar />
      <Audio src={staticFile('narasi-opini.wav')} endAt={PILOT4_FRAMES} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={bedVol} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      <ZoomBagian dari={0} akhir={3.68} serah={3.86} durSerah={0.85}>
        <BagianK1 />
      </ZoomBagian>
      <ZoomBagian dari={4.16} akhir={9.38} serah={9.6} durSerah={0.9}>
        <BagianK2 />
      </ZoomBagian>
      <ZoomBagian dari={10.52} akhir={13.02} serah={13.2} durSerah={0.8}>
        <BagianK3 />
      </ZoomBagian>
      <ZoomBagian dari={13.52} akhir={17.48} serah={17.48} durSerah={0.93} skalaLepas={1.012}>
        <BagianK4 />
      </ZoomBagian>
      <BrandingAtas />
      <BatangProgres selesaiPada={18.4} />
    </AbsoluteFill>
  );
};
