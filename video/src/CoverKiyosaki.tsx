import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #8 — "KIYOSAKI BERUTANG Rp19 TRILIUN: MENYESATKAN ATAU
// JENIUS?", Format 2 Kinetik. Gaya sampul Format 2 (aturan sampul BRAND.md):
// poster tipografi kinetik, TANPA maskot, branding logo + strip sosial
// TENGAH ATAS (opacity 0,4), judul Anton raksasa, baris kail Baloo
// ExtraBold, satu angka pahlawan, diagram pendukung dari angka sungguhan,
// sitiran kecil. Palet: Palet Warna Resmi Terminal MODE GELAP (variasi
// sampul bergantian: video #7 terang Terminal -> video #8 gelap Terminal).
// Zona Aman Platform: semua elemen esensial di kotak x 90..990, y <= 1530.
//
// Foto: potret Robert Kiyosaki oleh Gage Skidmore (Phoenix, 5 Sep 2014),
// CC BY-SA 3.0, Wikimedia Commons — dipakai hitam putih sesuai aturan foto
// Format 2 (amendemen Adryan 2026-12-07); kredit kecil tercantum di sitiran
// sampul dan lengkap di deskripsi YouTube + caption Instagram.
//
// Angka terverifikasi (header naskah video #8): utang $1,2 miliar adalah
// pengakuan Kiyosaki sendiri (Jan 2024); Rp19 triliun = $1,2 M x kurs
// +-Rp16.000 saat klaim beredar. Diagram pendukung: total utang entitas &
// mitra $1,2 M vs porsi pribadi $30-60 jt (Kim Kiyosaki via Vanity Fair) —
// satu diagram, skala visual dimampatkan, figur persis tercantum (pola
// gerbang BRAND 12d; keterangan pemampatan di sitiran sampul).

const BG = "#141210";
const BG_DEEP = "#0B0A08";
const LAYER = "#211D1A";
const INK = "#EBE0D9";
const SECOND = "#D7C2B4";
const ACCENT = "#FFB879";
const ACCENT_ON = "#4B2800";
const ACCENT_CONT = "#6B3B00";
const ACCENT_CONT_ON = "#FFDCC2";
const POS = "#10B981";
const LINE = "#52443C";
const ANTON = "Anton";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

const GlyphIG: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 30 30">
    <rect x="3" y="3" width="24" height="24" rx="7" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="15" cy="15" r="5.6" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="22.4" cy="7.6" r="1.9" fill={INK} />
  </svg>
);
const GlyphTT: React.FC = () => (
  <svg width="30" height="34" viewBox="0 0 30 34">
    <path d="M19 3 v17.5 a6.8 6.8 0 1 1 -4.6 -6.4" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
    <path d="M19 3 q1.5 6.5 8 8" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
  </svg>
);
const GlyphYT: React.FC = () => (
  <svg width="34" height="30" viewBox="0 0 34 30">
    <rect x="2.5" y="4" width="29" height="22" rx="6" fill="none" stroke={INK} strokeWidth="3" />
    <path d="M14 10.5 L22.5 15 L14 19.5 Z" fill={INK} />
  </svg>
);

/** Branding tengah atas mode gelap: logo mark putih + strip sosial opacity 0,4. */
const Kepala: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 40,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      zIndex: 60,
    }}
  >
    <Img src={staticFile("logo-mark-white.png")} style={{ width: 76, height: 76 }} />
    <div style={{ opacity: 0.4 }}>
      <div
        style={{
          display: "flex",
          gap: 12,
          backgroundColor: LAYER,
          border: `2px solid ${LINE}`,
          borderRadius: 999,
          padding: "10px 18px",
          alignItems: "center",
          transform: "scale(0.68)",
        }}
      >
        <GlyphIG />
        <GlyphTT />
        <GlyphYT />
        <span style={{ fontFamily: "Baloo", fontWeight: 700, fontSize: 38, color: INK, marginLeft: 6 }}>
          @wealthnestidn
        </span>
      </div>
    </div>
  </div>
);

