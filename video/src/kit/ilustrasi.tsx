import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, Mode, fmtID, palet } from './theme';
import { PenghitungAngka } from './dataviz';

// Keluarga IlustrasiProgram (pilot video #7, 2026-12-06): ilustrasi vektor
// BERLAPIS yang MENGGAMBAR/MEMBANGUN DIRINYA bertahap mengikuti ketukan
// narasi — bukan ikon tunggal yang ditempel. Standar pemahaman bisu
// (BRAND.md Aturan Produksi #11): klaim, angka, dan kontras inti setiap
// kalimat harus terbaca dari ilustrasi + tipografi layar itu sendiri.
//
// Semua waktu dalam DETIK LOKAL Sequence induk, kecuali komponen yang
// menerima prop `t0` (waktu absolut trek dikurangi t0 di dalam komponen).

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ramp = (t: number, dari: number, dur: number) =>
  interpolate(t, [dari, dari + dur], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

/** Format rupiah ringkas untuk label ilustrasi: 200000 → "Rp200 RB", 2e9 → "Rp2 M". */
export const fmtRpRingkas = (n: number): string => {
  const bulat = (v: number) => {
    const s = v.toFixed(1).replace('.', ',');
    return s.endsWith(',0') ? s.slice(0, -2) : s;
  };
  if (n >= 1e9) return `Rp${bulat(n / 1e9)} M`;
  if (n >= 1e6) return `Rp${bulat(n / 1e6)} JT`;
  if (n >= 1e3) return `Rp${bulat(n / 1e3)} RB`;
  return `Rp${fmtID(n)}`;
};

// ---------- BatangBandingModal ----------

export type SisiBatang = {
  chip: string;
  nilaiModal: number;
  nilaiHasil: number;
  labelHasil: string;
  modalDari: number;
  modalDur: number;
  hasilDari: number;
  hasilDur: number;
  chipPada: number;
};

type SisiProps = {
  sisi: SisiBatang;
  skalaMaks: number;
  tinggiPlot: number;
  p: ReturnType<typeof palet>;
  t: number;
  t0: number;
};

const KolomBatang: React.FC<SisiProps> = ({ sisi, skalaMaks, tinggiPlot, p, t, t0 }) => {
  // SKALA VISUAL TERPADU TERMAMPAT (aturan desain Adryan 2026-12-06,
  // Gerbang Anti-Cacat Visual butir 4): tinggi batang dipetakan logaritmik
  // terhadap skalaMaks sehingga perbandingan beda orde besaran tetap
  // SATU diagram — kedua sisi selalu terlihat dengan selisih tinggi
  // tipis-sedang, TANPA inset/lensa pembesar. Kejujuran angka hidup di
  // FIGUR labelnya yang persis, bukan di proporsionalitas harfiah batang.
  const mampat = (v: number) => (v <= 0 ? 0 : Math.max(16, (Math.log10(v) / Math.log10(skalaMaks)) * tinggiPlot));
  const hModal = mampat(sisi.nilaiModal);
  const hHasil = mampat(sisi.nilaiHasil);
  const pModal = ramp(t, sisi.modalDari, sisi.modalDur);
  const pHasil = ramp(t, sisi.hasilDari, sisi.hasilDur);
  const lebarKolom = 400;
  const lebarBatang = 104;
  const xModal = 62;
  const xHasil = 226;
  const chipMuncul = spring({ frame: Math.round((t - sisi.chipPada) * FPS), fps: FPS, config: { damping: 13, stiffness: 180 } });
  const batang = (x: number, h: number, prog: number, isi: string, tepi: string) => (
    <div
      style={{
        position: 'absolute', left: x, bottom: 44, width: lebarBatang,
        height: Math.max(h * prog, h > 0 ? 3 : 0),
        backgroundColor: isi, border: `4px solid ${tepi}`, borderBottom: 'none',
        borderRadius: '10px 10px 0 0', boxSizing: 'border-box',
      }}
    />
  );
  // Figur penghitung MENONJOL di atas batangnya; perilaku penghitung
  // mengikuti aturan terkunci: mulai bersamaan frasa angkanya, mendarat
  // tepat di akhir frasa. Nilai di tengah hitungan BUKAN cacat.
  const labelHitung = (x: number, h: number, prog: number, nilai: number, dari: number, dur: number, warna: string, size = 46) => (
    <div style={{ position: 'absolute', left: x - 60, bottom: 44 + Math.max(h * prog, 3) + 12, width: lebarBatang + 120, textAlign: 'center' }}>
      <PenghitungAngka to={nilai} mulai={dari - t0} durasi={dur} format={fmtRpRingkas} size={size} color={warna} />
    </div>
  );
  return (
    <div style={{ position: 'relative', width: lebarKolom, height: tinggiPlot + 190 }}>
      {/* chip sisi */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: chipMuncul, transform: `translateY(${(1 - chipMuncul) * -26}px)` }}>
        <div style={{ backgroundColor: p.aksen, color: p.aksenTeks, fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 33, padding: '7px 26px', borderRadius: 999 }}>
          {sisi.chip}
        </div>
      </div>
      {/* tumpukan koin di samping batang modal — tumbuh mengikuti progres modal */}
      {[0, 1, 2, 3].map((i) => {
        const m = Math.min(Math.max(pModal * 4 - i * 0.8, 0), 1);
        return (
          <div key={i} style={{ position: 'absolute', left: xModal - 56, bottom: 48 + i * 15, width: 46, height: 15, borderRadius: '50%', backgroundColor: p.aksenWadah, border: `3px solid ${p.aksen}`, boxSizing: 'border-box', opacity: m, transform: `translateY(${(1 - m) * -18}px)` }} />
        );
      })}
      {/* bayangan tanah di bawah kolom */}
      <div style={{ position: 'absolute', left: 30, right: 30, bottom: 34, height: 12, borderRadius: '50%', backgroundColor: 'rgba(30,26,23,0.13)' }} />
      {/* batang skala visual termampat — kedua sisi selalu terlihat */}
      {batang(xModal, hModal, pModal, p.aksenWadah, p.aksen)}
      {batang(xHasil, hHasil, pHasil, p.pos, p.pos)}
      {labelHitung(xModal, hModal, pModal, sisi.nilaiModal, sisi.modalDari, sisi.modalDur, p.teks)}
      {labelHitung(xHasil, hHasil, pHasil, sisi.nilaiHasil, sisi.hasilDari, sisi.hasilDur, p.pos)}
      {/* garis dasar + tick sumbu + label bawah */}
      <div style={{ position: 'absolute', left: 6, right: 6, bottom: 40, height: 5, backgroundColor: p.garis, borderRadius: 3 }} />
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} style={{ position: 'absolute', left: 14 + i * 46, bottom: 31, width: 3.5, height: 9, backgroundColor: p.garis, borderRadius: 2, opacity: 0.75 }} />
      ))}
      <div style={{ position: 'absolute', left: xModal - 20, bottom: 0, width: lebarBatang + 40, textAlign: 'center', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: p.sub }}>MODAL</div>
      <div style={{ position: 'absolute', left: xHasil - 20, bottom: 0, width: lebarBatang + 40, textAlign: 'center', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: p.pos }}>{sisi.labelHasil}</div>
    </div>
  );
};

