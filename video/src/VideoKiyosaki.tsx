// Video #8 — "UTANG 19 TRILIUN KIYOSAKI: MENYESATKAN ATAU JENIUS?" (Format 2).
// Produksi Format 2 PENUH PERTAMA di standar kinetik terukur terkunci
// (BRAND.md (f)–(k); perakitan KIT.md §6c 8 langkah):
//   disiplin frame per bagian + serah-terima, tangga tipe terukur,
//   IlustrasiProgram kaya yang membangun diri per ketukan kalimat,
//   zoom sinematik terukur (ZoomBagian), lapisan audio PENUH
//   (bed musik-latar ±0,15 + SFX setiap gerak).
// Props: src/propsKiyosaki.json dari timing-kiyosaki-v1.json (VO take 2,
// QC tempo LULUS drift +6,4%; jeda batas adegan + dramatis pra-CTA terpasang).
// Foto: kiyosaki-portrait.jpg — Gage Skidmore, CC BY-SA 3.0, Wikimedia
// Commons (terverifikasi 2026-12-07); kredit di strip bawah foto (K4).
import React from 'react';
import {
  AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame,
} from 'remotion';
import propsData from './propsKiyosaki.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokKinetik, BrandingAtas, FPS, Kata, KeluarSerah,
  PenghitungAngka, S, Sfx, fmtID, palet, ramp, useT,
} from './kit';

type KataT = { text: string; start: number; end: number };
type Kal = { text: string; start: number; end: number; words: KataT[] };
const KAL = (propsData as { duration: number; sentences: Kal[] }).sentences;
export const DURASI_KIYOSAKI = (propsData as { duration: number }).duration;
export const KIYOSAKI_FRAMES = S(DURASI_KIYOSAKI + 0.5);
const W = (i: number, s: number) => KAL[s].words[i].start;
const AKHIR = (s: number) => KAL[s].end;

const P = palet('terang');
const SERAH_DUR = 0.85;
/** Waktu mulai serah-terima bagian s (akhir kalimat + jeda hening singkat). */
const serah = (s: number) => AKHIR(s) + 0.15;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

const Latar: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(120% 90% at 50% 0%, #FFFFFF 0%, ${P.bg} 55%, ${P.lapis3} 130%)`,
    }}
  >
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.55 }} />
  </AbsoluteFill>
);

/**
 * Zoom sinematik terukur (klausul (j)): push-in satu arah kontinu selama
 * bagian aktif, laju = min(1 + 0,011 × durasi kalimat; 1,030) dengan
 * smoothstep; bertahan, lalu pull-out lembut ke 1,00 pada jendela
 * serah-terima. Hanya lapis tipografi + ilustrasi yang diskalakan.
 */
const ZoomBagian: React.FC<{
  dari: number; akhir: number; serahPada?: number; durSerah?: number;
  skalaLepas?: number; children: React.ReactNode;
}> = ({ dari, akhir, serahPada, durSerah = SERAH_DUR, skalaLepas, children }) => {
  const t = useT();
  const target = Math.min(1 + 0.011 * Math.max(0, akhir - dari), 1.03);
  const u = Math.min(1, Math.max(0, (t - dari) / Math.max(0.1, akhir - dari)));
  const licin = u * u * (3 - 2 * u);
  let skala = 1 + (target - 1) * licin;
  if (serahPada !== undefined && t > serahPada) {
    const k = Math.min(1, (t - serahPada) / durSerah);
    const lepas = skalaLepas ?? 1.0;
    skala = skala + (lepas - skala) * (k * k * (3 - 2 * k));
  }
  return (
    <AbsoluteFill style={{ transform: `scale(${skala})`, transformOrigin: '50% 46%' }}>
      {children}
    </AbsoluteFill>
  );
};

/** Jalur SVG yang menggambar dirinya: pasangan path + dash yang sama. */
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
const svgWrap = (
  top: number, height: number, isi: React.ReactNode, left = 90, width = 900,
): React.ReactNode => (
  <svg
    width={width} height={height} viewBox={`0 0 ${width} ${height}`}
    style={{ position: 'absolute', left, top, overflow: 'visible' }}
  >
    {isi}
  </svg>
);
const chipFigur = (
  teks: string, pada: number, style: React.CSSProperties,
): React.ReactNode => {
  const Chip: React.FC = () => {
    const t = useT();
    const m = ramp(t, pada, 0.35);
    return (
      <div
        style={{
          position: 'absolute', display: 'inline-block', background: P.aksenWadah,
          color: P.aksenWadahTeks, fontFamily: 'Anton, sans-serif', fontSize: 44,
          letterSpacing: 1, padding: '10px 22px', borderRadius: 14,
          transform: `scale(${0.6 + 0.4 * m})`, opacity: m, ...style,
        }}
      >
        {teks}
      </div>
    );
  };
  return <Chip />;
};

// ============================ K1 — kait ============================
const IlusK1: React.FC = () => {
  const t = useT();
  // LARANGAN VISIBILITAS PREMATUR (koreksi Adryan 2026-12-07, audit video #8
  // v1): tidak ada elemen yang tampil sebelum isyarat narasinya. Di v1 blok
  // penghitung ini terender sejak frame 0 ("Rp0 / TRILIUN RUPIAH" diam
  // menunggu frasa "sembilan belas") dan batang tinggi-0 menyisakan garis
  // pinggir yang terbaca sebagai placeholder. Kini blok penghitung digerbang
  // ramp pada frasanya dan batang tak terlihat sebelum mulai tumbuh.
  const gerbangHitung = ramp(t, W(9, 0) - 0.05, 0.3);
  // Batang utang menanjak: tiga batang tumbuh berurutan selama kalimat.
  const batang = [0.35, 0.62, 1.0].map((f, i) => {
    const g = ramp(t, 1.3 + i * 1.1, 0.8);
    return (
      <div
        key={i}
        style={{
          position: 'absolute', bottom: 0, left: 60 + i * 150, width: 110,
          height: 205 * f * g, background: i === 2 ? P.neg : P.lapis4,
          border: `3px solid ${P.garis}`, borderBottom: 'none', borderRadius: '10px 10px 0 0',
          opacity: g,
        }}
      />
    );
  });
  return (
    <>
      <div style={{ position: 'absolute', left: 90, top: 1320, width: 560, height: 240 }}>
        {batang}
        <div style={{ position: 'absolute', bottom: -4, left: 30, width: 560, borderTop: `4px solid ${P.garis}`, opacity: ramp(t, 1.2, 0.4) }} />
      </div>
      <div
        style={{
          position: 'absolute', left: 640, top: 1300, width: 350, textAlign: 'center',
          opacity: gerbangHitung, transform: `scale(${0.7 + 0.3 * gerbangHitung})`,
        }}
      >
        <div style={{ fontFamily: 'Anton, sans-serif', fontSize: 108, color: P.neg, lineHeight: 1 }}>
          Rp
          <PenghitungAngka
            mulai={W(9, 0)} to={19} durasi={AKHIR(0) - W(9, 0) - 0.15} size={108} color={P.neg}
            format={(v) => fmtID(v)}
          />
        </div>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 30, color: P.sub, letterSpacing: 3 }}>
          TRILIUN RUPIAH
        </div>
        <div
          style={{
            display: 'inline-block', marginTop: 14, background: P.aksenWadah, color: P.aksenWadahTeks,
            fontFamily: 'Anton, sans-serif', fontSize: 38, letterSpacing: 1, padding: '8px 20px',
            borderRadius: 14, opacity: ramp(t, W(7, 0) - 0.05, 0.35),
            transform: `scale(${0.6 + 0.4 * ramp(t, W(7, 0) - 0.05, 0.35)})`,
          }}
        >
          $1,2 MILIAR
        </div>
      </div>
    </>
  );
};
const K1: React.FC = () => (
  <ZoomBagian dari={KAL[0].start} akhir={AKHIR(0)} serahPada={serah(0)}>
    <BlokKinetik topAktif={200} serahPada={serah(0)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 0)} size={132}>Robert</Kata>
        <Kata at={W(1, 0)} size={132} mode="riseBlur">Kiyosaki</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 0)} size={62} font="Playfair" italic color={P.aksen}>berutang</Kata>
        <Kata at={W(3, 0)} size={54} font="Jakarta" color={P.sub}>satu</Kata>
        <Kata at={W(4, 0)} size={54} font="Jakarta" color={P.sub}>koma</Kata>
        <Kata at={W(6, 0)} size={54} font="Jakarta" color={P.sub}>dua</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 0)} size={185}>MILIAR</Kata>
        <Kata at={W(7, 0)} size={185} mode="wipe">DOLAR,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 0)} size={62} font="Playfair" italic color={P.aksen}>sekitar</Kata>
        <Kata at={W(9, 0)} size={96}>sembilan</Kata>
        <Kata at={W(10, 0)} size={96}>belas</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 0)} size={252} color={P.neg}>TRILIUN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 0)} size={188} color={P.neg} mode="riseBlur">RUPIAH.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(0)} dur={SERAH_DUR} varian="naik">
      <IlusK1 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K2 — dia menyuruh berutang =====================
