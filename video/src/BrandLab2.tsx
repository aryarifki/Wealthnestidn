import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

/**
 * Brand Lab Ronde 2 — sampel VISUAL ISI: adegan animasi vektor yang
 * menggambarkan beat narasi video #1, bukan sekadar teks.
 * Durasi tiap sampel 8 detik (240 frame @30fps).
 */

const GOLD = "#d99a26";
const CREAM = "#f5efe0";
const EMERALD = "#0b3d2e";
const EMERALD_DEEP = "#05231b";
const RED = "#c62828";
const GREEN = "#2e7d32";

const HeaderStd: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 56,
      left: 64,
      right: 64,
      display: "flex",
      alignItems: "center",
      gap: 22,
    }}
  >
    <Img
      src={staticFile("logo.webp")}
      style={{ width: 80, height: 80, borderRadius: 20 }}
    />
    <div
      style={{
        color: GOLD,
        fontFamily: "Jakarta",
        fontWeight: 800,
        fontSize: 32,
        letterSpacing: 4,
      }}
    >
      WEALTHNEST IDN
    </div>
  </div>
);

const CaptionPlain: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      left: 84,
      right: 84,
      bottom: 300,
      textAlign: "center",
      fontFamily: "Jakarta",
      fontWeight: 700,
      fontSize: 52,
      lineHeight: 1.3,
      color: "#ffffff",
      textShadow: "0 4px 24px rgba(0,0,0,0.7)",
    }}
  >
    {text}
  </div>
);

// Palet pastel mode terang terminal.avenia.my.id (token Material, 2026-12-04)
const BG: React.CSSProperties = {
  background: "#f9ede1",
};

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, fps, t: frame / fps };
};

const fmtIDR = (n: number) =>
  "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/* ---------------- 11. Visual Jatuh — candlestick amblas + portofolio merosot ---------------- */
type Candle = { o: number; c: number; h: number; l: number };
const CANDLES: Candle[] = [
  { o: 100, c: 104, h: 106, l: 99 },
  { o: 104, c: 103, h: 107, l: 101 },
  { o: 103, c: 108, h: 110, l: 102 },
  { o: 108, c: 112, h: 114, l: 107 },
  { o: 112, c: 111, h: 115, l: 109 },
  { o: 111, c: 117, h: 119, l: 110 },
  { o: 117, c: 116, h: 120, l: 113 },
  { o: 116, c: 108, h: 117, l: 106 },
  { o: 108, c: 99, h: 109, l: 96 },
  { o: 99, c: 97, h: 102, l: 92 },
  { o: 97, c: 88, h: 98, l: 85 },
  { o: 88, c: 90, h: 93, l: 84 },
  { o: 90, c: 81, h: 91, l: 78 },
  { o: 81, c: 76, h: 83, l: 73 },
];

