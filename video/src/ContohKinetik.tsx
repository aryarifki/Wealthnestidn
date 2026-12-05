import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { FontStyles, useFontsReady } from "./fonts";
import props from "./propsKinetik.json";

// Contoh gaya KINETIK-TIPOGRAFI (uji gaya, bukan publikasi).
// Seluruh timing layar berasal dari timing kata ASR propsKinetik.json.
const FPS = 30;
const S = (sec: number) => Math.round(sec * FPS);
export const KINETIK_FRAMES = Math.ceil((props.duration + 0.6) * FPS);

const PAPER = "#F4F2EC";
const DARK = "#101410";
const LIME = "#BFF747";
const INK = "#131511";
const PUTIH = "#F4F2EC";

const KAL = props.sentences; // 7 kalimat ter-align ASR
const kata = (kal: number, idx: number) => KAL[kal].words[idx].start;

// ---------- util ----------
const Latar: React.FC<{ gelap?: boolean }> = ({ gelap }) => (
  <AbsoluteFill
    style={{
      background: gelap
        ? `radial-gradient(ellipse at 50% 42%, #1B211A 0%, ${DARK} 58%, #070907 100%)`
        : `radial-gradient(ellipse at 50% 42%, #FBFAF6 0%, ${PAPER} 55%, #DAD6C9 100%)`,
    }}
  />
);

const Logo: React.FC<{ gelap?: boolean }> = ({ gelap }) => (
  <Img
    src={staticFile(gelap ? "logo-mark-white.png" : "logo-mark-black.png")}
    style={{ position: "absolute", top: 58, right: 58, width: 92, height: 92 }}
  />
);

/** Masuk kinetik: naik + blur hilang + opacity, khas tipografi dokumenter. */
const Masuk: React.FC<{
  dari?: number;
  gaya?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ dari = 0, gaya, children }) => {
  const f = useCurrentFrame();
  const t = interpolate(f - dari, [0, 11], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        opacity: t,
        transform: `translateY(${(1 - t) * 46}px)`,
        filter: `blur(${(1 - t) * 9}px)`,
        ...gaya,
      }}
    >
      {children}
    </div>
  );
};

/** Blok lime di belakang teks hitam; menyapu masuk dari kiri pada frame `dari`. */
const Sorot: React.FC<{
  dari?: number;
  gelap?: boolean;
  ukuran?: number;
  children: React.ReactNode;
}> = ({ dari = 0, gelap, ukuran = 150, children }) => {
  const f = useCurrentFrame();
  const t = interpolate(f - dari, [0, 9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 18px" }}>
      <span
        style={{
          position: "absolute",
          left: 0,
          top: "6%",
          bottom: "2%",
          width: `${t * 100}%`,
          background: LIME,
        }}
      />
      <span
        style={{
          position: "relative",
          fontFamily: "Anton",
          fontSize: ukuran,
          color: gelap ? INK : INK,
          letterSpacing: 1,
        }}
      >
        {children}
      </span>
    </span>
  );
};

const Anton: React.FC<{
  ukuran?: number;
  warna?: string;
  gaya?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ ukuran = 150, warna = INK, gaya, children }) => (
  <div
    style={{
      fontFamily: "Anton",
      fontSize: ukuran,
      color: warna,
      lineHeight: 1.04,
      letterSpacing: 1,
      ...gaya,
    }}
  >
    {children}
  </div>
);

const Serif: React.FC<{
  ukuran?: number;
  warna?: string;
  gaya?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ ukuran = 60, warna = INK, gaya, children }) => (
  <div
    style={{
      fontFamily: "Playfair",
      fontStyle: "italic",
      fontWeight: 700,
      fontSize: ukuran,
      color: warna,
      lineHeight: 1.15,
      ...gaya,
    }}
  >
    {children}
  </div>
);