const IlusK2: React.FC = () => {
  const t = useT();
  const pintu = ramp(t, W(5, 1), 0.6);
  const dok = ramp(t, W(7, 1), 0.7);
  return svgWrap(1090, 470, (
    <>
      {/* fasade bank menggambar diri */}
      <Gambar d="M120 120 L450 30 L780 120" dari={W(0, 1) + 0.3} dur={0.7} />
      <Gambar d="M90 120 H810" dari={W(0, 1) + 0.55} dur={0.5} />
      {[170, 330, 570, 730].map((x) => (
        <Gambar key={x} d={`M${x} 150 V360`} dari={W(1, 1) + (x / 1600)} dur={0.55} lebar={16} />
      ))}
      <Gambar d="M90 390 H810" dari={W(2, 1)} dur={0.6} />
      <Gambar d="M60 425 H840" dari={W(2, 1) + 0.2} dur={0.6} lebar={9} />
      {/* pintu terbuka di tengah */}
      <g opacity={pintu}>
        <rect x={392} y={215} width={116} height={175} rx={8} fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
        <circle cx={492} cy={305} r={8} fill={P.teks} />
      </g>
      {/* dokumen pinjaman meluncur keluar pintu ke arah penonton */}
      <g
        opacity={dok}
        transform={`translate(${450 - 70 + (1 - dok) * -30} ${300 + (1 - dok) * 40}) scale(${0.55 + 0.75 * dok})`}
      >
        <rect x={-70} y={-95} width={140} height={190} rx={10} fill="#FFFFFF" stroke={P.teks} strokeWidth={6} />
        <line x1={-45} y1={-55} x2={45} y2={-55} stroke={P.sub} strokeWidth={7} strokeLinecap="round" />
        <line x1={-45} y1={-20} x2={45} y2={-20} stroke={P.sub} strokeWidth={7} strokeLinecap="round" />
        <line x1={-45} y1={15} x2={20} y2={15} stroke={P.sub} strokeWidth={7} strokeLinecap="round" />
        <path d="M-45 62 q20 -18 34 0 q14 16 30 -2 q14 -14 26 2" fill="none" stroke={P.aksen} strokeWidth={6} strokeLinecap="round" />
      </g>
    </>
  ));
};
const K2: React.FC = () => (
  <ZoomBagian dari={KAL[1].start} akhir={AKHIR(1)} serahPada={serah(1)}>
    <BlokKinetik topAktif={330} serahPada={serah(1)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 1)} size={118}>Dia</Kata>
        <Kata at={W(1, 1)} size={118}>tidak</Kata>
        <Kata at={W(2, 1)} size={118} mode="riseBlur">malu.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 1)} size={96}>Dia</Kata>
        <Kata at={W(4, 1)} size={62} font="Playfair" italic color={P.aksen}>justru</Kata>
        <Kata at={W(5, 1)} size={96}>menyuruh</Kata>
        <Kata at={W(6, 1)} size={96}>kita</Kata>
        <Kata at={W(7, 1)} size={96}>ikut</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 1)} size={218}>BERUTANG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 1)} size={120}>ke</Kata>
        <Kata at={W(10, 1)} size={205} mode="wipe">BANK.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(1)} dur={SERAH_DUR} varian="kiri">
      <IlusK2 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K3 — menyesatkan atau jenius =====================
const IlusK3: React.FC = () => {
  const t = useT();
  const tegak = ramp(t, W(0, 2), 0.8);
  // Miring ke kiri (menyesatkan), ke kanan (jenius), lalu seimbang.
  const miring =
    -9 * ramp(t, W(0, 2) + 0.2, 0.6) * (1 - ramp(t, W(2, 2), 0.6))
    + 7 * ramp(t, W(2, 2), 0.6) * (1 - ramp(t, W(3, 2), 0.8));
  return svgWrap(1120, 420, (
    <g opacity={tegak}>
      <line x1={450} y1={60} x2={450} y2={330} stroke={P.teks} strokeWidth={10} strokeLinecap="round" />
      <path d="M390 360 H510 L450 300 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={6} strokeLinejoin="round" />
      <g transform={`rotate(${miring} 450 80)`}>
        <line x1={150} y1={80} x2={750} y2={80} stroke={P.teks} strokeWidth={9} strokeLinecap="round" />
        <line x1={210} y1={80} x2={160} y2={170} stroke={P.teks} strokeWidth={5} />
        <line x1={210} y1={80} x2={260} y2={170} stroke={P.teks} strokeWidth={5} />
        <path d="M130 170 H290 A80 34 0 0 1 130 170 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
        <circle cx={210} cy={140} r={24} fill={P.aksen} stroke={P.teks} strokeWidth={5} />
        <line x1={690} y1={80} x2={640} y2={170} stroke={P.teks} strokeWidth={5} />
        <line x1={690} y1={80} x2={740} y2={170} stroke={P.teks} strokeWidth={5} />
        <path d="M610 170 H770 A80 34 0 0 1 610 170 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
        <path d="M672 138 a18 20 0 1 1 36 0 c-4 6 -6 9 -6 14 h-24 c0 -5 -2 -8 -6 -14 Z" fill={P.aksen} stroke={P.teks} strokeWidth={4} />
      </g>
    </g>
  ));
};
const K3: React.FC = () => (
  <ZoomBagian dari={KAL[2].start} akhir={AKHIR(2)} serahPada={serah(2)}>
    <BlokKinetik topAktif={380} serahPada={serah(2)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 2)} size={160} color={P.neg}>MENYESATKAN,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 2)} size={66} font="Playfair" italic color={P.aksen}>atau</Kata>
        <Kata at={W(2, 2)} size={250} color={P.pos} mode="riseBlur">JENIUS?</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 2)} size={88}>Tergantung</Kata>
        <Kata at={W(4, 2)} size={88}>satu</Kata>
        <Kata at={W(5, 2)} size={88}>hal</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 2)} size={72} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(7, 2)} size={72} font="Jakarta" color={P.sub}>jarang</Kata>
        <Kata at={W(8, 2)} size={72} font="Jakarta" color={P.sub}>dibahas.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(2)} dur={SERAH_DUR} varian="turun">
      <IlusK3 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K4 — identitas + FOTO =====================
const FotoKiyosaki: React.FC<{ left: number; top: number; width: number }> = ({ left, top, width }) => {
  const t = useT();
  const m = ramp(t, W(0, 3), 0.7);
  const height = width * (2737 / 1960);
  return (
    <div
      style={{
        position: 'absolute', left, top, width, height, borderRadius: 18, overflow: 'hidden',
        border: `3px solid ${P.garis}`, opacity: m,
        transform: `translateY(${(1 - m) * 26}px)`, background: P.lapis3,
      }}
    >
      <Img
        src={staticFile('kiyosaki-portrait.jpg')}
        style={{
          width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%',
          filter: 'grayscale(1) contrast(1.06)',
        }}
      />
      <div
        style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, padding: '7px 12px',
          background: 'rgba(20,18,16,0.78)', color: '#EBE0D9',
          fontFamily: 'Jakarta, sans-serif', fontSize: 19, lineHeight: 1.25,
        }}
      >
        Foto: Gage Skidmore, CC BY-SA 3.0, Wikimedia Commons
      </div>
    </div>
  );
};
const IlusK4: React.FC = () => {
  const t = useT();
  const buku = ramp(t, W(2, 3), 0.8);
  return (
    <>
      {svgWrap(1150, 400, (
        <g opacity={buku} transform={`translate(30 10) rotate(${-4 * buku} 190 190)`}>
          <rect x={30} y={20} width={320} height={360} rx={14} fill={P.aksenWadah} stroke={P.teks} strokeWidth={7} />
          <rect x={30} y={20} width={44} height={360} fill={P.aksen} opacity={0.55} />
          <text x={205} y={130} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={64} fill={P.teks}>RICH DAD</text>
          <text x={205} y={205} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={64} fill={P.teks}>POOR DAD</text>
          <text x={205} y={300} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize={27} fill={P.sub}>ROBERT KIYOSAKI</text>
        </g>
      ), 60, 430)}
      <FotoKiyosaki left={530} top={1125} width={290} />
      {chipFigur('44 JUTA+ KOPI TERJUAL', W(11, 3) - 0.05, { left: 90, top: 1046 })}
    </>
  );
};
const K4: React.FC = () => (
  <ZoomBagian dari={KAL[3].start} akhir={AKHIR(3)} serahPada={serah(3)}>
    <BlokKinetik topAktif={250} serahPada={serah(3)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 3)} size={66} font="Playfair" italic color={P.aksen}>Ia</Kata>
        <Kata at={W(1, 3)} size={96}>penulis</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 3)} size={172}>RICH</Kata>
        <Kata at={W(3, 3)} size={172}>DAD</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 3)} size={172} mode="wipe">POOR</Kata>
        <Kata at={W(5, 3)} size={172} mode="wipe">DAD,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 3)} size={70} font="Jakarta" color={P.sub}>salah</Kata>
        <Kata at={W(7, 3)} size={70} font="Jakarta" color={P.sub}>satu</Kata>
        <Kata at={W(8, 3)} size={70} font="Jakarta" color={P.sub}>buku</Kata>
        <Kata at={W(9, 3)} size={70} font="Jakarta" color={P.sub}>keuangan</Kata>
        <Kata at={W(10, 3)} size={70} font="Jakarta" color={P.sub}>pribadi</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 3)} size={88}>terlaris</Kata>
        <Kata at={W(12, 3)} size={80} font="Playfair" italic color={P.aksen}>sepanjang</Kata>
        <Kata at={W(13, 3)} size={88}>masa.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(3)} dur={SERAH_DUR} varian="kanan">
      <IlusK4 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K5 — bukan konsumtif =====================
