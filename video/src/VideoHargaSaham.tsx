// Video #10 — "SIAPA YANG MENENTUKAN HARGA SAHAM NAIK ATAU TURUN?"
// (Format 2 Kinetik). Produksi Format 2 penuh di standar kinetik terukur
// terkunci (BRAND.md (f)–(n); perakitan KIT.md §6c): disiplin frame per
// bagian + serah-terima, tangga tipe terukur, ilustrasi terprogram kaya
// yang membangun diri per ketukan kalimat, zoom sinematik terukur
// (ZoomBagian), lapisan audio PENUH (bed musik-latar ±0,15 + SFX setiap
// gerak). Sistem visual utama: TANGGA ORDER BOOK dua sisi (antre beli
// hijau / antre jual merah) yang lahir di K5 dan kembali sebagai bahasa
// visual K6, K7, K9, K11, K12, K13, K20.
// Props: src/propsHargaSaham.json dari timing-harga-saham.json (VO Orus,
// QC tempo diukur; jeda batas segmen + dramatis pra-CTA terpasang).
// Peta rotasi keluar (19 batas, enam jurus, tak ada dua berurutan sama):
//   K1 susutNaik, K2 geserKiri, K3 susutJatuh, K4 geserKanan,
//   K5 susutDasar, K6 susutHilang, K7 susutNaik, K8 geserKanan,
//   K9 susutJatuh, K10 geserKiri, K11 susutDasar, K12 susutHilang,
//   K13 geserKiri, K14 susutNaik, K15 geserKanan, K16 susutHilang,
//   K17 susutJatuh, K18 geserKiri, K19 susutDasar. K20 bertahan.
import React from 'react';
import {
  AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame,
} from 'remotion';
import propsData from './propsHargaSaham.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokKinetik, BrandingAtas, FPS, Kata, KeluarSerah,
  PenghitungAngka, S, Sfx, fmtID, palet, ramp, useT,
} from './kit';

type KataT = { text: string; start: number; end: number };
type Kal = { text: string; start: number; end: number; words: KataT[] };
const KAL = (propsData as unknown as { duration: number; sentences: Kal[] }).sentences;
export const DURASI_HARGA = (propsData as unknown as { duration: number }).duration;
export const HARGA_FRAMES = S(DURASI_HARGA + 0.5);
const W = (i: number, s: number) => KAL[s].words[i].start;
const WE = (i: number, s: number) => KAL[s].words[i].end;
const AKHIR = (s: number) => KAL[s].end;

const P = palet('terang');
const SERAH_DUR = 0.85;
/** Waktu mulai serah-terima bagian s (akhir kalimat + jeda hening singkat). */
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

/** Zoom sinematik terukur (klausul (j)): push-in satu arah selama bagian
 * aktif, pull-out lembut pada jendela serah-terima. */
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

/** Jalur SVG yang menggambar dirinya. */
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

/** Figur orang antre sederhana (kepala + badan) untuk bahasa antrean. */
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

/**
 * TANGGA ORDER BOOK — sistem visual utama video ini. Tabel kedalaman dua
 * sisi: antre jual (merah, batang ke kanan) di atas, pita harga terakhir di
 * tengah, antre beli (hijau, batang ke kiri) di bawah. Setiap baris
 * menggambar diri pada isyaratnya (LARANGAN VISIBILITAS PREMATUR: tidak
 * ada baris/perancah yang tampil sebelum gilirannya). Harga adalah figur
 * diagram mekanika (bukan data emiten): jenjang 5 poin dari harga acuan.
 */
const POLA_QTY = [0.5, 0.78, 0.62, 0.95, 0.55, 0.85, 0.68, 0.42];
const Buku: React.FC<{
  nJual: number; nBeli: number;
  tJual: number; tBeli: number; jedaBaris?: number;
  harga?: number; hargaNilai?: number;
  padat?: boolean;
  sorotBeliPada?: number; sorotJualPada?: number;
  labelSisi?: boolean;
}> = ({
  nJual, nBeli, tJual, tBeli, jedaBaris = 0.16, harga = 1000, hargaNilai,
  padat = false, sorotBeliPada, sorotJualPada, labelSisi = false,
}) => {
  const t = useT();
  const pitch = padat ? 38 : 52;
  const rowH = padat ? 30 : 42;
  const fontHarga = padat ? 26 : 32;
  const yJual = (j: number) => 4 + j * pitch;
  const yPita = 4 + nJual * pitch + 4;
  const yBeli = (i: number) => yPita + (padat ? 44 : 56) + i * pitch;
  const redupJual = sorotBeliPada !== undefined ? 1 - 0.55 * ramp(t, sorotBeliPada, 0.35) : 1;
  const redupBeli = sorotJualPada !== undefined ? 1 - 0.55 * ramp(t, sorotJualPada, 0.35) : 1;
  const nilai = hargaNilai !== undefined ? Math.round(hargaNilai) : harga;
  return (
    <>
      {Array.from({ length: nJual }).map((_, j) => {
        const pada = tJual + j * jedaBaris;
        const m = ramp(t, pada, 0.32);
        if (m <= 0) return null;
        const hargaBaris = nilai + (nJual - j) * 5;
        return (
          <g key={`j${j}`} opacity={m * redupJual}>
            <rect
              x={478} y={yJual(j)} width={330 * POLA_QTY[j % POLA_QTY.length] * m}
              height={rowH} rx={7} fill={P.neg} opacity={0.82}
            />
            <text
              x={450} y={yJual(j) + rowH / 2 + fontHarga * 0.36} textAnchor="middle"
              fontFamily="Anton, sans-serif" fontSize={fontHarga} fill={P.neg}
            >
              {fmtID(hargaBaris)}
            </text>
          </g>
        );
      })}
      {(() => {
        const m = ramp(t, Math.min(tJual, tBeli), 0.3);
        if (m <= 0) return null;
        return (
          <g opacity={m}>
            <rect x={150} y={yPita} width={600} height={padat ? 38 : 48} rx={10} fill={P.aksenWadah} />
            <text
              x={450} y={yPita + (padat ? 38 : 48) / 2 + 15} textAnchor="middle"
              fontFamily="Anton, sans-serif" fontSize={padat ? 30 : 38} fill={P.aksenWadahTeks}
            >
              {fmtID(nilai)}
            </text>
          </g>
        );
      })()}
      {Array.from({ length: nBeli }).map((_, i) => {
        const pada = tBeli + i * jedaBaris;
        const m = ramp(t, pada, 0.32);
        if (m <= 0) return null;
        const hargaBaris = nilai - (i + 1) * 5;
        return (
          <g key={`b${i}`} opacity={m * redupBeli}>
            <rect
              x={422 - 330 * POLA_QTY[(i + 3) % POLA_QTY.length] * m} y={yBeli(i)}
              width={330 * POLA_QTY[(i + 3) % POLA_QTY.length] * m}
              height={rowH} rx={7} fill={P.pos} opacity={0.85}
            />
            <text
              x={450} y={yBeli(i) + rowH / 2 + fontHarga * 0.36} textAnchor="middle"
              fontFamily="Anton, sans-serif" fontSize={fontHarga} fill={P.pos}
            >
              {fmtID(hargaBaris)}
            </text>
          </g>
        );
      })}
      {labelSisi && (
        <>
          <text
            x={478} y={-14} fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={24}
            fill={P.neg} opacity={ramp(t, tJual, 0.3)} letterSpacing={2}
          >
            ANTRE JUAL
          </text>
          <text
            x={422} y={-14} textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight={800}
            fontSize={24} fill={P.pos} opacity={ramp(t, tBeli, 0.3)} letterSpacing={2}
          >
            ANTRE BELI
          </text>
        </>
      )}
    </>
  );
};
const tinggiBuku = (nJual: number, nBeli: number, padat = false) =>
  4 + nJual * (padat ? 38 : 52) + 4 + (padat ? 44 : 56) + nBeli * (padat ? 38 : 52) + 10;

/** Kata dengan coretan yang menggambar dirinya (untuk "langsung." K8). */
const KataCoret: React.FC<{ at: number; size: number; children: React.ReactNode }> =
  ({ at, size, children }) => {
    const t = useT();
    const m = ramp(t, at + 0.3, 0.3);
    return (
      <span style={{ position: 'relative', display: 'inline-block' }}>
        <Kata at={at} size={size} color={P.neg}>{children}</Kata>
        <span
          style={{
            position: 'absolute', left: -6, right: -6, top: '52%', height: Math.max(6, size * 0.07),
            background: P.neg, borderRadius: 6, transform: `scaleX(${m})`,
            transformOrigin: '0 50%', opacity: m,
          }}
        />
      </span>
    );
  };