export const VisualJatuh: React.FC<{ bare?: boolean }> = ({ bare }) => {
  useFontsReady(["800 40px Jakarta", "700 40px Jakarta"]);
  const { frame, fps } = useT();
  const W = 920;
  const H = 560;
  const min = 68;
  const max = 124;
  const y = (v: number) => H - ((v - min) / (max - min)) * H;
  const cw = W / CANDLES.length;
  const porto = interpolate(frame, [118, 225], [10000000, 6900000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const portoColor = frame < 118 ? CREAM : RED;
  return (
    <AbsoluteFill style={BG}>
      <FontStyles />
      {!bare && <HeaderStd />}
      <div style={{ position: "absolute", left: 80, right: 80, top: 400 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 22,
          }}
        >
          <div
            style={{
              fontFamily: "Jakarta",
              fontWeight: 700,
              fontSize: 36,
              color: "rgba(245,239,224,0.75)",
              letterSpacing: 2,
            }}
          >
            NILAI PORTOFOLIO
          </div>
          <div
            style={{
              fontFamily: "Jakarta",
              fontWeight: 800,
              fontSize: 56,
              color: portoColor,
            }}
          >
            {fmtIDR(porto)}
          </div>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%" }}>
          {[0.25, 0.5, 0.75].map((p) => (
            <line
              key={p}
              x1="0"
              y1={H * p}
              x2={W}
              y2={H * p}
              stroke="rgba(255,255,255,0.10)"
              strokeWidth="2"
            />
          ))}
          {CANDLES.map((cd, i) => {
            const appear = spring({
              frame: frame - (10 + i * 13),
              fps,
              config: { damping: 14, mass: 0.6 },
            });
            if (appear <= 0) return null;
            const up = cd.c >= cd.o;
            const col = up ? GREEN : RED;
            const cx = i * cw + cw / 2;
            const bw = cw * 0.52;
            const top = y(Math.max(cd.o, cd.c));
            const bot = y(Math.min(cd.o, cd.c));
            return (
              <g key={i} opacity={appear}>
                <line
                  x1={cx}
                  y1={y(cd.h)}
                  x2={cx}
                  y2={y(cd.l)}
                  stroke={col}
                  strokeWidth="5"
                />
                <rect
                  x={cx - bw / 2}
                  y={top}
                  width={bw}
                  height={Math.max(6, (bot - top) * appear)}
                  fill={col}
                  rx="3"
                />
              </g>
            );
          })}
        </svg>
      </div>
      {!bare && <CaptionPlain text="Saat harga anjlok, portofoliomu ikut berdarah." />}
      {!bare && <Audio src={staticFile("narasi.wav")} />}
    </AbsoluteFill>
  );
};

/* ---------------- 12. Visual Jual — mockup ponsel + jari menekan JUAL ---------------- */
export const VisualJual: React.FC<{ bare?: boolean }> = ({ bare }) => {
  useFontsReady(["800 40px Jakarta", "700 40px Jakarta"]);
  const { frame, fps } = useT();
  const tapFrame = 108;
  const tapped = frame >= tapFrame;
  const fingerIn = spring({
    frame: frame - 52,
    fps,
    config: { damping: 15, mass: 0.8 },
  });
  const price = !tapped
    ? interpolate(frame, [0, 108], [4210, 4180], {
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [tapFrame, 210], [4180, 3420], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const pct = ((price - 4210) / 4210) * 100;
  const shake = tapped && frame < tapFrame + 8 ? Math.sin(frame * 2.4) * 5 : 0;
  const ripple = interpolate(frame, [tapFrame, tapFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chartPts = !tapped
    ? "0,58 40,54 80,57 120,50 160,52 200,47 240,49 280,44"
    : "0,58 40,54 80,57 120,50 160,52 200,47 240,49 280,44 320,66 360,86 400,104 440,118";
  return (
    <AbsoluteFill style={BG}>
      <FontStyles />
      {!bare && <HeaderStd />}
      <div
        style={{
          position: "absolute",
          left: 190,
          right: 190,
          top: 330,
          transform: `translateX(${shake}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: "#0a0f0d",
            border: "3px solid rgba(255,255,255,0.16)",
            borderRadius: 52,
            padding: "38px 36px 42px",
            boxShadow: "0 40px 90px rgba(0,0,0,0.55)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "Jakarta",
                  fontWeight: 800,
                  fontSize: 44,
                  color: "#ffffff",
                }}
              >
                WNS
              </div>
              <div
                style={{
                  fontFamily: "Jakarta",
                  fontWeight: 500,
                  fontSize: 26,
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                Wealthnest Tbk
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: "Jakarta",
                  fontWeight: 800,
                  fontSize: 46,
                  color: tapped ? RED : "#ffffff",
                }}
              >
                {Math.round(price).toLocaleString("id-ID")}
              </div>
              <div
                style={{
                  fontFamily: "Jakarta",
                  fontWeight: 700,
                  fontSize: 28,
                  color: tapped ? RED : GREEN,
                }}
              >
                {pct >= 0 ? "+" : ""}
                {pct.toFixed(1)}%
              </div>
            </div>
          </div>
          <svg viewBox="0 0 440 130" style={{ width: "100%", marginTop: 22 }}>
            <polyline
              points={chartPts}
              fill="none"
              stroke={tapped ? RED : GREEN}
              strokeWidth="6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div style={{ display: "flex", gap: 18, marginTop: 26 }}>
            <div
              style={{
                flex: 1,
                textAlign: "center",
                padding: "24px 0",
                borderRadius: 20,
                backgroundColor: "rgba(63,174,106,0.16)",
                border: `2px solid ${GREEN}`,
                fontFamily: "Jakarta",
                fontWeight: 800,
                fontSize: 36,
                color: GREEN,
              }}
            >
              BELI
            </div>
            <div
              style={{
                flex: 1,
                textAlign: "center",
                padding: "24px 0",
                borderRadius: 20,
                backgroundColor: tapped ? "#ff7a5c" : RED,
                fontFamily: "Jakarta",
                fontWeight: 800,
                fontSize: 36,
                color: "#ffffff",
                transform: tapped && frame < tapFrame + 6 ? "scale(0.94)" : "scale(1)",
              }}
            >
              JUAL
            </div>
          </div>
          {tapped ? (
            <div
              style={{
                marginTop: 22,
                textAlign: "center",
                fontFamily: "Jakarta",
                fontWeight: 700,
                fontSize: 30,
                color: RED,
                opacity: interpolate(frame, [tapFrame + 8, tapFrame + 20], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              Terjual di harga bawah. Terkunci rugi.
            </div>
          ) : null}
        </div>
        {/* jari penekan */}
        <div
          style={{
            position: "absolute",
            right: 118,
            bottom: 96,
            opacity: fingerIn,
            transform: `translateY(${(1 - fingerIn) * 120}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -34,
              top: -34,
              width: 68 + ripple * 90,
              height: 68 + ripple * 90,
              marginLeft: (-ripple * 90) / 2,
              marginTop: (-ripple * 90) / 2,
              borderRadius: "50%",
              border: `4px solid ${GOLD}`,
              opacity: tapped ? 1 - ripple : 0,
            }}
          />
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              backgroundColor: GOLD,
              border: "5px solid #fff2cf",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          />
        </div>
      </div>
      {!bare && <CaptionPlain text="Jarimu lebih cepat dari otakmu." />}
      {!bare && <Audio src={staticFile("narasi.wav")} />}
    </AbsoluteFill>
  );
};

/* ---------------- 13. Visual Otak — denyut ECG melonjak ---------------- */
export const VisualOtak: React.FC<{ bare?: boolean }> = ({ bare }) => {
  useFontsReady(["800 40px Jakarta", "700 40px Jakarta"]);
  const { frame } = useT();
  const panic = interpolate(frame, [110, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // bangun jalur ECG: tenang di awal, liar setelah panik
  const seg = 46;
  const total = 20;
  let d = "M 0 190";
  for (let i = 0; i < total; i++) {
    const x = i * seg;
    const localPanic = Math.min(1, Math.max(0, panic * 1.6 - (i / total) * 0.6));
    const amp = 26 + localPanic * 120;
    d += ` L ${x + seg * 0.35} 190 L ${x + seg * 0.5} ${190 - amp} L ${x + seg * 0.62} ${190 + amp * 0.45} L ${x + seg} 190`;
  }
  const draw = interpolate(frame, [6, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heartScale = 1 + Math.abs(Math.sin(frame * (0.16 + panic * 0.3))) * (0.08 + panic * 0.16);
  const ecgColor = panic > 0.5 ? RED : GOLD;
  return (
    <AbsoluteFill style={BG}>
      <FontStyles />
      {!bare && <HeaderStd />}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 430,
          textAlign: "center",
        }}
      >
        <svg
          viewBox="0 0 200 180"
          style={{
            width: 190,
            transform: `scale(${heartScale})`,
          }}
        >
          <path
            d="M100 165 C40 120 15 85 15 52 C15 24 36 8 60 8 C78 8 93 18 100 34 C107 18 122 8 140 8 C164 8 185 24 185 52 C185 85 160 120 100 165 Z"
            fill={panic > 0.5 ? RED : GOLD}
          />
        </svg>
        <svg viewBox="0 0 920 380" style={{ width: "100%", marginTop: 30 }}>
          <path
            d={d}
            fill="none"
            stroke={ecgColor}
            strokeWidth="7"
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 * (1 - draw)}
          />
        </svg>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            marginTop: 26,
          }}
        >
          {["TENANG", "CEMAS", "PANIK"].map((label, i) => {
            const activeLevel = panic < 0.34 ? 0 : panic < 0.75 ? 1 : 2;
            return (
              <div
                key={label}
                style={{
                  padding: "12px 26px",
                  borderRadius: 999,
                  border: `2px solid ${i === activeLevel ? (i === 2 ? RED : GOLD) : "rgba(30,26,23,0.25)"}`,
                  backgroundColor:
                    i === activeLevel
                      ? i === 2
                        ? "rgba(198,40,40,0.16)"
                        : "rgba(217,154,38,0.18)"
                      : "transparent",
                  fontFamily: "Jakarta",
                  fontWeight: 800,
                  fontSize: 30,
                  letterSpacing: 2,
                  color: i === activeLevel ? "#1e1a17" : "rgba(30,26,23,0.45)",
                }}
              >
                {label}
              </div>
            );
          })}
        </div>
      </div>
      {!bare && <CaptionPlain text="Otakmu membaca kerugian seperti rasa sakit fisik." />}
      {!bare && <Audio src={staticFile("narasi.wav")} />}
    </AbsoluteFill>
  );
};

/* ---------------- 14. Visual Kawanan — semua ikut berdesakan keluar ---------------- */
type Fig = { x: number; y: number; delay: number; drift: number };
const FIGS: Fig[] = [];
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 6; c++) {
    FIGS.push({
      x: 120 + c * 118,
      y: 470 + r * 190,
      delay: 62 + (c + r) * 9 + (r % 2) * 5,
      drift: 300 + ((c * 37 + r * 53) % 130),
    });
  }
}

export const VisualKawanan: React.FC<{ bare?: boolean }> = ({ bare }) => {
  useFontsReady(["800 40px Jakarta", "700 40px Jakarta"]);
  const { frame } = useT();
  return (
    <AbsoluteFill style={BG}>
      <FontStyles />
      {!bare && <HeaderStd />}
      {/* pintu keluar */}
      <div
        style={{
          position: "absolute",
          right: 56,
          top: 430,
          width: 120,
          height: 800,
          border: `4px solid ${RED}`,
          borderRadius: 18,
          backgroundColor: "rgba(224,93,79,0.10)",
          display: "flex",
          justifyContent: "center",
          paddingTop: 22,
        }}
      >
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 34,
            color: RED,
            letterSpacing: 3,
            writingMode: "vertical-rl",
          }}
        >
          JUAL SEMUA
        </div>
      </div>
      {FIGS.map((f, i) => {
        const run = interpolate(frame, [f.delay, f.delay + 52], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const panicked = frame >= f.delay;
        const col = panicked ? RED : "#cdbf9f";
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: f.x + run * f.drift,
              top: f.y + Math.sin((frame + i * 7) * 0.7) * run * 5,
              opacity: 1 - run * 0.25,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: col,
                margin: "0 auto",
              }}
            />
            <div
              style={{
                width: 52,
                height: 58,
                borderRadius: "20px 20px 10px 10px",
                backgroundColor: col,
                marginTop: 6,
              }}
            />
          </div>
        );
      })}
      {!bare && <CaptionPlain text="Lalu semua orang ikut menjual. Bersamaan." />}
      {!bare && <Audio src={staticFile("narasi.wav")} />}
    </AbsoluteFill>
  );
};

