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
 * Brand Lab Ronde 1 — sampel gaya & motion untuk dinilai Keep / Maybe / Drop.
 * Semua sampel memakai materi video #1 (narasi + hook yang sama).
 * Durasi tiap sampel 8 detik (240 frame @30fps).
 */

const GOLD = "#e3b341";
const CREAM = "#f5efe0";
const EMERALD = "#0b3d2e";
const EMERALD_DEEP = "#05231b";

const HOOK =
  "Kamu tidak rugi karena sahamnya turun. Kamu rugi karena jarimu lebih cepat dari otakmu.";

const CAPS = [
  { text: "Kamu tidak rugi karena sahamnya turun.", start: 0.24, end: 3.16 },
  { text: "Kamu rugi karena jarimu lebih cepat dari otakmu.", start: 3.21, end: 6.2 },
  { text: "Begini cara kerjanya.", start: 6.8, end: 8.44 },
];

const WORDS = [
  { t: "Kamu", s: 0.24, e: 0.37 },
  { t: "tidak", s: 0.37, e: 0.83 },
  { t: "rugi", s: 0.83, e: 1.19 },
  { t: "karena", s: 1.26, e: 1.76 },
  { t: "sahamnya", s: 1.76, e: 2.5 },
  { t: "turun,", s: 2.5, e: 3.16 },
  { t: "kamu", s: 3.21, e: 3.48 },
  { t: "rugi", s: 3.48, e: 3.8 },
  { t: "karena", s: 3.8, e: 4.27 },
  { t: "jari", s: 4.28, e: 4.6 },
  { t: "mu", s: 4.6, e: 4.76 },
  { t: "lebih", s: 4.76, e: 5.12 },
  { t: "cepat", s: 5.19, e: 5.56 },
  { t: "dari", s: 5.56, e: 5.88 },
  { t: "otak", s: 5.88, e: 6.2 },
  { t: "mu.", s: 6.2, e: 6.56 },
];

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

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, fps, t: frame / fps };
};

/* ---------------- 1. Hook A — Rapi Jakarta ---------------- */
export const HookA: React.FC = () => {
  useFontsReady(["800 80px Jakarta", "700 40px Jakarta"]);
  const { frame, fps } = useT();
  const sp = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const barW = interpolate(frame, [6, 26], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const out = interpolate(frame, [fps * 7.4, fps * 7.9], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#07271e" }}>
      <FontStyles />
      <HeaderStd />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 620,
          opacity: out,
          transform: `translateY(${(1 - sp) * 60}px)`,
        }}
      >
        <div
          style={{
            width: barW,
            height: 10,
            backgroundColor: GOLD,
            marginBottom: 40,
          }}
        />
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 86,
            lineHeight: 1.14,
            color: CREAM,
          }}
        >
          {HOOK}
        </div>
      </div>
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};