// ---------- gelas ukur (beaker) ----------
const Gelas: React.FC<{ isi: number; label?: boolean; labelPop?: number }> = ({
  isi,
  label,
  labelPop = 0,
}) => {
  const f = useCurrentFrame();
  const dasar = 596;
  const puncak = 150;
  const yCairan = dasar - isi * (dasar - puncak);
  const skalaLabel = label
    ? spring({ frame: f - labelPop, fps: FPS, config: { damping: 13, stiffness: 180 } })
    : 0;
  return (
    <svg width={640} height={660} viewBox="0 0 640 660">
      <defs>
        <clipPath id="dalamGelas">
          <path d="M186,84 L454,84 L486,556 Q490,592 452,592 L188,592 Q150,592 154,556 Z" />
        </clipPath>
      </defs>
      {/* cairan */}
      <g clipPath="url(#dalamGelas)">
        <rect x={140} y={yCairan} width={360} height={dasar - yCairan + 10} fill={LIME} />
        <ellipse cx={320} cy={yCairan} rx={168} ry={17} fill="#D8FF7A" />
      </g>
      {/* label FLOAT di dalam cairan */}
      {label && skalaLabel > 0.02 && (
        <text
          x={320}
          y={yCairan + 118}
          textAnchor="middle"
          fontFamily="Anton"
          fontSize={88}
          fill={INK}
          opacity={skalaLabel}
          transform={`translate(320 ${yCairan + 118}) scale(${0.7 + 0.3 * skalaLabel}) translate(-320 ${-(yCairan + 118)})`}
        >
          FLOAT
        </text>
      )}
      {/* kaca */}
      <path
        d="M170,60 L470,60 L502,556 Q507,616 446,616 L194,616 Q133,616 138,556 Z"
        fill="rgba(255,255,255,0.05)"
        stroke="#E9E7DE"
        strokeWidth={7}
      />
      {/* garis ukur */}
      {[210, 320, 430].map((y) => (
        <line key={y} x1={442} y1={y} x2={474} y2={y} stroke="#E9E7DE" strokeWidth={5} opacity={0.75} />
      ))}
    </svg>
  );
};

