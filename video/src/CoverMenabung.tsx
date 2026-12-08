import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #12 — "MENABUNG SAJA TIDAK MEMBUATMU KAYA", Seri Opini
// Kontra-Intuitif, Format 2 Kinetik. Gaya sampul Format 2 terkunci
// (BRAND.md): poster tipografi kinetik TANPA maskot, logo hitam-putih +
// strip sosial TENGAH ATAS (opacity 0,4), judul Anton raksasa, baris kail
// Baloo ExtraBold, satu angka pahlawan, diagram pendukung dari data
// naskah, sitiran kecil, TANPA banner "PSIKOLOGI UANG".
// Palet Terminal MODE GELAP (bergantian: #11 terang -> #12 gelap).
// Zona aman: elemen esensial x 90..990, dasar <= y 1530.
//
// Angka pahlawan "21,8%": daya beli riil Rp10 juta yang ditabung 10 tahun
// pada bunga 0,5% melawan inflasi 3% menyusut 21,8% (perhitungan blok
// verifikasi naskah: nilai riil Rp7.821.470 dari Rp10.000.000). Diagram
// pendukung: dua batang sebanding — tabungan Rp10.511.401 vs harga
// keranjang yang sama Rp13.439.164 sesudah 10 tahun.

const BG = "#141210";
const DEEP = "#0B0A08";
const CARD = "#2B2622";
const INK = "#EBE0D9";
const SECOND = "#D7C2B4";
const ACCENT = "#FFB879";
const ACCENT_ON = "#4B2800";
const ACCENT_CONT = "#6B3B00";
const ACCENT_CONT_ON = "#FFDCC2";
const NEG = "#F43F5E";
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

/** Branding tengah atas mode gelap: logo mark putih + strip sosial 0,4. */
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

// Diagram pendukung: batang tabungan vs batang harga keranjang sesudah
// 10 tahun, skala sama persis (lebar ∝ nilai), figur persis tertulis.
const DiagramBatang: React.FC = () => (
  <svg width="900" height="240" viewBox="0 0 900 240">
    {/* batang tabungan: 10.511.401 / 13.439.164 * 880 = 688 */}
    <rect x="6" y="18" width="688" height="62" rx="10" fill={ACCENT} />
    <text x="6" y="122" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="30" fill={INK}>
      TABUNGANMU · Rp10.511.401
    </text>
    {/* batang harga: 880 penuh */}
    <rect x="6" y="140" width="880" height="62" rx="10" fill={NEG} />
    <text x="6" y="232" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="30" fill={INK}>
      HARGA KERANJANG YANG SAMA · Rp13.439.164
    </text>
  </svg>
);

export const CoverMenabung: React.FC = () => {
  useFontsReady([
    "400 150px 'Anton'",
    "400 64px 'Anton'",
    "800 54px 'Baloo'",
    "700 38px 'Baloo'",
    "700 30px 'Jakarta'",
    "700 24px 'Jakarta'",
    "700 21px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, #211D1A 0%, ${BG} 58%, ${DEEP} 135%)`,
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
        <div style={{ fontSize: 156, color: INK }}>MENABUNG SAJA</div>
        <div style={{ fontSize: 112, color: ACCENT }}>TIDAK MEMBUATMU</div>
        <div style={{ fontSize: 190, color: INK }}>KAYA</div>
      </div>

      {/* baris kail Baloo ExtraBold */}
      <div
        style={{
          position: "absolute",
          top: 838,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.18,
          color: SECOND,
        }}
      >
        uangmu bertambah,
        <br />
        daya belinya menyusut.
      </div>

      {/* diagram pendukung: tabungan vs harga keranjang */}
      <div style={{ position: "absolute", top: 986, left: 90 }}>
        <DiagramBatang />
      </div>

      {/* blok angka pahlawan: 21,8% */}
      <div
        style={{
          position: "absolute",
          top: 1270,
          left: 90,
          width: 900,
          height: 220,
          backgroundColor: NEG,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ position: "absolute", top: 30, left: 44, fontFamily: ANTON, fontSize: 140, color: "#FFFFFF" }}>
          −21,8%
        </div>
        <div style={{ position: "absolute", top: 34, left: 520, fontFamily: ANTON, fontSize: 50, lineHeight: 1.08, color: "#FFFFFF" }}>
          DAYA BELI
          <br />
          HILANG
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 16,
            left: 522,
            width: 350,
            lineHeight: 1.25,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 21,
            color: "#FFFFFF",
            opacity: 0.92,
          }}
        >
          dalam 10 tahun ditabung saja — inflasi 3,01% yoy (BPS, Nov 2026)
        </div>
      </div>
    </AbsoluteFill>
  );
};
