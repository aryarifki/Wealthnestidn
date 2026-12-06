import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #7 — "INVESTASI BUKAN MESIN PENGUBAH NASIB", Format 2 Kinetik.
// Gaya sampul Format 2 (aturan sampul BRAND.md): poster tipografi kinetik,
// TANPA maskot, branding logo + strip sosial TENGAH ATAS (opacity 0,4),
// judul Anton raksasa, baris kail Baloo ExtraBold, satu angka pahlawan,
// diagram pendukung dari angka sungguhan, sitiran kecil.
// Palet: Palet Warna Resmi Terminal MODE TERANG (variasi sampul: Ponzi
// terang lama, FUTR gelap -> video #7 terang Terminal).
// Zona Aman Platform: semua elemen esensial di kotak x 90..990, y <= 1530.
//
// Matematika modal dari naskah (terverifikasi): imbal hasil 10% setahun —
// Rp200 ribu menghasilkan Rp20 ribu, Rp2 miliar menghasilkan Rp200 juta;
// persen sama, hasil terpaut 10.000x lipat. Diagram pendukung memakai skala
// visual termampat seperti di video v3: kejujuran pada figur yang tercantum,
// bukan proporsi harfiah tinggi batang (keterangan tercantum di sampul).
// ATURAN METADATA TERKUNCI: tanpa kata judi/judol/slot/gacor di sampul.

const BG = "#F9EDE1";
const LAYER = "#E7D8CB";
const LAYER_BAR = "#E2D1C4";
const CARD = "#FFFFFF";
const INK = "#1E1A17";
const SECOND = "#4E453F";
const ACCENT = "#8C5000";
const ACCENT_CONT = "#FFDCC2";
const ACCENT_CONT_ON = "#2D1600";
const POS = "#166534";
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

/** Branding tengah atas mode terang: logo mark hitam + strip sosial opacity 0,4. */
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

// Kolom fakta modal: label, figur persis, dan batang skala termampat
// (batang modal abu-lapisan, batang hasil hijau positif).
const KolomModal: React.FC<{
  x: number;
  label: string;
  figur: string;
  modalH: number;
  hasilH: number;
}> = ({ x, label, figur, modalH, hasilH }) => {
  const BASE = 1494;
  return (
    <div style={{ position: "absolute", top: 0, left: 0 }}>
      <div
        style={{
          position: "absolute",
          top: 1340,
          left: x,
          fontFamily: ANTON,
          fontSize: 30,
          letterSpacing: 3,
          color: ACCENT,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1378,
          left: x,
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 35,
          color: INK,
          whiteSpace: "nowrap",
        }}
      >
        {figur}
      </div>
      <div
        style={{
          position: "absolute",
          top: BASE - modalH,
          left: x,
          width: 118,
          height: modalH,
          backgroundColor: LAYER_BAR,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: BASE - hasilH,
          left: x + 142,
          width: 118,
          height: hasilH,
          backgroundColor: POS,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: BASE,
          left: x,
          width: 260,
          height: 4,
          backgroundColor: LINE,
        }}
      />
    </div>
  );
};

export const CoverOpini: React.FC = () => {
  useFontsReady([
    "400 172px 'Anton'",
    "400 180px 'Anton'",
    "400 54px 'Anton'",
    "400 40px 'Anton'",
    "400 30px 'Anton'",
    "800 54px 'Baloo'",
    "700 38px 'Baloo'",
    "800 35px 'Jakarta'",
    "700 20px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      {/* latar terang radial + grain (pola CoverPonzi/Futr, palet Terminal terang) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, ${BG} 55%, ${LAYER} 100%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />

      <Kepala />

      {/* chip penanda opini */}
      <div
        style={{
          position: "absolute",
          top: 246,
          left: 90,
          backgroundColor: ACCENT_CONT,
          borderRadius: 16,
          padding: "12px 28px 8px",
        }}
      >
        <span
          style={{
            fontFamily: ANTON,
            fontSize: 40,
            letterSpacing: 5,
            color: ACCENT_CONT_ON,
          }}
        >
          OPINI TIDAK POPULER
        </span>
      </div>

      {/* judul dominan Anton: INVESTASI / BUKAN / MESIN KAYA */}
      <div
        style={{
          position: "absolute",
          top: 322,
          left: 90,
          fontFamily: ANTON,
          lineHeight: 1.04,
        }}
      >
        <div style={{ fontSize: 172, color: INK }}>INVESTASI</div>
        <div style={{ fontSize: 172, color: ACCENT }}>BUKAN</div>
        <div style={{ fontSize: 172, color: INK }}>
          MESIN KAYA<span style={{ color: ACCENT }}>.</span>
        </div>
      </div>

      {/* baris kail: Baloo ExtraBold (aturan sampul terkunci) */}
      <div
        style={{
          position: "absolute",
          top: 884,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.18,
          color: SECOND,
        }}
      >
        yang kaya makin kaya,
        <br />
        yang kecil menunggu
      </div>

      {/* blok angka pahlawan: 10.000x di atas blok aksen */}
      <div
        style={{
          position: "absolute",
          top: 1040,
          left: 90,
          width: 900,
          height: 268,
          backgroundColor: ACCENT,
          boxShadow: "0 18px 40px rgba(30,26,23,0.25)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 42,
            fontFamily: ANTON,
            fontSize: 54,
            letterSpacing: 5,
            color: "#FFFFFF",
          }}
        >
          SELISIH HASIL
        </div>
        <div
          style={{
            position: "absolute",
            top: 82,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ANTON,
            fontSize: 180,
            lineHeight: 1,
            color: "#FFFFFF",
          }}
        >
          10.000×
        </div>
      </div>

      {/* diagram pendukung: matematika modal kedua sisi, skala termampat */}
      <KolomModal x={90} label="MODAL KECIL" figur="Rp200 RB → +Rp20 RB" modalH={40} hasilH={22} />
      <KolomModal x={560} label="MODAL BESAR" figur="Rp2 M → +Rp200 JT" modalH={56} hasilH={46} />

      {/* sitiran kecil */}
      <div
        style={{
          position: "absolute",
          top: 1504,
          left: 90,
          width: 900,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 20,
          color: SECOND,
          opacity: 0.65,
        }}
      >
        Ilustrasi: imbal hasil 10% per tahun · tinggi batang dimampatkan
      </div>
    </AbsoluteFill>
  );
};
