import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #14 "Pasar Bukan Meja Judi" — poster tipografi kinetik
// Format 2, Mode Terminal GELAP (bergantian dari sampul #13 yang terang).
// Teks persis paket Bagian G (8 kata; label "6 kata" di paket adalah
// salah hitung paket, teksnya yang dipakai):
//   baris kail (Baloo ExtraBold, #EBE0D9): RUGI SEKALI 50%,
//   judul utama (Anton raksasa, aksen #FFB879): BUTUH +100% CUMA BUAT IMPAS
// Angka pahlawan +100% dengan diagram dua batang terpadu (-50% merah vs
// +100% aksen menyentuh garis IMPAS). Tanpa maskot, tanpa teks
// "PSIKOLOGI UANG", steril kata sensitif. Logo mark putih tengah atas +
// strip sosial opasitas 0,4. Sitiran kecil: Matematika Pemulihan Modal.

const BG = "#141210";
const PANEL = "#1C1916";
const INK = "#EBE0D9";
const ACCENT = "#FFB879";
const NEG = "#F43F5E";
const LINE = "#52443C";
const SUB = "#D7C2B4";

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

export const CoverJudi: React.FC = () => {
  useFontsReady(['40px Anton', '800 40px Baloo', '700 40px Jakarta']);
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <FontStyles />
      <div style={{ position: "absolute", top: 44, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Img src={staticFile("logo-mark-white.png")} style={{ width: 76, height: 76 }} />
        <div style={{ opacity: 0.4, display: "flex", alignItems: "center", gap: 12 }}>
          <GlyphIG /><GlyphTT /><GlyphYT />
          <span style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: 30, color: INK }}>@wealthnestidn</span>
        </div>
      </div>

      <div style={{ position: "absolute", top: 258, left: 90, right: 90, textAlign: "center" }}>
        <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: 84, color: INK, letterSpacing: 1 }}>
          RUGI SEKALI 50%,
        </div>
        <div style={{ fontFamily: "Anton", fontSize: 148, lineHeight: 1.04, color: ACCENT, marginTop: 26 }}>
          BUTUH +100%<br />CUMA BUAT IMPAS
        </div>
      </div>

      {/* Diagram dua batang terpadu: skala visual termampat, figur persis. */}
      <svg width={900} height={520} viewBox="0 0 900 520" style={{ position: "absolute", left: 90, top: 985 }}>
        <rect x={0} y={0} width={900} height={520} rx={28} fill={PANEL} />
        <line x1={70} y1={150} x2={830} y2={150} stroke={ACCENT} strokeWidth={5} strokeDasharray="16 11" />
        <text x={70} y={112} fontFamily="Jakarta" fontWeight={700} fontSize={44} fill={ACCENT}>IMPAS</text>
        <rect x={190} y={330} width={150} height={120} fill={NEG} />
        <text x={265} y={300} fontFamily="Anton" fontSize={64} fill={NEG} textAnchor="middle">-50%</text>
        <rect x={560} y={150} width={150} height={300} fill={ACCENT} />
        <text x={635} y={112} fontFamily="Anton" fontSize={64} fill={ACCENT} textAnchor="middle">+100%</text>
        <line x1={70} y1={450} x2={830} y2={450} stroke={LINE} strokeWidth={5} />
      </svg>

      <div style={{ position: "absolute", top: 1565, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ fontFamily: "Jakarta", fontWeight: 500, fontSize: 30, color: SUB }}>
          Matematika Pemulihan Modal · Wealthnest IDN
        </span>
      </div>
    </AbsoluteFill>
  );
};
export default CoverJudi;