// ===================== K1 — tidak ada satu orang pun =====================
const IlusK1: React.FC = () => {
  const t = useT();
  // Grafik garis menggambar diri (harga bergerak sendiri), tiga siluet
  // "kandidat penentu" muncul lalu dicoret: tidak ada orangnya.
  return svgWrap(1130, 400, (
    <>
      <Gambar
        d="M40 300 C 160 290, 220 180, 330 200 S 520 90, 640 130 S 820 60, 870 90"
        dari={W(8, 0)} dur={1.5} warna={P.aksen} lebar={8}
      />
      {[210, 450, 690].map((x, i) => (
        <Orang key={i} x={x} y={150} warna={P.lapis4} pada={W(2, 0) + i * 0.35} skala={1.5} />
      ))}
      <Gambar d="M150 60 L750 260" dari={W(7, 0) + 0.15} dur={0.45} warna={P.neg} lebar={13} />
      <Gambar d="M750 60 L150 260" dari={W(7, 0) + 0.35} dur={0.45} warna={P.neg} lebar={13} />
    </>
  ));
};
const K1: React.FC = () => (
  <ZoomBagian dari={KAL[0].start} akhir={AKHIR(0)} serahPada={serah(0)}>
    <BlokKinetik topAktif={215} serahPada={serah(0)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 0)} size={64} font="Playfair" italic color={P.aksen}>Tidak</Kata>
        <Kata at={W(1, 0)} size={64} font="Playfair" italic color={P.aksen}>ada</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 0)} size={128}>SATU</Kata>
        <Kata at={W(3, 0)} size={128}>ORANG</Kata>
        <Kata at={W(4, 0)} size={128}>PUN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 0)} size={56} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(6, 0)} size={84}>pekerjaannya</Kata>
        <Kata at={W(7, 0)} size={84} mode="wipe">menentukan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 0)} size={150}>HARGA</Kata>
        <Kata at={W(9, 0)} size={150}>SAHAM</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 0)} size={118} color={P.pos}>naik</Kata>
        <Kata at={W(11, 0)} size={58} font="Playfair" italic color={P.aksen}>atau</Kata>
        <Kata at={W(12, 0)} size={118} color={P.neg}>turun.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(0)} dur={SERAH_DUR} varian="naik">
      <IlusK1 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K2 — bukan tiga kandidat =====================
const IlusK2: React.FC = () => {
  const t = useT();
  const kartu = (x: number, pada: number, isi: React.ReactNode) => {
    const m = ramp(t, pada, 0.4);
    if (m <= 0) return null;
    return (
      <g opacity={m} transform={`translate(${x} ${120 + (1 - m) * 30})`}>
        <rect x={-105} y={-105} width={210} height={230} rx={18} fill={P.lapis1} stroke={P.garis} strokeWidth={4} />
        {isi}
      </g>
    );
  };
  const silang = (x: number, pada: number) => (
    <>
      <Gambar d={`M${x - 88} 35 L${x + 88} 235`} dari={pada} dur={0.3} warna={P.neg} lebar={13} />
      <Gambar d={`M${x + 88} 35 L${x - 88} 235`} dari={pada + 0.18} dur={0.3} warna={P.neg} lebar={13} />
    </>
  );
  return svgWrap(1170, 400, (
    <>
      {kartu(150, W(1, 1), (
        <>
          <path d="M-60 30 L0 -38 L60 30 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={5} strokeLinejoin="round" />
          <line x1={-42} y1={48} x2={-42} y2={92} stroke={P.teks} strokeWidth={8} strokeLinecap="round" />
          <line x1={0} y1={48} x2={0} y2={92} stroke={P.teks} strokeWidth={8} strokeLinecap="round" />
          <line x1={42} y1={48} x2={42} y2={92} stroke={P.teks} strokeWidth={8} strokeLinecap="round" />
        </>
      ))}
      {kartu(450, W(4, 1), (
        <>
          <circle cx={0} cy={-30} r={26} fill={P.lapis4} stroke={P.teks} strokeWidth={5} />
          <path d="M-38 88 v-40 a38 30 0 0 1 76 0 v40 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={5} />
          <path d="M-7 22 L0 44 L7 22 L0 14 Z" fill={P.neg} />
        </>
      ))}
      {kartu(750, W(7, 1), (
        <>
          <circle cx={0} cy={10} r={58} fill={P.aksenWadah} stroke={P.teks} strokeWidth={6} />
          <circle cx={0} cy={10} r={34} fill={P.neg} opacity={0.85} />
        </>
      ))}
      {silang(150, W(2, 1) + 0.35)}
      {silang(450, W(5, 1) + 0.4)}
      {silang(750, W(8, 1) + 0.35)}
    </>
  ));
};
const K2: React.FC = () => (
  <ZoomBagian dari={KAL[1].start} akhir={AKHIR(1)} serahPada={serah(1)}>
    <BlokKinetik topAktif={150} serahPada={serah(1)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 1)} size={60} font="Playfair" italic color={P.aksen}>Bukan</Kata>
        <Kata at={W(1, 1)} size={148}>BURSA</Kata>
        <Kata at={W(2, 1)} size={148}>EFEK,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 1)} size={60} font="Playfair" italic color={P.aksen}>bukan</Kata>
        <Kata at={W(4, 1)} size={148}>DIREKTUR</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 1)} size={84} font="Jakarta" color={P.sub}>perusahaannya,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 1)} size={60} font="Playfair" italic color={P.aksen}>bukan</Kata>
        <Kata at={W(7, 1)} size={126}>TOMBOL</Kata>
        <Kata at={W(8, 1)} size={126}>RAHASIA</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 1)} size={58} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(10, 1)} size={58} font="Jakarta" color={P.sub}>ruangan</Kata>
        <Kata at={W(11, 1)} size={58} font="Jakarta" color={P.sub}>seseorang.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(1)} dur={SERAH_DUR} varian="kiri">
      <IlusK2 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K3 — harga transaksi terakhir =====================
const IlusK3: React.FC = () => {
  const t = useT();
  const layar = ramp(t, W(0, 2) + 0.15, 0.55);
  const centang = ramp(t, WE(9, 2) - 0.1, 0.3);
  return (
    <div
      style={{
        position: 'absolute', left: 240, top: 1130, width: 600, height: 380,
        borderRadius: 26, background: P.kartu, border: `3px solid ${P.garis}`,
        opacity: layar, transform: `translateY(${(1 - layar) * 30}px)`, overflow: 'hidden',
      }}
    >
      <div style={{ padding: '26px 34px' }}>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 25, color: P.sub, letterSpacing: 3 }}>
          TRANSAKSI TERAKHIR
        </div>
        <div style={{ fontFamily: 'Anton, sans-serif', fontSize: 118, color: P.teks, marginTop: 8 }}>
          <PenghitungAngka
            mulai={W(7, 2)} to={1005} durasi={Math.max(0.3, WE(9, 2) - W(7, 2))}
            size={118} color={P.teks} format={(v) => fmtID(v)}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
          <span
            style={{
              display: 'inline-block', width: 30, height: 30, borderRadius: 9,
              border: `5px solid ${P.pos}`, position: 'relative', opacity: centang,
            }}
          >
            <span style={{ position: 'absolute', left: 5, top: -3, fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 24, color: P.pos }}>✓</span>
          </span>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 29, color: P.sub }}>
            baru saja tereksekusi
          </span>
        </div>
        <div style={{ marginTop: 20, borderTop: `3px solid ${P.garisRedup}`, paddingTop: 16, display: 'flex', gap: 14 }}>
          {[0.85, 0.6, 0.72].map((f, i) => (
            <div key={i} style={{ height: 16, width: 130 * f, borderRadius: 8, background: P.lapis3 }} />
          ))}
        </div>
      </div>
    </div>
  );
};
const K3: React.FC = () => (
  <ZoomBagian dari={KAL[2].start} akhir={AKHIR(2)} serahPada={serah(2)}>
    <BlokKinetik topAktif={228} serahPada={serah(2)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 2)} size={150}>Harga</Kata>
        <Kata at={W(1, 2)} size={58} font="Playfair" italic color={P.aksen}>di</Kata>
        <Kata at={W(2, 2)} size={118}>layarmu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 2)} size={56} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(4, 2)} size={56} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(5, 2)} size={56} font="Jakarta" color={P.sub}>satu</Kata>
        <Kata at={W(6, 2)} size={56} font="Jakarta" color={P.sub}>hal:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 2)} size={130}>HARGA</Kata>
        <Kata at={W(8, 2)} size={130}>TRANSAKSI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 2)} size={178} color={P.aksen}>TERAKHIR</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 2)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(11, 2)} size={54} font="Jakarta" color={P.sub}>berhasil</Kata>
        <Kata at={W(12, 2)} size={54} font="Jakarta" color={P.sub}>terjadi.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(2)} dur={SERAH_DUR} varian="turun">
      <IlusK3 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K4 — antre dua sisi =====================