/**
 * Diagram banding modal dua sisi sebagai SATU DIAGRAM TERPADU: tinggi
 * batang memakai skala visual termampat (logaritmik terhadap skalaMaks)
 * sehingga kedua sisi tetap terlihat dengan selisih tipis-sedang walau
 * orde besarannya berbeda jauh — TANPA diagram kedua, inset, atau lensa
 * pembesar. Kejujuran angka hidup di figur label yang persis dan
 * menonjol (Rp200 RB → Rp20 RB vs Rp2 M → Rp200 JT), bukan di
 * proporsionalitas harfiah tinggi batang. Batang dan penghitung tumbuh
 * mengikuti jendela frasa angkanya dan mendarat di akhir frasa.
 * Waktu props adalah detik ABSOLUT trek; `t0` = awal Sequence induk.
 */
export const BatangBandingModal: React.FC<{
  mode?: Mode;
  t0?: number;
  skalaMaks: number;
  tinggiPlot?: number;
  kiri: SisiBatang;
  kanan: SisiBatang;
  susutPada?: number;
  susutSkala?: number;
  labelSkala?: string;
  style?: React.CSSProperties;
}> = ({ mode = 'terang', t0 = 0, skalaMaks, tinggiPlot = 520, kiri, kanan, susutPada, susutSkala = 0.55, labelSkala, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS + t0;
  const p = palet(mode);
  const susut = susutPada === undefined ? 0 : ramp(t, susutPada, 0.7);
  const skala = 1 - susut * (1 - susutSkala);
  const gridM = ramp(t, kiri.chipPada + 0.2, 0.9);
  return (
    <div style={{ position: 'absolute', width: 900, transform: `scale(${skala})`, transformOrigin: '50% 100%', opacity: 1 - susut * 0.35, ...style }}>
      {/* garis grid horizontal dekoratif TANPA label nilai: pada skala
          visual termampat label sumbu linear akan menyesatkan; angka
          persisnya dibaca dari figur label tiap batang */}
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <div key={f} style={{ position: 'absolute', left: 6, right: 6, top: tinggiPlot + 190 - 44 - f * tinggiPlot, borderTop: `2.5px dashed ${p.garisRedup}`, opacity: gridM * (1 - susut * 0.9), zIndex: 0 }} />
      ))}
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
        <KolomBatang sisi={kiri} skalaMaks={skalaMaks} tinggiPlot={tinggiPlot} p={p} t={t} t0={t0} />
        <KolomBatang sisi={kanan} skalaMaks={skalaMaks} tinggiPlot={tinggiPlot} p={p} t={t} t0={t0} />
      </div>
      {labelSkala && (
        <div style={{ textAlign: 'center', marginTop: 6, fontFamily: 'Playfair, serif', fontStyle: 'italic', fontWeight: 700, fontSize: 30, color: p.sub }}>
          {labelSkala}
        </div>
      )}
    </div>
  );
};

