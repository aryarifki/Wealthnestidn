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
import {
  VisualJatuh,
  VisualJual,
  VisualKalender,
  VisualOtak,
} from "./BrandLab2";

/**
 * Template Short Wealthnest — dibangun dari BRAND.md (Brand Lab 2026-12-04).
 * Struktur: Hook Kinetik Archivo -> transisi geser emas -> adegan visual isi
 * per kalimat (pemetaan dari timing caption) -> caption karaoke per kata ->
 * kartu penutup. Narasi menentukan durasi total.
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

/* ---------- Hook kinetik (Hook B): kata memantul satu per satu ---------- */
const HookKinetic: React.FC<{ words: WordT[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: 72, right: 72, top: 400 }}>
      <div
        style={{
          fontFamily: "Archivo",
          fontSize: 88,
          lineHeight: 1.14,
          textTransform: "uppercase",
          color: "#ffffff",
        }}
      >
        {words.map((w, i) => {
          const s = spring({
            frame: frame - F(w.start),
            fps,
            config: { damping: 11, mass: 0.55 },
          });
          const isLast = i === words.length - 1;
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                marginRight: 22,
                opacity: s,
                transform: `scale(${0.55 + s * 0.45}) translateY(${(1 - s) * 26}px)`,
                color: isLast ? GOLD : "#ffffff",
              }}
            >
              {w.text.replace(".", "")}
              {isLast ? "." : ""}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Caption karaoke per kata (Caption B) ---------- */
const Karaoke: React.FC<{ captions: Caption[]; words: WordT[] }> = ({
  captions,
  words,
}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const idx = captions.findIndex((c) => t >= c.start - 0.05 && t <= c.end + 0.25);
  if (idx < 2 || idx === captions.length - 1) return null;
  const ws = words.filter((w) => w.cap === idx);
  if (!ws.length) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 84,
        right: 84,
        bottom: 290,
        textAlign: "center",
        zIndex: 25,
      }}
    >
      {ws.map((w, i) => {
        const active = t >= w.start && t < w.end;
        const done = t >= w.end;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: "Jakarta",
              fontWeight: 700,
              fontSize: 54,
              lineHeight: 1.3,
              color: active ? GOLD : done ? "#ffffff" : "rgba(255,255,255,0.38)",
              transform: active ? "scale(1.08)" : "scale(1)",
              marginLeft: active ? 10 : 0,
              marginRight: active ? 30 : 18,
              textShadow: "0 4px 22px rgba(0,0,0,0.75)",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Panel kaca (ElemenKaca) untuk kalimat kunci ---------- */
const GlassPanel: React.FC<{ text: string; kicker: string }> = ({
  text,
  kicker,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 130 + Math.sin(frame / 47) * 34,
          top: 560,
          width: 430,
          height: 430,
          borderRadius: "50%",
          backgroundColor: "rgba(46,160,110,0.5)",
          filter: "blur(95px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 110 + Math.cos(frame / 53) * 30,
          top: 900,
          width: 380,
          height: 380,
          borderRadius: "50%",
          backgroundColor: "rgba(227,179,65,0.34)",
          filter: "blur(100px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 620,
          opacity: s,
          transform: `translateY(${(1 - s) * 46}px)`,
          backgroundColor: "rgba(255,255,255,0.07)",
          border: "2px solid rgba(255,255,255,0.22)",
          borderRadius: 38,
          padding: "54px 50px",
          backdropFilter: "blur(16px) saturate(140%)",
          WebkitBackdropFilter: "blur(16px) saturate(140%)",
        }}
      >
        <div
          style={{
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 60,
            lineHeight: 1.28,
            color: "#ffffff",
          }}
        >
          {text}
        </div>
        <div
          style={{
            marginTop: 28,
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 29,
            letterSpacing: 3,
            color: GOLD,
          }}
        >
          {kicker}
        </div>
      </div>
    </AbsoluteFill>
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
    "40px Archivo",
  ]);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const caps = props.captions;
  const hookWords = props.words.filter((w) => w.cap === 0 || w.cap === 1);
  const wipe = interpolate(frame, [F(6.15), F(6.5), F(6.85)], [-1080, 0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${EMERALD} 0%, ${EMERALD_DEEP} 65%, #03150f 100%)`,
      }}
    >
      <FontStyles />
      <Audio src={staticFile(props.narration)} />
      {/* watermark W samar untuk tekstur di segmen tanpa adegan */}
      <div
        style={{
          position: "absolute",
          right: -140 + Math.sin(frame / 160) * 22,
          top: 660,
          fontFamily: "Archivo",
          fontSize: 760,
          color: "transparent",
          WebkitTextStroke: "2px rgba(227,179,65,0.07)",
        }}
      >
        W
      </div>
      <Header />

      {/* Hook: kalimat 1-2 */}
      <Sequence from={0} durationInFrames={F(6.25)}>
        <HookKinetic words={hookWords} />
      </Sequence>

      {/* Judul bab: kalimat 3 */}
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
            }}
          >
            Begini cara <span style={{ color: GOLD }}>kerjanya.</span>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Adegan visual isi per kalimat */}
      <Sequence from={F(caps[3].start)} durationInFrames={F(caps[3].end - caps[3].start)}>
        <VisualOtak bare />
      </Sequence>
      <Sequence from={F(caps[4].start)} durationInFrames={F(caps[4].end - caps[4].start)}>
        <GlassPanel
          text="Rugi terasa dua kali lebih sakit daripada senang saat untung."
          kicker="LOSS AVERSION — ASIMETRI RASA SAKIT"
        />
      </Sequence>
      <Sequence from={F(caps[5].start)} durationInFrames={F(caps[5].end - caps[5].start)}>
        <VisualJual bare />
      </Sequence>
      <Sequence from={F(caps[7].start)} durationInFrames={F(caps[7].end - caps[7].start)}>
        <VisualJatuh bare />
      </Sequence>
      <Sequence from={F(caps[8].start)} durationInFrames={F(caps[8].end - caps[8].start)}>
        <VisualKalender bare />
      </Sequence>
      <Sequence from={F(caps[9].start)} durationInFrames={F(caps[9].end - caps[9].start)}>
        <GlassPanel
          text="Tulis alasanmu untuk menjual, sebelum kamu membeli."
          kicker="ATURAN SEBELUM MEMBELI"
        />
      </Sequence>
      <Sequence from={F(caps[12].start)} durationInFrames={durationInFrames - F(caps[12].start)}>
        <Closing />
      </Sequence>

      {/* Transisi geser emas di atas pergantian hook ke isi */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          width: 1080,
          backgroundColor: GOLD,
          transform: `translateX(${wipe}px)`,
          zIndex: 40,
        }}
      />

      <Karaoke captions={caps} words={props.words} />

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