const IlusK4: React.FC = () => {
  const t = useT();
  const garis = ramp(t, W(5, 3), 0.5);
  return svgWrap(1080, 430, (
    <>
      <line x1={450} y1={30} x2={450} y2={400} stroke={P.garis} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" opacity={garis} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Orang key={`b${i}`} x={330 - (i % 2) * 90} y={90 + Math.floor(i / 2) * 130} warna={P.pos} pada={W(2, 3) + i * 0.22} skala={1.45} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Orang key={`j${i}`} x={570 + (i % 2) * 90} y={90 + Math.floor(i / 2) * 130} warna={P.neg} pada={W(4, 3) + i * 0.22} skala={1.45} />
      ))}
    </>
  ));
};
const K4: React.FC = () => (
  <ZoomBagian dari={KAL[3].start} akhir={AKHIR(3)} serahPada={serah(3)}>
    <BlokKinetik topAktif={265} serahPada={serah(3)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 3)} size={60} font="Playfair" italic color={P.aksen}>Setiap</Kata>
        <Kata at={W(1, 3)} size={60} font="Playfair" italic color={P.aksen}>detik,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 3)} size={130} color={P.pos}>PEMBELI</Kata>
        <Kata at={W(3, 3)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(4, 3)} size={130} color={P.neg}>PENJUAL</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 3)} size={152}>MENGANTRE</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 3)} size={56} font="Jakarta" color={P.sub}>dari</Kata>
        <Kata at={W(7, 3)} size={86}>DUA</Kata>
        <Kata at={W(8, 3)} size={86}>SISI</Kata>
        <Kata at={W(9, 3)} size={56} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(10, 3)} size={56} font="Jakarta" color={P.sub}>berlawanan.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(3)} dur={SERAH_DUR} varian="kanan">
      <IlusK4 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K5 — tangga lahir =====================
const IlusK5: React.FC = () => (
  <>
    {svgWrap(1125, tinggiBuku(4, 4, true) + 30, (
      <Buku nJual={4} nBeli={4} tJual={W(8, 4)} tBeli={W(0, 4)} jedaBaris={0.34} padat labelSisi />
    ))}
  </>
);
const K5: React.FC = () => (
  <ZoomBagian dari={KAL[4].start} akhir={AKHIR(4)} serahPada={serah(4)}>
    <BlokKinetik topAktif={140} serahPada={serah(4)} durSerah={SERAH_DUR} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 4)} size={118} color={P.pos}>Pembeli</Kata>
        <Kata at={W(1, 4)} size={82}>menulis</Kata>
        <Kata at={W(2, 4)} size={82}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 4)} size={165} color={P.pos}>TERTINGGI</Kata>
        <Kata at={W(4, 4)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(5, 4)} size={54} font="Jakarta" color={P.sub}>berani</Kata>
        <Kata at={W(6, 4)} size={54} font="Jakarta" color={P.sub}>ia</Kata>
        <Kata at={W(7, 4)} size={54} font="Jakarta" color={P.sub}>bayar;</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 4)} size={118} color={P.neg}>penjual</Kata>
        <Kata at={W(9, 4)} size={82}>menulis</Kata>
        <Kata at={W(10, 4)} size={82}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 4)} size={165} color={P.neg}>TERENDAH</Kata>
        <Kata at={W(12, 4)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(13, 4)} size={54} font="Jakarta" color={P.sub}>berani</Kata>
        <Kata at={W(14, 4)} size={54} font="Jakarta" color={P.sub}>ia</Kata>
        <Kata at={W(15, 4)} size={54} font="Jakarta" color={P.sub}>lepas.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(4)} dur={SERAH_DUR} varian="dasar">
      <IlusK5 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K6 — order book, harga lahir =====================
const IlusK6: React.FC = () => {
  const t = useT();
  const temu = ramp(t, W(8, 5), WE(11, 5) - W(8, 5));
  const kilat = ramp(t, WE(11, 5) - 0.12, 0.25);
  return (
    <>
      {svgWrap(1145, tinggiBuku(3, 3) + 90, (
        <>
          <Buku nJual={3} nBeli={3} tJual={W(0, 5)} tBeli={W(0, 5) + 0.15} jedaBaris={0.14} padat />
          {/* dua figur terdepan berjalan bertemu di tengah */}
          <g transform={`translate(${-120 * temu} 0)`}>
            <Orang x={330} y={330} warna={P.pos} pada={W(8, 5)} skala={1.5} />
          </g>
          <g transform={`translate(${120 * temu} 0)`}>
            <Orang x={570} y={330} warna={P.neg} pada={W(8, 5)} skala={1.5} />
          </g>
          <g opacity={kilat} transform={`translate(450 330) scale(${0.5 + 0.5 * kilat})`}>
            <path d="M0 -52 L13 -14 L52 -14 L21 9 L33 46 L0 22 L-33 46 L-21 9 L-52 -14 L-13 -14 Z" fill={P.aksen} stroke={P.teks} strokeWidth={3} strokeLinejoin="round" />
          </g>
        </>
      ))}
    </>
  );
};
const K6: React.FC = () => (
  <ZoomBagian dari={KAL[5].start} akhir={AKHIR(5)} serahPada={serah(5)}>
    <BlokKinetik topAktif={185} serahPada={serah(5)} durSerah={SERAH_DUR} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 5)} size={58} font="Jakarta" color={P.sub}>Antrean</Kata>
        <Kata at={W(1, 5)} size={58} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(2, 5)} size={58} font="Jakarta" color={P.sub}>namanya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 5)} size={185}>ORDER</Kata>
        <Kata at={W(4, 5)} size={185} mode="wipe">BOOK.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 5)} size={118}>Harga</Kata>
        <Kata at={W(6, 5)} size={148} color={P.aksen}>lahir</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 5)} size={56} font="Jakarta" color={P.sub}>saat</Kata>
        <Kata at={W(8, 5)} size={86}>dua</Kata>
        <Kata at={W(9, 5)} size={118}>keberanian</Kata>
        <Kata at={W(10, 5)} size={56} font="Jakarta" color={P.sub}>itu</Kata>
        <Kata at={W(11, 5)} size={118}>bertemu.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(5)} dur={SERAH_DUR} varian="hilang">
      <IlusK6 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K7 — naik, turun, sesederhana itu =====================
const IlusK7: React.FC = () => {
  const t = useT();
  const nilai =
    1000 + 10 * ramp(t, W(6, 6), 0.35) - 20 * ramp(t, W(14, 6), 0.35);
  const panahNaik = ramp(t, W(6, 6), 0.3);
  const panahTurun = ramp(t, W(14, 6), 0.3);
  return (
    <>
      {svgWrap(1198, tinggiBuku(3, 3) + 120, (
        <>
          <Buku nJual={3} nBeli={3} tJual={W(0, 6)} tBeli={W(0, 6) + 0.12} jedaBaris={0.13} padat hargaNilai={nilai} />
          <g opacity={panahNaik} transform={`translate(0 ${-14 * panahNaik})`}>
            <path d="M810 120 l34 -52 34 52 h-20 v44 h-28 v-44 Z" fill={P.pos} />
          </g>
          <g opacity={panahTurun} transform={`translate(0 ${14 * panahTurun})`}>
            <path d="M810 300 l34 52 34 -52 h-20 v-44 h-28 v44 Z" fill={P.neg} />
          </g>
        </>
      ))}
    </>
  );
};
const K7: React.FC = () => (
  <ZoomBagian dari={KAL[6].start} akhir={AKHIR(6)} serahPada={serah(6)}>
    <BlokKinetik topAktif={136} serahPada={serah(6)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 6)} size={82}>Pembeli</Kata>
        <Kata at={W(1, 6)} size={82}>berani</Kata>
        <Kata at={W(2, 6)} size={82}>membayar</Kata>
        <Kata at={W(3, 6)} size={54} font="Jakarta" color={P.sub}>lebih</Kata>
        <Kata at={W(4, 6)} size={92} color={P.pos}>tinggi,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 6)} size={108}>harga</Kata>
        <Kata at={W(6, 6)} size={225} color={P.pos}>NAIK.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 6)} size={82}>Penjual</Kata>
        <Kata at={W(8, 6)} size={82}>membuang</Kata>
        <Kata at={W(9, 6)} size={54} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(10, 6)} size={82}>harga</Kata>
        <Kata at={W(11, 6)} size={54} font="Jakarta" color={P.sub}>berapa</Kata>
        <Kata at={W(12, 6)} size={54} font="Jakarta" color={P.sub}>pun,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 6)} size={108}>harga</Kata>
        <Kata at={W(14, 6)} size={172} color={P.neg}>TURUN.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(15, 6)} size={70} font="Playfair" italic color={P.aksen}>Sesederhana</Kata>
        <Kata at={W(16, 6)} size={70} font="Playfair" italic color={P.aksen}>itu.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(6)} dur={SERAH_DUR} varian="naik">
      <IlusK7 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K8 — berita tidak langsung =====================