// ---------- KurvaMajemuk ----------

const kubik = (p0: number[], p1: number[], p2: number[], p3: number[], u: number): number[] => {
  const v = 1 - u;
  return [
    v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0],
    v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1],
  ];
};

/**
 * Kurva bunga majemuk yang MENGGAMBAR DIRINYA dengan kecepatan yang
 * dikendalikan pemanggil (sengaja lambat: pada kalimat "sabar dan lambat"
 * progres hanya mencapai sebagian). Sumbu + grid putus-putus menggambar
 * lebih dulu; titik kepala berdenyut; label tahun muncul bertahap.
 */
export const KurvaMajemuk: React.FC<{
  mode?: Mode;
  progres: number;
  progresSumbu: number;
  style?: React.CSSProperties;
}> = ({ mode = 'terang', progres, progresSumbu, style }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const P0 = [56, 472], P1 = [430, 458], P2 = [690, 322], P3 = [872, 66];
  const d = `M${P0[0]},${P0[1]} C${P1[0]},${P1[1]} ${P2[0]},${P2[1]} ${P3[0]},${P3[1]}`;
  const kepala = kubik(P0, P1, P2, P3, Math.min(Math.max(progres, 0.001), 1));
  const denyut = 1 + Math.sin(frame / 6) * 0.16;
  const sumbu = Math.min(Math.max(progresSumbu, 0), 1);
  return (
    <div style={{ position: 'absolute', ...style }}>
      <svg width="900" height="540" viewBox="0 0 900 540">
        {[150, 260, 370].map((y) => (
          <line key={y} x1="56" y1={y} x2={56 + 816 * sumbu} y2={y} stroke={p.garisRedup} strokeWidth="2.5" strokeDasharray="7 9" />
        ))}
        {[464, 872].map((x) => (
          <line key={x} x1={x} y1="480" x2={x} y2={480 - 428 * sumbu} stroke={p.garisRedup} strokeWidth="2.5" strokeDasharray="7 9" />
        ))}
        <line x1="56" y1="480" x2={56 + 816 * sumbu} y2="480" stroke={p.garis} strokeWidth="5" strokeLinecap="round" />
        <line x1="56" y1="480" x2="56" y2={480 - 428 * sumbu} stroke={p.garis} strokeWidth="5" strokeLinecap="round" />
        <path d="M56,44 L66,58 L46,58 Z" fill={p.garis} opacity={sumbu} />
        <path d="M880,480 L866,490 L866,470 Z" fill={p.garis} opacity={sumbu} />
        <path d={`${d} L872,480 L56,480 Z`} fill={p.pos} opacity={0.1 * progres} stroke="none" />
        <path d={d} fill="none" stroke={p.pos} strokeWidth="8" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - progres)} />
        {[0.25, 0.6, 0.85].map((u) => {
          const titik = kubik(P0, P1, P2, P3, u);
          return <circle key={u} cx={titik[0]} cy={titik[1]} r="8" fill={p.bg} stroke={p.pos} strokeWidth="5" opacity={progres >= u ? 1 : 0} />;
        })}
        <g opacity={progres > 0.12 ? 1 : 0}>
          <rect x="86" y="392" width="212" height="44" rx="12" fill={p.aksenWadah} />
          <text x="192" y="422" textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="23" fill={p.aksenWadahTeks}>+10% / TAHUN</text>
        </g>
        {progres > 0.02 && <circle cx={kepala[0]} cy={kepala[1]} r={13 * denyut} fill={p.pos} stroke="#FFFFFF" strokeWidth="4" />}
        {([['TAHUN 1', 56, 0.25, 'start'], ['TAHUN 10', 464, 0.6, 'middle'], ['TAHUN 20+', 872, 0.8, 'end']] as const).map(([teks, x, ambang, jangkar]) => (
          <text key={teks} x={x} y="522" textAnchor={jangkar as 'start' | 'middle' | 'end'} fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="24" fill={p.sub} opacity={progres >= ambang ? 1 : 0.12}>
            {teks}
          </text>
        ))}
      </svg>
    </div>
  );
};

