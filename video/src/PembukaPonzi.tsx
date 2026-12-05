import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";
import { SocialStrip } from "./StyleLab";

// Frame pembuka (hook) Format 2 Kinetik: kisah Charles Ponzi.
// Still audit ±1,5 detik pertama — semua elemen pada keadaan final.
const PAPER = "#F4F2EC";
const LIME = "#BFF747";
const INK = "#131511";

// ---------- motif perangko pos (dekoratif, senyap) ----------
const MotifPos: React.FC = () => (
  <svg width={1080} height={320} viewBox="0 0 1080 320" style={{ opacity: 0.13 }}>
    {/* stempel pos lingkaran ganda, kiri */}
    <g fill="none" stroke={INK} strokeWidth={5}>
      <circle cx={205} cy={150} r={92} />
      <circle cx={205} cy={150} r={66} strokeWidth={3} />
    </g>
    <text
      x={205}
      y={168}
      textAnchor="middle"
      fontFamily="Anton"
      fontSize={44}
      fill={INK}
      letterSpacing={2}
    >
      1920
    </text>
    {/* garis gelombang pembatalan dari stempel */}
    {[92, 138, 184, 230].map((y) => (
      <path
        key={y}
        d={`M310,${y} q40,-20 80,0 t80,0 t80,0 t80,0`}
        fill="none"
        stroke={INK}
        strokeWidth={5}
        strokeLinecap="round"
      />
    ))}
    {/* perangko bergerigi, kanan, miring ringan */}
    <g transform="rotate(4 880 160)">
      <rect
        x={782}
        y={52}
        width={196}
        height={216}
        fill="none"
        stroke={INK}
        strokeWidth={4}
        strokeDasharray="11 9"
      />
      <rect x={800} y={70} width={160} height={180} fill="none" stroke={INK} strokeWidth={3} />
      <text
        x={880}
        y={182}
        textAnchor="middle"
        fontFamily="Anton"
        fontSize={52}
        fill={INK}
        letterSpacing={2}
      >
        1920
      </text>
    </g>
    {/* lingkaran stempel kecil, tengah bawah */}
    <g fill="none" stroke={INK} strokeWidth={4}>
      <circle cx={560} cy={238} r={46} />
      <circle cx={560} cy={238} r={32} strokeWidth={2.5} />
    </g>
  </svg>
);

export const PembukaPonzi: React.FC = () => {
  useFontsReady([
    "400 215px 'Anton'",
    "400 168px 'Anton'",
    "italic 700 66px 'Playfair'",
    "700 30px 'Jakarta'",
    "700 38px 'Baloo'",
  ]);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 42%, #FBFAF6 0%, ${PAPER} 55%, #DAD6C9 100%)`,
      }}
    >
      <FontStyles />

      {/* penanda bab, kiri atas */}
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 58,
          display: "flex",
          alignItems: "baseline",
          gap: 20,
        }}
      >
        <span style={{ fontFamily: "Anton", fontSize: 56, color: INK, lineHeight: 1 }}>
          01
        </span>
        <span
          style={{
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 30,
            letterSpacing: 7,
            color: INK,
            opacity: 0.75,
          }}
        >
          BOSTON, 1920
        </span>
      </div>

      {/* logo kanan atas */}
      <Img
        src={staticFile("logo-mark-black.png")}
        style={{ position: "absolute", top: 58, right: 58, width: 92, height: 92 }}
      />

      {/* blok teks tengah */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 400,
          width: 1080,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Playfair",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 66,
            color: INK,
            lineHeight: 1.15,
          }}
        >
          satu orang menjanjikan
        </div>

        <div style={{ marginTop: 64, textAlign: "center" }}>
          <div
            style={{
              fontFamily: "Anton",
              fontSize: 215,
              color: INK,
              lineHeight: 1.04,
              letterSpacing: 1,
            }}
          >
            UANGMU
          </div>
          <div
            style={{
              fontFamily: "Anton",
              fontSize: 215,
              color: INK,
              lineHeight: 1.04,
              letterSpacing: 1,
            }}
          >
            NAIK{" "}
            <span
              style={{
                display: "inline-block",
                background: LIME,
                padding: "0 22px",
              }}
            >
              50%
            </span>
          </div>
          <div
            style={{
              fontFamily: "Anton",
              fontSize: 168,
              color: INK,
              lineHeight: 1.04,
              letterSpacing: 1,
            }}
          >
            DALAM 45 HARI
          </div>
        </div>

        <div
          style={{
            marginTop: 58,
            fontFamily: "Playfair",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 62,
            color: INK,
            lineHeight: 1.15,
          }}
        >
          dan ribuan orang percaya.
        </div>
      </div>

      {/* motif perangko pos, bawah (digeser naik agar zona strip sosial bersih) */}
      <div style={{ position: "absolute", left: 0, bottom: 150, width: 1080 }}>
        <MotifPos />
      </div>

      {/* strip sosial ala BREN, semi-transparan sebagai watermark senyap */}
      <div style={{ opacity: 0.4 }}>
        <SocialStrip bottom={52} />
      </div>
    </AbsoluteFill>
  );
};