const IlusK8: React.FC = () => {
  const t = useT();
  const dok = ramp(t, W(0, 7), 0.6);
  const panah = ramp(t, W(2, 7), 0.7);
  const tembok = ramp(t, W(4, 7), 0.5);
  const dokCard = (x: number, rot: number, pada: number) => {
    const m = ramp(t, pada, 0.45);
    if (m <= 0) return null;
    return (
      <g opacity={m * dok} transform={`translate(${x} ${170 + (1 - m) * 26}) rotate(${rot})`}>
        <rect x={-95} y={-120} width={190} height={240} rx={12} fill={P.kartu} stroke={P.garis} strokeWidth={4} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={-68} y={-84 + i * 38} width={i === 0 ? 90 : 136} height={i === 0 ? 20 : 13} rx={6} fill={i === 0 ? P.lapis4 : P.lapis3} />
        ))}
      </g>
    );
  };
  return svgWrap(1150, 420, (
    <>
      {dokCard(170, -4, W(0, 7))}
      {dokCard(330, 3, W(2, 7))}
      {/* panah dari dokumen menuju tangga, berhenti di tembok */}
      <Gambar d="M470 170 H600" dari={W(2, 7)} dur={0.55} warna={P.aksen} lebar={10} />
      <path d="M600 148 l34 22 -34 22 Z" fill={P.aksen} opacity={panah} />
      {/* tembok bata */}
      <g opacity={tembok}>
        {[0, 1, 2].map((r) => (
          [0, 1].map((c) => (
            <rect
              key={`${r}${c}`} x={655 + c * 62 + (r % 2) * 30} y={78 + r * 62} width={58} height={54}
              rx={6} fill={P.lapis3} stroke={P.garis} strokeWidth={3}
            />
          ))
        ))}
      </g>
      {/* tangga kecil di balik tembok, tak tersentuh */}
      <g transform="translate(455 250) scale(0.55)" opacity={ramp(t, W(6, 7), 0.4)}>
        <Buku nJual={2} nBeli={2} tJual={W(6, 7)} tBeli={W(6, 7)} jedaBaris={0.1} />
      </g>
    </>
  ));
};
const K8: React.FC = () => (
  <ZoomBagian dari={KAL[7].start} akhir={AKHIR(7)} serahPada={serah(7)}>
    <BlokKinetik topAktif={198} serahPada={serah(7)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 7)} size={138}>Berita</Kata>
        <Kata at={W(1, 7)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 7)} size={116}>laporan</Kata>
        <Kata at={W(3, 7)} size={116}>keuangan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 7)} size={182} color={P.neg}>TIDAK</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 7)} size={102}>menggerakkan</Kata>
        <Kata at={W(6, 7)} size={102}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 7)} size={58} font="Jakarta" color={P.sub}>secara</Kata>
        <KataCoret at={W(8, 7)} size={148}>langsung.</KataCoret>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(7)} dur={SERAH_DUR} varian="kanan">
      <IlusK8 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K9 — keberanian bergeser =====================
const IlusK9: React.FC = () => (
  <>
    {svgWrap(1075, tinggiBuku(3, 3) + 30, (
      <Buku
        nJual={3} nBeli={3} tJual={W(3, 8)} tBeli={W(3, 8) + 0.12} jedaBaris={0.13}
        sorotBeliPada={W(8, 8)} sorotJualPada={W(12, 8)}
      />
    ))}
  </>
);
const K9: React.FC = () => (
  <ZoomBagian dari={KAL[8].start} akhir={AKHIR(8)} serahPada={serah(8)}>
    <BlokKinetik topAktif={208} serahPada={serah(8)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 8)} size={58} font="Jakarta" color={P.sub}>Mereka</Kata>
        <Kata at={W(1, 8)} size={58} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(2, 8)} size={58} font="Jakarta" color={P.sub}>mengubah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 8)} size={152} color={P.aksen}>KEBERANIAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 8)} size={56} font="Jakarta" color={P.sub}>di</Kata>
        <Kata at={W(5, 8)} size={56} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(6, 8)} size={56} font="Jakarta" color={P.sub}>antrean:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 8)} size={54} font="Jakarta" color={P.sub}>seberapa</Kata>
        <Kata at={W(8, 8)} size={148} color={P.pos}>MAHAL</Kata>
        <Kata at={W(9, 8)} size={82}>berani</Kata>
        <Kata at={W(10, 8)} size={82}>membeli,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 8)} size={54} font="Jakarta" color={P.sub}>seberapa</Kata>
        <Kata at={W(12, 8)} size={148} color={P.neg}>MURAH</Kata>
        <Kata at={W(13, 8)} size={82}>berani</Kata>
        <Kata at={W(14, 8)} size={82}>menjual.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(8)} dur={SERAH_DUR} varian="turun">
      <IlusK9 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K10 — antrean terkuat =====================
const IlusK10: React.FC = () => {
  const t = useT();
  const tegak = ramp(t, W(0, 9), 0.6);
  const miring = -13 * ramp(t, W(7, 9), 0.8);
  return svgWrap(1080, 430, (
    <g opacity={tegak}>
      <line x1={450} y1={50} x2={450} y2={320} stroke={P.teks} strokeWidth={10} strokeLinecap="round" />
      <path d="M385 355 H515 L450 295 Z" fill={P.lapis4} stroke={P.teks} strokeWidth={6} strokeLinejoin="round" />
      <g transform={`rotate(${miring} 450 70)`}>
        <line x1={140} y1={70} x2={760} y2={70} stroke={P.teks} strokeWidth={9} strokeLinecap="round" />
        <line x1={215} y1={70} x2={215} y2={120} stroke={P.teks} strokeWidth={5} />
        <path d="M130 120 H300 A85 30 0 0 1 130 120 Z" fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={168 + i * 24} cy={104} r={10} fill={P.pos} opacity={0.85} />
        ))}
        <line x1={685} y1={70} x2={685} y2={112} stroke={P.teks} strokeWidth={5} />
        <path d="M600 112 H770 A85 30 0 0 1 600 112 Z" fill={P.lapis2} stroke={P.teks} strokeWidth={6} />
        <g transform="translate(685 52)">
          <path d="M-34 8 a34 38 0 1 1 68 0 a34 38 0 1 1 -68 0" fill={P.aksenWadah} stroke={P.aksen} strokeWidth={5} />
          <text x={0} y={24} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={34} fill={P.aksenWadahTeks}>Rp</text>
        </g>
      </g>
    </g>
  ));
};
const K10: React.FC = () => (
  <ZoomBagian dari={KAL[9].start} akhir={AKHIR(9)} serahPada={serah(9)}>
    <BlokKinetik topAktif={255} serahPada={serah(9)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 9)} size={58} font="Jakarta" color={P.sub}>Lalu</Kata>
        <Kata at={W(1, 9)} size={58} font="Jakarta" color={P.sub}>antrean</Kata>
        <Kata at={W(2, 9)} size={58} font="Jakarta" color={P.sub}>siapa</Kata>
        <Kata at={W(3, 9)} size={58} font="Jakarta" color={P.sub}>yang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 9)} size={172}>TERKUAT?</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 9)} size={58} font="Jakarta" color={P.sub}>Yang</Kata>
        <Kata at={W(6, 9)} size={58} font="Jakarta" color={P.sub}>membawa</Kata>
        <Kata at={W(7, 9)} size={58} font="Jakarta" color={P.sub}>uang</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 9)} size={138}>PALING</Kata>
        <Kata at={W(9, 9)} size={172} mode="wipe">BESAR.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(9)} dur={SERAH_DUR} varian="kiri">
      <IlusK10 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K11 — satu pesanan institusi =====================