// ---------- PonselRetak ----------

/**
 * Ponsel berlayar retak yang MEMBANGUN DIRINYA: bingkai menggambar,
 * retakan menyebar bertahap dari titik benturan, layar memancarkan
 * grafik hijau palsu (terlalu curam) saat `nyala` naik, lalu MEREDUP
 * total saat `redup` naik (pivot empati). Semua progres 0..1 dari pemanggil.
 */
export const PonselRetak: React.FC<{
  mode?: Mode;
  gambar: number;
  retak: number;
  nyala: number;
  redup: number;
  lebar?: number;
  style?: React.CSSProperties;
}> = ({ mode = 'gelap', gambar, retak, nyala, redup, lebar = 360, style }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const bingkai = 'M76,20 H284 A46,46 0 0 1 330,66 V654 A46,46 0 0 1 284,700 H76 A46,46 0 0 1 30,654 V66 A46,46 0 0 1 76,20 Z';
  const retakan: string[] = [
    'M235,250 L182,182 L124,152 L72,124',
    'M235,250 L288,192 L314,124',
    'M235,250 L202,332 L152,432 L122,542',
    'M235,250 L284,322 L298,432',
    'M235,250 L232,152',
    'M235,250 L150,262 L84,300',
    'M182,182 L196,120 L188,74',
    'M202,332 L262,368 L306,356',
    'M150,262 L128,344 L86,392',
    'M288,192 L258,140',
  ];
  const pecahan: string[] = [
    'M226,238 L244,232 L240,248 Z',
    'M196,268 L210,278 L192,284 Z',
    'M252,272 L266,262 L268,282 Z',
  ];
  const ui = nyala * (1 - redup);
  const g = Math.min(Math.max(gambar, 0), 1);
  return (
    <div style={{ position: 'absolute', width: lebar, ...style }}>
      <svg width={lebar} height={lebar * 2} viewBox="0 0 360 720">
        <defs>
          <clipPath id="layarPonsel">
            <rect x="48" y="38" width="264" height="644" rx="30" />
          </clipPath>
        </defs>
        <ellipse cx="180" cy="370" rx="150" ry="270" fill={p.pos} opacity={0.17 * nyala * (1 - redup)} />
        {/* partikel cahaya melayang di sekeliling ponsel saat layar menyala */}
        {([[58, 210, 5], [316, 168, 4], [36, 430, 3.4], [330, 470, 5], [84, 96, 3.4]] as const).map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy + Math.sin(frame / 18 + i * 1.7) * 9} r={r} fill={p.pos} opacity={0.5 * ui} />
        ))}
        {/* tombol fisik samping: volume kiri, daya kanan */}
        <rect x="22" y="150" width="7" height="52" rx="3.5" fill={p.sub} opacity={g} />
        <rect x="22" y="216" width="7" height="52" rx="3.5" fill={p.sub} opacity={g} />
        <rect x="331" y="176" width="7" height="76" rx="3.5" fill={p.sub} opacity={g} />
        <path d={bingkai} fill="#0B0A08" stroke="none" opacity={0.35 + 0.65 * g} />
        <rect x="48" y="38" width="264" height="644" rx="30" fill="#171310" opacity={g} />
        <g clipPath="url(#layarPonsel)">
          {/* grafik palsu terlalu curam */}
          <polyline points="70,566 118,526 158,548 204,436 244,458 292,296" fill="none" stroke={p.pos} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity={0.92 * ui * (1 - redup * 0.3)} />
          <polyline points="70,600 140,592 210,600 292,590" fill="none" stroke={p.aksen} strokeWidth="4" strokeLinecap="round" opacity={0.5 * ui} />
          {/* UI aplikasi cuan: bar status */}
          <g opacity={ui}>
            <text x="66" y="80" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="19" fill={p.sub}>21:47</text>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={238 + i * 9} y={72 - i * 4} width="5.5" height={6 + i * 4} rx="1.5" fill={p.sub} />
            ))}
            <rect x="282" y="62" width="24" height="13" rx="3.5" fill="none" stroke={p.sub} strokeWidth="2" />
            <rect x="284.5" y="64.5" width="14" height="8" rx="1.5" fill={p.pos} />
          </g>
          {/* kepala aplikasi + kartu saldo palsu */}
          <g opacity={ui}>
            <text x="66" y="122" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="21" letterSpacing="2.5" fill={p.aksen}>CUAN HARIAN</text>
            <circle cx="294" cy="112" r="5" fill={p.neg} />
            <rect x="62" y="140" width="236" height="104" rx="18" fill={p.lapis3} />
            <text x="80" y="172" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="16" letterSpacing="2" fill={p.sub}>SALDO</text>
            <text x="80" y="208" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="33" fill={p.teks}>Rp12.450.000</text>
            <text x="80" y="232" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="17" fill={p.pos}>+999% hari ini</text>
            <rect x="62" y="258" width="112" height="38" rx="19" fill={p.pos} />
            <text x="118" y="284" textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="17" fill="#0B0A08">DEPOSIT</text>
            <rect x="186" y="258" width="112" height="38" rx="19" fill="none" stroke={p.garis} strokeWidth="2.5" />
            <text x="242" y="284" textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="17" fill={p.teks}>TARIK</text>
          </g>
          {/* baris riwayat transaksi palsu */}
          <g opacity={0.85 * ui}>
            {([606, 640] as const).map((y, i) => (
              <g key={i}>
                <circle cx="76" cy={y + 6} r="10" fill="none" stroke={p.pos} strokeWidth="3" />
                <path d={`M70,${y + 6} L75,${y + 11} L83,${y}`} fill="none" stroke={p.pos} strokeWidth="3" strokeLinecap="round" />
                <rect x="98" y={y} width="118" height="9" rx="4.5" fill={p.lapis4} />
                <rect x="98" y={y + 15} width="76" height="8" rx="4" fill={p.lapis3} />
                <text x="292" y={y + 14} textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="16" fill={p.pos}>+Rp450 rb</text>
              </g>
            ))}
          </g>
          {/* kilau diagonal layar */}
          <polygon points="60,682 190,38 252,38 122,682" fill="#FFFFFF" opacity={0.045 * g} />
        </g>
        <path d={bingkai} fill="none" stroke={p.sub} strokeWidth="6" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - g)} />
        <line x1="146" y1="56" x2="214" y2="56" stroke={p.sub} strokeWidth="7" strokeLinecap="round" opacity={g} />
        <circle cx="256" cy="56" r="5.5" fill={p.sub} opacity={g} />
        {retakan.map((d, i) => {
          const pr = Math.min(Math.max(retak * 1.6 - i * 0.07, 0), 1);
          return <path key={i} d={d} fill="none" stroke="rgba(235,224,217,0.9)" strokeWidth={i < 6 ? 2.6 : 1.8} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - pr)} />;
        })}
        {pecahan.map((d, i) => (
          <path key={i} d={d} fill="rgba(235,224,217,0.16)" stroke="rgba(235,224,217,0.75)" strokeWidth="1.6" opacity={Math.min(Math.max(retak * 2 - 0.7 - i * 0.15, 0), 1)} />
        ))}
        <circle cx="235" cy="250" r="6" fill="rgba(235,224,217,0.95)" opacity={retak > 0 ? 1 : 0} />
        <circle cx="235" cy="250" r="13" fill="none" stroke="rgba(235,224,217,0.5)" strokeWidth="2" opacity={retak > 0.15 ? 1 : 0} />
        <rect x="48" y="38" width="264" height="644" rx="30" fill="#0B0A08" opacity={0.78 * redup} />
        <line x1="140" y1="664" x2="220" y2="664" stroke={p.sub} strokeWidth="7" strokeLinecap="round" opacity={g * (1 - redup * 0.6)} />
      </svg>
    </div>
  );
};