const Coret: React.FC<{ pada: number; d: string }> = ({ pada, d }) => {
  const t = useT();
  const p = ramp(t, pada, 0.32);
  return (
    <path
      d={d} fill="none" stroke={P.neg} strokeWidth={13} strokeLinecap="round"
      pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={p <= 0 ? 0 : 1}
    />
  );
};
const IlusK5: React.FC = () => {
  const t = useT();
  const kartu = ramp(t, W(2, 4), 0.6);
  const tas = ramp(t, W(6, 4), 0.6);
  return svgWrap(1130, 400, (
    <>
      <g opacity={kartu} transform={`translate(60 60) rotate(${-5 * kartu} 190 120)`}>
        <rect x={0} y={0} width={380} height={240} rx={22} fill={P.lapis2} stroke={P.teks} strokeWidth={7} />
        <rect x={0} y={52} width={380} height={46} fill={P.teks} opacity={0.75} />
        <rect x={34} y={130} width={74} height={52} rx={9} fill={P.aksenWadah} stroke={P.teks} strokeWidth={5} />
        <line x1={34} y1={212} x2={220} y2={212} stroke={P.sub} strokeWidth={9} strokeLinecap="round" />
      </g>
      <Coret pada={W(4, 4) + 0.25} d="M40 300 L440 40" />
      <g opacity={tas} transform={`translate(520 40)`}>
        <path d="M60 110 H300 L330 340 H30 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={7} strokeLinejoin="round" />
        <path d="M120 110 a60 52 0 0 1 120 0" fill="none" stroke={P.teks} strokeWidth={9} />
      </g>
      <Coret pada={W(7, 4) + 0.2} d="M500 330 L880 60" />
    </>
  ));
};
const K5: React.FC = () => (
  <ZoomBagian dari={KAL[4].start} akhir={AKHIR(4)} serahPada={serah(4)}>
    <BlokKinetik topAktif={400} serahPada={serah(4)} durSerah={SERAH_DUR} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 4)} size={104}>Utangnya</Kata>
        <Kata at={W(1, 4)} size={104} color={P.neg}>bukan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 4)} size={150}>utang</Kata>
        <Kata at={W(3, 4)} size={150}>kartu</Kata>
        <Kata at={W(4, 4)} size={150} mode="riseBlur">kredit,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 4)} size={104} color={P.neg}>bukan</Kata>
        <Kata at={W(6, 4)} size={104}>utang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 4)} size={178}>KONSUMTIF.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(4)} dur={SERAH_DUR} varian="dasar">
      <IlusK5 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K6 — 1.500 unit apartemen =====================
const IlusK6: React.FC = () => {
  const t = useT();
  const naik = ramp(t, W(0, 5), 1.1);
  const jendela: React.ReactNode[] = [];
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 5; c++) {
      const nyala = ramp(t, W(4, 5) + (r * 5 + c) * 0.045, 0.2);
      jendela.push(
        <rect
          key={`${r}-${c}`} x={300 + c * 62} y={42 + r * 48} width={38} height={32} rx={5}
          fill={nyala > 0.5 ? P.aksen : P.lapis3} stroke={P.garis} strokeWidth={3}
          opacity={naik}
        />,
      );
    }
  }
  return (
    <>
      {svgWrap(1060, 380, (
        <>
          <g opacity={naik}>
            <rect x={270} y={10} width={360} height={340} rx={10} fill={P.lapis1} stroke={P.teks} strokeWidth={7} />
            {jendela}
            <rect x={415} y={265} width={70} height={85} fill={P.aksenWadah} stroke={P.teks} strokeWidth={5} />
          </g>
          <g opacity={ramp(t, W(9, 5), 0.6)}>
            <circle cx={745} cy={320} r={52} fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
            <circle cx={815} cy={320} r={52} fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
            <path d="M745 268 v-34 M815 268 v-34" stroke={P.teks} strokeWidth={6} />
          </g>
        </>
      ))}
      <div style={{ position: 'absolute', left: 90, top: 1428, width: 900, textAlign: 'center', opacity: ramp(t, W(4, 5) - 0.05, 0.3) }}>
        <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 88, color: P.teks }}>
          <PenghitungAngka
            mulai={W(4, 5)} to={1500} durasi={W(8, 5) - W(4, 5) + 0.35} size={88}
            format={(v) => fmtID(v)}
          />
        </span>
        <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 40, color: P.sub, letterSpacing: 2 }}> UNIT APARTEMEN</span>
      </div>
    </>
  );
};
const K6: React.FC = () => (
  <ZoomBagian dari={KAL[5].start} akhir={AKHIR(5)} serahPada={serah(5)}>
    <BlokKinetik topAktif={285} serahPada={serah(5)} durSerah={SERAH_DUR} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 5)} size={96}>Utang</Kata>
        <Kata at={W(1, 5)} size={96}>itu</Kata>
        <Kata at={W(2, 5)} size={96} mode="riseBlur">menempel</Kata>
        <Kata at={W(3, 5)} size={96}>pada</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 5)} size={110}>seribu</Kata>
        <Kata at={W(5, 5)} size={110}>lima</Kata>
        <Kata at={W(6, 5)} size={110}>ratus</Kata>
        <Kata at={W(7, 5)} size={110}>unit</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 5)} size={198}>APARTEMEN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 5)} size={72} font="Jakarta" color={P.sub}>milik</Kata>
        <Kata at={W(10, 5)} size={72} font="Jakarta" color={P.sub}>bersama</Kata>
        <Kata at={W(11, 5)} size={72} font="Jakarta" color={P.sub}>mitranya.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(5)} dur={SERAH_DUR} varian="hilang">
      <IlusK6 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K7 — perusahaan terpisah, sewa membayar =====================
const IlusK7: React.FC = () => {
  const t = useT();
  const kotak = [0, 1, 2].map((i) => ramp(t, W(3, 6) + i * 0.35, 0.5));
  const aliran = ramp(t, W(7, 6), 1.1);
  return svgWrap(1305, 250, (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={kotak[i]} transform={`translate(${70 + i * 290} 8)`}>
          <rect x={0} y={0} width={240} height={140} rx={14} fill={P.lapis1} stroke={P.teks} strokeWidth={6} />
          <path d="M45 100 V58 l30 -22 30 22 v42 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={5} strokeLinejoin="round" />
          <path d="M168 30 l24 9 v20 c0 17 -10 27 -24 33 c-14 -6 -24 -16 -24 -33 v-20 Z" fill="none" stroke={P.aksen} strokeWidth={6} strokeLinejoin="round" />
          <path d="M156 62 l9 10 17 -20" fill="none" stroke={P.aksen} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {/* aliran koin sewa dari kotak-kotak menuju piring cicilan di bawah */}
      <path d="M190 160 C 260 205, 340 215, 415 218" fill="none" stroke={P.aksen} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" opacity={aliran} />
      <path d="M480 160 C 470 190, 462 205, 455 216" fill="none" stroke={P.aksen} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" opacity={aliran} />
      <path d="M770 160 C 680 205, 560 218, 490 218" fill="none" stroke={P.aksen} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" opacity={aliran} />
      {[0.2, 0.55, 0.85].map((f, i) => (
        <circle
          key={i} cx={190 + 225 * Math.min(1, Math.max(0, aliran * 1.2 - f * 0.2))}
          cy={160 + Math.sin(f * Math.PI * 0.6) * 52} r={14}
          fill={P.aksenWadah} stroke={P.aksen} strokeWidth={4} opacity={aliran}
        />
      ))}
      <g opacity={ramp(t, W(5, 6), 0.5)}>
        <ellipse cx={450} cy={222} rx={88} ry={19} fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
        <text x={450} y={166} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={28} fill={P.sub} letterSpacing={2}>CICILAN</text>
      </g>
    </>
  ));
};
const K7: React.FC = () => (
  <ZoomBagian dari={KAL[6].start} akhir={AKHIR(6)} serahPada={serah(6)}>
    <BlokKinetik topAktif={250} serahPada={serah(6)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 6)} size={88}>Setiap</Kata>
        <Kata at={W(1, 6)} size={88}>properti</Kata>
        <Kata at={W(2, 6)} size={88}>dalam</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 6)} size={180}>PERUSAHAAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 6)} size={190} mode="wipe">TERPISAH,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 6)} size={88}>cicilannya</Kata>
        <Kata at={W(6, 6)} size={88}>dibayar</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 6)} size={175}>UANG</Kata>
        <Kata at={W(8, 6)} size={175}>SEWA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 6)} size={200} mode="riseBlur">PENYEWA.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(6)} dur={SERAH_DUR} varian="naik">
      <IlusK7 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K8 — utang baik =====================