const Koin: React.FC<{ x: number; mulai: number; targetY: number }> = ({ x, mulai, targetY }) => {
  const f = useCurrentFrame();
  const jatuh = interpolate(f - mulai, [0, 16], [-90, targetY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  const hilang = interpolate(f - mulai, [16, 21], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (f < mulai) return null;
  return (
    <g opacity={hilang}>
      <circle cx={x} cy={jatuh} r={31} fill="#DDDAD0" stroke="#8F8C80" strokeWidth={4} />
      <circle cx={x} cy={jatuh} r={19} fill="none" stroke="#8F8C80" strokeWidth={3} />
    </g>
  );
};

// ---------- beat 1: KENAPA + ? ----------
const Beat1: React.FC = () => {
  const f = useCurrentFrame();
  const popT = spring({ frame: f - 5, fps: FPS, config: { damping: 11, stiffness: 130 } });
  return (
    <AbsoluteFill>
      <Latar />
      <div style={{ position: "absolute", left: 92, top: 300 }}>
        <Masuk dari={0}>
          <Anton ukuran={196}>KENAPA</Anton>
        </Masuk>
        <Masuk dari={S(kata(0, 1) - KAL[0].start)}>
          <Anton ukuran={196}>
            ASURANSI<Sorot dari={S(kata(0, 1) - KAL[0].start) + 4} ukuran={196}>?</Sorot>
          </Anton>
        </Masuk>
        <Masuk dari={14}>
          <Serif ukuran={58} gaya={{ marginTop: 26, opacity: 0.85 }}>
            satu pertanyaan sederhana…
          </Serif>
        </Masuk>
      </div>
      <div
        style={{
          position: "absolute",
          right: 30,
          top: 880,
          fontFamily: "Anton",
          fontSize: 660,
          color: LIME,
          lineHeight: 1,
          transform: `scale(${0.55 + 0.45 * popT}) rotate(${(1 - popT) * -9}deg)`,
          opacity: popT,
          textShadow: "0 10px 0 rgba(19,21,17,0.12)",
        }}
      >
        ?
      </div>
      <Logo />
    </AbsoluteFill>
  );
};

// ---------- beat 2: KARENA ADA SATU HAL ----------
const Beat2: React.FC = () => {
  const awal = KAL[1].start;
  return (
    <AbsoluteFill>
      <Latar />
      <div style={{ position: "absolute", left: 92, top: 380 }}>
        <Masuk dari={0}>
          <Anton ukuran={148}>KARENA ADA</Anton>
        </Masuk>
        <div style={{ marginTop: 34 }}>
          <Masuk dari={S(kata(1, 2) - awal)}>
            <Sorot dari={S(kata(1, 2) - awal) + 3} ukuran={216}>
              SATU HAL
            </Sorot>
          </Masuk>
        </div>
        <Masuk dari={S(kata(1, 4) - awal)}>
          <Serif ukuran={66} gaya={{ marginTop: 44 }}>
            yang Buffett suka banget.
          </Serif>
        </Masuk>
      </div>
      <Logo />
    </AbsoluteFill>
  );
};

// ---------- beat 3: FLOAT. ----------
const Beat3: React.FC = () => {
  const f = useCurrentFrame();
  const popT = spring({ frame: f, fps: FPS, config: { damping: 12, stiffness: 150 } });
  const garis = interpolate(f, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill>
      <Latar />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: "Anton",
            fontSize: 320,
            color: INK,
            lineHeight: 1,
            transform: `scale(${0.62 + 0.38 * popT})`,
            opacity: popT,
            filter: `blur(${(1 - popT) * 7}px)`,
          }}
        >
          FLOAT.
        </div>
        <div style={{ marginTop: 30, width: 560 * garis, height: 26, background: LIME }} />
      </div>
      <Logo />
    </AbsoluteFill>
  );
};

// ---------- beat 4 (GELAP): premi sekarang, klaim nanti ----------
const Beat4: React.FC = () => {
  const awal = KAL[3].start;
  const f = useCurrentFrame();
  const isi = interpolate(f, [8, 74], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const yPermukaan = 596 - isi * (596 - 150) - 60;
  return (
    <AbsoluteFill>
      <Latar gelap />
      <div style={{ position: "absolute", left: 92, top: 250 }}>
        <Masuk dari={0}>
          <Anton ukuran={94} warna={PUTIH}>
            NASABAH BAYAR PREMI
          </Anton>
        </Masuk>
        <div style={{ marginTop: 16 }}>
          <Masuk dari={S(kata(3, 3) - awal)}>
            <Sorot dari={S(kata(3, 3) - awal) + 3} ukuran={128}>
              SEKARANG,
            </Sorot>
          </Masuk>
        </div>
        <Masuk dari={S(kata(3, 4) - awal)}>
          <div style={{ marginTop: 34, display: "flex", alignItems: "baseline", gap: 22 }}>
            <Serif ukuran={62} warna={PUTIH}>
              klaimnya dibayar
            </Serif>
            <Anton ukuran={118} warna={LIME}>
              NANTI.
            </Anton>
          </div>
        </Masuk>
      </div>
      <div style={{ position: "absolute", left: 220, top: 1020 }}>
        <Gelas isi={isi} />
        <svg width={640} height={660} viewBox="0 0 640 660" style={{ position: "absolute", left: 0, top: 0 }}>
          <Koin x={265} mulai={10} targetY={yPermukaan} />
          <Koin x={345} mulai={30} targetY={yPermukaan} />
          <Koin x={300} mulai={50} targetY={yPermukaan} />
        </svg>
      </div>
      <Logo gelap />
    </AbsoluteFill>
  );
};

// ---------- beat 5 (GELAP): FLOAT + garis waktu ----------
const Beat5: React.FC = () => {
  const awal = KAL[4].start;
  const f = useCurrentFrame();
  const gambarGaris = interpolate(f, [10, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill>
      <Latar gelap />
      <div style={{ position: "absolute", left: 92, top: 240 }}>
        <Masuk dari={0}>
          <Serif ukuran={60} warna={PUTIH}>
            di antara dua waktu itu,
          </Serif>
        </Masuk>
        <div style={{ marginTop: 20, display: "flex", alignItems: "baseline", gap: 24 }}>
          <Masuk dari={S(kata(4, 6) - awal)}>
            <Anton ukuran={102} warna={PUTIH}>
              ADA UANG
            </Anton>
          </Masuk>
          <Masuk dari={S(kata(4, 8) - awal)}>
            <Sorot dari={S(kata(4, 8) - awal) + 3} ukuran={102}>
              MENGENDAP
            </Sorot>
          </Masuk>
        </div>
      </div>
      <div style={{ position: "absolute", left: 220, top: 900 }}>
        <Gelas isi={0.55} label labelPop={S(kata(4, 8) - awal)} />
      </div>
      {/* garis waktu */}
      <div style={{ position: "absolute", left: 90, top: 1660, width: 900 }}>
        <svg width={900} height={110} viewBox="0 0 900 110">
          <line x1={10} y1={30} x2={890} y2={30} stroke="#5A6058" strokeWidth={5} />
          <line
            x1={10}
            y1={30}
            x2={890}
            y2={30}
            stroke={LIME}
            strokeWidth={6}
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - gambarGaris * 100}
          />
          <polygon points="890,30 862,16 862,44" fill={LIME} opacity={gambarGaris} />
          <circle cx={10} cy={30} r={11} fill={LIME} />
        </svg>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 38,
            letterSpacing: 5,
            color: PUTIH,
            marginTop: 2,
          }}
        >
          <span>SEKARANG</span>
          <span style={{ color: LIME }}>KLAIM NANTI</span>
        </div>
      </div>
      <Logo gelap />
    </AbsoluteFill>
  );
};