/* ---------------- 2. Hook B — Kinetik Archivo ---------------- */
export const HookB: React.FC = () => {
  useFontsReady(["400 80px 'Archivo Black'", "700 40px Grotesk"]);
  const { frame, fps } = useT();
  const words = HOOK.toUpperCase().split(" ");
  return (
    <AbsoluteFill style={{ backgroundColor: "#060606", overflow: "hidden" }}>
      <FontStyles />
      <div
        style={{
          position: "absolute",
          right: -140,
          top: 380,
          fontFamily: "'Archivo Black'",
          fontSize: 980,
          color: "transparent",
          WebkitTextStroke: "2px rgba(227,179,65,0.13)",
          transform: `translateX(${frame * -0.6}px)`,
          lineHeight: 1,
        }}
      >
        W
      </div>
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 64,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <Img src={staticFile("logo.webp")} style={{ width: 84, height: 84 }} />
        <div
          style={{
            fontFamily: "'Archivo Black'",
            fontSize: 34,
            color: "#ffffff",
            letterSpacing: 1,
          }}
        >
          WEALTHNEST IDN
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 560,
          fontFamily: "'Archivo Black'",
          fontSize: 96,
          lineHeight: 1.08,
          color: "#ffffff",
        }}
      >
        {words.map((w, i) => {
          const s = spring({
            frame: frame - i * 4,
            fps,
            config: { damping: 13, mass: 0.6 },
          });
          const isLast = i === words.length - 1;
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                marginRight: 26,
                opacity: s,
                transform: `scale(${0.6 + s * 0.4}) translateY(${(1 - s) * 40}px)`,
                color: isLast ? GOLD : "#ffffff",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};

/* ---------------- 3. Hook C — Serif Sinematik ---------------- */
export const HookC: React.FC = () => {
  useFontsReady(["800 80px Playfair", "700 40px Playfair"]);
  const { frame, fps } = useT();
  const zoom = interpolate(frame, [0, fps * 8], [1, 1.06], {
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(frame, [4, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 90% 62% at 50% 36%, #0d4a35 0%, #05231b 58%, #020d09 100%)",
      }}
    >
      <FontStyles />
      <AbsoluteFill
        style={{ boxShadow: "inset 0 0 360px rgba(0,0,0,0.85)" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 30,
          border: "2px solid rgba(227,179,65,0.45)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 84,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <Img
          src={staticFile("logo.webp")}
          style={{ width: 92, height: 92, borderRadius: "50%" }}
        />
        <div
          style={{
            fontFamily: "Playfair",
            fontWeight: 700,
            fontSize: 32,
            letterSpacing: 6,
            color: CREAM,
          }}
        >
          WEALTHNEST IDN
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 640,
          textAlign: "center",
          opacity: fadeIn,
          transform: `scale(${zoom})`,
          fontFamily: "Playfair",
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.18,
          color: CREAM,
          textShadow: "0 8px 50px rgba(0,0,0,0.6)",
        }}
      >
        {HOOK}
      </div>
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};

/* ---------------- 4. Caption A — Pil Emas ---------------- */
export const CapA: React.FC = () => {
  useFontsReady(["700 40px Jakarta", "800 40px Jakarta"]);
  const { frame, fps, t } = useT();
  const active = CAPS.find((c) => t >= c.start && t < c.end);
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <HeaderStd />
      {active ? (
        <div
          style={{
            position: "absolute",
            left: 84,
            right: 84,
            bottom: 330,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(0,0,0,0.55)",
              border: "1px solid rgba(227,179,65,0.4)",
              borderLeft: `7px solid ${GOLD}`,
              borderRadius: 22,
              padding: "30px 38px",
              fontFamily: "Jakarta",
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.3,
              color: "#ffffff",
              opacity: interpolate(
                frame,
                [Math.round(active.start * fps), Math.round(active.start * fps) + 6],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
              transform: `translateY(${interpolate(
                frame,
                [Math.round(active.start * fps), Math.round(active.start * fps) + 8],
                [24, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )}px)`,
            }}
          >
            {active.text}
          </div>
        </div>
      ) : null}
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};

/* ---------------- 5. Caption B — Pop per Kata (timing whisper asli) ---------------- */
export const CapB: React.FC = () => {
  useFontsReady(["800 40px Jakarta"]);
  const { t } = useT();
  const line1 = WORDS.slice(0, 6);
  const line2 = WORDS.slice(6);
  const renderLine = (ws: typeof WORDS, keyBase: number) => (
    <div style={{ textAlign: "center", marginBottom: 14 }}>
      {ws.map((w, i) => {
        const state = t < w.s ? "wait" : t <= w.e + 0.12 ? "now" : "done";
        return (
          <span
            key={keyBase + i}
            style={{
              display: "inline-block",
              marginRight: 18,
              fontFamily: "Jakarta",
              fontWeight: 800,
              fontSize: 62,
              color:
                state === "now" ? GOLD : state === "done" ? "#ffffff" : "rgba(255,255,255,0.35)",
              transform: state === "now" ? "scale(1.14)" : "scale(1)",
              textShadow: "0 4px 26px rgba(0,0,0,0.7)",
            }}
          >
            {w.t}
          </span>
        );
      })}
    </div>
  );
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <HeaderStd />
      <div style={{ position: "absolute", left: 60, right: 60, bottom: 330 }}>
        {t < 3.3 ? renderLine(line1, 0) : renderLine(line2, 100)}
      </div>
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};

/* ---------------- 6. Caption C — Garis Tipis Minimalis ---------------- */
export const CapC: React.FC = () => {
  useFontsReady(["500 40px Grotesk", "700 40px Grotesk"]);
  const { t } = useT();
  const active = CAPS.find((c) => t >= c.start && t < c.end);
  const prog = active
    ? Math.min(1, Math.max(0, (t - active.start) / (active.end - active.start)))
    : 0;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <HeaderStd />
      {active ? (
        <div style={{ position: "absolute", left: 90, right: 90, bottom: 300 }}>
          <div
            style={{
              height: 3,
              backgroundColor: "rgba(255,255,255,0.18)",
              marginBottom: 30,
            }}
          >
            <div
              style={{ height: "100%", width: `${prog * 100}%`, backgroundColor: GOLD }}
            />
          </div>
          <div
            style={{
              fontFamily: "Grotesk",
              fontWeight: 500,
              fontSize: 43,
              letterSpacing: 3,
              lineHeight: 1.45,
              textTransform: "uppercase",
              color: CREAM,
              textAlign: "center",
            }}
          >
            {active.text}
          </div>
        </div>
      ) : null}
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};

/* ---------------- 7. Elemen Angka — Panel Layar Penuh ---------------- */
export const ElemenAngka: React.FC = () => {
  useFontsReady(["400 80px 'Archivo Black'", "700 40px Jakarta"]);
  const { frame, fps } = useT();
  const count = interpolate(frame, [14, 74], [0, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barW = interpolate(frame, [20, 90], [0, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sub = spring({ frame: frame - 60, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <HeaderStd />
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 520,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 40,
            letterSpacing: 6,
            color: CREAM,
            opacity: 0.85,
            marginBottom: 10,
          }}
        >
          PANIC SELLING
        </div>
        <div
          style={{
            fontFamily: "'Archivo Black'",
            fontSize: 300,
            lineHeight: 1,
            color: GOLD,
          }}
        >
          {Math.round(count)} MENIT
        </div>
        <div
          style={{
            width: barW,
            height: 8,
            backgroundColor: GOLD,
            margin: "36px auto",
          }}
        />
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 58,
            color: "#ffffff",
            opacity: sub,
            transform: `translateY(${(1 - sub) * 30}px)`,
          }}
        >
          menghapus 3 BULAN cuan
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 8. Elemen Grafik — Garis Jatuh Animasi ---------------- */
export const ElemenGrafik: React.FC = () => {
  useFontsReady(["700 40px Jakarta", "800 40px Jakarta"]);
  const { frame } = useT();
  const prog = interpolate(frame, [16, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const path =
    "M 20 90 L 150 80 L 280 105 L 400 95 L 500 130 L 580 300 L 640 470 L 720 500 L 880 512";
  const L = 100;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <HeaderStd />
      <div style={{ position: "absolute", left: 72, right: 72, top: 560 }}>
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 44,
            color: CREAM,
            marginBottom: 26,
          }}
        >
          Saat harga anjlok…
        </div>
        <svg viewBox="0 0 900 560" style={{ width: "100%" }}>
          {[110, 230, 350, 470].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="880"
              y2={y}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
          ))}
          <path
            d={path}
            fill="none"
            stroke={GOLD}
            strokeWidth="9"
            strokeLinejoin="round"
            strokeLinecap="round"
            pathLength={L}
            strokeDasharray={L}
            strokeDashoffset={L * (1 - prog)}
          />
        </svg>
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 36,
            color: "rgba(245,239,224,0.7)",
            marginTop: 8,
          }}
        >
          harga bergerak lebih cepat dari kepalamu
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 9. Elemen Kaca — Panel Liquid Glass ---------------- */
export const ElemenKaca: React.FC = () => {
  useFontsReady(["700 40px Jakarta", "800 40px Jakarta"]);
  const { frame, fps } = useT();
  const sp = spring({ frame, fps, config: { damping: 16, mass: 0.9 } });
  const sheen = interpolate(frame, [30, 110], [-30, 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: EMERALD_DEEP, overflow: "hidden" }}>
      <FontStyles />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          backgroundColor: "#0e6b4a",
          filter: "blur(120px)",
          left: -160 + frame * 0.5,
          top: 240,
          opacity: 0.8,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          backgroundColor: "#8a6a1f",
          filter: "blur(130px)",
          right: -120,
          bottom: 200 - frame * 0.4,
          opacity: 0.55,
        }}
      />
      <HeaderStd />
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 640,
          transform: `scale(${0.9 + sp * 0.1})`,
          opacity: sp,
        }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: "rgba(255,255,255,0.09)",
            border: "1.5px solid rgba(255,255,255,0.28)",
            borderRadius: 36,
            padding: "54px 48px",
            backdropFilter: "blur(16px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              width: 180,
              left: `${sheen}%`,
              background:
                "linear-gradient(100deg, transparent, rgba(255,255,255,0.20), transparent)",
              transform: "skewX(-18deg)",
            }}
          />
          <div
            style={{
              fontFamily: "Jakarta",
              fontWeight: 800,
              fontSize: 56,
              lineHeight: 1.3,
              color: "#ffffff",
            }}
          >
            Otakmu membaca kerugian seperti rasa sakit fisik.
          </div>
          <div
            style={{
              fontFamily: "Jakarta",
              fontWeight: 700,
              fontSize: 34,
              color: GOLD,
              marginTop: 22,
              letterSpacing: 2,
            }}
          >
            MAKANYA JARIMU BERGERAK DULUAN
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 10. Transisi Geser Emas ---------------- */
export const TransisiGeser: React.FC = () => {
  useFontsReady(["400 80px 'Archivo Black'", "700 40px Jakarta"]);
  const { frame, fps } = useT();
  const wipe = interpolate(frame, [105, 126], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene2 = spring({ frame: frame - 126, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#060606", overflow: "hidden" }}>
      <FontStyles />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Archivo Black'",
            fontSize: 120,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.05,
          }}
        >
          PANIC
          <br />
          SELLING
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: `${wipe * 100}%`,
          backgroundColor: GOLD,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
          opacity: wipe >= 1 ? 1 : 0,
        }}
      >
        <HeaderStd />
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            top: 700,
            textAlign: "center",
            opacity: scene2,
            transform: `translateY(${(1 - scene2) * 40}px)`,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 58,
            lineHeight: 1.35,
            color: "#ffffff",
          }}
        >
          Begini cara kerjanya.
        </div>
      </AbsoluteFill>
      <Audio src={staticFile("narasi.wav")} />
    </AbsoluteFill>
  );
};