/* ---------------- 15. Visual Kalender — 3 bulan robek vs timer 3 menit ---------------- */
const MONTHS = [
  { name: "OKT", year: "2026", at: 40 },
  { name: "NOV", year: "2026", at: 78 },
  { name: "DES", year: "2026", at: 116 },
];

export const VisualKalender: React.FC<{ bare?: boolean }> = ({ bare }) => {
  useFontsReady(["800 40px Jakarta", "700 40px Jakarta"]);
  const { frame } = useT();
  const p = interpolate(frame, [26, 196], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const remain = Math.max(0, Math.ceil(180 * (1 - p)));
  const mm = Math.floor(remain / 60);
  const ss = (remain % 60).toString().padStart(2, "0");
  const R = 148;
  const CIRC = 2 * Math.PI * R;
  return (
    <AbsoluteFill style={BG}>
      <FontStyles />
      {!bare && <HeaderStd />}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <svg viewBox="0 0 360 360" style={{ width: 330 }}>
          <circle
            cx="180"
            cy="180"
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="16"
          />
          <circle
            cx="180"
            cy="180"
            r={R}
            fill="none"
            stroke={GOLD}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * p}
            transform="rotate(-90 180 180)"
          />
        </svg>
        <div
          style={{
            marginTop: -215,
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 92,
            color: "#ffffff",
          }}
        >
          {mm}:{ss}
        </div>
        <div
          style={{
            marginTop: 128,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 34,
            letterSpacing: 5,
            color: GOLD,
          }}
        >
          3 MENIT PANIK
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 900,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 34,
        }}
      >
        {MONTHS.map((m) => {
          const tear = interpolate(frame, [m.at, m.at + 34], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={m.name}
              style={{
                width: 238,
                borderRadius: 22,
                overflow: "hidden",
                backgroundColor: CREAM,
                boxShadow: "0 24px 50px rgba(0,0,0,0.45)",
                transform: `translateY(${tear * 620}px) rotate(${tear * -16}deg)`,
                opacity: 1 - tear,
              }}
            >
              <div
                style={{
                  backgroundColor: RED,
                  color: "#ffffff",
                  fontFamily: "Jakarta",
                  fontWeight: 800,
                  fontSize: 40,
                  textAlign: "center",
                  padding: "14px 0",
                  letterSpacing: 3,
                }}
              >
                {m.name}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: 10,
                  padding: "20px 22px 26px",
                }}
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: 14,
                      borderRadius: 4,
                      backgroundColor: "rgba(5,35,27,0.25)",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  textAlign: "center",
                  fontFamily: "Jakarta",
                  fontWeight: 700,
                  fontSize: 26,
                  color: "rgba(5,35,27,0.6)",
                  paddingBottom: 18,
                }}
              >
                cuan {m.year}
              </div>
            </div>
          );
        })}
      </div>
      {!bare && (
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1330,
          textAlign: "center",
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 40,
          color: CREAM,
        }}
      >
        3 BULAN CUAN, LENYAP.
      </div>
      )}
      {!bare && <Audio src={staticFile("narasi.wav")} />}
    </AbsoluteFill>
  );
};
