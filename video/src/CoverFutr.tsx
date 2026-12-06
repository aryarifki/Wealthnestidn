import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul video uji Format 1 FUTR — gaya sampul FORMAT 2 Kinetik (perintah
// Adryan 2026-12-06), mengikuti pola CoverPonzi: poster tipografi kinetik,
// TANPA maskot, branding logo + strip sosial di TENGAH ATAS (opacity 0,4),
// angka pahlawan di atas blok aksen, kata sambung Baloo ExtraBold, sitiran
// data kecil. Palet: Palet Warna Resmi Terminal MODE GELAP (mengunci
// 2026-12-06, menggantikan skema kertas/zamrud lama).
// Zona Aman Platform: semua elemen esensial di kotak x 90..990, y <= 1530.
//
// Data terverifikasi SMtracker: FUTR sepi di 108, lalu +79,6% dalam 5 sesi
// ke 194 (118 -> 155 -> 155 -> 182 -> 194), tanpa katalis aksi korporasi.

const BG = "#141210";
const BG_DEEP = "#0B0A08";
const LAYER = "#211D1A";
const LAYER_BAR = "#36302A";
const INK = "#EBE0D9";
const SECOND = "#D7C2B4";
const ACCENT = "#FFB879";
const ACCENT_ON = "#4B2800";
const POS = "#10B981";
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

/** Branding tengah atas Format 2 mode gelap: logo mark putih + strip sosial opacity 0,4. */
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

// Deret penutupan ledakan FUTR (data SMtracker): sepi lalu menanjak.
const BARS: { v: number; label?: string; color: string }[] = [
  { v: 108, label: "108", color: LAYER_BAR },
  { v: 118, color: LAYER_BAR },
  { v: 155, color: POS },
  { v: 155, color: POS },
  { v: 182, color: POS },
  { v: 194, label: "194", color: ACCENT },
];
const BAR_BASE = 986;
const BAR_MAX_H = 168;
const BAR_W = 110;
const BAR_GAP = 48;

export const CoverFutr: React.FC = () => {
  useFontsReady([
    "400 310px 'Anton'",
    "400 215px 'Anton'",
    "400 84px 'Anton'",
    "400 72px 'Anton'",
    "400 56px 'Anton'",
    "800 52px 'Baloo'",
    "700 38px 'Baloo'",
    "700 26px 'Jakarta'",
    "700 20px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      {/* latar gelap radial + grain (pola CoverPonzi, palet Terminal gelap) */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 42%, #2B2622 0%, ${BG} 55%, ${BG_DEEP} 100%)`,
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.06 }} />

      <Kepala />

      {/* chip ticker */}
      <div
        style={{
          position: "absolute",
          top: 238,
          left: 90,
          backgroundColor: "#6B3B00",
          borderRadius: 16,
          padding: "12px 30px 8px",
        }}
      >
        <span
          style={{
            fontFamily: ANTON,
            fontSize: 56,
            letterSpacing: 6,
            color: "#FFDCC2",
          }}
        >
          FUTR
        </span>
      </div>

      {/* judul dominan Anton */}
      <div
        style={{
          position: "absolute",
          top: 342,
          left: 90,
          fontFamily: ANTON,
          fontSize: 310,
          lineHeight: 1,
          color: INK,
        }}
      >
        FOMO<span style={{ color: ACCENT }}>.</span>
      </div>

      {/* kata sambung: kalimat kail — Baloo ExtraBold agar terbaca jelas
          (perintah Adryan 2026-12-06, menggantikan Playfair Italic) */}
      <div
        style={{
          position: "absolute",
          top: 678,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 52,
          color: SECOND,
        }}
      >
        naik karena kerumunan mengejar
      </div>

      {/* diagram batang data sungguhan: 108 -> 194 */}
      {BARS.map((b, i) => {
        const h = Math.round((b.v / 194) * BAR_MAX_H);
        const x = 90 + i * (BAR_W + BAR_GAP);
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: "absolute",
                top: BAR_BASE - h,
                left: x,
                width: BAR_W,
                height: h,
                backgroundColor: b.color,
              }}
            />
            {b.label ? (
              <div
                style={{
                  position: "absolute",
                  top: BAR_BASE + 12,
                  left: x,
                  width: BAR_W,
                  textAlign: "center",
                  fontFamily: "Jakarta",
                  fontWeight: 700,
                  fontSize: 26,
                  color: SECOND,
                }}
              >
                {b.label}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <div
        style={{
          position: "absolute",
          top: BAR_BASE,
          left: 90,
          width: 900,
          height: 4,
          backgroundColor: LINE,
        }}
      />

      {/* blok angka pahlawan: NAIK +79,6% di atas blok aksen */}
      <div
        style={{
          position: "absolute",
          top: 1072,
          left: 90,
          width: 900,
          height: 322,
          backgroundColor: ACCENT,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 42,
            fontFamily: ANTON,
            fontSize: 72,
            letterSpacing: 5,
            color: ACCENT_ON,
          }}
        >
          NAIK
        </div>
        <div
          style={{
            position: "absolute",
            top: 98,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: ANTON,
            fontSize: 205,
            lineHeight: 1,
            color: ACCENT_ON,
          }}
        >
          +79,6%
        </div>
      </div>

      {/* penutup di bawah blok */}
      <div
        style={{
          position: "absolute",
          top: 1412,
          left: 90,
          width: 900,
          textAlign: "center",
          fontFamily: ANTON,
          fontSize: 84,
          lineHeight: 1,
          color: INK,
        }}
      >
        DALAM 5 HARI
      </div>

      {/* sitiran data kecil */}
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
        Data: SMtracker/IDX
      </div>
    </AbsoluteFill>
  );
};