const IlusK11: React.FC = () => {
  const t = useT();
  const hantam = ramp(t, W(10, 10), 0.38);
  const geser = 30 * hantam;
  return (
    <>
      <div style={{ position: 'absolute', left: 90, top: 1065, width: 900, transform: `translateX(${geser}px) rotate(${0.7 * hantam}deg)`, transformOrigin: '50% 50%' }}>
        {svgWrap(0, tinggiBuku(3, 3) + 30, (
          <Buku nJual={3} nBeli={3} tJual={W(3, 10)} tBeli={W(3, 10) + 0.12} jedaBaris={0.13} />
        ), 0, 900)}
      </div>
      {/* tiket pesanan raksasa meluncur masuk dari kiri */}
      <div
        style={{
          position: 'absolute', left: -330 + hantam * 345, top: 1095, width: 300, height: 380,
          borderRadius: 18, background: P.aksenWadah, border: `4px solid ${P.aksen}`,
          opacity: ramp(t, W(10, 10) - 0.35, 0.3), transform: `rotate(${-4 + hantam * 3}deg)`,
        }}
      >
        <div style={{ padding: '26px 28px' }}>
          <div style={{ fontFamily: 'Anton, sans-serif', fontSize: 74, color: P.aksenWadahTeks }}>Rp</div>
          {[0.95, 0.8, 0.88, 0.6].map((f, i) => (
            <div key={i} style={{ height: 17, width: 230 * f, borderRadius: 8, background: P.aksen, opacity: 0.55, marginTop: 20 }} />
          ))}
        </div>
      </div>
      {/* garis dampak */}
      {svgWrap(1000, 400, (
        <g opacity={hantam} stroke={P.aksen} strokeWidth={8} strokeLinecap="round">
          <line x1={330} y1={90} x2={392} y2={90} />
          <line x1={330} y1={180} x2={392} y2={180} />
          <line x1={330} y1={270} x2={392} y2={270} />
        </g>
      ))}
    </>
  );
};
const K11: React.FC = () => (
  <ZoomBagian dari={KAL[10].start} akhir={AKHIR(10)} serahPada={serah(10)}>
    <BlokKinetik topAktif={215} serahPada={serah(10)} durSerah={SERAH_DUR} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 10)} size={88}>Dana</Kata>
        <Kata at={W(1, 10)} size={88}>asing</Kata>
        <Kata at={W(2, 10)} size={56} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(3, 10)} size={96}>institusi</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 10)} size={86}>bisa</Kata>
        <Kata at={W(5, 10)} size={152}>MENGGESER</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 10)} size={58} font="Jakarta" color={P.sub}>seluruh</Kata>
        <Kata at={W(7, 10)} size={58} font="Jakarta" color={P.sub}>antrean</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 10)} size={54} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(9, 10)} size={54} font="Jakarta" color={P.sub}>dengan</Kata>
        <Kata at={W(10, 10)} size={112}>SATU</Kata>
        <Kata at={W(11, 10)} size={124}>PESANAN.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(10)} dur={SERAH_DUR} varian="dasar">
      <IlusK11 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K12 — antrean pendek ditendang =====================
const IlusK12: React.FC = () => {
  const t = useT();
  const tendang = ramp(t, W(11, 11), 0.32);
  const goyang = Math.sin((t - W(11, 11)) * 34) * 7 * Math.max(0, 1 - (t - W(11, 11)) / 0.7) * (t > W(11, 11) ? 1 : 0);
  const nilai = 1000 + 30 * tendang;
  return (
    <>
      <div style={{ position: 'absolute', left: 90, top: 1090, width: 900, transform: `translateX(${goyang}px)` }}>
        {svgWrap(0, tinggiBuku(2, 2) + 110, (
          <>
            <Buku nJual={2} nBeli={2} tJual={W(5, 11)} tBeli={W(5, 11) + 0.1} jedaBaris={0.14} hargaNilai={nilai} />
            <g opacity={tendang}>
              <path d="M760 60 l30 -46 30 46 h-17 v40 h-26 v-40 Z" fill={P.pos} />
              <path d="M690 130 l24 -34 M660 160 l20 -26" stroke={P.pos} strokeWidth={8} strokeLinecap="round" />
            </g>
          </>
        ), 0, 900)}
      </div>
    </>
  );
};
const K12: React.FC = () => (
  <ZoomBagian dari={KAL[11].start} akhir={AKHIR(11)} serahPada={serah(11)}>
    <BlokKinetik topAktif={192} serahPada={serah(11)} durSerah={SERAH_DUR} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 11)} size={56} font="Jakarta" color={P.sub}>Di</Kata>
        <Kata at={W(1, 11)} size={56} font="Jakarta" color={P.sub}>saham</Kata>
        <Kata at={W(2, 11)} size={56} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(3, 11)} size={56} font="Jakarta" color={P.sub}>beredarnya</Kata>
        <Kata at={W(4, 11)} size={56} font="Jakarta" color={P.sub}>sedikit,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 11)} size={86}>antreannya</Kata>
        <Kata at={W(6, 11)} size={148}>PENDEK:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 11)} size={58} font="Jakarta" color={P.sub}>satu</Kata>
        <Kata at={W(8, 11)} size={58} font="Jakarta" color={P.sub}>pemain</Kata>
        <Kata at={W(9, 11)} size={58} font="Jakarta" color={P.sub}>besar</Kata>
        <Kata at={W(10, 11)} size={58} font="Jakarta" color={P.sub}>bisa</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 11)} size={152} color={P.aksen}>MENENDANG</Kata>
      </Baris>
      <Baris>
        <Kata at={W(12, 11)} size={94}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 11)} size={140}>JAUH-JAUH.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(11)} dur={SERAH_DUR} varian="hilang">
      <IlusK12 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K13 — antrean raksasa bergeming =====================
const IlusK13: React.FC = () => {
  const t = useT();
  const hantam = ramp(t, W(6, 12), 0.4);
  const getar = Math.sin((t - W(6, 12)) * 26) * 2.2 * Math.max(0, 1 - (t - W(6, 12)) / 0.55) * (t > W(6, 12) ? 1 : 0);
  const nilai = 1000 + 5 * hantam;
  return (
    <div style={{ position: 'absolute', left: 90, top: 1075, width: 900, transform: `translateX(${getar}px)` }}>
      {svgWrap(0, tinggiBuku(7, 7, true) + 30, (
        <>
          <Buku nJual={7} nBeli={7} tJual={W(0, 12)} tBeli={W(0, 12) + 0.1} jedaBaris={0.1} padat hargaNilai={nilai} />
          {/* jangkar berat di samping pita harga */}
          <g opacity={ramp(t, W(3, 12), 0.4)}>
            <circle cx={838} cy={196} r={15} fill="none" stroke={P.sub} strokeWidth={7} />
            <path d="M838 211 v26 M806 237 h64 M820 237 l-12 30 M856 237 l12 30" stroke={P.sub} strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
        </>
      ), 0, 900)}
    </div>
  );
};
const K13: React.FC = () => (
  <ZoomBagian dari={KAL[12].start} akhir={AKHIR(12)} serahPada={serah(12)}>
    <BlokKinetik topAktif={192} serahPada={serah(12)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 12)} size={56} font="Jakarta" color={P.sub}>Di</Kata>
        <Kata at={W(1, 12)} size={56} font="Jakarta" color={P.sub}>saham</Kata>
        <Kata at={W(2, 12)} size={56} font="Jakarta" color={P.sub}>besar</Kata>
        <Kata at={W(3, 12)} size={56} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(4, 12)} size={56} font="Jakarta" color={P.sub}>ramai,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 12)} size={66} font="Playfair" italic color={P.aksen}>sebaliknya:</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 12)} size={84}>butuh</Kata>
        <Kata at={W(7, 12)} size={84}>uang</Kata>
        <Kata at={W(8, 12)} size={84}>sangat</Kata>
        <Kata at={W(9, 12)} size={84}>besar</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 12)} size={54} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(11, 12)} size={54} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(12, 12)} size={54} font="Jakarta" color={P.sub}>membuatnya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(13, 12)} size={140}>BERGEMING.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(12)} dur={SERAH_DUR} varian="kiri">
      <IlusK13 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K14 — bursa hanya arena =====================
