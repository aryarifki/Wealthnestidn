import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Palet Pastel Terminal (BRAND.md)
const BG = "#F9EDE1";
const INK = "#1E1A17";
const MUTED = "#4E453F";
const PRIMARY = "#8C5000";
const AMBER = "#FFC24D";
const RED = "#C62828";
const GREEN = "#2E7D32";
const PANEL = "#FFFFFF";

const Header: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 64,
      left: 0,
      right: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 22,
    }}
  >
    <Img
      src={staticFile("logo.webp")}
      style={{ width: 92, height: 92, borderRadius: 20 }}
    />
    <div
      style={{
        fontFamily: "Jakarta",
        fontWeight: 800,
        fontSize: 44,
        letterSpacing: 6,
        color: PRIMARY,
      }}
    >
      WEALTHNEST IDN
    </div>
  </div>
);

const Footer: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 70,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        fontFamily: "Jakarta",
        fontWeight: 700,
        fontSize: 34,
        letterSpacing: 4,
        color: MUTED,
        backgroundColor: PANEL,
        border: `3px solid #D7C2B4`,
        padding: "14px 34px",
        borderRadius: 999,
      }}
    >
      SERI PSIKOLOGI UANG
    </div>
  </div>
);

const Base: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useFontsReady([
    "800 100px Jakarta",
    "700 40px Jakarta",
    "800 100px Baloo",
    "400 100px 'Archivo Black'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <FontStyles />
      <Header />
      {children}
      <Footer />
    </AbsoluteFill>
  );
};

/** Cover A: pertanyaan raksasa + grafik jatuh. */
export const CoverA: React.FC = () => (
  <Base>
    <div
      style={{
        position: "absolute",
        top: 330,
        left: 70,
        right: 70,
        fontFamily: "Jakarta",
        fontWeight: 800,
        color: INK,
        lineHeight: 1.04,
      }}
    >
      <div style={{ fontSize: 118 }}>KENAPA KAMU</div>
      <div style={{ fontSize: 300, color: RED, lineHeight: 1.0 }}>PANIK</div>
      <div style={{ fontSize: 118 }}>JUAL SAHAM?</div>
    </div>
    <svg
      width="940"
      height="430"
      viewBox="0 0 940 430"
      style={{ position: "absolute", left: 70, bottom: 300 }}
    >
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 60 + i * 140;
        const top = 40 + i * 48;
        const h = 150 - i * 12;
        return (
          <g key={i}>
            <line x1={x + 35} y1={top - 26} x2={x + 35} y2={top + h + 26} stroke={RED} strokeWidth="10" />
            <rect x={x} y={top} width="70" height={h} rx="8" fill={RED} />
          </g>
        );
      })}
      <path d="M40 60 L880 330" stroke={AMBER} strokeWidth="14" strokeLinecap="round" />
      <path d="M880 330 l-64 -6 M880 330 l-14 -62" stroke={AMBER} strokeWidth="14" strokeLinecap="round" fill="none" />
    </svg>
  </Base>
);

/** Cover B: tombol JUAL raksasa + hook jarimu. */
export const CoverB: React.FC = () => (
  <Base>
    <div
      style={{
        position: "absolute",
        top: 320,
        left: 70,
        right: 70,
        fontFamily: "Baloo",
        fontWeight: 800,
        color: INK,
        lineHeight: 1.08,
        fontSize: 122,
      }}
    >
      JARIMU LEBIH <span style={{ color: RED }}>CEPAT</span> DARI OTAKMU
    </div>
    <div
      style={{
        position: "absolute",
        left: 140,
        right: 140,
        bottom: 330,
        backgroundColor: RED,
        borderRadius: 60,
        padding: "64px 0",
        textAlign: "center",
        boxShadow: "0 26px 0 #7F1D1D",
      }}
    >
      <span
        style={{
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 150,
          letterSpacing: 10,
          color: "#FFFFFF",
        }}
      >
        JUAL
      </span>
    </div>
    <div
      style={{
        position: "absolute",
        bottom: 255,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: "Jakarta",
        fontWeight: 700,
        fontSize: 38,
        color: MUTED,
      }}
    >
      tombol yang paling sering ditekan saat panik
    </div>
  </Base>
);

/** Cover C: angka kontras 3 menit vs 3 bulan (versi bersih, satu baris per angka). */
export const CoverC: React.FC = () => (
  <Base>
    <div
      style={{
        position: "absolute",
        top: 400,
        left: 70,
        right: 70,
        fontFamily: "'Archivo Black'",
        color: INK,
        lineHeight: 1.05,
      }}
    >
      <div style={{ fontSize: 172, color: RED, whiteSpace: "nowrap" }}>3 MENIT</div>
      <div
        style={{
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 62,
          color: MUTED,
          margin: "34px 0",
          letterSpacing: 4,
        }}
      >
        MENGHAPUS
      </div>
      <div style={{ fontSize: 172, whiteSpace: "nowrap" }}>3 BULAN</div>
      <div style={{ position: "relative", width: "fit-content", marginTop: 10 }}>
        <span style={{ fontSize: 172, color: GREEN }}>CUAN</span>
        <span
          style={{
            position: "absolute",
            left: "-4%",
            top: "46%",
            width: "108%",
            height: 30,
            backgroundColor: RED,
            transform: "rotate(-3deg)",
            borderRadius: 8,
          }}
        />
      </div>
    </div>
  </Base>
);