const IlusK8: React.FC = () => {
  const t = useT();
  const jalurA = ramp(t, W(5, 7), 0.9);
  const jalurB = ramp(t, W(7, 7), 0.9);
  const tumbuh = ramp(t, W(6, 7) + 0.3, 0.7);
  return svgWrap(1285, 270, (
    <>
      <g opacity={ramp(t, W(3, 7), 0.4)}>
        <circle cx={110} cy={135} r={46} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
        <text x={110} y={152} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={44} fill={P.aksenWadahTeks}>$</text>
      </g>
      <path d="M165 115 C 320 60, 480 55, 640 62" fill="none" stroke={P.pos} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - jalurA} />
      <path d="M165 160 C 320 215, 480 220, 640 205" fill="none" stroke={P.garis} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - jalurB} />
      <g opacity={jalurA} transform={`translate(660 8) scale(${0.7 + 0.3 * tumbuh})`}>
        <path d="M20 110 V45 l45 -30 45 30 v65 Z" fill={P.lapis1} stroke={P.teks} strokeWidth={6} strokeLinejoin="round" />
        <rect x={52} y={72} width={26} height={38} fill={P.aksenWadah} stroke={P.teks} strokeWidth={4} />
      </g>
      <path
        d="M806 30 l26 -26 M806 4 v34 M780 30 h52" fill="none" stroke={P.pos} strokeWidth={9}
        strokeLinecap="round" opacity={tumbuh}
        transform="translate(-8 6)"
      />
      <g opacity={jalurB * 0.75} transform="translate(660 165)">
        <rect x={0} y={18} width={105} height={52} rx={16} fill={P.lapis3} stroke={P.garis} strokeWidth={5} />
        <circle cx={26} cy={76} r={13} fill={P.lapis3} stroke={P.garis} strokeWidth={5} />
        <circle cx={80} cy={76} r={13} fill={P.lapis3} stroke={P.garis} strokeWidth={5} />
      </g>
      <path d="M700 175 l80 80 M780 175 l-80 80" stroke={P.neg} strokeWidth={10} strokeLinecap="round" opacity={ramp(t, W(9, 7) - 0.1, 0.3)} />
    </>
  ));
};
const K8: React.FC = () => (
  <ZoomBagian dari={KAL[7].start} akhir={AKHIR(7)} serahPada={serah(7)}>
    <BlokKinetik topAktif={295} serahPada={serah(7)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 7)} size={92}>Dalam</Kata>
        <Kata at={W(1, 7)} size={66} font="Playfair" italic color={P.aksen}>bahasanya,</Kata>
        <Kata at={W(2, 7)} size={92}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 7)} size={255}>UTANG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 7)} size={255} color={P.pos}>BAIK:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 7)} size={66} font="Playfair" italic color={P.aksen}>membeli</Kata>
        <Kata at={W(6, 7)} size={168}>ASET,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 7)} size={96} color={P.neg}>bukan</Kata>
        <Kata at={W(8, 7)} size={96}>gaya</Kata>
        <Kata at={W(9, 7)} size={96}>hidup.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(7)} dur={SERAH_DUR} varian="kanan">
      <IlusK8 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K9 — pinjaman bukan kena pajak =====================
const IlusK9: React.FC = () => {
  const t = useT();
  const kurva = ramp(t, W(4, 8), 1.3);
  const keran = ramp(t, W(8, 8), 0.8);
  const dok = ramp(t, W(10, 8), 0.6);
  return svgWrap(1310, 275, (
    <>
      <g opacity={ramp(t, W(0, 8), 0.5)}>
        <path d="M60 210 V110 l80 -55 80 55 v100 Z" fill={P.lapis1} stroke={P.teks} strokeWidth={7} strokeLinejoin="round" />
        <rect x={118} y={140} width={44} height={70} fill={P.aksenWadah} stroke={P.teks} strokeWidth={5} />
      </g>
      <Gambar d="M250 225 C 380 200, 470 130, 560 60" dari={W(4, 8)} dur={1.3} warna={P.pos} lebar={9} />
      <path d="M528 52 l38 4 -14 34" fill="none" stroke={P.pos} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={kurva} />
      <g opacity={keran}>
        <path d="M610 90 h90 M655 90 v34" stroke={P.teks} strokeWidth={10} strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <circle
            key={i} cx={655} cy={150 + i * 36} r={14} fill={P.aksenWadah} stroke={P.aksen}
            strokeWidth={4} opacity={ramp(t, W(8, 8) + 0.25 + i * 0.22, 0.3)}
          />
        ))}
      </g>
      <g opacity={dok} transform="translate(745 55)">
        <rect x={0} y={0} width={130} height={165} rx={10} fill="#FFFFFF" stroke={P.teks} strokeWidth={6} />
        <text x={65} y={42} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={25} fill={P.sub}>PAJAK</text>
        <text x={65} y={118} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={58} fill={P.pos}>0%</text>
      </g>
    </>
  ));
};
const K9: React.FC = () => (
  <ZoomBagian dari={KAL[8].start} akhir={AKHIR(8)} serahPada={serah(8)}>
    <BlokKinetik topAktif={215} serahPada={serah(8)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 8)} size={92}>Dia</Kata>
        <Kata at={W(1, 8)} size={92}>meminjam</Kata>
        <Kata at={W(2, 8)} size={92}>lagi</Kata>
        <Kata at={W(3, 8)} size={92}>dari</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 8)} size={185} color={P.pos}>KENAIKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 8)} size={185} color={P.pos}>NILAI</Kata>
        <Kata at={W(6, 8)} size={130}>propertinya,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 8)} size={88} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(8, 8)} size={88} font="Jakarta" color={P.sub}>pinjaman</Kata>
        <Kata at={W(9, 8)} size={88} font="Jakarta" color={P.neg}>bukan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 8)} size={150}>PENGHASILAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 8)} size={165} mode="wipe">KENA</Kata>
        <Kata at={W(12, 8)} size={165} mode="wipe">PAJAK.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(8)} dur={SERAH_DUR} varian="turun">
      <IlusK9 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K10 — tapi tunggu =====================
const IlusK10: React.FC = () => {
  const t = useT();
  const sapu = ramp(t, W(2, 9), 1.2);
  return svgWrap(1130, 400, (
    <>
      <g opacity={ramp(t, W(0, 9), 0.6)}>
        <rect x={300} y={250} width={300} height={26} rx={8} fill={P.lapis3} stroke={P.garis} strokeWidth={4} />
        <rect x={315} y={205} width={270} height={26} rx={8} fill={P.lapis2} stroke={P.garis} strokeWidth={4} />
        <rect x={330} y={160} width={240} height={26} rx={8} fill={P.lapis3} stroke={P.garis} strokeWidth={4} />
      </g>
      <Gambar
        d="M395 55 a55 55 0 1 1 78 40 c-16 10 -23 18 -23 38"
        dari={W(2, 9)} dur={0.9} warna={P.aksen} lebar={13}
      />
      <circle cx={450} cy={205} r={9} fill={P.aksen} opacity={ramp(t, W(2, 9) + 0.85, 0.2)} />
      <g transform={`translate(${590 + sapu * 90} 215) rotate(${-18 + sapu * 10})`} opacity={ramp(t, W(2, 9) + 0.3, 0.4)}>
        <circle cx={0} cy={0} r={62} fill="rgba(255,220,194,0.35)" stroke={P.teks} strokeWidth={8} />
        <line x1={46} y1={46} x2={110} y2={110} stroke={P.teks} strokeWidth={13} strokeLinecap="round" />
      </g>
    </>
  ));
};
const K10: React.FC = () => (
  <ZoomBagian dari={KAL[9].start} akhir={AKHIR(9)} serahPada={serah(9)}>
    <BlokKinetik topAktif={420} serahPada={serah(9)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 9)} size={120}>Tapi</Kata>
        <Kata at={W(1, 9)} size={175} mode="riseBlur">tunggu.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 9)} size={285} color={P.aksen}>SIAPA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 9)} size={88} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(4, 9)} size={88} font="Jakarta" color={P.sub}>sebenarnya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 9)} size={122}>MENANGGUNGnya?</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(9)} dur={SERAH_DUR} varian="kiri">
      <IlusK10 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K11 — Kim meluruskan =====================
const IlusK11: React.FC = () => {
  const t = useT();
  const cabang = ramp(t, W(10, 10), 1.0);
  const silang = ramp(t, W(13, 10), 0.4);
  return svgWrap(1280, 260, (
    <>
      <g opacity={ramp(t, W(8, 10), 0.5)}>
        <circle cx={150} cy={105} r={78} fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
        <text x={150} y={92} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={27} fill={P.aksenWadahTeks}>UTANG</text>
        <text x={150} y={132} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={34} fill={P.aksenWadahTeks}>$1,2 M</text>
      </g>
      <path d="M235 80 C 330 60, 380 55, 470 58" fill="none" stroke={P.teks} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cabang} />
      <path d="M235 135 C 330 160, 380 168, 470 165" fill="none" stroke={P.teks} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cabang} />
      <g opacity={cabang}>
        <rect x={475} y={25} width={330} height={66} rx={12} fill={P.lapis1} stroke={P.teks} strokeWidth={6} />
        <text x={640} y={70} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={38} fill={P.teks}>ENTITAS</text>
        <rect x={475} y={132} width={330} height={66} rx={12} fill={P.lapis1} stroke={P.teks} strokeWidth={6} />
        <text x={640} y={177} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={38} fill={P.teks}>KEMITRAAN</text>
      </g>
      <g opacity={ramp(t, W(13, 10), 0.4)}>
        <rect x={475} y={212} width={330} height={44} rx={12} fill={P.lapis3} stroke={P.garis} strokeWidth={4} />
        <text x={640} y={244} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize={27} fill={P.sub}>PRIBADI</text>
        <path d="M490 220 l300 30 M790 220 l-300 30" stroke={P.neg} strokeWidth={7} strokeLinecap="round" opacity={silang} />
      </g>
    </>
  ));
};
const K11: React.FC = () => (
  <ZoomBagian dari={KAL[10].start} akhir={AKHIR(10)} serahPada={serah(10)}>
    <BlokKinetik topAktif={240} serahPada={serah(10)} durSerah={SERAH_DUR} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 10)} size={168}>Kim</Kata>
        <Kata at={W(1, 10)} size={168} mode="riseBlur">Kiyosaki,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 10)} size={72} font="Jakarta" color={P.sub}>mantan</Kata>
        <Kata at={W(3, 10)} size={72} font="Jakarta" color={P.sub}>istri</Kata>
        <Kata at={W(4, 10)} size={72} font="Jakarta" color={P.sub}>sekaligus</Kata>
        <Kata at={W(5, 10)} size={72} font="Jakarta" color={P.sub}>mitra</Kata>
        <Kata at={W(6, 10)} size={72} font="Jakarta" color={P.sub}>bisnisnya,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 10)} size={68} font="Playfair" italic color={P.aksen}>meluruskan:</Kata>
        <Kata at={W(8, 10)} size={96}>itu</Kata>
        <Kata at={W(9, 10)} size={96}>utang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 10)} size={210}>ENTITAS</Kata>
        <Kata at={W(11, 10)} size={66} font="Playfair" italic color={P.aksen}>dan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 10)} size={172} mode="wipe">KEMITRAAN,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 10)} size={96} color={P.neg}>bukan</Kata>
        <Kata at={W(14, 10)} size={96}>utang</Kata>
        <Kata at={W(15, 10)} size={96}>pribadi.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(10)} dur={SERAH_DUR} varian="dasar">
      <IlusK11 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K12 — diagram terpadu porsi pribadi =====================