const IlusK14: React.FC = () => {
  const t = useT();
  const batasAtas = ramp(t, W(7, 13), 0.4);
  const batasBawah = ramp(t, W(9, 13), 0.4);
  return svgWrap(1080, 430, (
    <>
      <Gambar
        d="M230 60 H670 a40 40 0 0 1 40 40 V330 a40 40 0 0 1 -40 40 H230 a40 40 0 0 1 -40 -40 V100 a40 40 0 0 1 40 -40 Z"
        dari={W(3, 13)} dur={1.1} warna={P.teks} lebar={7}
      />
      {[270, 350, 430, 510, 590].map((x, i) => (
        <Gambar key={i} d={`M${x} 300 V372`} dari={W(5, 13) + i * 0.09} dur={0.3} warna={P.sub} lebar={7} />
      ))}
      <g opacity={batasAtas}>
        <line x1={240} y1={112} x2={660} y2={112} stroke={P.neg} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
        <path d="M450 84 l16 24 h-32 Z" fill={P.neg} opacity={ramp(t, W(8, 13), 0.3)} />
      </g>
      <g opacity={batasBawah}>
        <line x1={240} y1={318} x2={660} y2={318} stroke={P.neg} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
        <path d="M450 346 l16 -24 h-32 Z" fill={P.neg} opacity={ramp(t, W(9, 13) + 0.15, 0.3)} />
      </g>
    </>
  ));
};
const K14: React.FC = () => (
  <ZoomBagian dari={KAL[13].start} akhir={AKHIR(13)} serahPada={serah(13)}>
    <BlokKinetik topAktif={245} serahPada={serah(13)} durSerah={SERAH_DUR} varianSerah="susutNaik">
      <Baris>
        <Kata at={W(0, 13)} size={132}>Bursa</Kata>
        <Kata at={W(1, 13)} size={56} font="Jakarta" color={P.sub}>hanya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 13)} size={126}>MENYEDIAKAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 13)} size={118}>ARENA</Kata>
        <Kata at={W(4, 13)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(5, 13)} size={118}>PAGARNYA,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 13)} size={54} font="Jakarta" color={P.sub}>termasuk</Kata>
        <Kata at={W(7, 13)} size={92}>batas</Kata>
        <Kata at={W(8, 13)} size={92} color={P.pos}>naik</Kata>
        <Kata at={W(9, 13)} size={92} color={P.neg}>turun</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 13)} size={54} font="Jakarta" color={P.sub}>dalam</Kata>
        <Kata at={W(11, 13)} size={54} font="Jakarta" color={P.sub}>sehari.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(13)} dur={SERAH_DUR} varian="naik">
      <IlusK14 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K15 — perusahaan hanya sekali (IPO) =====================
const IlusK15: React.FC = () => {
  const t = useT();
  const tiket = ramp(t, W(4, 14), 0.55);
  const cap = ramp(t, W(5, 14) + 0.25, 0.25);
  const lingkaran = ramp(t, W(7, 14), 0.4);
  return svgWrap(1080, 430, (
    <>
      <g opacity={tiket} transform={`translate(0 ${(1 - tiket) * 40})`}>
        <rect x={230} y={60} width={420} height={210} rx={20} fill={P.kartu} stroke={P.garis} strokeWidth={4} />
        <line x1={520} y1={60} x2={520} y2={270} stroke={P.garis} strokeWidth={4} strokeDasharray="3 12" strokeLinecap="round" />
        <text x={300} y={215} fontFamily="Anton, sans-serif" fontSize={140} fill={P.teks}>×1</text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={548} y={100 + i * 52} width={74 - i * 14} height={15} rx={7} fill={P.lapis3} />
        ))}
      </g>
      <g opacity={cap} transform={`translate(610 235) rotate(-14) scale(${0.6 + 0.4 * cap})`}>
        <circle r={56} fill="none" stroke={P.aksen} strokeWidth={7} />
        <text y={17} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={44} fill={P.aksen}>1×</text>
      </g>
      {/* kalender: satu hari dilingkari, sisanya redup */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i} opacity={ramp(t, W(7, 14) + i * 0.07, 0.3)}>
          <rect x={205 + i * 70} y={320} width={54} height={54} rx={10} fill={i === 0 ? P.aksenWadah : P.lapis2} stroke={i === 0 ? P.aksen : P.garis} strokeWidth={i === 0 ? 5 : 3} />
        </g>
      ))}
      <circle cx={232} cy={347} r={40} fill="none" stroke={P.aksen} strokeWidth={6} opacity={lingkaran} strokeDasharray={`${lingkaran * 252} 300`} transform="rotate(-80 232 347)" strokeLinecap="round" />
    </>
  ));
};
const K15: React.FC = () => (
  <ZoomBagian dari={KAL[14].start} akhir={AKHIR(14)} serahPada={serah(14)}>
    <BlokKinetik topAktif={235} serahPada={serah(14)} durSerah={SERAH_DUR} varianSerah="geserKanan">
      <Baris>
        <Kata at={W(0, 14)} size={112}>Perusahaan</Kata>
        <Kata at={W(1, 14)} size={54} font="Jakarta" color={P.sub}>pun</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 14)} size={118}>menentukan</Kata>
        <Kata at={W(3, 14)} size={118}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 14)} size={54} font="Jakarta" color={P.sub}>hanya</Kata>
        <Kata at={W(5, 14)} size={150} color={P.aksen}>SATU</Kata>
        <Kata at={W(6, 14)} size={150}>KALI,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 14)} size={54} font="Jakarta" color={P.sub}>saat</Kata>
        <Kata at={W(8, 14)} size={88}>pertama</Kata>
        <Kata at={W(9, 14)} size={88}>menjual</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 14)} size={54} font="Jakarta" color={P.sub}>sahamnya</Kata>
        <Kata at={W(11, 14)} size={54} font="Jakarta" color={P.sub}>ke</Kata>
        <Kata at={W(12, 14)} size={76}>publik,</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(14)} dur={SERAH_DUR} varian="kanan">
      <IlusK15 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K16 — EMPATI: perusahaan menonton dari luar =====================
const IlusK16: React.FC = () => {
  const t = useT();
  const gedung = ramp(t, W(2, 15), 0.7);
  const pagar = ramp(t, W(6, 15), 0.6);
  return svgWrap(1080, 430, (
    <g opacity={gedung}>
      {/* gedung perusahaan */}
      <rect x={130} y={90} width={300} height={290} rx={10} fill={P.lapis2} stroke={P.teks} strokeWidth={5} />
      <line x1={110} y1={90} x2={450} y2={90} stroke={P.teks} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2].map((r) => (
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={165 + c * 82} y={125 + r * 78} width={52} height={48} rx={6} fill={P.lapis4} />
        ))
      ))}
      <Gambar d="M165 330 L235 285 L300 312 L385 250" dari={W(4, 15)} dur={0.9} warna={P.aksen} lebar={6} />
      {/* pagar pemisah */}
      <g opacity={pagar} stroke={P.sub} strokeWidth={7} strokeLinecap="round">
        {[560, 610, 660, 710].map((x, i) => (
          <line key={i} x1={x} y1={120} x2={x} y2={380} />
        ))}
        <line x1={545} y1={150} x2={725} y2={150} />
        <line x1={545} y1={330} x2={725} y2={330} />
      </g>
      {/* penonton kecil di luar pagar: posisinya sama seperti penonton */}
      <Orang x={800} y={215} warna={P.lapis4} pada={W(7, 15)} skala={1.7} />
    </g>
  ));
};
const K16: React.FC = () => (
  <ZoomBagian dari={KAL[15].start} akhir={AKHIR(15)} serahPada={serah(15)}>
    <BlokKinetik topAktif={270} serahPada={serah(15)} durSerah={SERAH_DUR} varianSerah="susutHilang">
      <Baris>
        <Kata at={W(0, 15)} size={62} font="Playfair" italic color={P.aksen}>Sesudah</Kata>
        <Kata at={W(1, 15)} size={62} font="Playfair" italic color={P.aksen}>itu</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 15)} size={106}>perusahaan</Kata>
        <Kata at={W(3, 15)} size={106}>menonton</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 15)} size={100}>harganya</Kata>
        <Kata at={W(5, 15)} size={54} font="Jakarta" color={P.sub}>dari</Kata>
        <Kata at={W(6, 15)} size={100}>luar,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 15)} size={54} font="Jakarta" color={P.sub}>sama</Kata>
        <Kata at={W(8, 15)} size={54} font="Jakarta" color={P.sub}>seperti</Kata>
        <Kata at={W(9, 15)} size={138} color={P.aksen}>KAMU.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(15)} dur={SERAH_DUR} varian="hilang">
      <IlusK16 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K17 — pendapat kerumunan menjadi angka =====================
