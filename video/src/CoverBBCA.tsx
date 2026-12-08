import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #13 — Jejak Tape BBCA (Format 1).
// Poster tipografi kinetik TANPA maskot (aturan cover BRAND.md): Anton
// raksasa, Baloo ExtraBold baris kail, SATU angka pahlawan (+Rp516,90 M),
// diagram data nyata (tangga akumulasi dua langkah yang terverifikasi:
// 4 hari pertama Rp229,35 M turunan + hari 4 Des Rp287,55 M = Rp516,90 M),
// logo W hitam-putih tengah atas + strip sosial 0,4, palet terminal
// MODE TERANG (alternasi dari cover #12 yang gelap), sitasi kecil sumber
// data + tanggal tape. Identitas emiten: logo ASLI BCA (berkas resmi
// Wikimedia Commons, diunduh 2026-12-08) di atas kartu putih, apa adanya.
// REVISI v2 (BRAND #16): logo resmi adalah identitas utama sampul; kode
// saham "BBCA" hanya teks kecil di kanan atas kartu logo — judul ticker
// Anton raksasa v1 dicabut.
// REVISI v3 (Adryan 2026-12-09, BRAND #16 diamendemen): THUMBNAVER tidak
// memakai kode saham sama sekali — badge "BBCA" dicabut dari kartu logo.
// Khusus BBCA cukup logo resmi saja, tanpa nama perusahaan dan tanpa
// kode, karena logotype "BCA" sudah termuat di dalam logonya dan logo itu
// dikenal universal sebagai Bank BCA. (Perlakuan kode kecil di kanan atas
// logo kini hanya berlaku untuk VIDEO, bukan thumbnail.)
// Zona aman: elemen esensial x 90..990, dasar <= y 1530.
// Kejujuran data: tinggi anak tangga proporsional terhadap nilai rupiah
// pada sumbu yang sama; tidak ada seri harian yang direkayasa.

const BG = "#F9EDE1";
const LAPIS = "#F3E7DB";
const CARD = "#FFFFFF";
const INK = "#1E1A17";
const SECOND = "#4E453F";
const ACCENT = "#8C5000";
const ACCENT_BG = "#FFDCC2";
const POS = "#166534";
const LINE = "#D7C2B4";
const ANTON = "Anton";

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

/** Tekstur titik latar sangat redup (tekstur, bukan isi). */
const TeksturTitik: React.FC = () => {
  const dots: React.ReactNode[] = [];
  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 9; col++) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={60 + col * 120 + (row % 2 === 0 ? 0 : 60)}
          cy={70 + row * 124}
          r={3}
          fill={SECOND}
          opacity={0.06}
        />,
      );
    }
  }
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {dots}
    </svg>
  );
};

// ---- Panel tangga akumulasi: dua langkah terverifikasi pada sumbu sama ----
// Plot: lebar 900; dasar y=330; skala 0,5 px per Rp1 M:
// langkah 1 (4 hari pertama, turunan) 229,35 -> tinggi 115
// langkah 2 (total 5 hari) 516,90 -> tinggi 258
const SKALA = 0.5;
const DASAR = 330;
const PanelTangga: React.FC = () => {
  const h1 = 229.35 * SKALA;
  const h2 = 516.9 * SKALA;
  return (
    <svg width="900" height="400" viewBox="0 0 900 400">
      <rect x="1" y="1" width="898" height="398" rx="24" fill={CARD} stroke={LINE} strokeWidth="2" />
      <text x="40" y="52" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="24" fill={SECOND}>
        AKUMULASI NET BELI YU (CGS)
      </text>
      {/* anak tangga */}
      <rect x="70" y={DASAR - h1} width="330" height={h1} fill={ACCENT_BG} stroke={ACCENT} strokeWidth="3" />
      <rect x="470" y={DASAR - h2} width="330" height={h2} fill={ACCENT} />
      {/* panah kenaikan pada riser */}
      <path d={`M 435 ${DASAR - h1 - 8} L 435 ${DASAR - h2 + 26}`} stroke={POS} strokeWidth="7" strokeLinecap="round" />
      <path d={`M 419 ${DASAR - h2 + 44} L 435 ${DASAR - h2 + 18} L 451 ${DASAR - h2 + 44}`} fill="none" stroke={POS} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {/* figur anak tangga 1 di DALAM batangnya (batang terang, teks
          gelap) agar tidak bertabrakan dengan label riser di atasnya */}
      <text x="235" y={DASAR - h1 + 52} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="42" fill={INK}>
        Rp229,35 M
      </text>
      <text x="635" y={DASAR - h2 - 18} textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="42" fill={INK}>
        Rp516,90 M
      </text>
      {/* label anak tangga */}
      <text x="235" y={DASAR + 42} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="22" fill={SECOND}>
        4 HARI PERTAMA
      </text>
      <text x="635" y={DASAR + 42} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="22" fill={SECOND}>
        TOTAL 5 HARI
      </text>
      {/* label riser: sumbangan hari terakhir (di kiri panah, tidak
          menimpa anak tangga kedua) */}
      <text x="418" y={DASAR - h1 - 16} textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="22" fill={POS}>
        +Rp287,55 M · 4 DES
      </text>
      {/* sumbu dasar */}
      <line x1="40" y1={DASAR} x2="860" y2={DASAR} stroke={LINE} strokeWidth="4" />
    </svg>
  );
};

