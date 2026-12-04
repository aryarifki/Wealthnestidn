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
import { VisualJual, VisualOtak } from "./BrandLab2";
import {
  VisualHentiSakit,
  VisualKunci,
  VisualPulih,
  VisualRencana,
  VisualTimbangan,
  VisualTulis,
} from "./VisualsDinamis";

/**
 * Template Short Wealthnest — dibangun dari BRAND.md (Brand Lab 2026-12-04).
 * Struktur: Hook A Rapi Jakarta (pilihan Adryan) -> transisi geser emas ->
 * adegan visual isi per kalimat (pemetaan dari timing caption) -> subtitle
 * Caption C Garis Tipis (pilihan Adryan) -> kartu penutup.
 * Narasi menentukan durasi total.
 */

const GOLD = "#ffc24d";
const PRIMARY = "#8c5000";
const INK = "#1e1a17";
const INK2 = "#4e453f";
const CREAM = "#1e1a17";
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
        color: PRIMARY,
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

/* ---------- Hook utama (Hook A, Rapi Jakarta): pilihan Adryan 2026-12-04 ---------- */
const HookAOpening: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame, fps, config: { damping: 16, mass: 0.8 } });
  const barW = interpolate(frame, [6, 26], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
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
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Caption gaya referensi TikTok @aimasukptn (ditetapkan Adryan 2026-12-04):
   pill gelap membulat, font Baloo tebal sentence-case, kata kunci berwarna amber.
   Menggantikan Caption C yang garis progresnya bertubrukan dengan elemen visual. */
const HIGHLIGHTS: Record<number, string[]> = {
  3: ["sakit fisik"],
  4: ["dua kali lipat"],
  5: ["tiga menit", "menekan tombol jual"],
  6: ["rasa sakitnya berhenti"],
  7: ["pulih"],
  8: ["permanen"],
  9: ["tulis"],
  10: ["baca"],
  11: ["rencanamu", "bukan jarimu"],
};

const renderCaptionText = (text: string, phrases: string[]) => {
  if (!phrases.length) return text;
  const lower = text.toLowerCase();
  const segs: { t: string; hl: boolean }[] = [];
  let i = 0;
  while (i < text.length) {
    const hit = phrases
      .filter((p) => lower.startsWith(p.toLowerCase(), i))
      .sort((a, b) => b.length - a.length)[0];
    if (hit) {
      segs.push({ t: text.slice(i, i + hit.length), hl: true });
      i += hit.length;
    } else {
      let next = text.length;
      for (const p of phrases) {
        const at = lower.indexOf(p.toLowerCase(), i + 1);
        if (at !== -1 && at < next) next = at;
      }
      segs.push({ t: text.slice(i, next), hl: false });
      i = next;
    }
  }
  return segs.map((sg, k) =>
    sg.hl ? (
      <span key={k} style={{ color: "#ffc24d", fontWeight: 800 }}>
        {sg.t}
      </span>
    ) : (
      <span key={k}>{sg.t}</span>
    ),
  );
};

const CaptionBaru: React.FC<{ captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const idx = captions.findIndex((c) => t >= c.start && t < c.end);
  // Lewati hook (0-1), kartu judul (2), dan kalimat penutup (terakhir, punya kartu sendiri)
  if (idx < 3 || idx === captions.length - 1) return null;
  const active = captions[idx];
  const pop = spring({
    frame: frame - Math.round(active.start * fps),
    fps,
    config: { damping: 14, mass: 0.6 },
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        bottom: 250,
        zIndex: 25,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(30,26,23,0.88)",
          borderRadius: 30,
          padding: "30px 44px",
          maxWidth: 930,
          fontFamily: "Baloo",
          fontWeight: 700,
          fontSize: 55,
          lineHeight: 1.28,
          color: "#fff8ec",
          textAlign: "center",
          boxShadow: "0 18px 44px rgba(30,26,23,0.28)",
          opacity: pop,
          transform: `scale(${0.94 + pop * 0.06}) translateY(${(1 - pop) * 16}px)`,
        }}
      >
        {renderCaptionText(active.text, HIGHLIGHTS[idx] ?? [])}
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
          color: PRIMARY,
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
          color: INK2,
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
    "700 55px Baloo",
  ]);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const caps = props.captions;
  const wipe = interpolate(frame, [F(6.15), F(6.5), F(6.85)], [-1080, 0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#f9ede1",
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
          WebkitTextStroke: "2px rgba(140,80,0,0.07)",
        }}
      >
        W
      </div>
      <Header />

      {/* Hook: kalimat 1-2 (Hook A) */}
      <Sequence from={0} durationInFrames={F(6.25)}>
        <HookAOpening text={props.hookText} />
      </Sequence>

      {/* Judul bab: kalimat 3 */}
      <Sequence from={F(6.8)} durationInFrames={F(8.5) - F(6.8)}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "Archivo",
              fontSize: 84,
              color: INK,
              textTransform: "uppercase",
              textAlign: "center",
              padding: "0 80px",
              lineHeight: 1.15,
            }}
          >
            Begini cara <span style={{ color: PRIMARY }}>kerjanya.</span>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Adegan visual isi per kalimat — storyboard penuh: tidak ada segmen kosong */}
      <Sequence from={F(caps[3].start)} durationInFrames={F(caps[3].end - caps[3].start)}>
        <VisualOtak bare />
      </Sequence>
      <Sequence from={F(caps[4].start)} durationInFrames={F(caps[4].end - caps[4].start)}>
        <VisualTimbangan />
      </Sequence>
      <Sequence from={F(caps[5].start)} durationInFrames={F(caps[5].end - caps[5].start)}>
        <VisualJual bare />
      </Sequence>
      <Sequence from={F(caps[6].start)} durationInFrames={F(caps[6].end - caps[6].start)}>
        <VisualHentiSakit />
      </Sequence>
      <Sequence from={F(caps[7].start)} durationInFrames={F(caps[7].end - caps[7].start)}>
        <VisualPulih />
      </Sequence>
      <Sequence from={F(caps[8].start)} durationInFrames={F(caps[8].end - caps[8].start)}>
        <VisualKunci />
      </Sequence>
      <Sequence from={F(caps[9].start)} durationInFrames={F(caps[10].end - caps[9].start)}>
        <VisualTulis />
      </Sequence>
      <Sequence from={F(caps[11].start)} durationInFrames={F(caps[11].end - caps[11].start)}>
        <VisualRencana />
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

      <CaptionBaru captions={caps} />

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
