import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type Caption = {
  /** Teks satu kalimat. */
  text: string;
  /** Detik mulai (dari timestamp whisper.cpp). */
  start: number;
  /** Detik selesai. */
  end: number;
};

export type ShortProps = {
  /** Nama berkas narasi di public/, mis. "narration.wav". */
  narration: string;
  /** Teks hook layar, maksimal 6 kata. */
  hookText: string;
  /** Judul video. */
  title: string;
  /** Caption per kalimat, waktunya dalam detik. */
  captions: Caption[];
  /**
   * Klip efek HyperFrames (MP4 di public/) sebagai lapisan latar.
   * Kosongkan bila tidak memakai efek.
   */
  fxClip?: string;
};

const EMERALD_DEEP = "#05231b";
const EMERALD = "#0b3d2e";
const GOLD = "#d4af37";
const CREAM = "#f5efe0";

const Header: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 64,
      left: 64,
      right: 64,
      display: "flex",
      alignItems: "center",
      gap: 24,
    }}
  >
    <Img
      src={staticFile("logo.webp")}
      style={{ width: 96, height: 96, borderRadius: 24 }}
    />
    <div
      style={{
        color: GOLD,
        fontFamily: "Georgia, 'Times New Roman', serif",
        fontSize: 44,
        fontWeight: 700,
        letterSpacing: 2,
      }}
    >
      WEALTHNEST IDN
    </div>
  </div>
);

const HookOverlay: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inSpring = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  const out = interpolate(frame, [fps * 2.6, fps * 3.1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 90px",
        opacity: out,
      }}
    >
      <div
        style={{
          transform: `scale(${0.82 + inSpring * 0.18})`,
          color: CREAM,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 92,
          fontWeight: 800,
          lineHeight: 1.15,
          textAlign: "center",
          textShadow: "0 6px 40px rgba(0,0,0,0.55)",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const CaptionLayer: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = captions.find((c) => t >= c.start && t < c.end);
  if (!active) return null;
  const startFrame = Math.round(active.start * fps);
  const rise = interpolate(frame, [startFrame, startFrame + 8], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fade = interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 340,
        opacity: fade,
        transform: `translateY(${rise}px)`,
        color: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: 56,
        fontWeight: 700,
        lineHeight: 1.3,
        textAlign: "center",
        textShadow: "0 4px 24px rgba(0,0,0,0.7)",
      }}
    >
      {active.text}
    </div>
  );
};

export const Short: React.FC<ShortProps> = ({
  narration,
  hookText,
  title,
  captions,
  fxClip,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / Math.max(1, durationInFrames - 1);
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 62%, #03150f 100%)`,
      }}
    >
      {fxClip ? (
        <>
          <OffthreadVideo
            src={staticFile(fxClip)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }}
          />
          <AbsoluteFill style={{ backgroundColor: "rgba(4, 26, 19, 0.45)" }} />
        </>
      ) : null}

      <Header />

      <div
        style={{
          position: "absolute",
          top: 196,
          left: 64,
          right: 64,
          color: CREAM,
          opacity: 0.85,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 34,
          fontWeight: 600,
          lineHeight: 1.35,
        }}
      >
        {title}
      </div>

      <HookOverlay text={hookText} />
      <CaptionLayer captions={captions} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 14,
          backgroundColor: "rgba(255,255,255,0.14)",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: GOLD,
          }}
        />
      </div>

      <Audio src={staticFile(narration)} />
    </AbsoluteFill>
  );
};
