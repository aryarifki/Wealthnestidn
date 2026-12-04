import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Visual dinamis tambahan — menutup segmen yang kosong pada template lama.
 * Aturan storyboard (diagram Adryan 2026-11-30): SETIAP kalimat punya visual
 * animasi terencana yang menjelaskan isinya; tidak ada segmen berlatar kosong.
 * Semua komponen digambar untuk mode produksi (tanpa audio/header sendiri).
 */

const GOLD = "#e3b341";
const CREAM = "#f5efe0";
const RED = "#e05d4f";
const GREEN = "#3fae6a";
const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/* ---------- Cap 4: timbangan loss aversion, sisi rugi 2x lebih berat ---------- */
export const VisualTimbangan: React.FC = () => {
  const frame = useCurrentFrame();
  const ang = interpolate(frame, [25, 115], [0, 13], clamp); // derajat, kanan turun
  const rad = (ang * Math.PI) / 180;
  const px = 350;
  const py = 190;
  const half = 245;
  const lx = px - half * Math.cos(rad);
  const ly = py - half * Math.sin(rad);
  const rx = px + half * Math.cos(rad);
  const ry = py + half * Math.sin(rad);
  const hang = 150;
  const coin = (
    cx: number,
    cy: number,
    r: number,
    fill: string,
    appear: number,
    key: string,
  ) => {
    const s = interpolate(frame, [appear, appear + 10], [0, 1], clamp);
    return (
      <circle
        key={key}
        cx={cx}
        cy={cy}
        r={r * s}
        fill={fill}
        stroke="rgba(0,0,0,0.35)"
        strokeWidth={2}
      />
    );
  };
  const coins = (cx: number, cy: number, n: number, fill: string, t0: number) =>
    Array.from({ length: n }, (_, i) =>
      coin(
        cx + (i % 3 - 1) * 34,
        cy - Math.floor(i / 3) * 26,
        30,
        fill,
        t0 + i * 14,
        `${fill}-${i}`,
      ),
    );
  const two = spring({
    frame: frame - 120,
    fps: 30,
    config: { damping: 12, mass: 0.7 },
  });
  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 700 760"
        style={{ position: "absolute", left: 190, top: 430, width: 700, height: 760 }}
      >
        {/* tiang + pivot */}
        <line x1={px} y1={py} x2={px} y2={640} stroke={GOLD} strokeWidth={14} />
        <line x1={px - 110} y1={640} x2={px + 110} y2={640} stroke={GOLD} strokeWidth={14} />
        <circle cx={px} cy={py} r={20} fill={GOLD} />
        {/* balok */}
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={GOLD} strokeWidth={12} />
        {/* rantai + piring */}
        <line x1={lx} y1={ly} x2={lx - 78} y2={ly + hang} stroke={GOLD} strokeWidth={5} />
        <line x1={lx} y1={ly} x2={lx + 78} y2={ly + hang} stroke={GOLD} strokeWidth={5} />
        <line x1={rx} y1={ry} x2={rx - 78} y2={ry + hang} stroke={GOLD} strokeWidth={5} />
        <line x1={rx} y1={ry} x2={rx + 78} y2={ry + hang} stroke={GOLD} strokeWidth={5} />
        <ellipse cx={lx} cy={ly + hang + 12} rx={104} ry={20} fill="#8a6d2f" />
        <ellipse cx={rx} cy={ry + hang + 12} rx={104} ry={20} fill="#8a6d2f" />
        {coins(lx, ly + hang - 6, 3, GREEN, 8)}
        {coins(rx, ry + hang - 6, 6, RED, 16)}
      </svg>
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 470,
          fontFamily: "Archivo",
          fontSize: 170,
          color: RED,
          opacity: two,
          transform: `scale(${0.6 + two * 0.4})`,
          textShadow: "0 10px 44px rgba(0,0,0,0.8)",
        }}
      >
        2&times;
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1240,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 4,
          color: CREAM,
          opacity: interpolate(frame, [130, 150], [0, 1], clamp),
        }}
      >
        RUGI TERASA DUA KALI LIPAT
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Cap 6: otak hanya ingin rasa sakitnya berhenti ---------- */
export const VisualHentiSakit: React.FC = () => {
  const frame = useCurrentFrame();
  const press = 96; // frame tombol ditekan
  const calm = interpolate(frame, [press, press + 26], [0, 1], clamp);
  const chaotic =
    "0,90 60,90 78,40 96,140 114,90 170,90 188,30 206,150 224,90 280,90 298,44 316,136 334,90 390,90 408,36 426,144 444,90 500,90 518,48 536,132 554,90 610,90 628,40 646,140 664,90 720,90";
  const calmLine =
    "0,90 60,90 78,78 96,102 114,90 170,90 188,82 206,98 224,90 280,90 298,84 316,96 334,90 390,90 408,84 426,96 444,90 500,90 518,85 536,95 554,90 610,90 628,84 646,96 664,90 720,90";
  const btnY = interpolate(frame, [70, press], [-40, 0], clamp);
  const ring = (delay: number) => {
    const p = ((frame - delay) % 34) / 34;
    return {
      transform: `scale(${0.4 + p * 1.5})`,
      opacity: (1 - p) * 0.55 * (1 - calm),
    };
  };
  return (
    <AbsoluteFill>
      {/* lingkaran nyeri berdenyut dari titik sakit */}
      {[0, 11, 22].map((d) => (
        <div
          key={d}
          style={{
            position: "absolute",
            left: 390,
            top: 470,
            width: 300,
            height: 300,
            borderRadius: "50%",
            border: `5px solid ${RED}`,
            ...ring(d),
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 495,
          top: 575,
          width: 90,
          height: 90,
          borderRadius: "50%",
          backgroundColor: RED,
          opacity: 1 - calm * 0.4,
          boxShadow: "0 0 70px rgba(224,93,79,0.8)",
        }}
      />
      {/* garis ECG: kacau -> tenang */}
      <svg
        viewBox="0 0 720 180"
        style={{ position: "absolute", left: 180, top: 900, width: 720, height: 180 }}
      >
        <polyline
          points={chaotic}
          fill="none"
          stroke={RED}
          strokeWidth={7}
          strokeLinejoin="round"
          opacity={1 - calm}
        />
        <polyline
          points={calmLine}
          fill="none"
          stroke={GREEN}
          strokeWidth={7}
          strokeLinejoin="round"
          opacity={calm}
        />
      </svg>
      {/* tombol berhenti + jari menekannya */}
      <div
        style={{
          position: "absolute",
          left: 440,
          top: 1230,
          width: 200,
          height: 200,
          borderRadius: "50%",
          backgroundColor: calm > 0.5 ? GREEN : RED,
          border: "8px solid rgba(255,255,255,0.25)",
          boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 505,
          top: 1120 + btnY,
          width: 70,
          height: 130,
          borderRadius: 35,
          backgroundColor: GOLD,
          boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1490,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 4,
          color: CREAM,
          opacity: calm,
        }}
      >
        YANG DICARI OTAK: SAKITNYA BERHENTI
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Cap 7: penurunan pulih sebelum pasar tutup ---------- */
export const VisualPulih: React.FC = () => {
  const frame = useCurrentFrame();
  // Lantai harga tiap candle: merah melangkah TURUN, hijau melangkah NAIK lagi (V)
  const drops = [0, 48, 100, 155, 215, 280, 238, 182, 128, 84, 44, 14];
  const top0 = 400;
  const body = 118;
  const sun = interpolate(frame, [70, 130], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {/* cahaya penutupan yang naik */}
      <div
        style={{
          position: "absolute",
          right: 90,
          top: 300 - sun * 60,
          width: 190,
          height: 190,
          borderRadius: "50%",
          backgroundColor: GOLD,
          opacity: 0.25 + sun * 0.75,
          boxShadow: `0 0 ${60 + sun * 120}px rgba(227,179,65,0.75)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: top0 + 280 + body + 44,
          height: 3,
          backgroundColor: "rgba(255,255,255,0.22)",
        }}
      />
      {drops.map((d, i) => {
        const s = spring({
          frame: frame - i * 9,
          fps: 30,
          config: { damping: 15, mass: 0.6 },
        });
        const red = i < 6;
        return (
          <div key={i} style={{ opacity: s }}>
            <div
              style={{
                position: "absolute",
                left: 127 + i * 74,
                top: top0 + d - 26,
                width: 4,
                height: body + 52,
                backgroundColor: red ? RED : GREEN,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 108 + i * 74,
                top: top0 + d,
                width: 42,
                height: body,
                borderRadius: 7,
                backgroundColor: red ? RED : GREEN,
                boxShadow: "0 8px 26px rgba(0,0,0,0.5)",
                transform: `scale(${0.6 + s * 0.4})`,
              }}
            />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1240,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 4,
          color: CREAM,
          opacity: sun,
        }}
      >
        SERING PULIH SEBELUM TUTUP
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Cap 8: keputusan panik mengunci kerugian jadi permanen ---------- */
export const VisualKunci: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const close = spring({
    frame: frame - 74,
    fps,
    config: { damping: 13, mass: 0.8 },
  });
  const grey = interpolate(frame, [84, 108], [0, 1], clamp);
  const flash = interpolate(frame, [80, 92, 116], [0, 1, 0], clamp);
  const chart =
    "0,60 90,84 180,70 270,120 360,108 450,168 540,190 630,250 720,238 810,300 900,330";
  return (
    <AbsoluteFill>
      <svg
        viewBox="0 0 900 380"
        style={{ position: "absolute", left: 90, top: 400, width: 900, height: 380 }}
      >
        <polyline points={chart} fill="none" stroke={RED} strokeWidth={8} strokeLinejoin="round" opacity={1 - grey} />
        <polyline points={chart} fill="none" stroke="#8d99a6" strokeWidth={8} strokeLinejoin="round" opacity={grey} />
      </svg>
      {/* belenggu gembok: terbuka -> menutup */}
      <svg
        viewBox="0 0 300 240"
        style={{ position: "absolute", left: 390, top: 760, width: 300, height: 240 }}
      >
        <g transform={`rotate(${-32 * (1 - close)} 62 210)`}>
          <path
            d="M62 210 L62 110 A88 88 0 0 1 238 110 L238 150"
            fill="none"
            stroke="#c7ced6"
            strokeWidth={30}
          />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 390,
          top: 950,
          width: 300,
          height: 250,
          borderRadius: 36,
          background: "linear-gradient(160deg, #4a5560, #232a31)",
          border: "4px solid rgba(255,255,255,0.14)",
          boxShadow: "0 26px 60px rgba(0,0,0,0.65)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            backgroundColor: GOLD,
            boxShadow: "0 0 0 12px rgba(227,179,65,0.18)",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 330,
          top: 890,
          width: 420,
          height: 420,
          borderRadius: "50%",
          border: `6px solid ${GOLD}`,
          opacity: flash,
          transform: `scale(${0.8 + flash * 0.5})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1280,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 4,
          color: CREAM,
          opacity: grey,
        }}
      >
        TERKUNCI. PERMANEN.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Cap 9-10: tulis alasanmu, lalu baca tulisan itu ---------- */
export const VisualTulis: React.FC = () => {
  const frame = useCurrentFrame();
  const lines = [0.92, 0.78, 0.86, 0.6, 0.82];
  const writeEnd = 130;
  const read = interpolate(frame, [writeEnd + 12, writeEnd + 70], [0, 1], clamp);
  const cur = Math.min(
    lines.length - 1,
    Math.floor(interpolate(frame, [12, writeEnd], [0, lines.length], clamp)),
  );
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 220,
          top: 470,
          width: 640,
          height: 780,
          borderRadius: 30,
          backgroundColor: CREAM,
          transform: "rotate(-2deg)",
          boxShadow: "0 34px 80px rgba(0,0,0,0.6)",
          padding: "70px 64px",
        }}
      >
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 3,
            color: GOLD,
            marginBottom: 44,
          }}
        >
          ALASANKU MENJUAL
        </div>
        {lines.map((w, i) => {
          const start = 12 + (i * (writeEnd - 12)) / lines.length;
          const p = interpolate(frame, [start, start + 22], [0, 1], clamp);
          return (
            <div
              key={i}
              style={{
                height: 26,
                borderRadius: 13,
                backgroundColor: "#274b3e",
                width: `${w * p * 100}%`,
                marginBottom: 52,
                opacity: 0.88,
              }}
            />
          );
        })}
        {/* sapuan baca */}
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 150 + read * 470,
            height: 74,
            borderRadius: 18,
            backgroundColor: "rgba(227,179,65,0.3)",
            opacity: read > 0 && read < 1 ? 1 : 0,
          }}
        />
      </div>
      {/* ujung pena mengikuti baris yang sedang ditulis */}
      {frame < writeEnd + 6 ? (
        <div
          style={{
            position: "absolute",
            left: 300 + lines[cur] * 470 * interpolate(frame, [12 + (cur * (writeEnd - 12)) / lines.length, 34 + (cur * (writeEnd - 12)) / lines.length], [0, 1], clamp),
            top: 640 + cur * 78,
            width: 34,
            height: 34,
            borderRadius: "50%",
            backgroundColor: GOLD,
            boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- Cap 11: biarkan rencanamu yang memutuskan, bukan jarimu ---------- */
export const VisualRencana: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fingerX = interpolate(frame, [30, 52, 66, 84], [330, 60, 60, 330], clamp);
  const shield = interpolate(frame, [50, 58, 74], [0, 1, 0.25], clamp);
  return (
    <AbsoluteFill>
      {/* dokumen rencana */}
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 520,
          width: 470,
          height: 620,
          borderRadius: 28,
          backgroundColor: CREAM,
          boxShadow: "0 30px 70px rgba(0,0,0,0.6)",
          padding: "52px 48px",
        }}
      >
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 29,
            letterSpacing: 3,
            color: GOLD,
            marginBottom: 40,
          }}
        >
          RENCANAKU
        </div>
        {[0, 1, 2].map((i) => {
          const s = spring({
            frame: frame - (10 + i * 13),
            fps,
            config: { damping: 11, mass: 0.6 },
          });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                marginBottom: 44,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 14,
                  backgroundColor: GREEN,
                  color: "#fff",
                  fontFamily: "Jakarta",
                  fontWeight: 800,
                  fontSize: 36,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  transform: `scale(${s})`,
                }}
              >
                &#10003;
              </div>
              <div
                style={{
                  height: 24,
                  borderRadius: 12,
                  backgroundColor: "#274b3e",
                  width: [300, 250, 285][i],
                  opacity: 0.85,
                }}
              />
            </div>
          );
        })}
      </div>
      {/* perisai emas di tepi dokumen */}
      <div
        style={{
          position: "absolute",
          left: 585,
          top: 700,
          width: 190,
          height: 260,
          borderRadius: "0 130px 130px 0",
          border: `10px solid ${GOLD}`,
          borderLeft: "none",
          opacity: shield,
          boxShadow: "0 0 60px rgba(227,179,65,0.5)",
        }}
      />
      {/* jari yang mendekat lalu terpental */}
      <div
        style={{
          position: "absolute",
          right: fingerX,
          top: 800,
          width: 96,
          height: 150,
          borderRadius: 48,
          backgroundColor: GOLD,
          boxShadow: "0 14px 36px rgba(0,0,0,0.55)",
          transform: "rotate(90deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1330,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 4,
          color: CREAM,
          opacity: interpolate(frame, [58, 74], [0, 1], clamp),
        }}
      >
        RENCANA YANG MEMUTUSKAN
      </div>
    </AbsoluteFill>
  );
};
