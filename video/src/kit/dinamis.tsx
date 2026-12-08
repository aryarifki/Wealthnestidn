import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, Mode, fmtID, palet } from './theme';

// Keluarga komponen GERAK DINAMIS (skill wealthnest-dynamic-illustration,
// dibangun 2026-12-08 mengikuti PETA-FUSI di ~/workspace/evaluasi-iart-20261208/).
// Aturan yang mengikat ada di BRAND.md; manual pemakaian di KIT.md bagian 6e;
// katalog primitif + spesifikasi numeriknya di skill
// wealthnest-dynamic-illustration (references/katalog-primitif.md).
//
// Semua waktu dalam DETIK LOKAL Sequence induk. Semua gerak adalah fungsi
// murni dari useCurrentFrame() — DILARANG requestAnimationFrame/Date.now()
// dan timer library pihak ketiga (model waktu motion-prompt, MIT,
// (c) 2026 Shohei Ohtaki — atribusi dipertahankan untuk pola porting dan
// rumus easing hasil porting di berkas ini).

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ramp = (t: number, dari: number, dur: number) =>
  interpolate(t, [dari, dari + dur], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Quartic ease-out penghitung (motion-prompt #007): nilai = target x (1-(1-p)^4). */
export const quartikKeluar = (p: number) => 1 - Math.pow(1 - clamp01(p), 4);

/** Spring teredam generik motion-prompt: 1 - e^(-a t) cos(b t). */
export const pegasCos = (t: number, a = 7, b = 15) =>
  t <= 0 ? 0 : 1 - Math.exp(-a * t) * Math.cos(b * t);

/** Goyangan teredam untuk ayunan fisik: A e^(-lambda t) sin(omega t). */
export const goyangTeredam = (t: number, amplitudo: number, lambda = 1.15, omega = 3.0) =>
  t <= 0 ? 0 : amplitudo * Math.exp(-lambda * t) * Math.sin(omega * t);

/** Hash deterministik 0..1 dari bilangan bulat (pengganti Math.random untuk render). */
export const hashTetap = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// ---------- AntreanMengalir (katalog C1: arus uang / order book) ----------

/**
 * Antrean chip + titik arus yang MENGALIR TERUS menyusuri jalur selama
 * komponen tampil — gerak isi untuk klaim arus/antrean (bid/ask, order
 * book, aliran dana). Kecepatan konstan: arus tidak mempercepat diri
 * tanpa data (larangan katalog C1).
 */
export const AntreanMengalir: React.FC<{
  mode: Mode;
  /** Detik lokal mulai mengalir. */
  mulai?: number;
  jumlahChip?: number;
  /** Label bergantian pada chip (mis. ['BID','ASK'] atau kode broker). */
  labelChip?: string[];
  /** Kecepatan arus px/detik. */
  kecepatan?: number;
  lebar?: number;
  style?: React.CSSProperties;
}> = ({ mode, mulai = 0, jumlahChip = 5, labelChip = ['BID', 'ASK'], kecepatan = 130, lebar = 900, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const lebarChip = 118;
  const siklus = lebar + lebarChip;
  const jarak = siklus / jumlahChip;
  const masuk = ramp(t, mulai, 0.5);
  return (
    <div style={{
      position: 'relative', width: lebar, height: 150, overflow: 'hidden', opacity: masuk,
      // Gerbang 25 (integritas teks): chip yang mengalir MEMUDAR di kedua
      // tepi jalur (selebar satu chip), tidak terpotong keras di tengah glif.
      maskImage: 'linear-gradient(90deg, transparent 0px, black 118px, black calc(100% - 118px), transparent 100%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0px, black 118px, black calc(100% - 118px), transparent 100%)',
      ...style,
    }}>
      {/* jalur */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 68, height: 14, borderRadius: 7, background: p.lapis3 }} />
      {/* titik arus kecil di dalam jalur */}
      {Array.from({ length: 14 }, (_, i) => {
        const x = ((t * kecepatan * 1.7 + i * (lebar / 14)) % lebar);
        return (
          <div key={`t${i}`} style={{
            position: 'absolute', left: x, top: 72, width: 6, height: 6, borderRadius: 3,
            background: p.aksen, opacity: 0.55,
          }} />
        );
      })}
      {/* chip antrean */}
      {Array.from({ length: jumlahChip }, (_, i) => {
        const mentah = t * kecepatan + i * jarak;
        const x = (mentah % siklus) - lebarChip;
        const positif = i % 2 === 0;
        return (
          <div key={`c${i}`} style={{
            position: 'absolute', left: x, top: 34,
            width: lebarChip, height: 54, borderRadius: 12,
            background: positif ? p.pos : p.neg, color: '#FFFFFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 26, letterSpacing: 1,
          }}>
            {labelChip[i % labelChip.length]}
          </div>
        );
      })}
    </div>
  );
};

// ---------- TumpukanTumbuh (katalog C2: akumulasi / pertumbuhan) ----------

/**
 * Blok bertumpuk satu demi satu (stagger #002: jeda 0,12 dtk, backOut)
 * sementara penghitungnya berjalan quartic ease-out (#007) dan mendarat
 * dengan pantulan pegasCos. Tumpukan tidak pernah menyusut dalam ketukan
 * yang sama. SFX pasangan (di komposisi): koin per blok, tik-koin di bawah
 * penghitung, ding pada nilai akhir (aturan BRAND penghitung).
 */
export const TumpukanTumbuh: React.FC<{
  mode: Mode;
  /** Nilai akhir penghitung (figur persis dari data). */
  ke: number;
  mulai?: number;
  /** Durasi hitung; sesuaikan ke frasa angkanya (mulai bersamaan, mendarat di akhir frasa). */
  durasi?: number;
  jumlahBlok?: number;
  format?: (n: number) => string;
  label?: string;
  style?: React.CSSProperties;
}> = ({ mode, ke, mulai = 0, durasi = 2.45, jumlahBlok = 6, format = fmtID, label, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const tinggiBlok = 44;
  const pHitung = clamp01((t - mulai) / durasi);
  const nilai = ke * quartikKeluar(pHitung);
  const dtDarat = t - (mulai + durasi);
  const skalaAngka = dtDarat > 0 ? 1 + 0.07 * Math.exp(-7 * dtDarat) * Math.cos(15 * dtDarat) : 1;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, ...style }}>
      <div style={{
        fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 92, color: p.teks,
        transform: `scale(${skalaAngka})`, lineHeight: 1,
      }}>
        {format(nilai)}
      </div>
      {label ? (
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 30, color: p.sub }}>{label}</div>
      ) : null}
      <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 6, marginTop: 8 }}>
        {Array.from({ length: jumlahBlok }, (_, i) => {
          const m = spring({ frame: frame - Math.round((mulai + i * 0.12) * FPS), fps: FPS, config: { damping: 13, stiffness: 190 } });
          return (
            <div key={i} style={{
              width: 300 - i * 14, height: tinggiBlok, borderRadius: 10,
              background: i % 3 === 2 ? p.aksen : p.lapis4,
              transform: `scale(${Math.max(0, m)})`, opacity: m <= 0 ? 0 : 1,
              alignSelf: 'center',
            }} />
          );
        })}
      </div>
    </div>
  );
};