// ---------- NotifikasiCuan ----------

export type KartuCuan = {
  pada: number;
  judul: string;
  label: string;
  x: number;
  y: number;
  rotasi?: number;
};

/**
 * Kartu-kartu notifikasi cuan palsu yang MELAYANG KELUAR satu per satu
 * (pola segmen penjual mimpi): tiap kartu pop masuk pada ketukannya,
 * melayang naik perlahan, dan bertahan (bangun kumulatif). Bila
 * `pudarMulai` diberikan, semua kartu memudar sambil TURUN perlahan
 * sesudahnya (perlakuan keluar segmen empati — berbeda dari keluar lain).
 */
export const NotifikasiCuan: React.FC<{
  mode?: Mode;
  kartu: KartuCuan[];
  pudarMulai?: number;
  style?: React.CSSProperties;
}> = ({ mode = 'gelap', kartu, pudarMulai, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const pudar = pudarMulai === undefined ? 0 : ramp(t, pudarMulai, 1.4);
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: 1 - pudar, transform: `translateY(${pudar * 46}px)`, ...style }}>
      {kartu.map((k, i) => {
        const masuk = spring({ frame: frame - Math.round(k.pada * FPS), fps: FPS, config: { damping: 12, stiffness: 190 } });
        if (masuk <= 0) return null;
        // Amplitudo layang/goyang SENGAJA kecil: zona larangan teks
        // dihitung dari jangkauan PENUH gerak kartu termasuk layang dan
        // goyangnya (Gerbang Anti-Cacat Visual butir 1).
        const layang = interpolate(t, [k.pada, k.pada + 7], [0, -14], CLAMP);
        const goyang = Math.sin((t - k.pada) * 1.4 + i) * 3;
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: k.x, top: k.y, width: 300,
              transform: `translateY(${layang + goyang}px) rotate(${k.rotasi ?? 0}deg) scale(${masuk})`,
              opacity: masuk, backgroundColor: p.kartu, borderRadius: 20,
              border: `3px solid ${p.garisRedup}`, boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
              padding: '14px 18px 12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: p.pos, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 16, color: '#0B0A08' }}>Rp</span>
              </div>
              <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 19, letterSpacing: 1, color: p.sub, whiteSpace: 'nowrap' }}>{k.label}</span>
              <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 15, color: p.sub, opacity: 0.75, whiteSpace: 'nowrap' }}>· baru saja</span>
              <div style={{ marginLeft: 'auto', width: 13, height: 13, borderRadius: 7, backgroundColor: p.neg, flexShrink: 0 }} />
            </div>
            <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, color: p.pos, lineHeight: 1.08, marginTop: 3 }}>{k.judul}</div>
            <svg width="262" height="52" viewBox="0 0 262 52">
              <polyline points="4,46 52,40 96,44 140,26 184,30 224,10 256,4" fill="none" stroke={p.pos} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