// ---------- beat 6 (GELAP): cabang investasi ----------
const Beat6: React.FC = () => {
  const awal = KAL[5].start;
  const f = useCurrentFrame();
  const cabut = interpolate(f, [8, S(kata(5, 5) - awal)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ikon = interpolate(f, [S(kata(5, 5) - awal), S(kata(5, 5) - awal) + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <Latar gelap />
      <div style={{ position: "absolute", left: 92, top: 240 }}>
        <Masuk dari={0}>
          <Anton ukuran={104} warna={PUTIH}>
            DAN UANG ITULAH
          </Anton>
        </Masuk>
        <Masuk dari={S(kata(5, 3) - awal)}>
          <Serif ukuran={58} warna={PUTIH} gaya={{ marginTop: 14 }}>
            yang Buffett…
          </Serif>
        </Masuk>
        <div style={{ marginTop: 16 }}>
          <Masuk dari={S(kata(5, 5) - awal)}>
            <Sorot dari={S(kata(5, 5) - awal) + 3} ukuran={132}>
              INVESTASIKAN.
            </Sorot>
          </Masuk>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 940, width: 1080 }}>
        <svg width={1080} height={760} viewBox="0 0 1080 760">
          {/* cabang kiri ke ikon grafik */}
          <path
            d="M430,210 C300,190 250,120 205,105"
            fill="none"
            stroke={LIME}
            strokeWidth={7}
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - cabut * 100}
          />
          {/* cabang kanan ke ikon gedung */}
          <path
            d="M650,210 C780,190 830,120 875,105"
            fill="none"
            stroke={LIME}
            strokeWidth={7}
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - cabut * 100}
          />
          {/* ikon grafik naik */}
          <g opacity={ikon}>
            <rect x={105} y={15} width={180} height={180} rx={30} fill="none" stroke={LIME} strokeWidth={7} />
            <polyline
              points="140,150 185,105 215,128 255,70"
              fill="none"
              stroke={PUTIH}
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="255,70 232,74 250,92" fill={PUTIH} />
          </g>
          {/* ikon gedung */}
          <g opacity={ikon}>
            <rect x={795} y={15} width={180} height={180} rx={30} fill="none" stroke={LIME} strokeWidth={7} />
            <rect x={845} y={60} width={80} height={110} fill="none" stroke={PUTIH} strokeWidth={9} />
            {[88, 118, 148].map((y) =>
              [862, 892].map((x) => <rect key={`${x}-${y}`} x={x} y={y - 8} width={14} height={14} fill={LIME} />),
            )}
          </g>
        </svg>
        <div style={{ position: "absolute", left: 360, top: 60, transform: "scale(0.62)", transformOrigin: "top left" }}>
          <Gelas isi={0.55} label />
        </div>
      </div>
      <Logo gelap />
    </AbsoluteFill>
  );
};