// Satu baris diagram pendukung: label kecil, figur persis Anton, batang
// skala dimampatkan (kedua baris berbagi lebar acuan yang sama).
const BarisUtang: React.FC<{
  top: number;
  label: string;
  figur: string;
  lebar: number;
  warna: string;
}> = ({ top, label, figur, lebar, warna }) => (
  <div style={{ position: "absolute", top, left: 450, width: 540 }}>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        width: 540,
      }}
    >
      <span
        style={{
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 24,
          letterSpacing: 1,
          color: SECOND,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <span style={{ fontFamily: ANTON, fontSize: 42, color: INK, whiteSpace: "nowrap" }}>
        {figur}
      </span>
    </div>
    <div
      style={{
        marginTop: 10,
        width: lebar,
        height: 50,
        backgroundColor: warna,
      }}
    />
  </div>
);

export const CoverKiyosaki: React.FC = () => {
  useFontsReady([
    "400 168px 'Anton'",
    "400 132px 'Anton'",
    "400 46px 'Anton'",
    "400 42px 'Anton'",
    "400 36px 'Anton'",
    "400 30px 'Anton'",
    "800 54px 'Baloo'",
    "700 38px 'Baloo'",
    "800 24px 'Jakarta'",
    "700 19px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      {/* latar gelap radial + grain (pola CoverFutr, palet Terminal gelap) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, #2B2622 0%, ${BG} 55%, ${BG_DEEP} 100%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.06 }} />

      <Kepala />

      {/* chip penanda tokoh */}
      <div
        style={{
          position: "absolute",
          top: 240,
          left: 90,
          backgroundColor: ACCENT_CONT,
          borderRadius: 14,
          padding: "12px 26px 9px",
        }}
      >
        <span
          style={{
            fontFamily: ANTON,
            fontSize: 36,
            letterSpacing: 4,
            color: ACCENT_CONT_ON,
          }}
        >
          PENULIS RICH DAD POOR DAD
        </span>
      </div>

      {/* judul dominan Anton: ROBERT / KIYOSAKI */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 90,
          fontFamily: ANTON,
          lineHeight: 1.04,
        }}
      >
        <div style={{ fontSize: 168, color: INK }}>ROBERT</div>
        <div style={{ fontSize: 168, color: ACCENT }}>KIYOSAKI</div>
      </div>

      {/* baris kail: Baloo ExtraBold (aturan sampul terkunci) */}
      <div
        style={{
          position: "absolute",
          top: 716,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.18,
          color: SECOND,
        }}
      >
        menyesatkan, atau jenius?
      </div>

      {/* foto B&W berkredit: Gage Skidmore, CC BY-SA 3.0 */}
      <div
        style={{
          position: "absolute",
          top: 812,
          left: 90,
          width: 300,
          height: 372,
          border: `3px solid ${LINE}`,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("kiyosaki-portrait.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 12%",
            filter: "grayscale(1) contrast(1.06)",
          }}
        />
      </div>

      {/* diagram pendukung: utang total vs porsi pribadi, figur persis */}
      <BarisUtang top={812} label="TOTAL UTANG" figur="$1,2 MILIAR" lebar={540} warna={ACCENT} />
      <BarisUtang top={952} label="PORSI PRIBADINYA" figur="$30–60 JUTA" lebar={26} warna={POS} />

      {/* chip data pendukung: mesin yang membayar utang itu */}
      <div
        style={{
          position: "absolute",
          top: 1096,
          left: 450,
          backgroundColor: ACCENT_CONT,
          borderRadius: 12,
          padding: "10px 22px 7px",
        }}
      >
        <span
          style={{
            fontFamily: ANTON,
            fontSize: 30,
            letterSpacing: 3,
            color: ACCENT_CONT_ON,
          }}
        >
          ±1.500 UNIT APARTEMEN
        </span>
      </div>

      {/* blok angka pahlawan: Rp19 TRILIUN di atas blok aksen */}
      <div
        style={{
          position: "absolute",
          top: 1236,
          left: 90,
          width: 900,
          height: 248,
          backgroundColor: ACCENT,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 42,
            fontFamily: ANTON,
            fontSize: 46,
            letterSpacing: 5,
            color: ACCENT_ON,
          }}
        >
          BERUTANG SEBESAR
        </div>
        <div
          style={{
            position: "absolute",
            top: 84,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ANTON,
            fontSize: 132,
            lineHeight: 1,
            color: ACCENT_ON,
          }}
        >
          Rp19 TRILIUN
        </div>
      </div>

      {/* sitiran kecil: sumber angka + kredit foto */}
      <div
        style={{
          position: "absolute",
          top: 1500,
          left: 90,
          width: 900,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 19,
          lineHeight: 1.4,
          color: SECOND,
          opacity: 0.65,
        }}
      >
        Angka: pengakuan Kiyosaki (2024) · $1,2 M × kurs ±Rp16.000 · figur persis, batang dimampatkan
        <br />
        Foto: Gage Skidmore, CC BY-SA 3.0, via Wikimedia Commons
      </div>
    </AbsoluteFill>
  );
};