const IlusK12: React.FC = () => {
  const t = useT();
  const bTotal = ramp(t, W(0, 11), 0.9);
  const bPribadi = ramp(t, W(2, 11), 0.9);
  // Skala visual termampat (log): rasio tinggi ±3,7:1 untuk rasio nilai
  // 20–40:1 — satu diagram terpadu, figur persis yang berbicara.
  const hTotal = 300 * bTotal;
  const hPribadi = 82 * bPribadi;
  return (
    <div style={{ position: 'absolute', left: 90, top: 1140, width: 900, height: 400, opacity: ramp(t, W(0, 11) - 0.05, 0.3) }}>
      <div style={{ position: 'absolute', left: 130, bottom: 60, width: 210, height: hTotal, background: P.lapis4, border: `3px solid ${P.garis}`, borderBottom: 'none', borderRadius: '10px 10px 0 0', opacity: bTotal }} />
      <div style={{ position: 'absolute', left: 560, bottom: 60, width: 210, height: hPribadi, background: P.aksen, border: `3px solid ${P.garis}`, borderBottom: 'none', borderRadius: '10px 10px 0 0', opacity: bPribadi }} />
      {/* Garis dasar + label digerbang ramp batangnya sendiri (larangan
          visibilitas prematur, koreksi Adryan 2026-12-07): perancah tidak
          boleh berdiri sebelum ketukan yang menggambarnya. */}
      <div style={{ position: 'absolute', left: 60, right: 60, bottom: 56, borderTop: `4px solid ${P.garis}`, opacity: bTotal }} />
      <div style={{ position: 'absolute', left: 60, bottom: 366, width: 350, textAlign: 'center', fontFamily: 'Anton, sans-serif', fontSize: 54, color: P.teks, opacity: bTotal }}>
        $1,2 MILIAR
      </div>
      <div style={{ position: 'absolute', left: 470, bottom: 148, width: 390, textAlign: 'center', fontFamily: 'Anton, sans-serif', fontSize: 54, color: P.aksen, opacity: bPribadi }}>
        $30–60 JUTA
      </div>
      <div style={{ position: 'absolute', left: 60, bottom: 14, width: 350, textAlign: 'center', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 28, color: P.sub, letterSpacing: 2, opacity: bTotal }}>
        TOTAL UTANG
      </div>
      <div style={{ position: 'absolute', left: 470, bottom: 14, width: 390, textAlign: 'center', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 28, color: P.sub, letterSpacing: 2, opacity: bPribadi }}>
        PORSI PRIBADI
      </div>
    </div>
  );
};
const K12: React.FC = () => (
  <ZoomBagian dari={KAL[11].start} akhir={AKHIR(11)} serahPada={serah(11)}>
    <BlokKinetik topAktif={300} serahPada={serah(11)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 11)} size={120}>Porsi</Kata>
        <Kata at={W(1, 11)} size={140} mode="riseBlur">pribadinya?</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 11)} size={72} font="Playfair" italic color={P.aksen}>Hanya</Kata>
        <Kata at={W(3, 11)} size={88}>tiga</Kata>
        <Kata at={W(4, 11)} size={88}>puluh</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 11)} size={88}>sampai</Kata>
        <Kata at={W(6, 11)} size={88}>enam</Kata>
        <Kata at={W(7, 11)} size={88}>puluh</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 11)} size={175} color={P.aksen}>JUTA</Kata>
        {/* Tanpa color eksplisit: teks di atas blok sapuan aksen memakai
            pasangan on-accent (putih) per hukum kontras butir (n) — di v1
            kata ini aksen-di-atas-aksen dan nyaris tak terlihat. */}
        <Kata at={W(9, 11)} size={175} mode="wipe">DOLAR.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(11)} dur={SERAH_DUR} varian="naik">
      <IlusK12 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K13 — peringatannya sendiri =====================
const IlusK13: React.FC = () => {
  const t = useT();
  const mega = ramp(t, W(2, 12), 0.7);
  const segitiga = ramp(t, W(9, 12), 0.6);
  return svgWrap(1360, 290, (
    <>
      <g opacity={mega} transform={`rotate(${-6 * mega} 200 150)`}>
        <path d="M110 120 L300 55 V245 L110 180 Z" fill={P.aksenWadah} stroke={P.teks} strokeWidth={7} strokeLinejoin="round" />
        <rect x={70} y={118} width={44} height={64} rx={10} fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
        <path d="M330 95 a85 85 0 0 1 0 110" fill="none" stroke={P.aksen} strokeWidth={9} strokeLinecap="round" opacity={ramp(t, W(3, 12), 0.5)} />
        <path d="M365 70 a130 130 0 0 1 0 160" fill="none" stroke={P.aksen} strokeWidth={9} strokeLinecap="round" opacity={ramp(t, W(3, 12) + 0.3, 0.5)} />
      </g>
      <g opacity={segitiga} transform="translate(615 5) scale(0.85)">
        <path d="M110 10 L215 200 H5 Z" fill={P.aksenWadah} stroke={P.neg} strokeWidth={8} strokeLinejoin="round" />
        <text x={110} y={165} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={105} fill={P.neg}>!</text>
      </g>
    </>
  ));
};
const K13: React.FC = () => (
  <ZoomBagian dari={KAL[12].start} akhir={AKHIR(12)} serahPada={serah(12)}>
    <BlokKinetik topAktif={215} serahPada={serah(12)} durSerah={SERAH_DUR} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 12)} size={84}>Dia</Kata>
        <Kata at={W(1, 12)} size={84}>sendiri</Kata>
        <Kata at={W(2, 12)} size={84} color={P.aksen}>memperingatkan:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 12)} size={124} color={P.neg}>“JANGAN</Kata>
        <Kata at={W(4, 12)} size={124} color={P.neg}>LAKUKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 12)} size={138} color={P.neg}>APA</Kata>
        <Kata at={W(6, 12)} size={138} color={P.neg}>YANG</Kata>
        <Kata at={W(7, 12)} size={138} color={P.neg}>SAYA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 12)} size={150} color={P.neg}>LAKUKAN,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 12)} size={66} font="Playfair" italic color={P.aksen}>tanpa</Kata>
        <Kata at={W(10, 12)} size={160}>PENDIDIKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 12)} size={160} mode="riseBlur">FINANSIAL.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(12)} dur={SERAH_DUR} varian="hilang">
      <IlusK13 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K14 — Rich Global bangkrut =====================
const IlusK14: React.FC = () => {
  const t = useT();
  const retak = ramp(t, W(12, 13), 0.5);
  return (
    <>
      {svgWrap(1470, 300, (
        <>
          <Gambar d="M170 62 L450 12 L730 62" dari={W(4, 13)} dur={0.7} />
          <Gambar d="M140 66 H760" dari={W(4, 13) + 0.25} dur={0.5} />
          <Gambar d="M205 95 V235" dari={W(9, 13)} dur={0.5} lebar={17} />
          <Gambar d="M450 95 V235" dari={W(9, 13) + 0.15} dur={0.5} lebar={17} />
          <g transform={`rotate(${retak * 9} 695 95)`} opacity={ramp(t, W(9, 13), 0.4)}>
            <line x1={695} y1={95} x2={695} y2={235} stroke={P.teks} strokeWidth={17} strokeLinecap="round" />
            <path d="M695 130 l-14 22 16 20 -12 24" fill="none" stroke={P.neg} strokeWidth={5} opacity={retak} />
          </g>
          <Gambar d="M140 258 H760" dari={W(9, 13) + 0.3} dur={0.5} lebar={9} />
          <g opacity={ramp(t, W(14, 13), 0.5)} transform={`translate(450 285)`}>
            <line x1={-52} y1={-52} x2={30} y2={30} stroke={P.teks} strokeWidth={11} strokeLinecap="round" />
            <rect x={-72} y={-88} width={86} height={34} rx={9} fill={P.lapis2} stroke={P.teks} strokeWidth={6} transform="rotate(-38)" />
          </g>
        </>
      ))}
      {chipFigur('GUGATAN $23,7 JUTA', W(15, 13) - 0.05, { left: 620, top: 1400 })}
    </>
  );
};
const K14: React.FC = () => (
  <ZoomBagian dari={KAL[13].start} akhir={AKHIR(13)} serahPada={serah(13)}>
    <BlokKinetik topAktif={215} serahPada={serah(13)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 13)} size={88}>Perisai</Kata>
        <Kata at={W(1, 13)} size={88}>itu</Kata>
        <Kata at={W(2, 13)} size={88}>pernah</Kata>
        <Kata at={W(3, 13)} size={88} color={P.aksen}>diuji:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 13)} size={76} font="Jakarta" color={P.sub}>tahun</Kata>
        <Kata at={W(5, 13)} size={76} font="Jakarta" color={P.sub}>dua</Kata>
        <Kata at={W(6, 13)} size={76} font="Jakarta" color={P.sub}>ribu</Kata>
        <Kata at={W(7, 13)} size={76} font="Jakarta" color={P.sub}>dua</Kata>
        <Kata at={W(8, 13)} size={76} font="Jakarta" color={P.sub}>belas,</Kata>
        <Kata at={W(9, 13)} size={110}>perusahaannya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 13)} size={195}>RICH</Kata>
        <Kata at={W(11, 13)} size={195}>GLOBAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 13)} size={205} color={P.neg}>BANGKRUT</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 13)} size={76} font="Jakarta" color={P.sub}>setelah</Kata>
        <Kata at={W(14, 13)} size={76} font="Jakarta" color={P.sub}>kalah</Kata>
        <Kata at={W(15, 13)} size={76} font="Jakarta" color={P.sub}>gugatan</Kata>
        <Kata at={W(16, 13)} size={76} font="Jakarta" color={P.sub}>23,7</Kata>
        <Kata at={W(21, 13)} size={76} font="Jakarta" color={P.sub}>juta</Kata>
        <Kata at={W(22, 13)} size={76} font="Jakarta" color={P.sub}>dolar.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(13)} dur={SERAH_DUR} varian="kanan">
      <IlusK14 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K15 — perusahaan runtuh, orang berdiri =====================