// ---------- TimbanganBerayun (katalog C3: perbandingan dua sisi) ----------

/**
 * Timbangan yang BERAYUN FISIK selama tampil: ayunan besar teredam
 * (goyangTeredam) lalu ayunan mikro yang tidak pernah berhenti total di
 * tengah ketukan — pembeda dari timbangan beku video #11. `miring` -1..1
 * dari selisih data kedua sisi (positif = kanan lebih berat).
 */
export const TimbanganBerayun: React.FC<{
  mode: Mode;
  mulai?: number;
  /** -1 (kiri berat) .. 1 (kanan berat), diturunkan dari data. */
  miring?: number;
  labelKiri?: string;
  labelKanan?: string;
  lebar?: number;
  /** Ukuran font label panci (bawaan 30; naikkan untuk gerbang Q11). */
  ukuranLabel?: number;
  style?: React.CSSProperties;
}> = ({ mode, mulai = 0, miring = 0.5, labelKiri, labelKanan, lebar = 820, ukuranLabel = 30, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const H = 560;
  const cx = lebar / 2;
  const yLengan = 120;
  const setengah = lebar / 2 - 90;
  const terbangun = ramp(t, mulai, 0.6);
  const tl = Math.max(0, t - mulai);
  // Ayunan besar teredam + ayunan mikro sisa (tidak pernah nol total).
  const sudutBesar = goyangTeredam(tl, miring * 9, 1.05, 3.0);
  const sudutMikro = tl > 0.4 ? miring * 0.5 * Math.sin((tl - 0.4) * (Math.PI * 2 / 2.2)) * Math.min(1, tl) : 0;
  const sudut = (sudutBesar + sudutMikro) * terbangun;
  const rad = (sudut * Math.PI) / 180;
  const ujung = (tanda: 1 | -1) => ({
    x: cx + tanda * setengah * Math.cos(rad),
    y: yLengan + tanda * setengah * Math.sin(rad),
  });
  const ki = ujung(-1);
  const ka = ujung(1);
  const panjangTali = 110;
  const panci = (u: { x: number; y: number }, label?: string) => {
    // Gerbang 25 (integritas teks): label TIDAK boleh lebih lebar dari
    // piringnya (bentang mangkuk 176 px) — ukuran font diperkecil sampai
    // muat — dan harus utuh di BAWAH mangkuk: titik terdalam mangkuk
    // berada 65 px di bawah garis tali, jadi baseline label ditaruh di
    // bawah titik itu dengan jarak aman, bukan menembus lengkung piring.
    const fsLabel = label
      ? Math.min(ukuranLabel, 168 / Math.max(1, label.length * 0.64))
      : ukuranLabel;
    return (
    <g>
      <line x1={u.x} y1={u.y} x2={u.x - 52} y2={u.y + panjangTali} stroke={p.garis} strokeWidth={5} />
      <line x1={u.x} y1={u.y} x2={u.x + 52} y2={u.y + panjangTali} stroke={p.garis} strokeWidth={5} />
      <path d={`M ${u.x - 88} ${u.y + panjangTali} A 92 92 0 0 0 ${u.x + 88} ${u.y + panjangTali} Z`}
        fill={p.aksenWadah} stroke={p.garis} strokeWidth={4} />
      {label ? (
        <text x={u.x} y={u.y + panjangTali + 74 + fsLabel * 0.85} textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', sans-serif" fontSize={fsLabel} fontWeight={700} fill={p.teks}>
          {label}
        </text>
      ) : null}
    </g>
    );
  };
  return (
    <svg width={lebar} height={H} style={style}>
      {/* tiang + tumpuan */}
      <line x1={cx} y1={yLengan} x2={cx} y2={H - 90} stroke={p.teks} strokeWidth={12} />
      <path d={`M ${cx - 62} ${H - 40} L ${cx} ${H - 110} L ${cx + 62} ${H - 40} Z`} fill={p.lapis4} stroke={p.garis} strokeWidth={4} />
      <line x1={cx - 150} y1={H - 40} x2={cx + 150} y2={H - 40} stroke={p.garis} strokeWidth={6} />
      {/* lengan berayun */}
      <line x1={ki.x} y1={ki.y} x2={ka.x} y2={ka.y} stroke={p.teks} strokeWidth={12} strokeLinecap="round" />
      <circle cx={cx} cy={yLengan} r={17} fill={p.aksen} />
      {panci(ki, labelKiri)}
      {panci(ka, labelKanan)}
    </svg>
  );
};

// ---------- RetakanMenyebar (katalog C4: risiko / tekanan) ----------

const JALUR_RETAK: string[] = [
  'M 350 40 L 330 110 L 362 168 L 338 240 L 366 330 L 344 430',
  'M 362 168 L 440 210 L 520 196 L 596 240',
  'M 338 240 L 258 286 L 190 272 L 116 316',
  'M 366 330 L 452 372 L 540 360',
  'M 344 430 L 280 486 L 296 548',
];

/**
 * Tekanan menumpuk (jarum pengukur naik quartic), lalu retakan menyebar
 * cabang demi cabang dari titik benturan (trim-path stagger 0,11 dtk),
 * serpihan jatuh, dan titik benturan berdenyut mikro selama sisa ketukan.
 * Retakan tidak menyembuh sendiri di dalam ketukan.
 */
export const RetakanMenyebar: React.FC<{
  mode: Mode;
  mulai?: number;
  /** 0..1 seberapa penuh tekanan sebelum retak (dari data/isi klaim). */
  tekanan?: number;
  lebar?: number;
  style?: React.CSSProperties;
}> = ({ mode, mulai = 0, tekanan = 0.85, lebar = 700, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const H = 600;
  const tl = Math.max(0, t - mulai);
  const faseTekanan = quartikKeluar(clamp01(tl / 1.1));
  const sudutJarum = -70 + 140 * tekanan * faseTekanan;
  const mulaiRetak = 1.15;
  const denyut = tl > mulaiRetak ? 1 + 0.05 * Math.sin((tl - mulaiRetak) * (Math.PI * 2 / 1.175)) : 1;
  return (
    <svg width={lebar} height={H} style={style}>
      {/* pelat yang retak */}
      <rect x={30} y={20} width={lebar - 60} height={H - 140} rx={26} fill={p.lapis2} stroke={p.garis} strokeWidth={4} />
      {/* jalur retak, cabang menyusul dengan stagger */}
      {JALUR_RETAK.map((d, i) => {
        const prog = clamp01((tl - mulaiRetak - i * 0.11) / (i === 0 ? 0.7 : 0.42));
        const eased = interpolate(prog, [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) });
        return (
          <path key={i} d={d} fill="none" stroke={p.teks} strokeWidth={i === 0 ? 7 : 5}
            strokeLinecap="round" pathLength={100}
            strokeDasharray={100} strokeDashoffset={100 * (1 - eased)} />
        );
      })}
      {/* titik benturan berdenyut */}
      <circle cx={350} cy={40} r={15 * denyut} fill={p.neg} opacity={tl > mulaiRetak ? 0.9 : 0} />
      {/* serpihan jatuh sesudah cabang utama selesai */}
      {[0, 1, 2].map((i) => {
        const dt = Math.max(0, tl - mulaiRetak - 0.75 - i * 0.16);
        const jatuh = Math.min(120, 300 * dt * dt);
        return (
          <path key={`s${i}`}
            d={`M ${300 + i * 52} ${470 + jatuh} l 16 22 l -30 4 Z`}
            fill={p.lapis4} stroke={p.garis} strokeWidth={3} opacity={dt > 0 ? Math.max(0, 1 - dt * 0.7) : 0} />
        );
      })}
      {/* pengukur tekanan di bawah pelat */}
      <g transform={`translate(${lebar / 2}, ${H - 58})`}>
        <path d="M -120 0 A 120 120 0 0 1 120 0" fill="none" stroke={p.garis} strokeWidth={10} />
        <line x1={0} y1={0} x2={0} y2={-96} stroke={p.neg} strokeWidth={8} strokeLinecap="round"
          transform={`rotate(${sudutJarum})`} />
        <circle r={13} fill={p.teks} />
      </g>
    </svg>
  );
};

// ---------- KurvaGambarDiri (katalog A2 + C5: kurva / Jejak Tape) ----------

/**
 * Kurva yang MENGGAMBAR DIRINYA mengikuti data: sumbu menggambar dulu
 * (0–0,62 dtk relatif), lalu garis data (trim-path, cubic ease-in-out)
 * dengan titik penunggang di ujungnya dan figur berjalan di samping titik.
 * Tata bahasa grafik keuangan huashu: sumbu dulu, lalu data, label satu hal.
 * Kejujuran data BRAND mengikat: titik dari data sungguhan, figur persis.
 */
export const KurvaGambarDiri: React.FC<{
  mode: Mode;
  data: number[];
  mulai?: number;
  /** Durasi menggambar garis (sumber #004: 1,55 dtk). */
  durasi?: number;
  formatNilai?: (n: number) => string;
  lebar?: number;
  tinggi?: number;
  style?: React.CSSProperties;
}> = ({ mode, data, mulai = 0, durasi = 1.55, formatNilai = fmtID, lebar = 880, tinggi = 460, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const tl = Math.max(0, t - mulai);
  const min = Math.min(...data);
  const maks = Math.max(...data);
  const rentang = Math.max(1e-9, maks - min);
  const padX = 46;
  const padY = 40;
  const titik = data.map((v, i) => ({
    x: padX + (i / Math.max(1, data.length - 1)) * (lebar - padX * 2),
    y: padY + (1 - (v - min) / rentang) * (tinggi - padY * 2),
    v,
  }));
  const dJalur = titik.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
  const progSumbu = clamp01(tl / 0.62);
  const progGaris = interpolate(clamp01((tl - 0.32) / durasi), [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) });
  // Posisi penunggang pada fraksi progGaris di sepanjang segmen titik.
  const posisiMengambang = progGaris * (titik.length - 1);
  const idx = Math.min(titik.length - 2, Math.floor(posisiMengambang));
  const sisa = posisiMengambang - idx;
  const ujung = titik.length > 1 ? {
    x: titik[idx].x + (titik[idx + 1].x - titik[idx].x) * sisa,
    y: titik[idx].y + (titik[idx + 1].y - titik[idx].y) * sisa,
    v: titik[idx].v + (titik[idx + 1].v - titik[idx].v) * sisa,
  } : titik[0];
  const denyutUjung = 1 + 0.18 * Math.sin(tl * (Math.PI * 2 / 1.175));
  const teksUjung = formatNilai(ujung.v);
  // Gerbang 25 (integritas teks): label penunggang tidak boleh terpotong
  // tepi kanan grafik atau tertimpa titik ujungnya — bila ruang di kanan
  // titik tidak cukup untuk seluruh label, label dibalik ke kiri titik.
  const balikUjung = ujung.x + 22 + teksUjung.length * 40 * 0.58 > lebar - 6;
  // Gerbang 25 (lanjutan): label terbalik ke KIRI titik berada di sisi garis
  // yang SUDAH tergambar. Bila segmen masuk menurun menuju titik (titik
  // sebelumnya lebih tinggi di layar), garis yang tergambar melintasi zona
  // label di atas titik — label ditaruh di BAWAH titik, zona kosongnya.
  const segmenMenurun = titik.length > 1 && titik[idx + 1].y > titik[idx].y;
  const yLabel = balikUjung && segmenMenurun
    ? Math.min(ujung.y + 56, tinggi + 48)
    : Math.max(30, ujung.y - 20);
  return (
    <svg width={lebar} height={tinggi + 70} style={style}>
      {/* sumbu L menggambar lebih dulu */}
      <path d={`M ${padX} 8 L ${padX} ${tinggi - 8} L ${lebar - 10} ${tinggi - 8}`} fill="none"
        stroke={p.garis} strokeWidth={6} pathLength={100} strokeDasharray={100}
        strokeDashoffset={100 * (1 - progSumbu)} />
      {/* garis data menggambar diri */}
      <path d={dJalur} fill="none" stroke={p.aksen} strokeWidth={11} strokeLinecap="round"
        strokeLinejoin="round" pathLength={100} strokeDasharray={100}
        strokeDashoffset={100 * (1 - progGaris)} />
      {/* penunggang ujung garis */}
      {progGaris > 0 ? (
        <g>
          <circle cx={ujung.x} cy={ujung.y} r={13 * denyutUjung} fill={p.aksen} stroke={p.kartu} strokeWidth={4} />
          <text x={balikUjung ? ujung.x - 22 : ujung.x + 22} y={yLabel}
            textAnchor={balikUjung ? 'end' : 'start'}
            fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={40} fill={p.teks}>
            {teksUjung}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

// ---------- LatarAmbienHidup (standar latar dinamis, katalog D1/D2) ----------

/**
 * Lapisan latar HIDUP di atas dasar palet terminal: napas gradasi blob
 * lapisan + dua lapis titik paralaks yang berdrift lambat, semua fungsi
 * periodik murni (loop mulus tanpa jahitan, periode 8–30 dtk) dan di bawah
 * plafon ketenangan standar latar dinamis — bernyawa tanpa merebut fokus.
 * Latar TIDAK ikut lapisan kamera (BRAND (j)); render komponen ini di luar
 * pembungkus kamera.
 */
export const LatarAmbienHidup: React.FC<{
  mode: Mode;
  /** Periode loop detik (8–30). */
  periode?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ mode, periode = 16, children, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const fase = (t / periode) * Math.PI * 2;
  const blob = (i: number, warna: string, dasarX: number, dasarY: number, r: number) => {
    const geserX = Math.sin(fase * (1 + i * 0.5) + i * 2.1) * 34;
    const geserY = Math.cos(fase * (1 + i * 0.5) + i * 1.3) * 26;
    const napas = 0.4 + 0.1 * Math.sin(fase * 2 + i * 1.7);
    return (
      <div key={i} style={{
        position: 'absolute', left: dasarX + geserX - r, top: dasarY + geserY - r,
        width: r * 2, height: r * 2, borderRadius: '50%',
        background: `radial-gradient(circle, ${warna} 0%, transparent 65%)`,
        opacity: napas,
      }} />
    );
  };
  const lapisTitik = (faktor: number, ukuran: number, opasitas: number, kunci: string) => {
    const offset = Math.sin(fase) * 36 * faktor;
    const titikArr: React.ReactNode[] = [];
    for (let gx = 0; gx < 7; gx++) {
      for (let gy = 0; gy < 11; gy++) {
        titikArr.push(
          <div key={`${gx}-${gy}`} style={{
            position: 'absolute',
            left: 70 + gx * 155 + offset + (gy % 2) * 40,
            top: 80 + gy * 175 + Math.cos(fase + gx) * 10 * faktor,
            width: ukuran, height: ukuran, borderRadius: '50%',
            background: p.garis, opacity: opasitas,
          }} />,
        );
      }
    }
    return <div key={kunci}>{titikArr}</div>;
  };
  return (
    <div style={{ position: 'absolute', inset: 0, background: p.bg, overflow: 'hidden', ...style }}>
      {blob(0, p.lapis2, 240, 420, 420)}
      {blob(1, p.lapis3, 830, 1080, 500)}
      {blob(2, p.lapis1, 540, 1680, 380)}
      {lapisTitik(0.28, 5, 0.35, 'jauh')}
      {lapisTitik(0.6, 7, 0.3, 'dekat')}
      {children}
    </div>
  );
};

// ---------- AliranOsiloskop (katalog C7: data real-time / pemantauan) ----------

const gauss = (x: number) => Math.exp(-x * x);

/**
 * Kurva ditulis real-time di tepi kanan: jendela sampel bergeser 8 px/f
 * (240 px/dtk), data lama mengalir keluar ke kiri, gelombang adalah
 * FUNGSI MURNI dari koordinat dunia (bukan acak per frame). Satu lonjakan
 * peristiwa (pulsa gaussian: prakursor + puncak 2,2x + gempa susulan)
 * melewati layar; sesudahnya aliran BEREM berhenti sejati dan kamera
 * mendorong pelan ke arah lonjakan. Ekor diam sejati sesudah rem adalah
 * kewajiban pemanggil: tahan komponen ini >=36 f sesudah rem+tuntas
 * dorong (katalog C7). Bacaan angka di tepi kanan melompat ke nilai
 * puncak berwarna aksen saat lonjakan melintas.
 */
export const AliranOsiloskop: React.FC<{
  mode: Mode;
  mulai?: number;
  /** Bacaan dasar yang tampil di tepi kanan di luar peristiwa. */
  nilaiDasar?: number;
  /** Bacaan yang tampil saat lonjakan melintasi tepi kanan. */
  nilaiPuncak?: number;
  formatNilai?: (n: number) => string;
  lebar?: number;
  tinggi?: number;
  style?: React.CSSProperties;
}> = ({ mode, mulai = 0, nilaiDasar = 100, nilaiPuncak = 148, formatNilai = fmtID, lebar = 880, tinggi = 420, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const tl = Math.max(0, t - mulai);
  const masuk = ramp(t, mulai, 0.4);
  const kecepatan = 240; // 8 px/f pada 30 fps (angka sumber)
  const tlRem = 3.4;
  const offset = Math.min(tl, tlRem) * kecepatan;
  const midY = tinggi * 0.58;
  // Pusat lonjakan di koordinat dunia: mencapai tepi kanan pada tl=2,6.
  const uPuncak = lebar * 0.88 + 2.6 * kecepatan;
  const dasarGelombang = (u: number) =>
    24 * Math.sin(u * 0.02) + 13 * Math.sin(u * 0.047 + 1.7) + 6 * Math.sin(u * 0.11 + 0.5);
  const lonjakan = (u: number) =>
    -118 * (gauss((u - uPuncak) / 26) + 0.35 * gauss((u - uPuncak - 58) / 20) + 0.18 * gauss((u - uPuncak + 44) / 16));
  const yPada = (x: number) => midY + dasarGelombang(x + offset) + lonjakan(x + offset);
  const titik: string[] = [];
  for (let x = 0; x <= lebar; x += 8) titik.push(`${x === 0 ? 'M' : 'L'} ${x} ${yPada(x).toFixed(1)}`);
  const xPuncakLayar = uPuncak - offset;
  const yPuncakLayar = midY + lonjakan(uPuncak) + dasarGelombang(uPuncak);
  const dekatTepi = Math.abs(xPuncakLayar - (lebar - 46)) < 95;
  const bacaan = dekatTepi ? nilaiPuncak : nilaiDasar + Math.round(dasarGelombang(lebar + offset) / 6);
  // Dorong kamera pelan ke lonjakan sesudah rem.
  const dorong = clamp01((tl - tlRem) / 1.6);
  const skalaDorong = 1 + 0.055 * (1 - Math.pow(1 - dorong, 3));
  return (
    <div style={{ position: 'relative', width: lebar, height: tinggi, opacity: masuk, ...style }}>
      <svg width={lebar} height={tinggi}>
        <g transform={`translate(${xPuncakLayar} ${yPuncakLayar}) scale(${skalaDorong}) translate(${-xPuncakLayar} ${-yPuncakLayar})`}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={0} y1={tinggi * f} x2={lebar} y2={tinggi * f} stroke={p.lapis3} strokeWidth={2} />
          ))}
          <path d={titik.join(' ')} fill="none" stroke={p.aksen} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={lebar - 4} cy={yPada(lebar)} r={10} fill={p.aksen} stroke={p.kartu} strokeWidth={3} />
        </g>
      </svg>
      <div style={{
        position: 'absolute', right: 6, top: 2, fontFamily: 'Baloo, sans-serif', fontWeight: 800,
        fontSize: dekatTepi ? 64 : 44, color: dekatTepi ? p.aksen : p.teks, lineHeight: 1,
      }}>
        {formatNilai(bacaan)}
      </div>
    </div>
  );
};

// ---------- TitikBerkumpul (katalog C8: unit menjadi angka) ----------

const GLIF_TITIK: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
  '4': ['00010', '00110', '01010', '10001', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

/**
 * Kawanan titik (bawaan 320 titik, diameter 20 px) bermigrasi tiga babak
 * dengan spring sumber (stiffness 150, damping 13, stagger 8 f): tersebar
 * -> berklaster spiral bunga matahari berlabel sejati -> berbaris menjadi
 * kolom di atas sumbu -> berkumpul membentuk angka matriks-titik
 * `angkaAkhir`. Sisa titik di luar sel angka membentuk dua baris dasar
 * di bawah angka. Setiap titik adalah satu unit data: jumlah titik dan
 * angka yang dibentuknya wajib jujur terhadap klaimnya (katalog C8).
 */
export const TitikBerkumpul: React.FC<{
  mode: Mode;
  mulai?: number;
  /** Angka akhir yang dibentuk titik, mis. "12.847" (glif 0-9 dan titik). */
  angkaAkhir: string;
  /** Tiga label klaster/kolom sejati. */
  labelKlaster: [string, string, string];
  jumlahTitik?: number;
  lebar?: number;
  tinggi?: number;
  style?: React.CSSProperties;
}> = ({ mode, mulai = 0, angkaAkhir, labelKlaster, jumlahTitik = 320, lebar = 900, tinggi = 620, style }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  // Sel angka akhir, berurutan.
  const chars = angkaAkhir.split('');
  const unitPerChar = 6.6;
  const totalUnit = chars.length * unitPerChar - 1.6;
  const sel = Math.min(26, (lebar * 0.86) / totalUnit);
  const lebarAngka = totalUnit * sel;
  const xAngka0 = (lebar - lebarAngka) / 2;
  const yAngka0 = 84;
  const selNyala: { x: number; y: number }[] = [];
  chars.forEach((c, ci) => {
    const glif = GLIF_TITIK[c] ?? GLIF_TITIK[' '];
    glif.forEach((baris, ry) => {
      baris.split('').forEach((bit, rx) => {
        if (bit === '1') selNyala.push({ x: xAngka0 + (ci * unitPerChar + rx) * sel + sel / 2, y: yAngka0 + ry * sel + sel / 2 });
      });
    });
  });
  const pusatKlaster = [lebar * 0.22, lebar * 0.5, lebar * 0.78];
  const yKolomDasar = tinggi - 120;
  const warnaKlaster = [p.aksen, p.pos, p.neg];
  const pegasBabak = (awal: number, i: number) =>
    spring({
      frame: frame - Math.round((mulai + awal + hashTetap(i * 13 + 5) * 0.267) * FPS),
      fps: FPS,
      config: { stiffness: 150, damping: 13, mass: 1 },
    });
  const p1 = (i: number) => pegasBabak(0.9, i);
  const p2 = (i: number) => pegasBabak(2.7, i);
  const p3 = (i: number) => pegasBabak(4.6, i);
  const campur = (a: number, b: number, k: number) => a + (b - a) * k;
  const titikEl: React.ReactNode[] = [];
  for (let i = 0; i < jumlahTitik; i++) {
    const sx = 30 + hashTetap(i * 7 + 1) * (lebar - 60);
    const sy = 30 + hashTetap(i * 7 + 2) * (tinggi - 190);
    const c = i % 3;
    const k = Math.floor(i / 3);
    const rSpiral = 10.5 * Math.sqrt(k);
    const th = k * 2.399963;
    const kx = pusatKlaster[c] + rSpiral * Math.cos(th);
    const ky = tinggi * 0.36 + rSpiral * Math.sin(th) * 0.82;
    const perBaris = 7;
    const cx = pusatKlaster[c] + ((k % perBaris) - 3) * 24;
    const cy = yKolomDasar - Math.floor(k / perBaris) * 24;
    let nx: number;
    let ny: number;
    let untukAngka = false;
    if (i < selNyala.length) {
      nx = selNyala[i].x;
      ny = selNyala[i].y;
      untukAngka = true;
    } else {
      const j = i - selNyala.length;
      const sisa = Math.max(1, jumlahTitik - selNyala.length);
      const perBarisDasar = Math.ceil(sisa / 2);
      nx = 40 + (j % perBarisDasar) * ((lebar - 80) / perBarisDasar);
      ny = tinggi - 62 + Math.floor(j / perBarisDasar) * 30;
    }
    const x1 = campur(sx, kx, p1(i));
    const y1 = campur(sy, ky, p1(i));
    const x2 = campur(x1, cx, p2(i));
    const y2 = campur(y1, cy, p2(i));
    const prog3 = p3(i);
    const x = campur(x2, nx, prog3);
    const y = campur(y2, ny, prog3);
    const aktif = prog3 > 0 && prog3 < 1 ? prog3 : p2(i) > 0 && p2(i) < 1 ? p2(i) : p1(i) > 0 && p1(i) < 1 ? p1(i) : 0;
    const regang = 1 + Math.sin(Math.PI * Math.min(1, Math.max(0, aktif))) * 0.9;
    const isi = prog3 > 0.02 ? (untukAngka ? p.teks : p.garisRedup) : warnaKlaster[c];
    titikEl.push(
      <ellipse key={i} cx={x} cy={y} rx={10 * regang} ry={10} fill={isi} />,
    );
  }
  const t = frame / FPS;
  const opLabelKlaster = ramp(t, mulai + 1.9, 0.35) * (1 - ramp(t, mulai + 2.65, 0.3));
  const opSumbu = ramp(t, mulai + 3.8, 0.4) * (1 - ramp(t, mulai + 4.55, 0.3));
  return (
    <svg width={lebar} height={tinggi} style={style}>
      {titikEl}
      {pusatKlaster.map((cx, ci) => (
        <text key={`lk${ci}`} x={cx} y={tinggi * 0.36 + 128} textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', sans-serif" fontSize={28} fontWeight={700}
          fill={p.teks} opacity={opLabelKlaster}>
          {labelKlaster[ci]}
        </text>
      ))}
      <line x1={40} y1={yKolomDasar + 16} x2={lebar - 40} y2={yKolomDasar + 16}
        stroke={p.garis} strokeWidth={4} opacity={opSumbu} />
      {pusatKlaster.map((cx, ci) => (
        <text key={`la${ci}`} x={cx} y={yKolomDasar + 52} textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', sans-serif" fontSize={26} fontWeight={700}
          fill={p.sub} opacity={opSumbu}>
          {labelKlaster[ci]}
        </text>
      ))}
    </svg>
  );
};

// ---------- SumbuMeledak (katalog C9: pertumbuhan menembus skala) ----------

/**
 * Garis data naik normal di dalam sumbu awal, lalu nilai terakhir
 * MENEMBUS garis langit-langit (garis retak + serpihan), berhenti
 * setengah ketukan, dan sumbu men-skala ulang bertiga serentak: tanda
 * lama terbang keluar / tanda baru meluncur masuk, kisi mengerapat,
 * garis lama tertekan rata; guncangan 10 px pada momen skala ulang;
 * nilai baru mendarat dengan label nilai sejati. Amplitudo tembus
 * mengikuti data (sumber mencontohkan 226 px) — JANGAN mengecilkan
 * `maksAwal` secara artifisial demi memproduksi ledakan (katalog C9:
 * kejujuran data). Ekor sesudah mendarat ditahan >=36 f oleh pemanggil.
 */
export const SumbuMeledak: React.FC<{
  mode: Mode;
  mulai?: number;
  /** Seri data; nilai terakhir adalah nilai yang menembus. */
  data: number[];
  /** Skala maksimum awal; bawaan 1,2x nilai terbesar sebelum nilai terakhir. */
  maksAwal?: number;
  formatNilai?: (n: number) => string;
  lebar?: number;
  tinggi?: number;
  style?: React.CSSProperties;
}> = ({ mode, mulai = 0, data, maksAwal, formatNilai = fmtID, lebar = 880, tinggi = 640, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const tl = Math.max(0, t - mulai);
  const n = data.length;
  const nilaiBaru = data[n - 1];
  const maksA = maksAwal ?? Math.max(...data.slice(0, n - 1)) * 1.2;
  const maksB = nilaiBaru * 1.18;
  const plotKiri = 96;
  const plotKanan = lebar - 36;
  const plotAtas = 250;
  const plotBawah = tinggi - 74;
  const yUntuk = (v: number, maks: number) => plotBawah - (v / maks) * (plotBawah - plotAtas);
  const xUntuk = (i: number) => plotKiri + (i / Math.max(1, n - 1)) * (plotKanan - plotKiri);
  // Fase: gambar 0-1,5 | tembus 1,5-2,2 | tahan -2,7 | skala ulang 2,7-3,5 | mendarat 3,5+
  const progSkala = interpolate(clamp01((tl - 2.7) / 0.8), [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) });
  const maksKini = maksA + (maksB - maksA) * progSkala;
  const progTembus = interpolate(clamp01((tl - 1.5) / 0.7), [0, 1], [0, 1], { easing: Easing.in(Easing.cubic) });
  const nilaiTerakhirKini = data[n - 2] + (nilaiBaru - data[n - 2]) * progTembus;
  const guncang = progSkala > 0 && progSkala < 1 ? 10 * (1 - progSkala) * Math.sin(progSkala * 40) : 0;
  const progGambar = clamp01(tl / 1.5);
  const jalurUtama = data.slice(0, n - 1).map((v, i) => `${i === 0 ? 'M' : 'L'} ${xUntuk(i)} ${yUntuk(v, maksKini)}`).join(' ');
  const xAkhir = xUntuk(n - 1);
  const yAkhir = yUntuk(nilaiTerakhirKini, maksKini);
  const menembus = tl > 1.5 && yUntuk(nilaiTerakhirKini, maksA) < plotAtas;
  const skalaLabel = tl > 3.5 ? pegasCos(tl - 3.5, 7, 15) : 0;
  const tanda = (maks: number, pecahan: number[]) =>
    pecahan.map((f) => ({ nilai: maks * f, y: yUntuk(maks * f, maks) }));
  const tandaLama = tanda(maksA, [0, 0.25, 0.5, 0.75, 1]);
  const tandaBaru = tanda(maksB, [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1]);
  return (
    <svg width={lebar} height={tinggi} style={style}>
      <g transform={`translate(${guncang} 0)`}>
        {/* kisi + tanda lama (keluar) dan baru (masuk) */}
        {tandaLama.map((tk, i) => (
          <g key={`l${i}`} opacity={1 - progSkala} transform={`translate(0 ${progSkala * 18})`}>
            <line x1={plotKiri} y1={tk.y} x2={plotKanan} y2={tk.y} stroke={p.lapis3} strokeWidth={2} />
            <text x={plotKiri - 12} y={tk.y + 8} textAnchor="end" fontFamily="'Plus Jakarta Sans', sans-serif"
              fontSize={24} fill={p.sub}>{formatNilai(Math.round(tk.nilai))}</text>
          </g>
        ))}
        {tandaBaru.map((tk, i) => (
          <g key={`b${i}`} opacity={progSkala} transform={`translate(0 ${(1 - progSkala) * -18})`}>
            <line x1={plotKiri} y1={yUntuk(tk.nilai, maksB)} x2={plotKanan} y2={yUntuk(tk.nilai, maksB)} stroke={p.lapis3} strokeWidth={2} />
            <text x={plotKiri - 12} y={yUntuk(tk.nilai, maksB) + 8} textAnchor="end" fontFamily="'Plus Jakarta Sans', sans-serif"
              fontSize={24} fill={p.sub}>{formatNilai(Math.round(tk.nilai))}</text>
          </g>
        ))}
        {/* sumbu */}
        <line x1={plotKiri} y1={8} x2={plotKiri} y2={plotBawah} stroke={p.garis} strokeWidth={5} />
        <line x1={plotKiri} y1={plotBawah} x2={plotKanan} y2={plotBawah} stroke={p.garis} strokeWidth={5} />
        {/* garis langit-langit: utuh sebelum tembus, patah sesudahnya */}
        {menembus ? (
          <>
            <line x1={plotKiri} y1={plotAtas} x2={xAkhir - 34} y2={plotAtas} stroke={p.neg} strokeWidth={5} strokeDasharray="10 8" />
            <line x1={xAkhir + 34} y1={plotAtas} x2={plotKanan} y2={plotAtas} stroke={p.neg} strokeWidth={5} strokeDasharray="10 8" />
            <path d={`M ${xAkhir - 30} ${plotAtas} l 18 12 l 14 -18 l 16 14 l 14 -10`} fill="none" stroke={p.neg} strokeWidth={5} />
            {[0, 1, 2, 3, 4].map((i) => {
              const dt = Math.max(0, tl - 1.9 - i * 0.07);
              const jatuh = Math.min(150, 320 * dt * dt);
              return (
                <circle key={`d${i}`} cx={xAkhir - 36 + i * 19} cy={plotAtas + 8 + jatuh} r={5}
                  fill={p.neg} opacity={dt > 0 ? Math.max(0, 1 - dt * 0.9) : 0} />
              );
            })}
          </>
        ) : (
          <line x1={plotKiri} y1={plotAtas} x2={plotKanan} y2={plotAtas} stroke={p.neg} strokeWidth={5} strokeDasharray="10 8" />
        )}
        {/* garis data utama menggambar diri */}
        <path d={jalurUtama} fill="none" stroke={p.aksen} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"
          pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - progGambar)} />
        {/* segmen penembus */}
        {tl > 1.4 ? (
          <line x1={xUntuk(n - 2)} y1={yUntuk(data[n - 2], maksKini)} x2={xAkhir} y2={yAkhir}
            stroke={p.neg} strokeWidth={12} strokeLinecap="round" />
        ) : null}
        <circle cx={xAkhir} cy={yAkhir} r={tl > 3.5 ? 15 * Math.max(0.2, skalaLabel) : 13} fill={p.neg} stroke={p.kartu} strokeWidth={4} />
        {/* label nilai sejati mendarat */}
        {tl > 3.5 ? (
          <text x={Math.min(plotKanan - 8, xAkhir + 24)} y={Math.max(40, yAkhir - 22)}
            fontFamily="Baloo, sans-serif" fontWeight={800} fontSize={52} fill={p.teks}
            transform={`rotate(0)`} opacity={Math.min(1, skalaLabel)}>
            {formatNilai(nilaiBaru)}
          </text>
        ) : null}
        {/* bacaan KPI sudut */}
        <text x={plotKanan} y={52} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight={800}
          fontSize={46} fill={menembus && tl < 3.5 ? p.neg : p.teks}>
          {formatNilai(Math.round(nilaiTerakhirKini))}
        </text>
      </g>
    </svg>
  );
};
