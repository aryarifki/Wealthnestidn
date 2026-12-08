import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #10 — "SIAPA YANG MENENTUKAN HARGA SAHAM NAIK ATAU TURUN?",
// Format 2 Kinetik. Gaya sampul Format 2 (aturan sampul BRAND.md): poster
// tipografi kinetik, TANPA maskot, branding logo hitam-putih + strip sosial
// TENGAH ATAS (opacity 0,4), judul Anton raksasa, baris kail Baloo
// ExtraBold, satu angka pahlawan, diagram pendukung, sitiran kecil, TANPA
// banner "PSIKOLOGI UANG". Palet Terminal MODE GELAP (selang-seling sampul:
// #8 gelap, #9 terang, #10 gelap).
//
// Angka pahlawan "0 ORANG" adalah klaim naskah itu sendiri (kalimat 1-2:
// tidak ada satu orang pun yang pekerjaannya menentukan harga; bukan
// bursa, bukan direktur, bukan tombol rahasia). Diagram pendukung: tangga
// order book dua sisi dengan pita harga terakhir 1.000 — tangga mekanik
// yang sama dengan visual utama video (bukan data emiten).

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

// Tangga order book statis untuk sampul: offer merah di atas, pita harga
// terakhir aksen di tengah, bid hijau di bawah. Harga tangga mekanik yang
// sama dengan video (basis 1.000, langkah 5).
const TanggaSampul: React.FC = () => {
  const baris = (
    y: number, harga: string, lebarBatang: number, warna: string, sisiKanan: boolean,
  ) => (
    <g>
      <text
        x={450} y={y + 13} textAnchor="middle"
        fontFamily="Anton, sans-serif" fontSize={34} fill={INK}
      >
        {harga}
      </text>
      <rect
        x={sisiKanan ? 478 : 422 - lebarBatang} y={y - 16} width={lebarBatang} height={32} rx={6}
        fill={warna} opacity={0.9}
      />
    </g>
  );
  return (
    <svg width="900" height="316" viewBox="0 0 900 316">
      {baris(28, "1.015", 250, NEG, true)}
      {baris(82, "1.010", 320, NEG, true)}
      {baris(136, "1.005", 205, NEG, true)}
      <rect x={130} y={168} width={640} height={52} rx={10} fill={ACCENT_CONT} />
      <text
        x={450} y={206} textAnchor="middle"
        fontFamily="Anton, sans-serif" fontSize={36} letterSpacing={2} fill={ACCENT_CONT_ON}
      >
        HARGA TERAKHIR · 1.000
      </text>
      {baris(248, "995", 290, POS, false)}
      {baris(302 - 6, "990", 225, POS, false)}
    </svg>
  );
};

export const CoverHargaSaham: React.FC = () => {
  useFontsReady([
    "400 150px 'Anton'",
    "400 128px 'Anton'",
    "400 38px 'Anton'",
    "400 36px 'Anton'",
    "400 34px 'Anton'",
    "800 54px 'Baloo'",
    "700 38px 'Baloo'",
    "700 19px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, #2B2622 0%, ${BG} 55%, ${BG_DEEP} 100%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.06 }} />

      <Kepala />

      {/* chip penanda mekanisme */}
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
        <span
          style={{
            fontFamily: ANTON,
            fontSize: 36,
            letterSpacing: 4,
            color: ACCENT_CONT_ON,
          }}
        >
          MEKANISME PASAR · ORDER BOOK
        </span>
      </div>

      {/* judul dominan Anton */}
      <div
        style={{
          position: "absolute",
          top: 322,
          left: 90,
          fontFamily: ANTON,
          lineHeight: 1.04,
        }}
      >
        <div style={{ fontSize: 150, color: INK }}>SIAPA YANG</div>
        <div style={{ fontSize: 150, color: ACCENT }}>MENENTUKAN</div>
        <div style={{ fontSize: 150, color: INK }}>HARGA SAHAM?</div>
      </div>

      {/* baris kail Baloo ExtraBold */}
      <div
        style={{
          position: "absolute",
          top: 812,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.18,
          color: SECOND,
        }}
      >
        bukan bursa. bukan direktur.
        <br />
        bukan siapa-siapa.
      </div>

      {/* diagram pendukung: tangga order book */}
      <div style={{ position: "absolute", top: 968, left: 90 }}>
        <TanggaSampul />
      </div>

      {/* blok angka pahlawan: 0 ORANG */}
      <div
        style={{
          position: "absolute",
          top: 1330,
          left: 90,
          width: 900,
          height: 228,
          backgroundColor: ACCENT,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 42,
            fontFamily: ANTON,
            fontSize: 38,
            letterSpacing: 4,
            color: ACCENT_ON,
          }}
        >
          YANG PEKERJAANNYA MENENTUKAN HARGA
        </div>
        <div
          style={{
            position: "absolute",
            top: 66,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ANTON,
            fontSize: 128,
            lineHeight: 1,
            color: ACCENT_ON,
          }}
        >
          0 ORANG
        </div>
      </div>

      {/* sitiran kecil */}
      <div
        style={{
          position: "absolute",
          top: 1592,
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
        Harga terbentuk dari antrean order book: harga transaksi terakhir
        <br />
        antara pembeli dan penjual yang berhasil bertemu
      </div>
    </AbsoluteFill>
  );
};

export default CoverHargaSaham;