const IlusK15: React.FC = () => {
  const t = useT();
  const runtuh = ramp(t, W(1, 14), 0.9);
  const berdiri = ramp(t, W(3, 14), 0.7);
  return svgWrap(1240, 300, (
    <>
      <g opacity={ramp(t, W(0, 14), 0.4)} transform={`translate(60 ${runtuh * 26}) rotate(${-runtuh * 4} 160 200)`}>
        <rect x={30} y={60} width={260} height={180} rx={10} fill={P.lapis3} stroke={P.garis} strokeWidth={6} />
        <text x={160} y={130} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={37} fill={P.sub}>RICH GLOBAL</text>
        <path d="M70 160 l50 26 -30 30 55 22" fill="none" stroke={P.neg} strokeWidth={6} opacity={runtuh} />
        <path d="M250 70 l-34 44 26 30" fill="none" stroke={P.neg} strokeWidth={6} opacity={runtuh} />
      </g>
      <g opacity={berdiri}>
        {/* dinding perisai bata */}
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            {[0, 1].map((c) => (
              <rect
                key={c} x={430 + c * 92 + (r % 2) * 46} y={70 + r * 46} width={86} height={40}
                rx={6} fill={P.lapis2} stroke={P.garis} strokeWidth={4}
                opacity={ramp(t, W(7, 14) + r * 0.12 + c * 0.06, 0.3)}
              />
            ))}
          </g>
        ))}
        {/* sosok berdiri */}
        <circle cx={790} cy={88} r={30} fill={P.teks} />
        <path d="M790 122 v78 M790 145 l-38 26 M790 145 l38 26 M790 200 l-30 62 M790 200 l30 62" stroke={P.teks} strokeWidth={13} strokeLinecap="round" fill="none" />
      </g>
    </>
  ));
};
const K15: React.FC = () => (
  <ZoomBagian dari={KAL[14].start} akhir={AKHIR(14)} serahPada={serah(14)}>
    <BlokKinetik topAktif={270} serahPada={serah(14)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 14)} size={110}>Yang</Kata>
        <Kata at={W(1, 14)} size={150} color={P.neg}>bangkrut</Kata>
        <Kata at={W(2, 14)} size={110}>perusahaannya.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 14)} size={218}>ORANGNYA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 14)} size={140}>TETAP</Kata>
        <Kata at={W(5, 14)} size={140} mode="riseBlur">BERDIRI,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 14)} size={72} font="Jakarta" color={P.sub}>karena</Kata>
        <Kata at={W(7, 14)} size={72} font="Jakarta" color={P.sub}>risikonya</Kata>
        <Kata at={W(8, 14)} size={72} font="Jakarta" color={P.sub}>diparkir</Kata>
        <Kata at={W(9, 14)} size={72} font="Jakarta" color={P.sub}>di</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 14)} size={160}>BADAN</Kata>
        <Kata at={W(11, 14)} size={160} mode="wipe">HUKUM.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(14)} dur={SERAH_DUR} varian="turun">
      <IlusK15 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K16/K17 — mesin utuh vs mesin kosong =====================
const BarisMesin: React.FC<{ rusak?: boolean }> = ({ rusak = false }) => {
  const t = useT();
  const s = rusak ? 16 : 15;
  const frasa = rusak
    ? [W(3, 16), W(5, 16), W(6, 16)]
    : [W(6, 15), W(8, 15), W(11, 15)];
  const ikon = [
    <g key="a">
      <path d="M0 52 V18 l22 -14 22 14 v34 Z" fill={P.lapis1} stroke={P.teks} strokeWidth={5} strokeLinejoin="round" />
      <rect x={15} y={28} width={14} height={24} fill={P.aksenWadah} stroke={P.teks} strokeWidth={3} />
    </g>,
    <g key="b">
      <circle cx={10} cy={26} r={15} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={4} />
      <path d="M32 26 h34 M58 16 l12 10 -12 10" fill="none" stroke={P.aksen} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={82} cy={26} r={15} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={4} />
    </g>,
    <g key="c">
      <path d="M22 2 l26 10 v18 c0 16 -11 26 -26 32 c-15 -6 -26 -16 -26 -32 v-18 Z" fill={P.lapis1} stroke={P.teks} strokeWidth={5} strokeLinejoin="round" />
    </g>,
  ];
  return svgWrap(1250, 300, (
    <>
      {[0, 1, 2].map((r) => {
        const muncul = ramp(t, frasa[r], 0.45);
        const tanda = ramp(t, frasa[r] + 0.35, 0.3);
        return (
          <g key={r} opacity={muncul} transform={`translate(120 ${18 + r * 96})`}>
            <g transform="translate(0 0) scale(1.05)" opacity={rusak ? 0.55 : 1}>{ikon[r]}</g>
            {rusak && (
              <path d="M6 6 l70 48" stroke={P.neg} strokeWidth={5} opacity={tanda} strokeLinecap="round" />
            )}
            <line x1={150} y1={28} x2={560} y2={28} stroke={rusak ? P.garisRedup : P.garis} strokeWidth={5} strokeDasharray={rusak ? '4 12' : 'none'} strokeLinecap="round" />
            {rusak ? (
              <path d="M640 8 l40 40 M680 8 l-40 40" stroke={P.neg} strokeWidth={10} strokeLinecap="round" opacity={tanda} />
            ) : (
              <path d="M632 30 l16 18 30 -38" fill="none" stroke={P.pos} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tanda} />
            )}
          </g>
        );
      })}
    </>
  ), 90, 900);
};
const K16: React.FC = () => (
  <ZoomBagian dari={KAL[15].start} akhir={AKHIR(15)} serahPada={serah(15)}>
    <BlokKinetik topAktif={300} serahPada={serah(15)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 15)} size={96}>Jadi</Kata>
        <Kata at={W(1, 15)} size={96}>dia</Kata>
        <Kata at={W(2, 15)} size={165} color={P.pos}>JENIUS?</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 15)} size={80}>Untuk</Kata>
        <Kata at={W(4, 15)} size={80}>posisinya,</Kata>
        <Kata at={W(5, 15)} size={80} color={P.pos}>ya:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 15)} size={100}>ASET</Kata>
        <Kata at={W(7, 15)} size={100}>MENGHASILKAN,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 15)} size={96}>ARUS</Kata>
        <Kata at={W(9, 15)} size={96}>KAS</Kata>
        <Kata at={W(10, 15)} size={96}>MENANGGUNG,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 15)} size={118}>RISIKO</Kata>
        <Kata at={W(12, 15)} size={118}>TERKURUNG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 15)} size={76} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(14, 15)} size={76} font="Jakarta" color={P.sub}>perusahaan.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(15)} dur={SERAH_DUR} varian="kiri">
      <BarisMesin />
    </KeluarSerah>
  </ZoomBagian>
);
const K17: React.FC = () => (
  <ZoomBagian dari={KAL[16].start} akhir={AKHIR(16)} serahPada={serah(16)}>
    <BlokKinetik topAktif={330} serahPada={serah(16)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 16)} size={96}>Apakah</Kata>
        <Kata at={W(1, 16)} size={96}>nasihatnya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 16)} size={148} color={P.neg}>MENYESATKAN?</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 16)} size={96}>Ditiru</Kata>
        <Kata at={W(4, 16)} size={96}>mentah-mentah</Kata>
        <Kata at={W(5, 16)} size={66} font="Playfair" italic color={P.aksen}>tanpa</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 16)} size={205}>MESIN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 16)} size={96}>itu,</Kata>
        <Kata at={W(8, 16)} size={96} color={P.neg}>ya</Kata>
        <Kata at={W(9, 16)} size={96} color={P.neg}>juga.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(16)} dur={SERAH_DUR} varian="naik">
      <BarisMesin rusak />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K18 — leverage =====================