export const CoverBBCA: React.FC = () => {
  useFontsReady([
    "800 30px 'Baloo'",
    "400 118px 'Anton'",
    "400 104px 'Anton'",
    "800 42px 'Baloo'",
    "800 40px 'Baloo'",
    "700 38px 'Baloo'",
    "700 24px 'Jakarta'",
    "700 22px 'Jakarta'",
    "700 21px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 38%, #FFFFFF 0%, ${BG} 55%, ${LAPIS} 130%)`,
        }}
      />
      <TeksturTitik />

      <Kepala />

      {/* baris identitas: logo asli BCA sebagai identitas utama di kartu
          putih, TANPA kode saham dan tanpa nama perusahaan (BRAND #16
          amendemen 2026-12-09: thumbnail cukup logo resmi saja untuk
          emiten yang logonya memuat logotype nama dan dikenal universal,
          seperti BCA) */}
      <div style={{ position: "absolute", top: 262, left: 90 }}>
        <div
          style={{
            backgroundColor: CARD,
            borderRadius: 20,
            padding: "20px 30px",
            boxShadow: "0 14px 34px rgba(30,26,23,0.16)",
          }}
        >
          <Img src={staticFile("logo-bbca.png")} style={{ width: 470, display: "block" }} />
        </div>
      </div>

      {/* judul dominan Anton */}
      <div style={{ position: "absolute", top: 492, left: 90, fontFamily: ANTON, lineHeight: 1.05 }}>
        <div style={{ fontSize: 118, color: INK }}>UANG ASING MASUK,</div>
        <div style={{ fontSize: 118, color: ACCENT }}>HARGA DIAM SAJA</div>
      </div>

      {/* baris kail Baloo ExtraBold */}
      <div
        style={{
          position: "absolute",
          top: 770,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 40,
          color: SECOND,
          whiteSpace: "nowrap",
        }}
      >
        diborong asing 5 hari — harga cuma +1,68%.
      </div>

      {/* panel tangga akumulasi: elemen visual utama */}
      <div style={{ position: "absolute", top: 838, left: 90 }}>
        <PanelTangga />
      </div>

      {/* sitasi kecil sumber data + tanggal tape */}
      <div
        style={{
          position: "absolute",
          top: 1258,
          left: 92,
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 21,
          color: SECOND,
        }}
      >
        Data: SMtracker · tape broker 4 Des 2026 · harga s.d. 8 Des 2026
      </div>

      {/* blok angka pahlawan tunggal */}
      <div
        style={{
          position: "absolute",
          top: 1300,
          left: 90,
          width: 900,
          height: 218,
          backgroundColor: POS,
          boxShadow: "0 18px 40px rgba(30,26,23,0.28)",
        }}
      >
        <div style={{ position: "absolute", top: 30, left: 42, fontFamily: ANTON, fontSize: 100, lineHeight: 1, color: "#FFFFFF" }}>
          +Rp516,90 M
        </div>
        <div
          style={{
            position: "absolute",
            top: 160,
            left: 44,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 21,
            color: "#FFFFFF",
            opacity: 0.92,
          }}
        >
          net beli YU (CGS International) · akumulasi 5 hari · bukan sinyal beli
        </div>
      </div>
    </AbsoluteFill>
  );
};