// ---------- TigaPilar ----------

export type PilarDef = { label: string; motif: 'tangga' | 'koin' | 'waktu'; pada: number };

const MotifPilar: React.FC<{ motif: PilarDef['motif']; prog: number; p: ReturnType<typeof palet> }> = ({ motif, prog, p }) => {
  if (motif === 'tangga') {
    return (
      <svg width="200" height="76" viewBox="0 0 200 76">
        {[0, 1, 2].map((i) => {
          const m = Math.min(Math.max(prog * 3 - i, 0), 1);
          return <rect key={i} x={18 + i * 58} y={62 - (i + 1) * 19} width="52" height={(i + 1) * 19} fill={p.aksen} opacity={m} rx="5" />;
        })}
        <path d="M14,58 L186,8" stroke={p.teks} strokeWidth="5" strokeLinecap="round" strokeDasharray={100} pathLength={100} strokeDashoffset={100 * (1 - prog)} />
        <path d="M168,4 L190,6 L182,26" fill="none" stroke={p.teks} strokeWidth="5" strokeLinecap="round" opacity={prog > 0.9 ? 1 : 0} />
      </svg>
    );
  }
  if (motif === 'koin') {
    return (
      <svg width="200" height="76" viewBox="0 0 200 76">
        {[0, 1, 2].map((i) => {
          const m = Math.min(Math.max(prog * 3 - i, 0), 1);
          return (
            <g key={i} opacity={m} transform={`translate(0 ${-i * 21})`}>
              <ellipse cx="100" cy="62" rx="56" ry="15" fill={p.aksen} stroke={p.aksenWadahTeks} strokeWidth="2.5" />
              <ellipse cx="100" cy="58" rx="56" ry="15" fill={p.aksen} stroke={p.aksenWadahTeks} strokeWidth="2.5" />
              <text x="100" y="66" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="17" fill={p.aksenTeks}>Rp</text>
            </g>
          );
        })}
      </svg>
    );
  }
  return (
    <svg width="200" height="76" viewBox="0 0 200 76">
      <line x1="8" y1="42" x2={8 + 168 * prog} y2="42" stroke={p.aksen} strokeWidth="7" strokeLinecap="round" />
      {[0.15, 0.5, 0.85].map((u) => (
        <line key={u} x1={8 + 168 * u} y1="30" x2={8 + 168 * u} y2="54" stroke={p.teks} strokeWidth="4.5" opacity={prog >= u ? 1 : 0.15} />
      ))}
      {prog > 0.92 && <path d="M172,28 L196,42 L172,56" fill="none" stroke={p.aksen} strokeWidth="7" strokeLinecap="round" />}
      <text x="100" y="18" textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight="800" fontSize="15" fill={p.sub} opacity={prog > 0.4 ? 1 : 0}>TAHUN · TAHUN · TAHUN</text>
    </svg>
  );
};