const IlusK18: React.FC = () => {
  const t = useT();
  const angkat = ramp(t, W(4, 17), 1.1);
  const panah = ramp(t, W(6, 17), 0.7);
  const miring = -7 * angkat;
  return svgWrap(1120, 400, (
    <>
      <path d="M450 300 l52 78 h-104 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={6} strokeLinejoin="round" opacity={ramp(t, W(0, 17), 0.5)} />
      <g transform={`rotate(${miring} 450 300)`} opacity={ramp(t, W(0, 17), 0.5)}>
        <rect x={110} y={284} width={680} height={26} rx={12} fill={P.teks} />
        <circle cx={205} cy={248} r={34} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
        <rect x={648} y={168} width={104} height={104} rx={12} fill={P.lapis2} stroke={P.teks} strokeWidth={7} />
        <text x={700} y={238} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={44} fill={P.sub}>HASIL</text>
      </g>
      <g opacity={panah}>
        <path d="M838 150 v-72 M812 108 l26 -34 26 34" fill="none" stroke={P.pos} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M838 190 v72 M812 232 l26 34 26 -34" fill="none" stroke={P.neg} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ));
};
const K18: React.FC = () => (
  <ZoomBagian dari={KAL[17].start} akhir={AKHIR(17)} serahPada={serah(17)}>
    <BlokKinetik topAktif={380} serahPada={serah(17)} durSerah={SERAH_DUR} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 17)} size={218}>LEVERAGE</Kata>
        <Kata at={W(1, 17)} size={96}>itu</Kata>
        <Kata at={W(2, 17)} size={96}>setia:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 17)} size={96} font="Jakarta" color={P.sub}>ia</Kata>
        <Kata at={W(4, 17)} size={110}>memperbesar</Kata>
        <Kata at={W(5, 17)} size={110}>hasil</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 17)} size={128}>ke</Kata>
        <Kata at={W(7, 17)} size={128}>ARAH</Kata>
        <Kata at={W(8, 17)} size={128}>MANA</Kata>
        <Kata at={W(9, 17)} size={128} mode="riseBlur">PUN.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(17)} dur={SERAH_DUR} varian="dasar">
      <IlusK18 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K19/K20 — cermin kaya / miskin =====================
const IlusKurva: React.FC<{ turun?: boolean }> = ({ turun = false }) => {
  const t = useT();
  const s = turun ? 19 : 18;
  const kurva = ramp(t, W(0, s) + 0.2, 1.6);
  const tumpuk = ramp(t, W(4, s), 1.0);
  const d = turun
    ? 'M110 225 C 300 240, 480 300, 700 360'
    : 'M110 330 C 300 300, 480 190, 700 80';
  return svgWrap(1100, 430, (
    <>
      <line x1={90} y1={380} x2={800} y2={380} stroke={P.garis} strokeWidth={4} opacity={ramp(t, W(0, s), 0.4)} />
      <Gambar d={d} dari={W(0, s) + 0.2} dur={1.6} warna={turun ? P.neg : P.pos} lebar={10} />
      {[0, 1, 2].map((i) => {
        const h = turun ? (3 - i) * 30 * tumpuk : (i + 1) * 30 * tumpuk;
        return (
          <g key={i} opacity={tumpuk}>
            <rect x={735 + i * 4} y={378 - h} width={86} height={h} fill={turun ? P.lapis3 : P.aksenWadah} stroke={P.garis} strokeWidth={3} />
            <ellipse cx={737 + i * 4} cy={378 - h} rx={43} ry={11} fill={P.aksen} opacity={0.85} />
          </g>
        );
      })}
      {turun && (
        <g opacity={ramp(t, W(10, s), 0.4)}>
          <text x={120} y={300} fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={32} fill={P.neg} letterSpacing={2}>BUNGA</text>
        </g>
      )}
    </>
  ));
};
const PenghitungBunga: React.FC = () => {
  const t = useT();
  const m = ramp(t, W(10, 19), 0.35);
  return (
    <div style={{ position: 'absolute', left: 200, top: 1378, opacity: m }}>
      <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 84, color: P.neg }}>
        +
        <PenghitungAngka
          mulai={W(10, 19)} to={12} durasi={AKHIR(19) - W(10, 19) - 0.2} size={84} color={P.neg}
          format={(v) => fmtID(v)}
        />
        %
      </span>
    </div>
  );
};
const K19: React.FC = () => (
  <ZoomBagian dari={KAL[18].start} akhir={AKHIR(18)} serahPada={serah(18)}>
    <BlokKinetik topAktif={400} serahPada={serah(18)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 18)} size={96}>Kalau</Kata>
        <Kata at={W(1, 18)} size={96}>asetmu</Kata>
        <Kata at={W(2, 18)} size={96}>mengalahkan</Kata>
        <Kata at={W(3, 18)} size={96}>bunga,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 18)} size={110}>utang</Kata>
        <Kata at={W(5, 18)} size={110}>membuatmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 18)} size={288} color={P.pos}>KAYA</Kata>
        <Kata at={W(7, 18)} size={110}>lebih</Kata>
        <Kata at={W(8, 18)} size={110} mode="riseBlur">cepat.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(18)} dur={SERAH_DUR} varian="kanan">
      <IlusKurva />
    </KeluarSerah>
  </ZoomBagian>
);
const K20: React.FC = () => (
  <ZoomBagian dari={KAL[19].start} akhir={AKHIR(19)} serahPada={serah(19)}>
    <BlokKinetik topAktif={330} serahPada={serah(19)} durSerah={SERAH_DUR} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 19)} size={110}>Kalau</Kata>
        <Kata at={W(1, 19)} size={110} color={P.neg}>tidak,</Kata>
        <Kata at={W(2, 19)} size={96}>utang</Kata>
        <Kata at={W(3, 19)} size={96}>yang</Kata>
        <Kata at={W(4, 19)} size={96}>sama</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 19)} size={110}>membuatmu</Kata>
        <Kata at={W(6, 19)} size={232} color={P.neg}>MISKIN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 19)} size={96}>lebih</Kata>
        <Kata at={W(8, 19)} size={96}>cepat,</Kata>
        <Kata at={W(9, 19)} size={66} font="Playfair" italic color={P.aksen}>dan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 19)} size={88} font="Jakarta" color={P.sub}>bunganya</Kata>
        <Kata at={W(11, 19)} size={88} font="Jakarta" color={P.sub}>tidak</Kata>
        <Kata at={W(12, 19)} size={88} font="Jakarta" color={P.sub}>peduli</Kata>
        <Kata at={W(13, 19)} size={88} font="Jakarta" color={P.sub}>pada</Kata>
        <Kata at={W(14, 19)} size={88} font="Jakarta" color={P.sub}>ceritamu.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(19)} dur={SERAH_DUR} varian="hilang">
      <IlusKurva turun />
      <PenghitungBunga />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K21 — kalimat kunci =====================
const IlusK21: React.FC = () => {
  const t = useT();
  const kiri = ramp(t, W(0, 20), 0.8);
  const kanan = ramp(t, W(8, 20), 0.8);
  const roda = ramp(t, W(10, 20), 0.6);
  const gigi = (cx: number, cy: number, r: number, op: number, putar: number) => (
    <g opacity={op} transform={`rotate(${putar} ${cx} ${cy})`}>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <rect
            key={i} x={cx - 7} y={cy - r - 10} width={14} height={20} rx={4} fill={P.aksen}
            transform={`rotate(${(a * 180) / Math.PI} ${cx} ${cy})`}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
      <circle cx={cx} cy={cy} r={r * 0.35} fill={P.aksen} />
    </g>
  );
  return svgWrap(1390, 320, (
    <>
      {/* panel kiri: utang + mesin utuh */}
      <g opacity={kiri}>
        <rect x={70} y={30} width={330} height={250} rx={16} fill={P.lapis1} stroke={P.garis} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={105} y={205 - i * 34} width={105} height={28} rx={7} fill={P.lapis4} stroke={P.garis} strokeWidth={3} />
        ))}
        {gigi(305, 130, 44, roda, (t - W(10, 20)) * 40)}
        {gigi(245, 205, 30, roda, -(t - W(10, 20)) * 55)}
        <path d="M330 235 l14 16 26 -30" fill="none" stroke={P.pos} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={roda} />
      </g>
      {/* panel kanan: utang yang sama, mesin kosong */}
      <g opacity={kanan}>
        <rect x={500} y={30} width={330} height={250} rx={16} fill={P.lapis1} stroke={P.garis} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={535} y={205 - i * 34} width={105} height={28} rx={7} fill={P.lapis4} stroke={P.garis} strokeWidth={3} />
        ))}
        <circle cx={720} cy={140} r={58} fill="none" stroke={P.garis} strokeWidth={6} strokeDasharray="10 12" />
        <path d="M678 98 l84 84 M762 98 l-84 84" stroke={P.neg} strokeWidth={9} strokeLinecap="round" opacity={ramp(t, W(10, 20) + 0.3, 0.35)} />
      </g>
    </>
  ));
};
const K21: React.FC = () => (
  <ZoomBagian dari={KAL[20].start} akhir={AKHIR(20)} serahPada={serah(20)}>
    <BlokKinetik topAktif={240} serahPada={serah(20)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 20)} size={110}>Yang</Kata>
        <Kata at={W(1, 20)} size={110} color={P.neg}>berbahaya</Kata>
        <Kata at={W(2, 20)} size={110}>bukan</Kata>
        <Kata at={W(3, 20)} size={110}>utangnya,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 20)} size={66} font="Playfair" italic color={P.aksen}>tapi</Kata>
        <Kata at={W(5, 20)} size={150}>meniru</Kata>
        <Kata at={W(6, 20)} size={150}>utang</Kata>
        <Kata at={W(7, 20)} size={110}>seseorang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 20)} size={96}>tanpa</Kata>
        <Kata at={W(9, 20)} size={96}>meniru</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 20)} size={262} color={P.aksen}>MESIN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 20)} size={96} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(12, 20)} size={110}>membayar</Kata>
        <Kata at={W(13, 20)} size={110}>utang</Kata>
        <Kata at={W(14, 20)} size={110}>itu.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(20)} dur={SERAH_DUR} varian="turun">
      <IlusK21 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K22 — CTA =====================
