import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #5 — SKEMA PONZI, Format 2 Kinetik (disetujui Adryan 2026-12-05).
// Bahasa visual sama persis dengan VideoPonzi4: latar kertas radial + grain,
// branding logo + strip sosial di TENGAH ATAS (strip opacity 0,4), foto B&W
// domain publik miring dengan panel amber + kurung sudut + kredit kecil,
// angka janji di atas blok aksen amber (pola blok "PINTAR:" di bab Kedok).
// Zona Aman Platform: semua elemen esensial di kotak x 90..990, y <= 1530.

const PAPER = "#F7F5EF";
const INK = "#173F35";
const AMBER = "#F5A623";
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

/** Branding tengah atas Format 2: logo mark hitam + strip sosial opacity 0,4. */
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
          backgroundColor: "#FFFFFF",
          borderRadius: 999,
          padding: "10px 18px",
          boxShadow: "0 6px 18px rgba(23,63,53,0.15)",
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

export const CoverPonzi: React.FC = () => {
  useFontsReady([
    "400 168px 'Anton'",
    "400 320px 'Anton'",
    "400 112px 'Anton'",
    "400 96px 'Anton'",
    "italic 700 54px 'Playfair'",
    "700 38px 'Baloo'",
    "700 21px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, overflow: "hidden" }}>
      <FontStyles />
      {/* latar kertas radial + grain (sama dengan Latar di VideoPonzi4) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, ${PAPER} 52%, #E3DCC8 100%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />

      <Kepala />

      {/* judul dominan, kiri, Anton tinta */}
      <div style={{ position: "absolute", top: 292, left: 90, fontFamily: ANTON, color: INK, lineHeight: 1.04 }}>
        <div style={{ fontSize: 184 }}>SKEMA</div>
        <div style={{ fontSize: 184 }}>
          PONZI<span style={{ color: AMBER }}>.</span>
        </div>
      </div>
      {/* garis bawah amber yang tergambar di bawah judul */}
      <div style={{ position: "absolute", top: 692, left: 92, width: 520, height: 10, backgroundColor: AMBER }} />

      {/* foto Ponzi: panel amber di belakang, foto miring, kurung sudut tinta */}
      <div style={{ position: "absolute", top: 284, left: 600, width: 340, height: 441, transform: "rotate(-5deg)" }}>
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 26,
            width: 340,
            height: 441,
            backgroundColor: AMBER,
          }}
        />
        <div style={{ position: "absolute", top: 0, left: 0, width: 340, height: 441, overflow: "hidden" }}>
          <Img
            src={staticFile("ponzi-portrait.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 110,
              background: `linear-gradient(to bottom, rgba(247,245,239,0), ${PAPER})`,
            }}
          />
        </div>
        <svg
          style={{ position: "absolute", top: -14, left: -14 }}
          width="368"
          height="469"
          viewBox="0 0 368 469"
        >
          <g stroke={INK} strokeWidth="6" fill="none">
            <path d="M6 46 V6 H46" />
            <path d="M322 6 H362 V46" />
            <path d="M362 423 V463 H322" />
            <path d="M46 463 H6 V423" />
          </g>
        </svg>
      </div>
      {/* kredit foto kecil, seperti di video */}
      <div
        style={{
          position: "absolute",
          top: 848,
          right: 92,
          width: 700,
          whiteSpace: "nowrap",
          textAlign: "right",
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 20,
          color: INK,
          opacity: 0.65,
        }}
      >
        Foto: Wikimedia Commons · Domain publik
      </div>

      {/* kata sambung miring dari kalimat pembuka video */}
      <div
        style={{
          position: "absolute",
          top: 782,
          left: 90,
          fontFamily: "Playfair",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 50,
          color: INK,
        }}
      >
        satu orang menjanjikan
      </div>

      {/* blok janji: UNTUNG + 50% tinta di atas blok aksen amber selebar kotak aman */}
      <div
        style={{
          position: "absolute",
          top: 916,
          left: 90,
          width: 900,
          height: 478,
          backgroundColor: AMBER,
          boxShadow: "0 18px 40px rgba(23,63,53,0.22)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 30,
            left: 42,
            fontFamily: ANTON,
            fontSize: 96,
            color: INK,
            letterSpacing: 4,
          }}
        >
          UNTUNG
        </div>
        <div
          style={{
            position: "absolute",
            top: 148,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ANTON,
            fontSize: 300,
            lineHeight: 1,
            color: INK,
          }}
        >
          50%
        </div>
      </div>

      {/* penutup janji di bawah blok */}
      <div
        style={{
          position: "absolute",
          top: 1434,
          left: 90,
          width: 900,
          textAlign: "center",
          fontFamily: ANTON,
          fontSize: 112,
          lineHeight: 1,
          color: INK,
        }}
      >
        DALAM 45 HARI
      </div>
    </AbsoluteFill>
  );
};