/**
 * Tiga pilar yang TERBANGUN SATU PER SATU dari dasar mengikuti urutan
 * narasi (blok poros bertumpuk → motif kapitel → label), ditutup balok
 * lintel yang mendarat di atas ketiganya. Waktu props detik ABSOLUT
 * trek; `t0` = awal Sequence induk.
 */
export const TigaPilar: React.FC<{
  mode?: Mode;
  t0?: number;
  pilar: PilarDef[];
  lintelPada: number;
  lintelTeks: string;
  style?: React.CSSProperties;
}> = ({ mode = 'terang', t0 = 0, pilar, lintelPada, lintelTeks, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS + t0;
  const p = palet(mode);
  const lintel = spring({ frame: Math.round((t - lintelPada) * FPS), fps: FPS, config: { damping: 13, stiffness: 150 } });
  const pusat = [150, 450, 750];
  return (
    <div style={{ position: 'absolute', width: 900, height: 580, ...style }}>
      {/* lintel — bila lintelTeks kosong, balok murni DEKORATIF tanpa
          teks (Gerbang Anti-Cacat Visual butir 3: frasa judul tidak
          boleh tampil dua kali dalam satu bingkai). */}
      <div style={{ position: 'absolute', top: 0, left: 10, right: 10, opacity: lintel, transform: `translateY(${(1 - lintel) * -70}px)` }}>
        <div style={{ backgroundColor: p.aksen, borderRadius: 14, padding: lintelTeks ? '13px 10px' : '0 10px', height: lintelTeks ? undefined : 56, textAlign: 'center', boxShadow: '0 14px 34px rgba(30,26,23,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
          {lintelTeks ? (
            <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 41, letterSpacing: 1.5, color: p.aksenTeks }}>{lintelTeks}</span>
          ) : (
            <>
              <div style={{ width: 150, height: 5, borderRadius: 3, backgroundColor: p.aksenTeks, opacity: 0.55 }} />
              <div style={{ width: 17, height: 17, backgroundColor: p.aksenTeks, transform: 'rotate(45deg)', borderRadius: 3 }} />
              <div style={{ width: 150, height: 5, borderRadius: 3, backgroundColor: p.aksenTeks, opacity: 0.55 }} />
            </>
          )}
        </div>
      </div>
      {pilar.map((pl, i) => {
        const dasar = ramp(t, pl.pada, 0.35);
        const labelM = ramp(t, pl.pada + 0.1, 0.4);
        const motifP = ramp(t, pl.pada + 0.95, 0.85);
        const kapital = ramp(t, pl.pada + 0.82, 0.35);
        return (
          <div key={i} style={{ position: 'absolute', left: pusat[i] - 120, top: 0, width: 240, height: 580 }}>
            <div style={{ position: 'absolute', top: 100, left: 20, opacity: motifP }}>
              <MotifPilar motif={pl.motif} prog={motifP} p={p} />
            </div>
            {/* lempeng kapital berornamen lingkaran di kedua ujung, di bawah motif */}
            <div style={{ position: 'absolute', left: 28, top: 180, width: 184, height: 20, backgroundColor: p.lapis4, border: `4px solid ${p.garis}`, borderRadius: 8, boxSizing: 'border-box', opacity: kapital, transform: `translateY(${(1 - kapital) * -16}px)` }}>
              <div style={{ position: 'absolute', left: 10, top: 3.5, width: 9, height: 9, borderRadius: 5, border: `2.5px solid ${p.garis}` }} />
              <div style={{ position: 'absolute', right: 10, top: 3.5, width: 9, height: 9, borderRadius: 5, border: `2.5px solid ${p.garis}` }} />
            </div>
            {[0, 1, 2].map((b) => {
              const m = ramp(t, pl.pada + 0.3 + b * 0.27, 0.3);
              return (
                <div
                  key={b}
                  style={{
                    position: 'absolute', left: 45, top: 332 - b * 76, width: 150, height: 68,
                    backgroundColor: p.lapis3, border: `4px solid ${p.garis}`, borderRadius: 10,
                    opacity: m, transform: `translateY(${(1 - m) * 26}px)`, boxSizing: 'border-box',
                  }}
                >
                  {/* garis fluting vertikal pada badan blok */}
                  <div style={{ position: 'absolute', left: 42, top: 9, bottom: 9, width: 4, borderRadius: 2, backgroundColor: p.garisRedup, opacity: 0.8 }} />
                  <div style={{ position: 'absolute', left: 100, top: 9, bottom: 9, width: 4, borderRadius: 2, backgroundColor: p.garisRedup, opacity: 0.8 }} />
                </div>
              );
            })}
            {/* plinth berundak dua tingkat */}
            <div style={{ position: 'absolute', left: 20, top: 404, width: 200, height: 26, backgroundColor: p.lapis4, border: `4px solid ${p.garis}`, borderRadius: 9, transform: `scaleX(${dasar})`, boxSizing: 'border-box' }} />
            <div style={{ position: 'absolute', left: 4, top: 430, width: 232, height: 16, backgroundColor: p.lapis3, border: `4px solid ${p.garis}`, borderRadius: 8, transform: `scaleX(${dasar})`, boxSizing: 'border-box' }} />
            <div style={{ position: 'absolute', left: -30, top: 466, width: 300, textAlign: 'center', opacity: labelM, transform: `translateY(${(1 - labelM) * 18}px)` }}>
              <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 35, letterSpacing: 0.6, color: p.teks }}>{pl.label}</span>
            </div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 452, height: 5, backgroundColor: p.garis, borderRadius: 3, opacity: pilar.length ? ramp(t, pilar[0].pada, 0.4) : 0 }} />
      {/* arsir detail tanah di bawah garis dasar */}
      <div style={{ position: 'absolute', left: 10, right: 10, top: 462, display: 'flex', justifyContent: 'space-between', opacity: pilar.length ? ramp(t, pilar[0].pada + 0.15, 0.4) * 0.55 : 0 }}>
        {Array.from({ length: 22 }).map((_, i) => (
          <div key={i} style={{ width: 4, height: 13, backgroundColor: p.garis, borderRadius: 2, transform: 'rotate(24deg)' }} />
        ))}
      </div>
    </div>
  );
};