const IlusK22: React.FC = () => {
  const t = useT();
  const tanda = ramp(t, W(0, 21), 0.7);
  const koin = ramp(t, W(10, 21), 0.5);
  return svgWrap(950, 330, (
    <>
      <g opacity={tanda} transform={`translate(735 15) rotate(${-5 * tanda} 60 130)`}>
        <path d="M15 10 h105 v250 l-52 -44 -53 44 Z" fill={P.aksen} stroke={P.teks} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <circle
        cx={795} cy={-30 + koin * 40} r={24} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6}
        opacity={ramp(t, W(0, 21) + 0.4, 0.4)}
      />
    </>
  ), 90, 900);
};
const K22: React.FC = () => (
  <ZoomBagian dari={KAL[21].start} akhir={AKHIR(21)}>
    <BlokKinetik topAktif={250}>
      <Baris>
        <Kata at={W(0, 21)} size={170}>Simpan</Kata>
        <Kata at={W(1, 21)} size={110}>video</Kata>
        <Kata at={W(2, 21)} size={110}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 21)} size={76} font="Jakarta" color={P.sub}>sebelum</Kata>
        <Kata at={W(4, 21)} size={76} font="Jakarta" color={P.sub}>tergoda</Kata>
        <Kata at={W(5, 21)} size={76} font="Jakarta" color={P.sub}>berutang</Kata>
        <Kata at={W(6, 21)} size={76} font="Jakarta" color={P.sub}>demi</Kata>
        <Kata at={W(7, 21)} size={76} font="Jakarta" color={P.sub}>terlihat</Kata>
        <Kata at={W(8, 21)} size={76} font="Jakarta" color={P.sub}>kaya,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 21)} size={88}>dan</Kata>
        <Kata at={W(10, 21)} size={88}>ikuti</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 21)} size={165} mode="wipe">WEALTHNEST</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 21)} size={165} mode="wipe">IDN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 21)} size={72} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(14, 21)} size={72} font="Jakarta" color={P.sub}>psikologi</Kata>
        <Kata at={W(15, 21)} size={72} font="Jakarta" color={P.sub}>uang</Kata>
        <Kata at={W(16, 21)} size={72} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(17, 21)} size={72} font="Jakarta" color={P.sub}>jujur,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(18, 21)} size={76} font="Playfair" italic color={P.aksen}>tanpa</Kata>
        <Kata at={W(19, 21)} size={76} font="Playfair" italic color={P.aksen}>janji</Kata>
        <Kata at={W(20, 21)} size={76} font="Playfair" italic color={P.aksen}>manis.</Kata>
      </Baris>
    </BlokKinetik>
    <IlusK22 />
  </ZoomBagian>
);

// ============================ SFX ============================
type Isyarat = { at: number; berkas: string; vol?: number };
const CUES: Isyarat[] = [
  // kait & penghitung K1
  { at: W(11, 0), berkas: 'pop.wav', vol: 0.9 },
  { at: W(9, 0), berkas: 'tik-koin.wav', vol: 0.8 },
  { at: AKHIR(0) - 0.12, berkas: 'ding.wav', vol: 0.7 },
  // K2 bank & dokumen
  { at: W(8, 1), berkas: 'pop.wav', vol: 0.9 },
  { at: W(7, 1), berkas: 'whoosh.wav', vol: 0.6 },
  { at: W(10, 1), berkas: 'klik.wav', vol: 0.7 },
  // K3 timbangan
  { at: W(0, 2), berkas: 'pop.wav', vol: 0.85 },
  { at: W(2, 2), berkas: 'pop.wav', vol: 0.9 },
  { at: W(3, 2), berkas: 'klik.wav', vol: 0.6 },
  // K4 buku & foto
  { at: W(2, 3), berkas: 'geser-kertas.wav', vol: 0.6 },
  { at: W(11, 3), berkas: 'klik.wav', vol: 0.7 },
  // K5 coretan
  { at: W(4, 4) + 0.25, berkas: 'whoosh.wav', vol: 0.55 },
  { at: W(7, 4) + 0.2, berkas: 'whoosh.wav', vol: 0.55 },
  { at: W(7, 4), berkas: 'pop.wav', vol: 0.85 },
  // K6 gedung & penghitung
  { at: W(4, 5), berkas: 'tik-koin.wav', vol: 0.75 },
  { at: W(8, 5) + 0.3, berkas: 'ding.wav', vol: 0.65 },
  { at: W(8, 5), berkas: 'pop.wav', vol: 0.85 },
  // K7 kotak perusahaan & aliran koin
  { at: W(3, 6), berkas: 'klik.wav', vol: 0.65 },
  { at: W(3, 6) + 0.4, berkas: 'klik.wav', vol: 0.65 },
  { at: W(7, 6), berkas: 'koin.wav', vol: 0.7 },
  { at: W(9, 6), berkas: 'pop.wav', vol: 0.85 },
  // K8 dua jalur
  { at: W(3, 7), berkas: 'pop.wav', vol: 0.85 },
  { at: W(6, 7) + 0.3, berkas: 'naik.wav', vol: 0.6 },
  { at: W(9, 7) - 0.1, berkas: 'klik.wav', vol: 0.6 },
  // K9 kurva ekuitas & keran
  { at: W(4, 8), berkas: 'naik.wav', vol: 0.65 },
  { at: W(8, 8) + 0.25, berkas: 'koin.wav', vol: 0.7 },
  { at: W(10, 8), berkas: 'klik.wav', vol: 0.6 },
  { at: W(11, 8), berkas: 'pop.wav', vol: 0.85 },
  // K10 tanda tanya
  { at: W(2, 9), berkas: 'pop.wav', vol: 0.9 },
  { at: W(2, 9) + 0.3, berkas: 'whoosh-bulu.wav', vol: 0.5 },
  // K11 diagram cabang
  { at: W(10, 10), berkas: 'geser-kertas.wav', vol: 0.55 },
  { at: W(13, 10), berkas: 'klik.wav', vol: 0.65 },
  // K12 diagram terpadu
  { at: W(0, 11), berkas: 'naik.wav', vol: 0.55 },
  { at: W(8, 11), berkas: 'pop.wav', vol: 0.85 },
  // K13 megafon & peringatan
  { at: W(2, 12), berkas: 'lonceng.wav', vol: 0.55 },
  { at: W(3, 12), berkas: 'pop.wav', vol: 0.85 },
  { at: W(9, 12), berkas: 'klik.wav', vol: 0.65 },
  // K14 pengadilan & kolom retak
  { at: W(12, 13), berkas: 'turun.wav', vol: 0.7 },
  { at: W(12, 13), berkas: 'pop.wav', vol: 0.9 },
  { at: W(15, 13), berkas: 'tik-koin.wav', vol: 0.6 },
  // K15 runtuh vs berdiri
  { at: W(1, 14), berkas: 'turun.wav', vol: 0.6 },
  { at: W(3, 14), berkas: 'pop.wav', vol: 0.85 },
  { at: W(7, 14), berkas: 'klik.wav', vol: 0.55 },
  // K16 centang mesin
  { at: W(2, 15), berkas: 'pop.wav', vol: 0.9 },
  { at: W(6, 15) + 0.35, berkas: 'klik.wav', vol: 0.65 },
  { at: W(8, 15) + 0.35, berkas: 'klik.wav', vol: 0.65 },
  { at: W(11, 15) + 0.35, berkas: 'klik.wav', vol: 0.65 },
  // K17 silang mesin
  { at: W(2, 16), berkas: 'pop.wav', vol: 0.9 },
  { at: W(6, 16), berkas: 'klik.wav', vol: 0.6 },
  // K18 tuas
  { at: W(0, 17), berkas: 'pop.wav', vol: 0.9 },
  { at: W(4, 17), berkas: 'naik.wav', vol: 0.6 },
  // K19/K20 cermin kurva
  { at: W(0, 18), berkas: 'naik.wav', vol: 0.6 },
  { at: W(6, 18), berkas: 'pop.wav', vol: 0.9 },
  { at: W(0, 19), berkas: 'turun.wav', vol: 0.6 },
  { at: W(6, 19), berkas: 'pop.wav', vol: 0.9 },
  { at: W(10, 19), berkas: 'tik-koin.wav', vol: 0.7 },
  // K21 mesin & hantu mesin
  { at: W(10, 20), berkas: 'pop.wav', vol: 0.95 },
  { at: W(10, 20), berkas: 'koin.wav', vol: 0.6 },
  { at: W(10, 20) + 0.3, berkas: 'klik.wav', vol: 0.6 },
  // K22 CTA
  { at: W(0, 21), berkas: 'klik.wav', vol: 0.7 },
  { at: W(11, 21), berkas: 'whoosh.wav', vol: 0.55 },
  { at: W(10, 21) + 0.1, berkas: 'koin.wav', vol: 0.55 },
];
// Suara kertas lembut di setiap serah-terima bagian.
for (let sIdx = 0; sIdx < 21; sIdx++) {
  CUES.push({ at: serah(sIdx) + 0.08, berkas: 'geser-kertas.wav', vol: 0.4 });
}

// ============================ komposisi ============================
export const VideoKiyosaki: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const t = useT();
  const bedVol = interpolate(
    t,
    [0, 0.8, DURASI_KIYOSAKI - 1.2, DURASI_KIYOSAKI - 0.15],
    [0, 0.15, 0.15, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  return (
    <AbsoluteFill>
      <FontStyles />
      <Latar />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 />
      <K9 /><K10 /><K11 /><K12 /><K13 /><K14 /><K15 /><K16 />
      <K17 /><K18 /><K19 /><K20 /><K21 /><K22 />
      <BrandingAtas mode="terang" />
      <BatangProgres selesaiPada={DURASI_KIYOSAKI} />
      <Audio src={staticFile('sfx/musik-latar.wav')} volume={bedVol} loop />
      <Audio src={staticFile('narasi-kiyosaki.wav')} volume={1} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.at} src={`sfx/${c.berkas}`} volume={c.vol ?? 0.8} />
      ))}
    </AbsoluteFill>
  );
};
