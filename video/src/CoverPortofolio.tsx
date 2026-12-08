import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #11 — "SEMAKIN SERING KAMU MELIHAT PORTOFOLIOMU, SEMAKIN
// BURUK KEPUTUSANMU", Seri Opini Kontra-Intuitif, Format 2 Kinetik. Gaya
// sampul Format 2 terkunci (BRAND.md): poster tipografi kinetik TANPA
// maskot, logo hitam-putih + strip sosial TENGAH ATAS (opacity 0,4), judul
// Anton raksasa, baris kail Baloo ExtraBold, satu angka pahlawan, diagram
// pendukung, sitiran kecil, TANPA banner "PSIKOLOGI UANG".
// Palet Terminal MODE TERANG (bergantian: #10 gelap -> #11 terang).
// Zona aman: elemen esensial x 90..990, dasar <= y 1530.
//
// Angka pahlawan "2x" adalah klaim terverifikasi naskah (kalimat 7):
// kerugian terasa sekitar dua kali lebih menyakitkan daripada keuntungan
// dengan besar yang sama (aversi kerugian, Kahneman & Tversky). Diagram
// pendukung: kisi hari perdagangan setahun, separuhnya merah — klaim
// kalimat 5 naskah (hampir separuh hari berakhir merah bahkan di tahun
// ketika pasar naik).

const BG = "#F9EDE1";
const LAYER = "#F3E7DB";
const CARD = "#FFFFFF";
const INK = "#1E1A17";
const SECOND = "#4E453F";
const ACCENT = "#8C5000";
const ACCENT_ON = "#FFFFFF";
const ACCENT_CONT = "#FFDCC2";
const ACCENT_CONT_ON = "#2D1600";
const POS = "#166534";
const NEG = "#991B1B";
const LINE = "#D7C2B4";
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

/** Branding tengah atas mode terang: logo mark hitam + strip sosial 0,4. */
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
    <Img src={staticFile("logo-mark-black.png")} style={{ width: 76, height: 76 }} />
    <div style={{ opacity: 0.4 }}>
      <div
        style={{
          display: "flex",
          gap: 12,
          backgroundColor: CARD,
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

// Kisi 36 hari perdagangan: 18 merah / 18 hijau berselang pola tetap —
// memvisualkan klaim "hampir separuh hari berakhir merah".
const POLA_HARI: boolean[] = [
  true, false, true, true, false, true, false, false, true,
  false, true, false, false, true, true, false, true, false,
  true, true, false, true, false, false, true, false, true,
  false, false, true, false, true, true, false, true, false,
];
const KisiHari: React.FC = () => (
  <svg width="900" height="252" viewBox="0 0 900 252">
    {POLA_HARI.map((merah, i) => {
      const x = 6 + (i % 9) * 99;
      const y = 6 + Math.floor(i / 9) * 61;
      return (
        <g key={i}>
          <rect x={x} y={y} width="86" height="50" rx="9" fill={merah ? NEG : POS} opacity={merah ? 0.88 : 0.8} />
          <path
            d={merah
              ? `M${x + 30} ${y + 19} L${x + 43} ${y + 32} L${x + 56} ${y + 19}`
              : `M${x + 30} ${y + 32} L${x + 43} ${y + 19} L${x + 56} ${y + 32}`}
            stroke="#FFFFFF" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round"
            opacity={0.9}
          />
        </g>
      );
    })}
  </svg>
);

export const CoverPortofolio: React.FC = () => {
  useFontsReady([
    "400 150px 'Anton'",
    "400 64px 'Anton'",
    "800 54px 'Baloo'",
    "700 38px 'Baloo'",
    "700 24px 'Jakarta'",
    "700 21px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, #FFFFFF 0%, ${BG} 58%, ${LAYER} 135%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />

      <Kepala />

      {/* chip seri */}
      <div
        style={{
          position: "absolute",
          top: 238,
          left: 90,
          backgroundColor: ACCENT_CONT,
          borderRadius: 14,
          padding: "12px 26px 9px",
        }}
      >
        <span style={{ fontFamily: ANTON, fontSize: 36, letterSpacing: 4, color: ACCENT_CONT_ON }}>
          SERI OPINI KONTRA-INTUITIF
        </span>
      </div>

      {/* judul dominan Anton */}
      <div style={{ position: "absolute", top: 318, left: 90, fontFamily: ANTON, lineHeight: 1.04 }}>
        <div style={{ fontSize: 148, color: INK }}>TERLALU SERING</div>
        <div style={{ fontSize: 168, color: ACCENT }}>MELIHAT</div>
        <div style={{ fontSize: 148, color: INK }}>PORTOFOLIO?</div>
      </div>

      {/* baris kail Baloo ExtraBold */}
      <div
        style={{
          position: "absolute",
          top: 806,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.18,
          color: SECOND,
        }}
      >
        rajin mengecek bukan
        <br />
        rajin berinvestasi.
      </div>

      {/* diagram pendukung: kisi hari separuh merah */}
      <div style={{ position: "absolute", top: 972, left: 90 }}>
        <KisiHari />
      </div>
      <div
        style={{
          position: "absolute",
          top: 1240,
          left: 90,
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 2,
          color: SECOND,
        }}
      >
        SEPARUH HARI DALAM SETAHUN BERAKHIR MERAH
      </div>

      {/* blok angka pahlawan: 2x */}
      <div
        style={{
          position: "absolute",
          top: 1310,
          left: 90,
          width: 900,
          height: 220,
          backgroundColor: ACCENT,
          boxShadow: "0 18px 40px rgba(30,26,23,0.25)",
        }}
      >
        <div style={{ position: "absolute", top: 26, left: 44, fontFamily: ANTON, fontSize: 150, color: ACCENT_ON }}>
          2×
        </div>
        <div style={{ position: "absolute", top: 28, left: 330, fontFamily: ANTON, fontSize: 54, lineHeight: 1.05, color: ACCENT_ON }}>
          LEBIH SAKIT
          <br />
          DARIPADA SENANG
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: 332,
            width: 520,
            lineHeight: 1.25,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 21,
            color: ACCENT_ON,
            opacity: 0.92,
          }}
        >
          kerugian terasa ±2× keuntungan yang sama — aversi kerugian (Kahneman &amp; Tversky)
        </div>
      </div>
    </AbsoluteFill>
  );
};
