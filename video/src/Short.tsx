import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

/**
 * Template Short Wealthnest — dibangun dari BRAND.md (Brand Lab 2026-12-04)
 * dan diagram alur Adryan 2026-11-30 (langkah 4: gambar scene per video).
 * Struktur: 7 gambar scene fotorealistik sebagai tulang punggung visual
 * (gerakan kamera Ken Burns) -> teks Hook A di atas scene 1 -> subtitle
 * Caption C Garis Tipis (pilihan Adryan) -> kartu penutup.
 * Narasi menentukan durasi total.
 */

const GOLD = "#e3b341";
const CREAM = "#f5efe0";
const EMERALD = "#0b3d2e";
const EMERALD_DEEP = "#05231b";

export type Caption = { text: string; start: number; end: number };
export type WordT = { text: string; start: number; end: number; cap: number };
export type ShortProps = {
  narration: string;
  hookText: string;
  title: string;
  captions: Caption[];
  words: WordT[];
};

const F = (sec: number) => Math.round(sec * 30);

const Header: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 56,
      left: 64,
      right: 64,
      display: "flex",
      alignItems: "center",
      gap: 22,
      zIndex: 30,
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

/* ---------- Gambar scene (langkah 4 diagram Adryan): tulang punggung visual ---------- */
const SceneImage: React.FC<{
  src: string;
  durFrames: number;
  move: "in" | "out" | "pan";
  fadeIn?: boolean;
}> = ({ src, durFrames, move, fadeIn }) => {
  const frame = useCurrentFrame();
  const p = Math.min(1, frame / Math.max(1, durFrames - 1));
  const scale =
    move === "in" ? 1.08 + p * 0.13 : move === "out" ? 1.21 - p * 0.13 : 1.15;
  const tx = move === "pan" ? -26 + p * 52 : 0;
  const opacity = fadeIn ? interpolate(frame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }) : 1;
  return (
    <AbsoluteFill style={{ opacity, backgroundColor: "#03150f" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateX(${tx}px)`,
        }}
      />
      {/* rona emerald tipis + scrim atas/bawah untuk keterbacaan header & subtitle */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(4,32,23,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 300,
          background:
            "linear-gradient(180deg, rgba(3,21,15,0.62) 0%, rgba(3,21,15,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 640,
          background:
            "linear-gradient(0deg, rgba(3,21,15,0.78) 0%, rgba(3,21,15,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Hook utama (Hook A, Rapi Jakarta): pilihan Adryan 2026-12-04 ---------- */
const HookAOpening: React.FC<{ text: string; overImage?: boolean }> = ({
  text,
  overImage,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const barW = interpolate(frame, [6, 26], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={overImage ? undefined : { backgroundColor: "#07271e" }}
    >
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 620,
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
            textShadow: overImage
              ? "0 6px 34px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.9)"
              : undefined,
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Subtitle utama (Caption C, Garis Tipis): pilihan Adryan 2026-12-04 ---------- */
const SubtitleCapC: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const idx = captions.findIndex((c) => t >= c.start && t < c.end);
  // Lewati hook (0-1), kartu judul (2), dan kalimat penutup (terakhir, punya kartu sendiri)
  if (idx < 3 || idx === captions.length - 1) return null;
  const active = captions[idx];
  const prog = Math.min(
    1,
    Math.max(0, (t - active.start) / (active.end - active.start)),
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        bottom: 300,
        zIndex: 25,
      }}
    >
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
          textShadow: "0 4px 22px rgba(0,0,0,0.75)",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};

/* ---------- Kartu penutup ---------- */
const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13, mass: 0.7 } });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: s,
        transform: `scale(${0.92 + s * 0.08})`,
      }}
    >
      <Img
        src={staticFile("logo.webp")}
        style={{ width: 300, height: 300, borderRadius: 64 }}
      />
      <div
        style={{
          marginTop: 44,
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 56,
          letterSpacing: 3,
          color: GOLD,
          textAlign: "center",
          padding: "0 70px",
        }}
      >
        IKUTI WEALTHNEST IDN
      </div>
      <div
        style={{
          marginTop: 20,
          width: 180,
          height: 5,
          borderRadius: 3,
          backgroundColor: GOLD,
        }}
      />
      <div
        style={{
          marginTop: 26,
          fontFamily: "Jakarta",
          fontWeight: 500,
          fontSize: 40,
          lineHeight: 1.4,
          color: CREAM,
          textAlign: "center",
          padding: "0 110px",
        }}
      >
        Memahami psikologi di balik keputusan uangmu.
      </div>
    </AbsoluteFill>
  );
};

export const Short: React.FC<ShortProps> = (props) => {
  useFontsReady([
    "800 40px Jakarta",
    "700 40px Jakarta",
    "500 40px Jakarta",
    "500 40px Grotesk",
    "40px Archivo",
  ]);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const caps = props.captions;
  // Peta 7 scene mengikuti langkah 4 diagram Adryan (batas detik dari timing caption)
  const SCENES: { src: string; from: number; to: number; move: "in" | "out" | "pan" }[] = [
    { src: "scenes/scene-1.jpg", from: 0, to: 6.8, move: "in" },
    { src: "scenes/scene-2.jpg", from: 6.8, to: caps[3].end, move: "out" },
    { src: "scenes/scene-3.jpg", from: caps[3].end, to: caps[4].end, move: "pan" },
    { src: "scenes/scene-4.jpg", from: caps[4].end, to: caps[6].end, move: "in" },
    { src: "scenes/scene-5.jpg", from: caps[6].end, to: caps[7].end, move: "out" },
    { src: "scenes/scene-6.jpg", from: caps[7].end, to: caps[8].end, move: "pan" },
    { src: "scenes/scene-7.jpg", from: caps[8].end, to: caps[11].end, move: "in" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <Audio src={staticFile(props.narration)} />

      {/* 7 gambar scene sebagai tulang punggung visual */}
      {SCENES.map((s, i) => (
        <Sequence
          key={s.src}
          from={F(s.from)}
          durationInFrames={F(s.to - s.from)}
        >
          <SceneImage
            src={s.src}
            durFrames={F(s.to - s.from)}
            move={s.move}
            fadeIn={i > 0}
          />
        </Sequence>
      ))}

      <Header />

      {/* Hook: kalimat 1-2 (teks Hook A di atas scene 1) */}
      <Sequence from={0} durationInFrames={F(6.25)}>
        <HookAOpening text={props.hookText} overImage />
      </Sequence>

      {/* Judul bab: kalimat 3, melayang di atas scene 2 */}
      <Sequence from={F(6.8)} durationInFrames={F(8.5) - F(6.8)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "Archivo",
              fontSize: 84,
              color: "#ffffff",
              textTransform: "uppercase",
              textAlign: "center",
              padding: "0 80px",
              lineHeight: 1.15,
              textShadow: "0 8px 40px rgba(0,0,0,0.9)",
            }}
          >
            Begini cara <span style={{ color: GOLD }}>kerjanya.</span>
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={F(caps[12].start)} durationInFrames={durationInFrames - F(caps[12].start)}>
        <Closing />
      </Sequence>

      <SubtitleCapC captions={caps} />

      {/* batang progres */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 10,
          width: `${(frame / durationInFrames) * 100}%`,
          backgroundColor: GOLD,
          zIndex: 35,
        }}
      />
    </AbsoluteFill>
  );
};
