import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #15 "Utang Negara" — poster tipografi kinetik Format 2,
// Mode Terminal TERANG (bergantian dari sampul #14 yang gelap).
// Kail (Baloo ExtraBold): KENAPA UTANG INDONESIA
// Angka pahlawan (Anton raksasa, aksen): Rp9.920 TRILIUN
// Diagram data sungguhan: pengukur rasio utang 40,75% PDB terhadap
// batas undang-undang 60%. Logo mark HITAM tengah atas (latar terang)
// + strip sosial opasitas 0,4. Tanpa maskot, tanpa teks "PSIKOLOGI
// UANG". Sitiran kecil: DJPPR Kementerian Keuangan.

const BG = "#F9EDE1";
const PANEL = "#FFFFFF";
const INK = "#1E1A17";
const SUB = "#4E453F";
const ACCENT = "#8C5000";
const NEG = "#991B1B";
const LINE = "#D7C2B4";
const LAPIS = "#EDDFD3";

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

export const CoverUtangNegara: React.FC = () => {
  useFontsReady(['40px Anton', '800 40px Baloo', '700 40px Jakarta']);
  const cx = 450; const cy = 330; const r = 235;
  const pol = (v: number, rr: number) => {
    const a = (180 - (v / 60) * 180) * Math.PI / 180;
    return { x: cx + rr * Math.cos(a), y: cy - rr * Math.sin(a) };
  };
  const p0 = pol(0, r); const p60 = pol(60, r); const p54 = pol(54, r);
  const ujung = pol(40.75, r - 44);
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <FontStyles />
      <div style={{ position: "absolute", top: 44, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Img src={staticFile("logo-mark-black.png")} style={{ width: 76, height: 76 }} />
        <div style={{ opacity: 0.4, display: "flex", alignItems: "center", gap: 12 }}>
          <GlyphIG /><GlyphTT /><GlyphYT />
          <span style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: 30, color: INK }}>@wealthnestidn</span>
        </div>
      </div>

      <div style={{ position: "absolute", top: 250, left: 90, right: 90, textAlign: "center" }}>
        <div style={{ fontFamily: "Baloo", fontWeight: 800, fontSize: 82, color: INK, letterSpacing: 1 }}>
          KENAPA UTANG INDONESIA
        </div>
        <div style={{ fontFamily: "Anton", fontSize: 218, lineHeight: 1.02, color: ACCENT, marginTop: 30 }}>
          Rp9.920
        </div>
        <div style={{ fontFamily: "Anton", fontSize: 118, lineHeight: 1.05, color: INK, letterSpacing: 2 }}>
          TRILIUN RUPIAH
        </div>
      </div>

      {/* Diagram pengukur rasio: busur 0-60, zona merah 54-60, jarum 40,75. */}
      <svg width={900} height={560} viewBox="0 0 900 560" style={{ position: "absolute", left: 90, top: 950 }}>
        <rect x={0} y={0} width={900} height={560} rx={28} fill={PANEL} />
        <path d={`M${p0.x} ${p0.y} A${r} ${r} 0 0 1 ${p60.x} ${p60.y}`} fill="none" stroke={LAPIS} strokeWidth={36} />
        <path d={`M${p54.x} ${p54.y} A${r} ${r} 0 0 1 ${p60.x} ${p60.y}`} fill="none" stroke={NEG} strokeWidth={36} />
        {[0, 15, 30, 45, 60].map((v) => {
          const a = pol(v, r + 34); const b = pol(v, r - 30);
          return (
            <g key={v}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={SUB} strokeWidth={5} />
              <text x={pol(v, r + 66).x} y={pol(v, r + 66).y + 11} fontFamily="Jakarta" fontWeight={700} fontSize={36} fill={SUB} textAnchor="middle">{v}</text>
            </g>
          );
        })}
        <line x1={cx} y1={cy} x2={ujung.x} y2={ujung.y} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={19} fill={INK} />
        <text x={cx} y={cy + 108} fontFamily="Anton" fontSize={96} fill={ACCENT} textAnchor="middle">40,75%</text>
        <text x={cx} y={cy + 168} fontFamily="Jakarta" fontWeight={700} fontSize={40} fill={SUB} textAnchor="middle">DARI PDB</text>
        <text x={885} y={cy - 140} fontFamily="Jakarta" fontWeight={700} fontSize={34} fill={NEG} textAnchor="end">BATAS UU 60%</text>
        <line x1={60} y1={cy + 205} x2={840} y2={cy + 205} stroke={LINE} strokeWidth={4} />
      </svg>

      <div style={{ position: "absolute", top: 1575, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ fontFamily: "Jakarta", fontWeight: 500, fontSize: 30, color: SUB }}>
          Data: DJPPR Kementerian Keuangan, 31 Maret 2026 · Wealthnest IDN
        </span>
      </div>
    </AbsoluteFill>
  );
};