const IlusK17: React.FC = () => {
  const t = useT();
  const gelembung = (x: number, y: number, pada: number) => {
    const naik = ramp(t, pada, 0.7);
    const hilang = ramp(t, W(10, 16), 0.4);
    if (naik <= 0) return null;
    return (
      <g opacity={naik * (1 - hilang)} transform={`translate(${x} ${y - naik * 46})`}>
        <rect x={-52} y={-30} width={104} height={58} rx={16} fill={P.kartu} stroke={P.garis} strokeWidth={4} />
        <path d="M-14 26 l10 18 12 -18 Z" fill={P.kartu} stroke={P.garis} strokeWidth={3} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={-24 + i * 24} cy={0} r={6} fill={P.sub} />
        ))}
      </g>
    );
  };
  const angka = ramp(t, W(10, 16) + 0.25, 0.4);
  return svgWrap(1080, 430, (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Orang key={i} x={120 + i * 95} y={235 + (i % 2) * 42} warna={P.lapis3} pada={W(7, 16) + i * 0.09} skala={1.25} />
      ))}
      {gelembung(300, 150, W(9, 16))}
      {gelembung(470, 120, W(9, 16) + 0.18)}
      {gelembung(640, 150, W(9, 16) + 0.36)}
      <text
        x={450} y={185} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={120}
        fill={P.aksen} opacity={angka}
        transform={`translate(0 ${(1 - angka) * 24})`}
      >
        1.005
      </text>
    </>
  ));
};
const K17: React.FC = () => (
  <ZoomBagian dari={KAL[16].start} akhir={AKHIR(16)} serahPada={serah(16)}>
    <BlokKinetik topAktif={205} serahPada={serah(16)} durSerah={SERAH_DUR} varianSerah="susutJatuh">
      <Baris>
        <Kata at={W(0, 16)} size={62} font="Playfair" italic color={P.aksen}>Maka</Kata>
      </Baris>
      <Baris>
        <Kata at={W(1, 16)} size={92}>harga</Kata>
        <Kata at={W(2, 16)} size={92}>saham</Kata>
        <Kata at={W(3, 16)} size={54} font="Jakarta" color={P.sub}>pada</Kata>
        <Kata at={W(4, 16)} size={54} font="Jakarta" color={P.sub}>dasarnya</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 16)} size={54} font="Jakarta" color={P.sub}>adalah</Kata>
        <Kata at={W(6, 16)} size={165}>PENDAPAT</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 16)} size={140}>KERUMUNAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 16)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(9, 16)} size={82}>diubah</Kata>
        <Kata at={W(10, 16)} size={54} font="Jakarta" color={P.sub}>menjadi</Kata>
      </Baris>
      <Baris>
        <Kata at={W(11, 16)} size={128} color={P.aksen}>ANGKA.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(16)} dur={SERAH_DUR} varian="turun">
      <IlusK17 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K18 — pendapat cepat, nilai lambat =====================
const IlusK18: React.FC = () => svgWrap(1080, 400, (
  <>
    <Gambar
      d="M60 90 L160 150 L250 70 L350 160 L440 80 L540 170 L630 95 L730 165 L830 100"
      dari={W(1, 17)} dur={0.95} warna={P.aksen} lebar={8}
    />
    <Gambar
      d="M60 300 C 260 285, 480 262, 640 250 S 800 238, 840 232"
      dari={W(7, 17)} dur={2.1} warna={P.sub} lebar={7}
    />
  </>
));
const K18: React.FC = () => (
  <ZoomBagian dari={KAL[17].start} akhir={AKHIR(17)} serahPada={serah(17)}>
    <BlokKinetik topAktif={250} serahPada={serah(17)} durSerah={SERAH_DUR} varianSerah="geserKiri">
      <Baris>
        <Kata at={W(0, 17)} size={58} font="Playfair" italic color={P.aksen}>Dan</Kata>
        <Kata at={W(1, 17)} size={96}>pendapat</Kata>
        <Kata at={W(2, 17)} size={96}>berubah</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 17)} size={128}>JAUH</Kata>
        <Kata at={W(4, 17)} size={54} font="Jakarta" color={P.sub}>lebih</Kata>
        <Kata at={W(5, 17)} size={168} color={P.aksen}>CEPAT</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 17)} size={62} font="Playfair" italic color={P.aksen}>daripada</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 17)} size={92}>nilai</Kata>
        <Kata at={W(8, 17)} size={92}>perusahaan</Kata>
      </Baris>
      <Baris>
        <Kata at={W(9, 17)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(10, 17)} size={78}>sebenarnya.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(17)} dur={SERAH_DUR} varian="kiri">
      <IlusK18 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K19 — GARIS KUNCI: kesepakatan terakhir =====================
const IlusK19: React.FC = () => {
  const t = useT();
  const jalanBeli = ramp(t, W(10, 18), Math.max(0.3, WE(14, 18) - W(10, 18)));
  const jalanJual = ramp(t, W(16, 18), Math.max(0.3, WE(20, 18) - W(16, 18)));
  const cip = ramp(t, WE(20, 18) - 0.18, 0.3);
  return svgWrap(1080, 440, (
    <>
      <g transform={`translate(${-195 + 195 * jalanBeli} 0)`}>
        <Orang x={255} y={252} warna={P.pos} pada={W(10, 18)} skala={2.1} />
      </g>
      <g transform={`translate(${195 - 195 * jalanJual} 0)`}>
        <Orang x={645} y={252} warna={P.neg} pada={W(16, 18)} skala={2.1} />
      </g>
      <g opacity={cip} transform={`translate(450 178) scale(${0.55 + 0.45 * cip})`}>
        <rect x={-108} y={-44} width={216} height={88} rx={18} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={5} />
        <text y={24} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={58} fill={P.aksenWadahTeks}>1.000</text>
      </g>
      <g opacity={cip}>
        <path d="M450 300 l9 -22 9 22 -9 -6 Z" fill={P.aksen} />
      </g>
    </>
  ));
};
const K19: React.FC = () => (
  <ZoomBagian dari={KAL[18].start} akhir={AKHIR(18)} serahPada={serah(18)}>
    <BlokKinetik topAktif={108} serahPada={serah(18)} durSerah={SERAH_DUR} varianSerah="susutDasar">
      <Baris>
        <Kata at={W(0, 18)} size={108}>Harga</Kata>
        <Kata at={W(1, 18)} size={108}>terakhir</Kata>
      </Baris>
      <Baris>
        <Kata at={W(2, 18)} size={128} color={P.neg}>BUKAN</Kata>
        <Kata at={W(3, 18)} size={94}>nilai</Kata>
      </Baris>
      <Baris>
        <Kata at={W(4, 18)} size={92}>perusahaanmu.</Kata>
      </Baris>
      <Baris>
        <Kata at={W(5, 18)} size={54} font="Jakarta" color={P.sub}>Itu</Kata>
        <Kata at={W(6, 18)} size={92}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(7, 18)} size={132} color={P.aksen}>KESEPAKATAN</Kata>
      </Baris>
      <Baris>
        <Kata at={W(8, 18)} size={92}>terakhir</Kata>
        <Kata at={W(9, 18)} size={54} font="Jakarta" color={P.sub}>antara</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 18)} size={54} font="Jakarta" color={P.sub}>orang</Kata>
        <Kata at={W(11, 18)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(12, 18)} size={54} font="Jakarta" color={P.sub}>paling</Kata>
        <Kata at={W(13, 18)} size={54} font="Jakarta" color={P.sub}>ingin</Kata>
        <Kata at={W(14, 18)} size={118} color={P.pos}>MEMBELI</Kata>
      </Baris>
      <Baris>
        <Kata at={W(15, 18)} size={56} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(16, 18)} size={54} font="Jakarta" color={P.sub}>orang</Kata>
        <Kata at={W(17, 18)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(18, 18)} size={54} font="Jakarta" color={P.sub}>paling</Kata>
        <Kata at={W(19, 18)} size={54} font="Jakarta" color={P.sub}>ingin</Kata>
        <Kata at={W(20, 18)} size={118} color={P.neg}>MENJUAL.</Kata>
      </Baris>
    </BlokKinetik>
    <KeluarSerah pada={serah(18)} dur={SERAH_DUR} varian="dasar">
      <IlusK19 />
    </KeluarSerah>
  </ZoomBagian>
);

