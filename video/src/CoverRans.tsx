import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video #9 — "RANS: BELI TERBESAR, JUAL TERBESAR", Format 1 Jejak
// Tape. Aturan sampul Format 1 = gaya Format 2 (BRAND.md, dikunci
// 2026-12-06): poster tipografi kinetik TANPA maskot, branding logo +
// strip sosial TENGAH ATAS (opacity 0,4), judul Anton raksasa, baris kail
// Baloo ExtraBold, satu angka pahlawan, diagram pendukung dari angka
// sungguhan, sitiran kecil. Palet: Palet Warna Resmi Terminal MODE TERANG
// (variasi sampul bergantian: video #8 gelap -> video #9 terang).
// Zona Aman Platform: elemen esensial di kotak x 90..990, y <= 1530.
//
// Angka terverifikasi (header naskah video #9, SMtracker/bandarmology,
// query ulang 2026-12-07): penutupan 26/11 83; 27/11 83; 30/11 84; 1/12 86;
// 2/12 116 (+34,9% sehari); 3/12 108; 4/12 101. Volume 2/12 440,8 jt lembar
// = 27,9x dari 1/12. Broker CP pembeli bersih terbesar 2/12 (+Rp2,85 M),
// penjual bersih terbesar 3/12 (-Rp2,88 M). Diagram pendukung: jalur harga
// penutupan persis ketujuh sesi itu.

const BG = "#F9EDE1";
const LAYER = "#E7D8CB";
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

// Jalur harga penutupan persis: 83, 83, 84, 86, 116, 108, 101
// (26/11, 27/11, 30/11, 1/12, 2/12, 3/12, 4/12). Skala y: 75..135 -> 268..28.
const TITIK: { x: number; v: number; tgl: string }[] = [
  { x: 70, v: 83, tgl: "26/11" },
  { x: 195, v: 83, tgl: "27/11" },
  { x: 320, v: 84, tgl: "30/11" },
  { x: 445, v: 86, tgl: "1/12" },
  { x: 570, v: 116, tgl: "2/12" },
  { x: 695, v: 108, tgl: "3/12" },
  { x: 820, v: 101, tgl: "4/12" },
];
const ySkala = (v: number) => 268 - ((v - 75) * 240) / 60;

const GrafikHarga: React.FC = () => (
  <svg width="900" height="300" viewBox="0 0 900 300">
    {/* garis dasar 83 */}
    <line x1="40" y1={ySkala(83)} x2="860" y2={ySkala(83)} stroke={LINE} strokeWidth="2" strokeDasharray="8 8" />
    {/* segmen naik (ke puncak 116) dan turun (ke 101) */}
    <polyline
      points={TITIK.slice(0, 5).map((t) => `${t.x},${ySkala(t.v)}`).join(" ")}
      fill="none"
      stroke={POS}
      strokeWidth="7"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <polyline
      points={TITIK.slice(4).map((t) => `${t.x},${ySkala(t.v)}`).join(" ")}
      fill="none"
      stroke={NEG}
      strokeWidth="7"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {TITIK.map((t, i) => (
      <g key={i}>
        <circle
          cx={t.x}
          cy={ySkala(t.v)}
          r={i === 4 ? 13 : 9}
          fill={i === 4 ? ACCENT : i > 4 ? NEG : POS}
          stroke={CARD}
          strokeWidth="4"
        />
        <text
          x={t.x}
          y={ySkala(t.v) - (i === 4 ? 30 : 24)}
          textAnchor="middle"
          fontFamily="Anton"
          fontSize={i === 4 ? 44 : 30}
          fill={i === 4 ? ACCENT : INK}
        >
          {t.v}
        </text>
        <text
          x={t.x}
          y={292}
          textAnchor="middle"
          fontFamily="Jakarta"
          fontWeight="700"
          fontSize="21"
          fill={SECOND}
        >
          {t.tgl}
        </text>
      </g>
    ))}
  </svg>
);

export const CoverRans: React.FC = () => {
  useFontsReady([
    "400 190px 'Anton'",
    "400 118px 'Anton'",
    "400 44px 'Anton'",
    "400 40px 'Anton'",
    "400 32px 'Anton'",
    "800 52px 'Baloo'",
    "700 38px 'Baloo'",
    "700 19px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      {/* latar terang radial + grain (pola CoverOpini) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, ${BG} 55%, ${LAYER} 100%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />

      <Kepala />

      {/* chip identitas emiten */}
      <div
        style={{
          position: "absolute",
          top: 245,
          left: 90,
          backgroundColor: ACCENT_CONT,
          borderRadius: 14,
          padding: "12px 26px 9px",
        }}
      >
        <span
          style={{
            fontFamily: ANTON,
            fontSize: 32,
            letterSpacing: 3,
            color: ACCENT_CONT_ON,
          }}
        >
          SAHAM RAFFI AHMAD &amp; NAGITA SLAVINA
        </span>
      </div>

      {/* judul dominan Anton: RANS / MELEDAK */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 90,
          fontFamily: ANTON,
          lineHeight: 1.04,
        }}
      >
        <div style={{ fontSize: 190, color: INK }}>RANS</div>
        <div style={{ fontSize: 190, color: ACCENT }}>MELEDAK</div>
      </div>

      {/* baris kail: Baloo ExtraBold (aturan sampul terkunci) */}
      <div
        style={{
          position: "absolute",
          top: 752,
          left: 92,
          width: 896,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 52,
          lineHeight: 1.18,
          color: SECOND,
        }}
      >
        pembeli terbesarnya kabur keesokan harinya
      </div>

      {/* diagram pendukung: jalur harga penutupan persis 7 sesi */}
      <div
        style={{
          position: "absolute",
          top: 900,
          left: 90,
          width: 900,
          backgroundColor: CARD,
          border: `3px solid ${LINE}`,
          borderRadius: 18,
          padding: "18px 0 6px",
          boxShadow: "0 12px 30px rgba(30,26,23,0.10)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            padding: "0 34px",
          }}
        >
          <span
            style={{
              fontFamily: ANTON,
              fontSize: 30,
              letterSpacing: 3,
              color: INK,
            }}
          >
            HARGA PENUTUPAN
          </span>
          <span
            style={{
              fontFamily: ANTON,
              fontSize: 30,
              letterSpacing: 2,
              color: ACCENT,
            }}
          >
            VOLUME 2/12: 27,9×
          </span>
        </div>
        <GrafikHarga />
      </div>

      {/* blok angka pahlawan: +34,9% di atas blok aksen (teks putih di atas cokelat) */}
      <div
        style={{
          position: "absolute",
          top: 1295,
          left: 90,
          width: 900,
          height: 190,
          backgroundColor: ACCENT,
          boxShadow: "0 18px 40px rgba(30,26,23,0.25)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 42,
            fontFamily: ANTON,
            fontSize: 40,
            letterSpacing: 5,
            color: ACCENT_ON,
          }}
        >
          NAIK DALAM SEHARI · 2 DESEMBER
        </div>
        <div
          style={{
            position: "absolute",
            top: 66,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ANTON,
            fontSize: 118,
            lineHeight: 1,
            color: ACCENT_ON,
          }}
        >
          +34,9%
        </div>
      </div>

      {/* sitiran kecil: sumber data */}
      <div
        style={{
          position: "absolute",
          top: 1520,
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
        Data: SMtracker (bandarmology) · harga penutupan &amp; aktivitas broker BEI, 26 Nov–4 Des 2026 · figur persis
      </div>
    </AbsoluteFill>
  );
};