// ---------- beat 7: grafik batang ----------
const Beat7: React.FC = () => {
  const awal = KAL[6].start;
  const f = useCurrentFrame();
  const fTumbuh = S(kata(6, 9) - awal);
  const tinggi2 = interpolate(f, [fTumbuh, fTumbuh + 72], [0, 990], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const dasarY = 1560;
  return (
    <AbsoluteFill>
      <Latar />
      <div style={{ position: "absolute", left: 92, top: 220 }}>
        <Masuk dari={0}>
          <Serif ukuran={56}>
            float yang awalnya cuma sekitar
          </Serif>
        </Masuk>
        <Masuk dari={fTumbuh}>
          <Anton ukuran={128} gaya={{ marginTop: 16 }}>
            TUMBUH JADI
          </Anton>
        </Masuk>
      </div>
      {/* batang 1 */}
      <Masuk dari={S(kata(6, 6) - awal)}>
        <div
          style={{
            position: "absolute",
            left: 208,
            top: dasarY - 130,
            width: 216,
            height: 130,
            background: LIME,
            border: `5px solid ${INK}`,
          }}
        />
      </Masuk>
      <Masuk dari={S(kata(6, 6) - awal) + 4}>
        <div style={{ position: "absolute", left: 150, top: dasarY - 245, width: 340, textAlign: "center" }}>
          <Anton ukuran={72}>$20 JUTA</Anton>
        </div>
      </Masuk>
      {/* batang 2 */}
      <div
        style={{
          position: "absolute",
          left: 640,
          top: dasarY - tinggi2,
          width: 216,
          height: tinggi2,
          background: LIME,
          border: `5px solid ${INK}`,
          borderBottom: "none",
        }}
      />
      {tinggi2 > 700 && (
        <Masuk dari={S(kata(6, 12) - awal)}>
          <div
            style={{
              position: "absolute",
              left: 428,
              top: dasarY - 990 - 112,
              width: 640,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            <Anton ukuran={82}>$160+ MILIAR</Anton>
          </div>
        </Masuk>
      )}
      {/* sumbu */}
      <div style={{ position: "absolute", left: 120, top: dasarY, width: 840, height: 6, background: INK }} />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: dasarY + 22,
          width: 840,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "Jakarta",
          fontWeight: 700,
          fontSize: 40,
          letterSpacing: 4,
          color: INK,
        }}
      >
        <span style={{ marginLeft: 88 }}>1967</span>
        <span>HARI INI</span>
      </div>
      <Logo />
    </AbsoluteFill>
  );
};

// ---------- komposisi ----------
export const ContohKinetik: React.FC = () => {
  useFontsReady([
    "400 196px 'Anton'",
    "400 320px 'Anton'",
    "italic 700 60px 'Playfair'",
    "700 38px 'Jakarta'",
  ]);
  const batas = (i: number) => S(KAL[i].start);
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <FontStyles />
      <Audio src={staticFile("narasi-contoh-kinetik.wav")} />
      <Audio src={staticFile("sfx/musik-latar.wav")} loop volume={0.15} />
      <Sequence from={S(KAL[2].start)} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S(kata(6, 9))} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.6} />
      </Sequence>

      <Sequence from={0} durationInFrames={batas(1)}>
        <Beat1 />
      </Sequence>
      <Sequence from={batas(1)} durationInFrames={batas(2) - batas(1)}>
        <Beat2 />
      </Sequence>
      <Sequence from={batas(2)} durationInFrames={batas(3) - batas(2)}>
        <Beat3 />
      </Sequence>
      <Sequence from={batas(3)} durationInFrames={batas(4) - batas(3)}>
        <Beat4 />
      </Sequence>
      <Sequence from={batas(4)} durationInFrames={batas(5) - batas(4)}>
        <Beat5 />
      </Sequence>
      <Sequence from={batas(5)} durationInFrames={batas(6) - batas(5)}>
        <Beat6 />
      </Sequence>
      <Sequence from={batas(6)} durationInFrames={KINETIK_FRAMES - batas(6)}>
        <Beat7 />
      </Sequence>
    </AbsoluteFill>
  );
};