// ===================== K20 — penutup dinamis: membaca antrean =====================
const IlusK20: React.FC = () => {
  const t = useT();
  const pita = ramp(t, W(0, 19), 0.5);
  const kaca = ramp(t, W(23, 19), 0.55);
  return svgWrap(1080, 430, (
    <>
      <g opacity={pita} transform={`translate(0 ${(1 - pita) * -30})`}>
        <path d="M770 40 h58 v170 l-29 -30 -29 30 Z" fill={P.aksen} />
      </g>
      <g opacity={kaca}>
        <g transform="translate(228 215) scale(0.45)">
          <Buku nJual={2} nBeli={2} tJual={W(23, 19)} tBeli={W(23, 19)} jedaBaris={0.1} />
        </g>
        <circle cx={430} cy={320} r={150} fill="none" stroke={P.teks} strokeWidth={11} />
        <line x1={536} y1={426} x2={622} y2={512} stroke={P.teks} strokeWidth={22} strokeLinecap="round" />
      </g>
    </>
  ));
};
const K20: React.FC = () => (
  <ZoomBagian dari={KAL[19].start} akhir={AKHIR(19)}>
    <BlokKinetik topAktif={172}>
      <Baris>
        <Kata at={W(0, 19)} size={106}>Simpan</Kata>
        <Kata at={W(1, 19)} size={76}>video</Kata>
        <Kata at={W(2, 19)} size={54} font="Jakarta" color={P.sub}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(3, 19)} size={54} font="Jakarta" color={P.sub}>untuk</Kata>
        <Kata at={W(4, 19)} size={94}>pengingat</Kata>
        <Kata at={W(5, 19)} size={54} font="Jakarta" color={P.sub}>sebelum</Kata>
      </Baris>
      <Baris>
        <Kata at={W(6, 19)} size={84}>menekan</Kata>
        <Kata at={W(7, 19)} size={84}>tombol</Kata>
        <Kata at={W(8, 19)} size={84} color={P.aksen}>beli</Kata>
        <Kata at={W(9, 19)} size={54} font="Jakarta" color={P.sub}>berikutnya,</Kata>
      </Baris>
      <Baris>
        <Kata at={W(10, 19)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(11, 19)} size={128} color={P.aksen}>IKUTI</Kata>
        <Kata at={W(12, 19)} size={90}>akun</Kata>
        <Kata at={W(13, 19)} size={54} font="Jakarta" color={P.sub}>ini</Kata>
      </Baris>
      <Baris>
        <Kata at={W(14, 19)} size={54} font="Jakarta" color={P.sub}>kalau</Kata>
        <Kata at={W(15, 19)} size={54} font="Jakarta" color={P.sub}>kamu</Kata>
        <Kata at={W(16, 19)} size={54} font="Jakarta" color={P.sub}>ingin</Kata>
        <Kata at={W(17, 19)} size={86}>berhenti</Kata>
        <Kata at={W(18, 19)} size={86}>menebak</Kata>
        <Kata at={W(19, 19)} size={86}>harga</Kata>
      </Baris>
      <Baris>
        <Kata at={W(20, 19)} size={58} font="Playfair" italic color={P.aksen}>dan</Kata>
        <Kata at={W(21, 19)} size={54} font="Jakarta" color={P.sub}>mulai</Kata>
        <Kata at={W(22, 19)} size={94}>membaca</Kata>
      </Baris>
      <Baris>
        <Kata at={W(23, 19)} size={185} mode="wipe">ANTREAN</Kata>
        <Kata at={W(24, 19)} size={54} font="Jakarta" color={P.sub}>yang</Kata>
        <Kata at={W(25, 19)} size={76}>membentuknya.</Kata>
      </Baris>
    </BlokKinetik>
    <IlusK20 />
  </ZoomBagian>
);

// ===================== CUES SFX =====================
type Cue = { at: number; berkas: string; vol: number };
const CUES: Cue[] = [
  { at: W(2, 0), berkas: 'pop.wav', vol: 0.4 },
  { at: W(7, 0), berkas: 'pop.wav', vol: 0.5 },
  { at: W(10, 0), berkas: 'naik.wav', vol: 0.35 },
  { at: W(12, 0), berkas: 'turun.wav', vol: 0.35 },
  { at: W(2, 1) + 0.4, berkas: 'klik.wav', vol: 0.5 },
  { at: W(5, 1) + 0.45, berkas: 'klik.wav', vol: 0.5 },
  { at: W(8, 1) + 0.4, berkas: 'klik.wav', vol: 0.5 },
  { at: W(7, 2), berkas: 'tik-koin.wav', vol: 0.5 },
  { at: WE(9, 2), berkas: 'ding.wav', vol: 0.5 },
  { at: W(2, 3), berkas: 'pop.wav', vol: 0.35 },
  { at: W(4, 3), berkas: 'pop.wav', vol: 0.35 },
  { at: W(0, 4), berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(8, 4), berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(3, 5), berkas: 'pop.wav', vol: 0.5 },
  { at: W(11, 5), berkas: 'ding.wav', vol: 0.45 },
  { at: W(6, 6), berkas: 'naik.wav', vol: 0.55 },
  { at: W(14, 6), berkas: 'turun.wav', vol: 0.55 },
  { at: W(0, 7), berkas: 'geser-kertas.wav', vol: 0.35 },
  { at: W(4, 7), berkas: 'klik.wav', vol: 0.4 },
  { at: W(3, 8), berkas: 'pop.wav', vol: 0.45 },
  { at: W(4, 9), berkas: 'pop.wav', vol: 0.5 },
  { at: W(9, 9), berkas: 'koin.wav', vol: 0.4 },
  { at: Math.max(KAL[10].start, W(10, 10) - 0.3), berkas: 'whoosh.wav', vol: 0.5 },
  { at: W(10, 10) + 0.35, berkas: 'pop.wav', vol: 0.5 },
  { at: W(11, 11), berkas: 'whoosh.wav', vol: 0.45 },
  { at: W(13, 11), berkas: 'pop.wav', vol: 0.4 },
  { at: W(13, 12), berkas: 'pop.wav', vol: 0.45 },
  { at: W(3, 13), berkas: 'geser-kertas.wav', vol: 0.3 },
  { at: W(5, 14) + 0.25, berkas: 'klik.wav', vol: 0.5 },
  { at: W(9, 15), berkas: 'pop.wav', vol: 0.35 },
  { at: W(6, 16), berkas: 'pop.wav', vol: 0.4 },
  { at: W(11, 16), berkas: 'pop.wav', vol: 0.45 },
  { at: W(1, 17), berkas: 'whoosh-bulu.wav', vol: 0.3 },
  { at: W(7, 18), berkas: 'ding.wav', vol: 0.4 },
  { at: Math.max(KAL[18].start, WE(20, 18) - 0.1), berkas: 'koin.wav', vol: 0.5 },
  { at: W(0, 19), berkas: 'klik.wav', vol: 0.45 },
  { at: W(11, 19), berkas: 'lonceng.wav', vol: 0.45 },
  { at: W(23, 19), berkas: 'pop.wav', vol: 0.5 },
  ...Array.from({ length: 19 }, (_, s) => ({
    at: serah(s) + 0.05, berkas: 'whoosh-bulu.wav', vol: 0.22,
  })),
];


// ===================== KOMPOSISI =====================
export const VideoHargaSaham: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const totalDetik = DURASI_HARGA + 0.5;
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <Latar />
      <K1 /><K2 /><K3 /><K4 /><K5 /><K6 /><K7 /><K8 /><K9 /><K10 />
      <K11 /><K12 /><K13 /><K14 /><K15 /><K16 /><K17 /><K18 /><K19 /><K20 />
      <BrandingAtas mode="terang" />
      <BatangProgres selesaiPada={DURASI_HARGA} />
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
      <Audio src={staticFile('narasi-harga-saham.wav')} volume={1} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.at} src={`sfx/${c.berkas}`} volume={c.vol} />
      ))}
    </AbsoluteFill>
  );
};

export default VideoHargaSaham;
