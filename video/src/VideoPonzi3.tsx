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
import props from "./propsPonzi.json";

// Video #5 v3 — SKEMA PONZI, Format 2 Kinetik (rebuild atas audit Adryan 2026-12-05).
// Target desain: content/referensi-gaya-kinetik-unio.md.
// - Tanpa nomor bab. Blok teks di pita tengah (pusat ±42–48% tinggi frame).
// - Branding logo + strip sosial di TENGAH ATAS (strip opacity 0,4).
// - Palet Wealthnest: terang kertas #F7F5EF / tinta #173F35 / amber #F5A623 / sage #DCE8DC;
//   gelap zamrud #05231B / panel #0B3D2E / emas #E3B341 / krem #F7EBD7.
// - Narasi + timing ASR sama persis dengan v1 (narasi-ponzi.wav, propsPonzi.json).
const FPS = 30;
const S = (sec: number) => Math.round(sec * FPS);
export const PONZI3_FRAMES = Math.ceil((props.duration + 0.8) * FPS);

const PAPER = "#F7F5EF";
const INK = "#173F35";
const AMBER = "#F5A623";
const SAGE = "#DCE8DC";
const DARK = "#05231B";
const PANEL = "#0B3D2E";
const GOLD = "#E3B341";
const CREAM = "#F7EBD7";
const RED = "#E5484D";

const KAL = props.sentences;
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
/** Waktu kata (detik absolut) dari props ASR. */
const W = (kal: number, idx: number) => KAL[kal].words[idx].start;
const ramp = (f: number, from: number, dur: number) =>
  interpolate(f - from, [0, dur], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

// ---------- latar + grain ----------
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

const Latar: React.FC<{ gelap?: boolean }> = ({ gelap }) => (
  <AbsoluteFill>
    <AbsoluteFill
      style={{
        background: gelap
          ? `radial-gradient(ellipse at 50% 42%, #0A3527 0%, ${DARK} 55%, #02100B 100%)`
          : `radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, ${PAPER} 52%, #E3DCC8 100%)`,
      }}
    />
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />
  </AbsoluteFill>
);

// ---------- branding tengah atas ----------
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

/** Logo Wealthnest + strip sosial (opacity 0,4) di tengah atas — aturan Format 2 v2. */
const Kepala: React.FC<{ gelap?: boolean }> = ({ gelap }) => (
  <div
    style={{
      position: "absolute",
      top: 36,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      zIndex: 60,
    }}
  >
    <Img
      src={staticFile(gelap ? "logo-mark-white.png" : "logo-mark-black.png")}
      style={{ width: 66, height: 66 }}
    />
    <div style={{ opacity: 0.4 }}>
      <div
        style={{
          display: "flex",
          gap: 12,
          backgroundColor: "#FFFFFF",
          borderRadius: 999,
          padding: "10px 18px",
          boxShadow: "0 6px 18px rgba(23,63,53,0.15)",
          alignItems: "center",
          transform: "scale(0.68)",
        }}
      >
        <GlyphIG />
        <GlyphTT />
        <GlyphYT />
        <span
          style={{
            fontFamily: "Baloo",
            fontWeight: 700,
            fontSize: 38,
            color: INK,
            marginLeft: 6,
          }}
        >
          @wealthnestidn
        </span>
      </div>
    </div>
  </div>
);

// ---------- kata kinetik ----------
type Varian = "naik" | "pop" | "kiri" | "kanan" | "blur" | "jatuh";
/** Satu kata/frasa yang masuk pada detik t (relatif bab) dengan varian animasi. */
const Kata: React.FC<{
  t: number;
  v?: Varian;
  gaya?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ t, v = "naik", gaya, children }) => {
  const f = useCurrentFrame();
  const d = f - S(t);
  const p = ramp(f, S(t), 10);
  const sp = spring({
    frame: Math.max(0, d),
    fps: FPS,
    config: { damping: 12, stiffness: 210, mass: 0.65 },
  });
  let transform = "";
  let filter = "";
  let opacity = p;
  if (v === "naik") {
    transform = `translateY(${(1 - p) * 52}px)`;
    filter = `blur(${(1 - p) * 10}px)`;
  } else if (v === "pop") {
    transform = `scale(${0.5 + 0.5 * sp})`;
    opacity = Math.min(1, Math.max(0, d / 3));
  } else if (v === "kiri") {
    transform = `translateX(${(1 - p) * -76}px)`;
    filter = `blur(${(1 - p) * 9}px)`;
  } else if (v === "kanan") {
    transform = `translateX(${(1 - p) * 76}px)`;
    filter = `blur(${(1 - p) * 9}px)`;
  } else if (v === "blur") {
    transform = `scale(${1.07 - 0.07 * p})`;
    filter = `blur(${(1 - p) * 15}px)`;
  } else {
    transform = `translateY(${(1 - p) * -68}px)`;
    filter = `blur(${(1 - p) * 10}px)`;
  }
  if (d < 0) opacity = 0;
  return (
    <span
      style={{
        display: "inline-block",
        opacity,
        transform,
        filter,
        ...gaya,
      }}
    >
      {children}
    </span>
  );
};

/** Blok aksen menyapu (scaleX) di belakang teks pada detik t. */
const Sorot: React.FC<{
  t: number;
  gelap?: boolean;
  pad?: number;
  children: React.ReactNode;
}> = ({ t, gelap, pad = 16, children }) => {
  const f = useCurrentFrame();
  const p = ramp(f, S(t), 9);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span
        style={{
          position: "absolute",
          top: "6%",
          bottom: "2%",
          left: -pad,
          right: -pad,
          backgroundColor: gelap ? GOLD : AMBER,
          transform: `scaleX(${p})`,
          transformOrigin: "left center",
        }}
      />
      <span style={{ position: "relative", color: gelap ? DARK : INK }}>
        {children}
      </span>
    </span>
  );
};

/** Garis bawah yang menggambar. */
const GarisBawah: React.FC<{
  t: number;
  lebar: number;
  gelap?: boolean;
  tebal?: number;
}> = ({ t, lebar, gelap, tebal = 8 }) => {
  const f = useCurrentFrame();
  const p = ramp(f, S(t), 14);
  return (
    <div
      style={{
        width: lebar,
        height: tebal,
        backgroundColor: gelap ? GOLD : AMBER,
        transform: `scaleX(${p})`,
        transformOrigin: "left center",
        marginTop: 14,
      }}
    />
  );
};

/** Angka menghitung dari a ke b antara detik t0..t1. */
const Hitung: React.FC<{
  t0: number;
  t1: number;
  dari: number;
  ke: number;
  format: (n: number) => string;
  gaya?: React.CSSProperties;
}> = ({ t0, t1, dari, ke, format, gaya }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [S(t0), S(t1)], [dari, ke], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  return <span style={gaya}>{format(v)}</span>;
};

// ---------- animasi keluar bervariasi (aturan Format 2 v3) ----------
type VarianKeluar = "kiri" | "kanan" | "atas" | "bawah" | "zoom" | "blur" | "diagonal" | "cap";
/** Pembungkus keluar: elemen keluar mulai detik t (relatif bab) dengan varian gerak.
 *  penuh = pembungkus menutupi seluruh bingkai (untuk elemen absolut). */
const Keluar: React.FC<{
  t: number;
  v?: VarianKeluar;
  dur?: number;
  penuh?: boolean;
  gaya?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ t, v = "blur", dur = 0.45, penuh, gaya, children }) => {
  const f = useCurrentFrame();
  const p = ramp(f, S(t), Math.max(1, Math.round(dur * FPS)));
  let transform = "";
  let filter = "";
  if (v === "kiri") {
    transform = `translateX(${p * -140}px)`;
    filter = `blur(${p * 8}px)`;
  } else if (v === "kanan") {
    transform = `translateX(${p * 140}px)`;
    filter = `blur(${p * 8}px)`;
  } else if (v === "atas") {
    transform = `translateY(${p * -110}px)`;
    filter = `blur(${p * 6}px)`;
  } else if (v === "bawah") {
    transform = `translateY(${p * 110}px)`;
  } else if (v === "zoom") {
    transform = `scale(${1 - 0.45 * p})`;
  } else if (v === "diagonal") {
    transform = `translate(${p * -110}px, ${p * 90}px) rotate(${p * -5}deg)`;
    filter = `blur(${p * 5}px)`;
  } else if (v === "cap") {
    transform = `scale(${1 + 0.2 * p}) rotate(${p * 2.5}deg)`;
  } else {
    transform = `scale(${1 + 0.05 * p})`;
    filter = `blur(${p * 15}px)`;
  }
  return (
    <div
      style={{
        opacity: 1 - p,
        transform,
        filter,
        ...(penuh ? { position: "absolute" as const, inset: 0 } : {}),
        ...gaya,
      }}
    >
      {children}
    </div>
  );
};

// ---------- elemen gambar ----------
/** Satu koin (elips bertumpuk gaya SVG). */
const KoinSvg: React.FC<{ x: number; y: number; r?: number; warna?: string }> = ({
  x,
  y,
  r = 34,
  warna = AMBER,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="0" rx={r} ry={r * 0.32} fill={warna} stroke={INK} strokeWidth="3" />
    <ellipse cx="0" cy={-r * 0.16} rx={r * 0.72} ry={r * 0.2} fill="none" stroke={INK} strokeWidth="2" opacity="0.55" />
  </g>
);

/** Tumpukan koin yang tumbuh koin demi koin mulai detik t. */
const Tumpukan: React.FC<{
  x: number;
  y: number;
  jumlah: number;
  t: number;
  jarak?: number;
}> = ({ x, y, jumlah, t, jarak = 15 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: jumlah }).map((_, i) => {
        const p = ramp(f, S(t + i * 0.11), 7);
        return (
          <g
            key={i}
            opacity={p}
            transform={`translate(0 ${(1 - p) * -26})`}
          >
            <KoinSvg x={x} y={y - i * jarak} />
          </g>
        );
      })}
    </g>
  );
};

/** Ikon orang antre sederhana. */
const OrangIkon: React.FC<{
  x: number;
  y: number;
  skala?: number;
  warna?: string;
}> = ({ x, y, skala = 1, warna = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${skala})`} fill={warna}>
    <circle cx="0" cy="-52" r="17" />
    <path d="M-16 -28 Q0 -38 16 -28 L20 34 Q20 42 12 42 L7 42 L4 6 L1 42 L-8 42 Q-16 42 -15 33 Z" />
  </g>
);

/** Roda gigi SVG berputar. */
const RodaGigi: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  arah?: number;
  warna?: string;
}> = ({ x, y, r, t, arah = 1, warna = GOLD }) => {
  const f = useCurrentFrame();
  const sudut = ((f - S(t)) / FPS) * 26 * arah;
  const gigi = Array.from({ length: 8 }).map((_, i) => (i * Math.PI) / 4);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sudut})`}>
      {gigi.map((a, i) => (
        <rect
          key={i}
          x={-r * 0.16}
          y={-r * 1.22}
          width={r * 0.32}
          height={r * 0.4}
          rx={r * 0.08}
          fill={warna}
          transform={`rotate(${(a * 180) / Math.PI})`}
        />
      ))}
      <circle r={r * 0.88} fill={warna} />
      <circle r={r * 0.38} fill={DARK} />
    </g>
  );
};

/** Panah horizontal yang menggambar (garis + kepala). */
const PanahGambar: React.FC<{
  x: number;
  y: number;
  panjang: number;
  t: number;
  warna?: string;
  tebal?: number;
}> = ({ x, y, panjang, t, warna = INK, tebal = 7 }) => {
  const f = useCurrentFrame();
  const p = ramp(f, S(t), 16);
  return (
    <g opacity={p > 0 ? 1 : 0}>
      <line
        x1={x}
        y1={y}
        x2={x + panjang * p}
        y2={y}
        stroke={warna}
        strokeWidth={tebal}
        strokeLinecap="round"
      />
      {p > 0.85 && (
        <path
          d={`M ${x + panjang} ${y} l -22 -13 v 26 Z`}
          fill={warna}
          opacity={(p - 0.85) / 0.15}
        />
      )}
    </g>
  );
};

/** Pembungkus bab: latar + transisi blur masuk/keluar + header branding. */
const Bab: React.FC<{
  gelap?: boolean;
  dur: number;
  children: React.ReactNode;
}> = ({ gelap, dur, children }) => {
  const f = useCurrentFrame();
  const masuk = ramp(f, 0, 9);
  const keluar = ramp(f, S(dur) - 9, 9);
  const blur = (1 - masuk) * 10 + keluar * 10;
  return (
    <AbsoluteFill>
      <Latar gelap={gelap} />
      <AbsoluteFill
        style={{
          opacity: Math.min(masuk, 1 - keluar),
          filter: `blur(${blur}px)`,
          transform: `translateY(${(1 - masuk) * 26 - keluar * 26}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
      <Kepala gelap={gelap} />
    </AbsoluteFill>
  );
};

const ANTON = "Anton";
const ITALIK: React.CSSProperties = { fontFamily: "Playfair", fontStyle: "italic", fontWeight: 700 };

// ---------- BAB 1 · JANJI (0 – 8,4 dtk) ----------
const BabJanji: React.FC = () => {
  const f = useCurrentFrame();
  const bendera = ramp(f, S(4.9), 8);
  return (
    <Bab dur={8.4}>
      {/* motif perangko samar di bawah */}
      <Keluar penuh t={7.9} v="blur">
      <div style={{ position: "absolute", top: 1470, left: 90, opacity: 0.16 * ramp(f, S(5.9), 16) }}>
        <svg width="900" height="240" viewBox="0 0 900 240">
          <circle cx="110" cy="110" r="86" fill="none" stroke={INK} strokeWidth="4" />
          <circle cx="110" cy="110" r="58" fill="none" stroke={INK} strokeWidth="3" />
          <path d="M230 70 q 55 -26 110 0 t 110 0 t 110 0 t 110 0" fill="none" stroke={INK} strokeWidth="4" />
          <path d="M230 130 q 55 -26 110 0 t 110 0 t 110 0 t 110 0" fill="none" stroke={INK} strokeWidth="4" />
          <path d="M230 190 q 55 -26 110 0 t 110 0 t 110 0 t 110 0" fill="none" stroke={INK} strokeWidth="4" />
        </svg>
      </div>
      </Keluar>
      <Keluar penuh t={7.95} v="zoom">
      <div style={{ position: "absolute", top: 486, left: 64, width: 952 }}>
        <div style={{ ...ITALIK, fontSize: 46, color: INK }}>
          <Kata t={W(0, 0)}>satu</Kata>{" "}
          <Kata t={W(0, 1)} v="blur">orang</Kata>{" "}
          <Kata t={W(0, 2)}>menjanjikan</Kata>
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 196, color: INK, lineHeight: 1.04, marginTop: 18 }}>
          <Kata t={W(0, 3)} v="jatuh">UANGMU</Kata>
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 196, color: INK, lineHeight: 1.04 }}>
          <Kata t={W(0, 4)} v="kiri">NAIK&nbsp;</Kata>
          <Sorot t={W(0, 5)}>
            <Kata t={W(0, 5)} v="pop" gaya={{ fontSize: 216 }}>50%</Kata>
          </Sorot>
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 148, color: INK, lineHeight: 1.08 }}>
          <Kata t={W(0, 8)} v="kanan">DALAM 45 HARI</Kata>
        </div>
        <Keluar t={W(1, 3) + 0.55} v="blur">
        <div style={{ ...ITALIK, fontSize: 46, color: INK, marginTop: 44 }}>
          <Kata t={W(1, 0)} v="blur">dan</Kata>{" "}
          <Kata t={W(1, 1)} v="blur">ribuan</Kata>{" "}
          <Kata t={W(1, 2)} v="blur">orang</Kata>{" "}
          <Kata t={W(1, 3)} v="blur">percaya.</Kata>
        </div>
        </Keluar>
      </div>
      </Keluar>
      {/* tumpukan koin tumbuh */}
      <Keluar penuh t={7.85} v="bawah">
      <svg style={{ position: "absolute", top: 1150, left: 0 }} width="1080" height="330" viewBox="0 0 1080 330">
        <Tumpukan x={150} y={290} jumlah={2} t={2.3} />
        <Tumpukan x={330} y={290} jumlah={3} t={2.7} />
        <Tumpukan x={510} y={290} jumlah={5} t={3.1} />
        <Tumpukan x={690} y={290} jumlah={7} t={3.5} />
        <Tumpukan x={870} y={290} jumlah={9} t={3.9} />
        <g opacity={bendera} transform={`translate(870 128) scale(${0.6 + 0.4 * bendera})`}>
          <line x1="0" y1="0" x2="0" y2="58" stroke={INK} strokeWidth="5" />
          <path d="M0 2 L44 14 L0 27 Z" fill={AMBER} stroke={INK} strokeWidth="3" />
        </g>
      </svg>
      </Keluar>
    </Bab>
  );
};

// ---------- BAB 2 · TOKOH (8,4 – 14,12 dtk) ----------
const BabTokoh: React.FC = () => {
  const M = 8.4;
  const f = useCurrentFrame();
  const fotoP = ramp(f, S(0.15), 18);
  const kotakP = ramp(f, S(W(3, 1) - M), 12);
  return (
    <Bab dur={14.12 - M}>
      <Keluar penuh t={5.1} v="kanan">
      {/* panel amber di belakang foto */}
      <div
        style={{
          position: "absolute",
          top: 448,
          right: 66,
          width: 478,
          height: 940,
          backgroundColor: AMBER,
          opacity: fotoP,
          transform: `translateY(${(1 - fotoP) * 40}px)`,
        }}
      />
      {/* foto potret domain publik + dorongan pelan */}
      <div
        style={{
          position: "absolute",
          top: 486,
          right: 96,
          width: 478,
          height: 940,
          overflow: "hidden",
          opacity: fotoP,
          transform: `scale(${1 + (f / (S(14.12 - M))) * 0.05})`,
          transformOrigin: "50% 30%",
        }}
      >
        <Img src={staticFile("ponzi-portrait.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 170, background: `linear-gradient(to bottom, rgba(247,245,239,0), ${PAPER})` }} />
      </div>
      {/* kurung sudut foto */}
      <svg style={{ position: "absolute", top: 452, right: 60 }} width="520" height="980" viewBox="0 0 520 980">
        <g stroke={INK} strokeWidth="6" fill="none" opacity={fotoP}>
          <path d="M6 46 V6 H46" /><path d="M474 6 H514 V46" />
          <path d="M514 934 V974 H474" /><path d="M46 974 H6 V934" />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 1450, right: 96, width: 478, fontFamily: "Jakarta", fontSize: 21, color: INK, opacity: 0.65 * fotoP }}>
        Foto: Wikimedia Commons · Domain publik
      </div>
      </Keluar>
      <Keluar penuh t={5.05} v="blur">
      <div style={{ position: "absolute", top: 500, left: 64, width: 470 }}>
        <div style={{ ...ITALIK, fontSize: 48, color: INK }}>
          <Kata t={0}>Namanya</Kata>
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 128, color: INK, lineHeight: 1.05, marginTop: 14 }}>
          <Kata t={W(2, 1) - M}>CHARLES</Kata>
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 128, color: INK, lineHeight: 1.05 }}>
          <Kata t={W(2, 2) - M} v="pop">PONZI</Kata>
          <Kata t={W(2, 2) - M} v="pop" gaya={{ color: AMBER }}>.</Kata>
        </div>
        <div style={{ marginTop: 64 }}>
          <Kata t={W(3, 0) - M} v="kiri" gaya={{ fontFamily: ANTON, fontSize: 84, color: INK }}>
            BOSTON
          </Kata>
          <div
            style={{
              marginTop: 22,
              display: "inline-block",
              border: `5px solid ${INK}`,
              padding: "8px 26px",
              transform: `scaleX(${kotakP})`,
              transformOrigin: "left center",
              backgroundColor: SAGE,
            }}
          >
            <Kata t={W(3, 2) - M} v="pop" gaya={{ fontFamily: ANTON, fontSize: 108, color: INK }}>
              1920
            </Kata>
          </div>
        </div>
      </div>
      {/* tanda tangan mengisi pita bawah kiri */}
      <div style={{ position: "absolute", top: 1470, left: 64, opacity: ramp(f, S(W(3, 0) - M + 0.3), 12) }}>
        <div style={{ ...ITALIK, fontSize: 72, color: INK }}>Charles Ponzi</div>
        <div
          style={{
            marginTop: 6,
            width: 430,
            height: 4,
            backgroundColor: INK,
            transform: `scaleX(${ramp(f, S(W(3, 2) - M), 14)})`,
            transformOrigin: "left center",
          }}
        />
      </div>
      </Keluar>
    </Bab>
  );
};

// ---------- BAB 3 · KEDOK (14,12 – 27,18 dtk) ----------
const BabKedok: React.FC = () => {
  const M = 14.12;
  const f = useCurrentFrame();
  const kartuP = ramp(f, S(W(4, 3) - M), 14);
  const kartuKeluar = ramp(f, S(W(5, 0) - M - 0.35), 10);
  const capP = spring({ frame: Math.max(0, f - S(2.62)), fps: FPS, config: { damping: 11, stiffness: 260, mass: 0.8 } });
  const diagramP = ramp(f, S(W(5, 0) - M), 12);
  const stripP = ramp(f, S(W(6, 0) - M + 0.15), 12);
  return (
    <Bab dur={27.18 - M}>
      <Keluar penuh t={26.6} v="blur">
      <div style={{ position: "absolute", top: 470, left: 64, width: 952 }}>
        <div style={{ fontFamily: ANTON, fontSize: 108, color: INK, lineHeight: 1.05 }}>
          <Kata t={0}>KEDOKNYA</Kata>{" "}
          <Kata t={W(4, 1) - M} v="blur">TERDENGAR</Kata>{" "}
          <Sorot t={W(4, 2) - M}>
            <Kata t={W(4, 2) - M} v="pop">PINTAR:</Kata>
          </Sorot>
        </div>
        <div style={{ ...ITALIK, fontSize: 50, color: INK, marginTop: 20 }}>
          <Kata t={W(4, 3) - M} v="blur">kupon</Kata>{" "}
          <Kata t={W(4, 4) - M} v="blur">balasan</Kata>{" "}
          <Kata t={W(4, 5) - M} v="blur">pos</Kata>{" "}
          <Kata t={W(4, 6) - M} v="blur">internasional.</Kata>
        </div>
      </div>
      </Keluar>
      {/* kartu kupon + cap pos menghantam; keluar menyapu diagonal */}
      <div
        style={{
          position: "absolute",
          top: 830,
          left: 190,
          width: 700,
          opacity: kartuP * (1 - kartuKeluar),
          transform: `rotate(${-4 - kartuKeluar * 7}deg) translate(${kartuKeluar * -190}px, ${(1 - kartuP) * 90 + kartuKeluar * 130}px)`,
          filter: `blur(${kartuKeluar * 6}px)`,
        }}
      >
        <div
          style={{
            border: `4px dashed ${INK}`,
            backgroundColor: "#FFFDF6",
            borderRadius: 14,
            padding: "34px 40px",
            boxShadow: "0 18px 40px rgba(23,63,53,0.18)",
          }}
        >
          <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 30, letterSpacing: 5, color: INK }}>
            KUPON BALASAN POS
          </div>
          <div style={{ ...ITALIK, fontSize: 34, color: INK, marginTop: 10 }}>internasional</div>
          <div style={{ marginTop: 26, height: 5, backgroundColor: SAGE }} />
          <div style={{ marginTop: 16, height: 5, backgroundColor: SAGE, width: "72%" }} />
          <div style={{ marginTop: 16, height: 5, backgroundColor: SAGE, width: "54%" }} />
        </div>
        <div
          style={{
            position: "absolute",
            top: -38,
            right: -30,
            width: 190,
            height: 190,
            borderRadius: "50%",
            border: `6px solid ${INK}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(14deg) scale(${2.1 - 1.1 * capP})`,
            opacity: capP > 0.02 ? 0.88 : 0,
            backgroundColor: "rgba(247,245,239,0.35)",
          }}
        >
          <span style={{ fontFamily: ANTON, fontSize: 52, color: INK }}>1920</span>
        </div>
      </div>
      {/* potongan kupon mungil di bawah kartu */}
      <Keluar penuh t={W(5, 0) - M - 0.35} v="bawah">
      <div style={{ position: "absolute", top: 1330, left: 190, width: 700, display: "flex", gap: 22 }}>
        {[0, 1, 2].map((i) => {
          const p = ramp(f, S(W(4, 3) - M + 0.35 + i * 0.16), 8);
          return (
            <div
              key={i}
              style={{
                flex: 1,
                border: `3px dashed ${INK}`,
                borderRadius: 10,
                backgroundColor: "#FFFDF6",
                padding: "12px 16px",
                opacity: p,
                transform: `rotate(${i === 1 ? 2.5 : -2.5}deg) translateY(${(1 - p) * 30}px)`,
              }}
            >
              <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 19, letterSpacing: 2, color: INK }}>
                KUPON POS
              </div>
              <div style={{ marginTop: 8, height: 4, backgroundColor: SAGE }} />
              <div style={{ marginTop: 6, height: 4, backgroundColor: SAGE, width: "68%" }} />
            </div>
          );
        })}
      </div>
      </Keluar>
      {/* diagram Eropa -> Amerika */}
      <Keluar penuh t={26.45} v="bawah">
      <div style={{ position: "absolute", top: 900, left: 64, width: 952, opacity: diagramP }}>
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          <div style={{ width: 330, backgroundColor: SAGE, border: `4px solid ${INK}`, borderRadius: 14, padding: "26px 28px" }}>
            <div style={{ fontFamily: ANTON, fontSize: 62, color: INK }}>EROPA</div>
            <div style={{ ...ITALIK, fontSize: 36, color: INK, marginTop: 6 }}>
              <Kata t={W(5, 1) - M} v="blur">dibeli</Kata>{" "}
              <Kata t={W(5, 2) - M} v="blur">murah</Kata>
            </div>
          </div>
          <svg width="252" height="90" viewBox="0 0 252 90">
            <PanahGambar x={16} y={45} panjang={220} t={W(5, 7) - M} />
          </svg>
          <div style={{ width: 330, backgroundColor: "#FFFDF6", border: `4px solid ${INK}`, borderRadius: 14, padding: "26px 28px" }}>
            <div style={{ fontFamily: ANTON, fontSize: 62, color: INK }}>AMERIKA</div>
            <div style={{ ...ITALIK, fontSize: 36, color: INK, marginTop: 6 }}>
              <Kata t={W(5, 10) - M} v="blur">nilai</Kata>{" "}
              <Kata t={W(5, 11) - M} v="blur">jauh</Kata>{" "}
              <Kata t={W(5, 12) - M} v="blur">lebih</Kata>{" "}
              <Kata t={W(5, 13) - M} v="blur">tinggi</Kata>
            </div>
          </div>
        </div>
        <Keluar t={26.55} v="zoom">
        <div
          style={{
            marginTop: 54,
            backgroundColor: AMBER,
            padding: "16px 30px",
            transform: `scaleX(${stripP})`,
            transformOrigin: "left center",
            display: "inline-block",
          }}
        >
          <span style={{ fontFamily: ANTON, fontSize: 76, color: INK }}>SELISIH = UNTUNG</span>
        </div>
        </Keluar>
        <div style={{ ...ITALIK, fontSize: 38, color: INK, marginTop: 18 }}>
          <Kata t={W(6, 2) - M} v="blur">kata</Kata>{" "}
          <Kata t={W(6, 3) - M} v="blur">Ponzi,</Kata>{" "}
          <Kata t={W(6, 4) - M} v="blur">yang</Kata>{" "}
          <Kata t={W(6, 5) - M} v="blur">jadi</Kata>{" "}
          <Kata t={W(6, 6) - M} v="blur">keuntunganmu.</Kata>
        </div>
      </div>
      </Keluar>
      {/* buku kas ringkas mengisi pita bawah pada kalimat penutup bab */}
      <Keluar penuh t={26.75} v="kanan">
      <div
        style={{
          position: "absolute",
          top: 1470,
          left: 64,
          width: 952,
          backgroundColor: "#FFFDF6",
          border: `4px solid ${INK}`,
          borderRadius: 14,
          padding: "24px 34px",
          boxShadow: "0 16px 36px rgba(23,63,53,0.16)",
          opacity: ramp(f, S(W(6, 0) - M), 10),
          transform: `translateY(${(1 - ramp(f, S(W(6, 0) - M), 10)) * 60}px)`,
        }}
      >
        {[
          { t: W(6, 0) - M, label: "BELI", isi: "kupon murah di Eropa" },
          { t: W(6, 2) - M, label: "TUKAR", isi: "nilai jauh lebih tinggi di Amerika" },
          { t: W(6, 5) - M, label: "SELISIH", isi: "jadi keuntunganmu, kata Ponzi" },
        ].map((r, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              padding: "7px 0",
              borderBottom: i < 2 ? `2px solid ${SAGE}` : undefined,
            }}
          >
            <span style={{ fontFamily: ANTON, fontSize: 34, color: INK, width: 150 }}>
              <Kata t={r.t} v="kiri">{r.label}</Kata>
            </span>
            <span style={{ ...ITALIK, fontSize: 33, color: INK }}>
              <Kata t={r.t} v="blur">{r.isi}</Kata>
            </span>
          </div>
        ))}
      </div>
      </Keluar>
    </Bab>
  );
};

// ---------- BAB 4 · DEMAM (27,18 – 41,2 dtk) ----------
const BabDemam: React.FC = () => {
  const M = 27.18;
  const f = useCurrentFrame();
  const tickerX = -((f * 3.2) % 1240);
  return (
    <Bab dur={41.2 - M}>
      {/* strip ticker berjalan di dasar */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: -60,
          width: 1320,
          backgroundColor: INK,
          transform: "rotate(-2deg)",
          overflow: "hidden",
          padding: "14px 0",
        }}
      >
        <div
          style={{
            whiteSpace: "nowrap",
            transform: `translateX(${tickerX}px)`,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 31,
            color: CREAM,
            letterSpacing: 2,
          }}
        >
          {"ANTRE ▲  UANG TUNAI ▲  BERCERITA ▲  TIDAK MAU KETINGGALAN ▲  ".repeat(3)}
          <span style={{ color: AMBER }}>{"ANTRE ▲  UANG TUNAI ▲  "}</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 470, left: 64, width: 952 }}>
        <div style={{ fontFamily: ANTON, fontSize: 150, color: INK, lineHeight: 1.02 }}>
          <Kata t={0}>ORANG</Kata>{" "}
          <Kata t={W(7, 1) - M} v="pop">ANTRE</Kata>
        </div>
        {/* antrean ikon orang masuk satu-satu */}
        <Keluar t={W(8, 0) - M} v="kiri">
        <svg width="952" height="200" viewBox="0 0 952 200" style={{ marginTop: 6 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const p = ramp(f, S(0.25 + i * 0.32), 9);
            return (
              <g key={i} opacity={p} transform={`translate(${(1 - p) * -60} 0)`}>
                <OrangIkon x={90 + i * 130} y={118} skala={1.25} />
              </g>
            );
          })}
          <g opacity={ramp(f, S(W(7, 7) - M), 9)}>
            <rect x="742" y="52" width="168" height="92" rx="10" fill={SAGE} stroke={INK} strokeWidth="4" />
            <circle cx="826" cy="98" r="27" fill="none" stroke={INK} strokeWidth="4" />
            <text x="826" y="112" textAnchor="middle" fontFamily="Anton" fontSize="30" fill={INK}>$</text>
          </g>
        </svg>
        </Keluar>
        {/* tumpukan uang tunai tumbuh mengikuti antrean */}
        <Keluar t={W(8, 0) - M + 0.15} v="bawah">
        <svg width="952" height="130" viewBox="0 0 952 130" style={{ marginTop: 2 }}>
          <Tumpukan x={90} y={112} jumlah={1} t={W(7, 2) - M} jarak={13} />
          <Tumpukan x={220} y={112} jumlah={2} t={W(7, 2) - M + 0.3} jarak={13} />
          <Tumpukan x={350} y={112} jumlah={3} t={W(7, 2) - M + 0.6} jarak={13} />
          <Tumpukan x={480} y={112} jumlah={4} t={W(7, 2) - M + 0.9} jarak={13} />
          <Tumpukan x={610} y={112} jumlah={5} t={W(7, 5) - M} jarak={13} />
          <Tumpukan x={740} y={112} jumlah={6} t={W(7, 5) - M + 0.3} jarak={13} />
        </svg>
        </Keluar>
        <div style={{ ...ITALIK, fontSize: 42, color: INK }}>
          <Kata t={W(7, 2) - M} v="blur">di</Kata>{" "}
          <Kata t={W(7, 3) - M} v="blur">kantornya</Kata>{" "}
          <Kata t={W(7, 5) - M} v="blur">membawa</Kata>{" "}
          <Kata t={W(7, 6) - M} v="blur">uang</Kata>{" "}
          <Kata t={W(7, 7) - M} v="blur">tunai.</Kata>
        </div>
        {/* gelembung cerita */}
        <Keluar t={W(9, 0) - M} v="zoom">
        <div style={{ display: "flex", gap: 26, marginTop: 28 }}>
          {[0, 1, 2].map((i) => {
            const p = spring({ frame: Math.max(0, f - S(W(8, 3) - M + i * 0.28)), fps: FPS, config: { damping: 11, stiffness: 220, mass: 0.6 } });
            return (
              <div
                key={i}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${INK}`,
                  borderRadius: 26,
                  padding: "14px 26px",
                  transform: `scale(${0.4 + 0.6 * p})`,
                  opacity: p > 0.02 ? 1 : 0,
                }}
              >
                <span style={{ fontFamily: ANTON, fontSize: 44, color: INK }}>UNTUNG!</span>
              </div>
            );
          })}
          <div style={{ fontFamily: ANTON, fontSize: 62, color: INK, alignSelf: "center" }}>
            <Kata t={W(8, 4) - M} v="kanan">BERCERITA</Kata>
          </div>
        </div>
        </Keluar>
        <Keluar t={W(10, 0) - M} v="atas">
        <div style={{ fontFamily: ANTON, fontSize: 104, color: INK, marginTop: 30, lineHeight: 1.05 }}>
          <Kata t={W(9, 3) - M}>TIDAK MAU</Kata>{" "}
          <Sorot t={W(9, 5) - M}>
            <Kata t={W(9, 5) - M} v="pop">KETINGGALAN</Kata>
          </Sorot>
        </div>
        </Keluar>
        {/* penghitung $15 juta: angka hanya tampil saat frasa angka diucapkan, langsung menghitung */}
        <Keluar t={40.65} v="blur">
        <div style={{ marginTop: 36, opacity: ramp(f, S(W(10, 0) - M), 8) }}>
          <div style={{ ...ITALIK, fontSize: 42, color: INK }}>
            <Kata t={W(10, 0) - M} v="blur">dalam</Kata>{" "}
            <Kata t={W(10, 1) - M} v="blur">delapan</Kata>{" "}
            <Kata t={W(10, 2) - M} v="blur">bulan,</Kata>{" "}
            <Kata t={W(10, 3) - M} v="blur">sekitar</Kata>
          </div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 168,
              color: INK,
              lineHeight: 1.05,
              minHeight: 176,
              opacity: ramp(f, S(W(10, 4) - M - 0.16), 3),
            }}
          >
            <Hitung
              t0={W(10, 4) - M - 0.1}
              t1={39.34 - M}
              dari={0}
              ke={15}
              format={(n) => `$${n.toFixed(1).replace(".", ",")} JUTA`}
            />
          </div>
          <div style={{ fontFamily: ANTON, fontSize: 58, color: INK }}>
            <Kata t={W(10, 8) - M}>MENGALIR</Kata>{" "}
            <Kata t={W(10, 9) - M} v="blur" gaya={{ fontFamily: "Playfair", fontStyle: "italic", fontSize: 46, textTransform: "none" }}>ke</Kata>{" "}
            <Kata t={W(10, 10) - M}>TANGANNYA</Kata>
          </div>
        </div>
        </Keluar>
      </div>
    </Bab>
  );
};

// ---------- BAB 5 · MASALAH (41,2 – 52,9 dtk) GELAP ----------
const BabMasalah: React.FC = () => {
  const M = 41.2;
  const f = useCurrentFrame();
  const barA = ramp(f, S(W(12, 6) - M + 0.9), 16);
  const barB = ramp(f, S(W(13, 6) - M), 10);
  return (
    <Bab gelap dur={52.9 - M}>
      <div style={{ position: "absolute", top: 470, left: 64, width: 952 }}>
        <Keluar t={52.35} v="atas">
        <div style={{ ...ITALIK, fontSize: 48, color: CREAM }}>
          <Kata t={0} v="blur">tapi</Kata>{" "}
          <Kata t={W(11, 1) - M} v="blur">ada</Kata>{" "}
          <Kata t={W(11, 2) - M} v="blur">satu</Kata>
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 156, lineHeight: 1.04, marginTop: 10 }}>
          <Kata t={W(11, 3) - M} v="pop" gaya={{ color: GOLD }}>MASALAH</Kata>{" "}
          <Kata t={W(11, 4) - M} v="blur" gaya={{ color: CREAM, fontSize: 64 }}>KECIL.</Kata>
        </div>
        </Keluar>
        <div style={{ ...ITALIK, fontSize: 40, color: CREAM, marginTop: 40, opacity: 0.92 }}>
          <Kata t={W(12, 0) - M} v="blur">untuk</Kata>{" "}
          <Kata t={W(12, 1) - M} v="blur">menutup</Kata>{" "}
          <Kata t={W(12, 2) - M} v="blur">janjinya,</Kata>{" "}
          <Kata t={W(12, 3) - M} v="blur">Ponzi</Kata>{" "}
          <Kata t={W(12, 4) - M} v="blur">butuh</Kata>{" "}
          <Kata t={W(12, 5) - M} v="blur">sekitar</Kata>
        </div>
        <Keluar t={W(13, 0) - M + 0.12} v="blur">
        <div
          style={{
            fontFamily: ANTON,
            fontSize: 190,
            color: GOLD,
            lineHeight: 1.05,
            marginTop: 8,
            minHeight: 200,
            opacity: ramp(f, S(W(12, 6) - M - 0.16), 3),
          }}
        >
          <Hitung
            t0={W(12, 6) - M - 0.1}
            t1={46.86 - M}
            dari={0}
            ke={160}
            format={(n) => `${Math.round(n)} JUTA`}
          />{" "}
          <span style={{ fontSize: 96, color: CREAM }}>KUPON</span>
        </div>
        </Keluar>
        {/* dinding kupon mungil yang dibutuhkan */}
        <Keluar t={W(13, 0) - M} v="bawah">
        <svg width="952" height="150" viewBox="0 0 952 150" style={{ marginTop: 10 }}>
          {Array.from({ length: 60 }).map((_, i) => {
            const p = ramp(f, S(W(12, 10) - M + i * 0.028), 6);
            const cx = 26 + (i % 15) * 63;
            const cy = 26 + Math.floor(i / 15) * 34;
            return (
              <rect key={i} x={cx - 22} y={cy - 12} width="44" height="24" rx="4"
                fill={PANEL} stroke={GOLD} strokeWidth="2" opacity={p} />
            );
          })}
        </svg>
        </Keluar>
        {/* perbandingan batang */}
        <Keluar t={52.45} v="kiri">
        <div style={{ marginTop: 26 }}>
          <div style={{ fontFamily: "Jakarta", fontWeight: 700, fontSize: 27, letterSpacing: 3, color: CREAM, opacity: ramp(f, S(W(13, 0) - M), 8) }}>
            <span style={{ ...ITALIK, fontSize: 40, letterSpacing: 0, textTransform: "none" }}>Kenyataannya,</span>
          </div>
          <div style={{ marginTop: 20, fontFamily: "Jakarta", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: GOLD, opacity: ramp(f, S(W(13, 0) - M), 8) }}>
            DIBUTUHKAN · 160 JUTA
          </div>
          <div style={{ marginTop: 8, height: 44, width: `${barA * 100}%`, backgroundColor: GOLD }} />
          <div style={{ marginTop: 22, fontFamily: "Jakarta", fontWeight: 700, fontSize: 26, letterSpacing: 2, color: CREAM, opacity: ramp(f, S(W(13, 6) - M), 8) }}>
            ADA · <span style={{ fontFamily: ANTON, fontSize: 40 }}>27 RIBU</span>
          </div>
          <div style={{ marginTop: 8, height: 44, width: barB <= 0 ? 0 : Math.max(10, barB * 952 * 0.045), backgroundColor: CREAM }} />
          <div style={{ marginTop: 20, fontFamily: ANTON, fontSize: 44, color: RED, opacity: barB }}>
            JURANGNYA MUSTAHIL DITUTUP
          </div>
          {/* pengali jurang mengisi pita bawah: 160 juta / 27 ribu */}
          <div
            style={{
              marginTop: 26,
              opacity: ramp(f, S(W(13, 6) - M - 0.05), 4),
              display: "inline-block",
              border: `3px solid ${GOLD}`,
              borderRadius: 999,
              padding: "12px 30px",
              backgroundColor: PANEL,
            }}
          >
            <span style={{ fontFamily: ANTON, fontSize: 46, color: GOLD }}>
              <Kata t={W(13, 6) - M} v="pop">PERLU 5.926× LIPAT DARI YANG ADA</Kata>
            </span>
          </div>
        </div>
        </Keluar>
      </div>
    </Bab>
  );
};

// ---------- BAB 6 · MESIN (52,9 – 66,58 dtk) GELAP ----------
const BabMesin: React.FC = () => {
  const M = 52.9;
  const f = useCurrentFrame();
  const koinX = interpolate(f, [S(W(16, 3) - M), S(W(16, 5) - M)], [330, 620], clamp);
  const kedip = 0.72 + 0.28 * Math.sin((f / FPS) * Math.PI * 2 * 0.9);
  const chip: React.CSSProperties = {
    backgroundColor: PANEL,
    border: `3.5px solid ${GOLD}`,
    borderRadius: 16,
    padding: "20px 26px",
    textAlign: "center",
  };
  return (
    <Bab gelap dur={66.58 - M}>
      {/* jejak uang samar mengisi pita bawah saat pertanyaan diajukan */}
      <Keluar penuh t={W(15, 0) - M} v="blur" dur={0.35}>
      <svg style={{ position: "absolute", top: 1470, left: 0 }} width="1080" height="220" viewBox="0 0 1080 220">
        <path
          d="M70 60 C 300 160, 480 20, 700 110 S 950 150, 1010 90"
          fill="none"
          stroke={GOLD}
          strokeWidth="5"
          strokeDasharray="2 16"
          strokeLinecap="round"
          opacity={0.4 * ramp(f, S(W(14, 3) - M), 20)}
        />
        {[210, 520, 830].map((x, i) => (
          <g key={i} opacity={0.35 * ramp(f, S(W(14, 3) - M + i * 0.3), 10)}>
            <circle cx={x} cy={i === 1 ? 62 : 108} r="30" fill="none" stroke={GOLD} strokeWidth="3.5" />
            <text x={x} y={(i === 1 ? 62 : 108) + 11} textAnchor="middle" fontFamily="Anton" fontSize="30" fill={GOLD}>$</text>
          </g>
        ))}
      </svg>
      </Keluar>
      <div style={{ position: "absolute", top: 460, left: 64, width: 952 }}>
        <Keluar t={W(15, 0) - M} v="kanan">
        <div style={{ display: "flex", alignItems: "flex-start", gap: 26 }}>
          <div>
            <div style={{ fontFamily: ANTON, fontSize: 76, color: CREAM }}>
              <Kata t={0}>JADI</Kata>
            </div>
            <div style={{ fontFamily: ANTON, fontSize: 66, color: CREAM, lineHeight: 1.12, marginTop: 12, width: 700 }}>
              <Kata t={W(14, 1) - M}>DARI</Kata>{" "}
              <Kata t={W(14, 2) - M}>MANA</Kata>{" "}
              <Kata t={W(14, 3) - M}>UANG</Kata>{" "}
              <Kata t={W(14, 4) - M}>PEMBAYAR</Kata>{" "}
              <Kata t={W(14, 5) - M}>UNTUNG</Kata>{" "}
              <Kata t={W(14, 6) - M}>ITU</Kata>{" "}
              <Kata t={W(14, 7) - M} v="pop" gaya={{ color: GOLD }}>DATANG?</Kata>
            </div>
          </div>
          <Kata t={W(14, 1) - M} v="pop" gaya={{ fontFamily: ANTON, fontSize: 250, color: GOLD, lineHeight: 0.9 }}>
            ?
          </Kata>
        </div>
        </Keluar>
        <Keluar t={W(16, 0) - M} v="zoom">
        <div style={{ fontFamily: ANTON, fontSize: 96, color: CREAM, lineHeight: 1.1, marginTop: 44 }}>
          <Kata t={W(15, 0) - M} v="kiri">DARI KANTONG</Kata>
          <br />
          <Kata t={W(15, 2) - M}>ORANG YANG DATANG</Kata>{" "}
          <Sorot t={W(15, 5) - M} gelap>
            <Kata t={W(15, 5) - M} v="pop">SETELAHMU.</Kata>
          </Sorot>
        </div>
        </Keluar>
        {/* diagram aliran uang */}
        <Keluar t={W(17, 0) - M} v="diagonal">
        <div style={{ position: "relative", marginTop: 58, height: 240 }}>
          <div style={{ position: "absolute", left: 0, top: 30, width: 300, opacity: ramp(f, S(W(16, 0) - M + 0.3), 9), ...chip }}>
            <div style={{ fontFamily: ANTON, fontSize: 44, color: CREAM }}>PENDATANG BARU</div>
            <div style={{ ...ITALIK, fontSize: 28, color: GOLD, marginTop: 4 }}>membawa uang</div>
          </div>
          <svg style={{ position: "absolute", left: 0, top: 0 }} width="952" height="240" viewBox="0 0 952 240">
            <PanahGambar x={322} y={102} panjang={300} t={W(16, 3) - M} warna={GOLD} tebal={8} />
            <g transform={`translate(${koinX} 102)`} opacity={ramp(f, S(W(16, 3) - M), 6)}>
              <circle r="30" fill={GOLD} stroke={CREAM} strokeWidth="3" />
              <text y="11" textAnchor="middle" fontFamily="Anton" fontSize="30" fill={DARK}>$</text>
            </g>
          </svg>
          <div style={{ position: "absolute", right: 0, top: 30, width: 300, opacity: ramp(f, S(W(16, 5) - M), 9), ...chip }}>
            <div style={{ fontFamily: ANTON, fontSize: 44, color: CREAM }}>ORANG LAMA</div>
            <div style={{ ...ITALIK, fontSize: 28, color: GOLD, marginTop: 4 }}>
              dibayar “untung”
            </div>
          </div>
        </div>
        </Keluar>
        {/* arus masuk vs keluar + roda gigi */}
        <Keluar t={66.05} v="blur">
        <div style={{ display: "flex", gap: 34, marginTop: 16, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ ...ITALIK, fontSize: 38, color: CREAM }}>
              <Kata t={W(17, 0) - M} v="blur">selama</Kata>{" "}
              <Kata t={W(17, 2) - M} v="blur">yang datang</Kata>{" "}
              <Kata t={W(17, 3) - M} v="blur">lebih banyak</Kata>{" "}
              <Kata t={W(17, 5) - M} v="blur">dari yang</Kata>{" "}
              <Kata t={W(17, 7) - M} v="blur">keluar,</Kata>
            </div>
            <div style={{ marginTop: 24, fontFamily: "Jakarta", fontWeight: 700, fontSize: 25, letterSpacing: 2, color: GOLD, opacity: ramp(f, S(W(17, 2) - M), 8) }}>MASUK</div>
            <div style={{ marginTop: 6, height: 30, width: `${ramp(f, S(W(17, 2) - M), 18) * 100}%`, backgroundColor: GOLD }} />
            <div style={{ marginTop: 16, fontFamily: "Jakarta", fontWeight: 700, fontSize: 25, letterSpacing: 2, color: CREAM, opacity: ramp(f, S(W(17, 7) - M), 8) }}>KELUAR</div>
            <div style={{ marginTop: 6, height: 30, width: `${ramp(f, S(W(17, 7) - M), 18) * 52}%`, backgroundColor: CREAM }} />
            <div
              style={{
                marginTop: 30,
                display: "inline-block",
                border: `3px solid ${GOLD}`,
                borderRadius: 999,
                padding: "10px 24px",
                fontFamily: "Jakarta",
                fontWeight: 800,
                fontSize: 27,
                letterSpacing: 1.5,
                color: GOLD,
                opacity: ramp(f, S(W(17, 8) - M + 0.9), 8) * kedip,
              }}
            >
              MESIN MACET KALAU ARUS BERHENTI
            </div>
          </div>
          <svg width="240" height="240" viewBox="0 0 240 240" style={{ opacity: ramp(f, S(W(17, 8) - M), 12), marginTop: 6 }}>
            <RodaGigi x={82} y={88} r={52} t={W(17, 8) - M} />
            <RodaGigi x={168} y={160} r={38} t={W(17, 8) - M} arah={-1} warna={CREAM} />
          </svg>
        </div>
        </Keluar>
      </div>
    </Bab>
  );
};

// ---------- BAB 7 · RUNTUH (66,58 – 82,08 dtk) ----------
const BabRuntuh: React.FC = () => {
  const M = 66.58;
  const f = useCurrentFrame();
  const koranP = ramp(f, S(W(18, 3) - M), 13);
  const panikMasuk = S(W(19, 3) - M);
  const jitter = f > panikMasuk + 10 && f < panikMasuk + 42 ? Math.sin(f * 2.4) * 3.5 : 0;
  const garisP = ramp(f, S(W(19, 6) - M), 18);
  const simpul = (t: number) => ramp(f, S(t), 7);
  return (
    <Bab dur={82.08 - M}>
      <div style={{ position: "absolute", top: 460, left: 64, width: 952 }}>
        <div style={{ ...ITALIK, fontSize: 44, color: INK }}>
          <Kata t={0} v="blur">sampai</Kata>{" "}
          <Kata t={W(18, 1) - M} v="blur">satu</Kata>{" "}
          <Kata t={W(18, 2) - M} v="blur">koran,</Kata>
        </div>
        {/* kartu koran */}
        <Keluar t={W(19, 0) - M} v="atas">
        <div
          style={{
            marginTop: 26,
            backgroundColor: "#FFFDF6",
            border: `4px solid ${INK}`,
            boxShadow: "0 20px 44px rgba(23,63,53,0.20)",
            padding: "26px 38px 30px",
            transform: `rotate(-1.6deg) translateY(${(1 - koranP) * -110}px)`,
            opacity: koranP,
          }}
        >
          <div style={{ textAlign: "center", fontFamily: "Playfair", fontWeight: 800, fontSize: 88, color: INK }}>
            Boston Post
          </div>
          <div style={{ height: 5, backgroundColor: INK, marginTop: 12 }} />
          <div style={{ height: 2.5, backgroundColor: INK, marginTop: 6 }} />
          <div style={{ display: "flex", gap: 26, marginTop: 22 }}>
            <div style={{ flex: 1 }}>
              <div style={{ height: 15, backgroundColor: SAGE, marginBottom: 12 }} />
              <div style={{ height: 15, backgroundColor: SAGE, marginBottom: 12, width: "86%" }} />
              <div style={{ height: 15, backgroundColor: SAGE, width: "64%" }} />
            </div>
            <div style={{ flex: 1.35, fontFamily: ANTON, fontSize: 57, color: INK, lineHeight: 1.12 }}>
              <Sorot t={W(18, 8) - M}>
                <Kata t={W(18, 8) - M} v="pop">MEMBONGKAR</Kata>
              </Sorot>{" "}
              MASA LALU PONZI
            </div>
          </div>
        </div>
        </Keluar>
        {/* panik + grafik runtuh */}
        <Keluar t={W(20, 0) - M} v="kiri">
        <div style={{ display: "flex", alignItems: "flex-end", gap: 30, marginTop: 40 }}>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 190,
              color: RED,
              lineHeight: 0.98,
              transform: `translateX(${jitter}px)`,
            }}
          >
            <Kata t={W(19, 3) - M} v="pop">PANIK</Kata>
          </div>
          <svg width="330" height="190" viewBox="0 0 330 190">
            <path
              d="M8 28 L86 44 L150 66 L214 108 L268 148 L318 176"
              fill="none"
              stroke={RED}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="430"
              strokeDashoffset={430 * (1 - garisP)}
            />
            <path d="M318 176 l-30 -2 l12 24 Z" fill={RED} opacity={garisP > 0.9 ? 1 : 0} />
          </svg>
          <div style={{ fontFamily: ANTON, fontSize: 92, color: INK }}>
            <Kata t={W(19, 9) - M} v="jatuh">RUNTUH.</Kata>
          </div>
        </div>
        </Keluar>
        {/* garis waktu keruntuhan */}
        <Keluar t={81.5} v="zoom">
        <div style={{ position: "relative", marginTop: 66, height: 130 }}>
          <div style={{ position: "absolute", top: 12, left: 6, right: 6, height: 5, backgroundColor: INK, transform: `scaleX(${ramp(f, S(W(20, 0) - M), 130)})`, transformOrigin: "left center", opacity: 0.85 }} />
          {[
            { t: W(20, 0) - M, label: "1920 · RUNTUH" },
            { t: W(20, 1) - M, label: "PENJARA" },
            { t: W(20, 3) - M, label: "DEPORTASI" },
            { t: W(20, 5) - M, label: "MENINGGAL TANPA UANG" },
            { t: W(20, 9) - M, label: "BRASIL\n1949" },
          ].map((n, i) => (
            <div key={i} style={{ position: "absolute", left: `${i * 24.2}%`, top: 0, opacity: simpul(n.t) }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: AMBER, border: `4px solid ${INK}` }} />
              <div style={{ marginTop: 14, fontFamily: "Jakarta", fontWeight: 800, fontSize: 25, letterSpacing: 1, color: INK, width: 210, whiteSpace: "pre-line" }}>
                {n.label}
              </div>
            </div>
          ))}
        </div>
        </Keluar>
      </div>
      {/* serbuan bank mengisi pita bawah: antrean penarikan + loket tutup */}
      <Keluar penuh t={81.58} v="bawah">
      <div style={{ position: "absolute", top: 1450, left: 64, width: 952, opacity: ramp(f, S(W(19, 9) - M), 12) }}>
        <svg width="952" height="250" viewBox="0 0 952 250">
          {/* kertas beterbangan jatuh */}
          {[0, 1, 2].map((i) => {
            const pp = ramp(f, S(W(19, 3) - M + i * 0.8), 90);
            return (
              <g key={i} opacity={0.45 * pp} transform={`translate(${140 + i * 300} ${pp * 120}) rotate(${pp * 40 + i * 15})`}>
                <rect x="-26" y="-18" width="52" height="36" fill="#FFFDF6" stroke={INK} strokeWidth="2.5" />
                <line x1="-16" y1="-6" x2="16" y2="-6" stroke={INK} strokeWidth="2.5" />
                <line x1="-16" y1="4" x2="8" y2="4" stroke={INK} strokeWidth="2.5" />
              </g>
            );
          })}
          {/* loket bank */}
          <rect x="560" y="96" width="392" height="20" fill={INK} />
          <rect x="584" y="116" width="16" height="86" fill={INK} />
          <rect x="912" y="116" width="16" height="86" fill={INK} />
          <rect x="540" y="202" width="412" height="14" fill={INK} />
          {/* antrean orang menyerbu dari kiri */}
          {[0, 1, 2, 3, 4].map((i) => {
            const p = ramp(f, S(W(19, 9) - M + i * 0.22), 9);
            return (
              <g key={i} opacity={p} transform={`translate(${(1 - p) * -50} 0)`}>
                <OrangIkon x={70 + i * 92} y={196} skala={1.05} />
              </g>
            );
          })}
        </svg>
        {/* plang TUTUP menghantam */}
        <div
          style={{
            position: "absolute",
            top: 118,
            right: 108,
            border: `5px solid ${RED}`,
            borderRadius: 10,
            padding: "6px 22px",
            backgroundColor: "rgba(247,245,239,0.85)",
            transform: `rotate(-8deg) scale(${2 - spring({ frame: Math.max(0, f - S(W(20, 9) - M)), fps: FPS, config: { damping: 11, stiffness: 280, mass: 0.8 } })})`,
            opacity: f >= S(W(20, 9) - M) ? 1 : 0,
          }}
        >
          <span style={{ fontFamily: ANTON, fontSize: 44, color: RED }}>TUTUP</span>
        </div>
      </div>
      </Keluar>
    </Bab>
  );
};

// ---------- BAB 8 · PELAJARAN (82,08 – 102,77 dtk) ----------
const BabPelajaran: React.FC = () => {
  const M = 82.08;
  const f = useCurrentFrame();
  const capT = S(W(21, 13) - M);
  const cap = spring({ frame: Math.max(0, f - capT), fps: FPS, config: { damping: 10, stiffness: 300, mass: 0.9 } });
  const goyang = f > capT && f < capT + 6 ? Math.sin((f - capT) * 3.1) * 3 : 0;
  const chipData = [
    { t: W(22, 5) - M, label: "UNTUNG BESAR" },
    { t: W(22, 7) - M, label: "CEPAT" },
    { t: W(22, 9) - M, label: "TANPA RISIKO" },
  ];
  const ctaP = spring({ frame: Math.max(0, f - S(W(24, 0) - M)), fps: FPS, config: { damping: 12, stiffness: 190, mass: 0.7 } });
  return (
    <Bab dur={102.77 - M}>
      <div style={{ position: "absolute", top: 452, left: 64, width: 952 }}>
        <Keluar t={W(24, 0) - M} v="kanan">
        <div style={{ ...ITALIK, fontSize: 42, color: INK }}>
          <Kata t={0} v="blur">namanya abadi, tapi bukan sebagai jenius investasi,</Kata>
        </div>
        <div style={{ ...ITALIK, fontSize: 42, color: INK, marginTop: 8 }}>
          <Kata t={W(21, 7) - M} v="blur">melainkan sebagai nama resmi penipuan ini:</Kata>
        </div>
        </Keluar>
        {/* cap SKEMA PONZI menghantam */}
        <Keluar t={W(22, 0) - M} v="cap">
        <div style={{ marginTop: 40, height: 190 }}>
          <div
            style={{
              display: "inline-block",
              border: `7px solid ${INK}`,
              borderRadius: 12,
              padding: "18px 40px",
              transform: `rotate(-3deg) scale(${2.2 - 1.2 * cap}) translateX(${goyang}px)`,
              opacity: cap > 0.02 ? 1 : 0,
              backgroundColor: "rgba(245,166,35,0.16)",
            }}
          >
            <span style={{ fontFamily: ANTON, fontSize: 118, color: INK, letterSpacing: 2 }}>SKEMA PONZI</span>
          </div>
        </div>
        </Keluar>
        {/* kartu peringatan nama: potret + tahun, mengisi pita tengah-bawah */}
        <Keluar t={W(24, 0) - M - 0.1} v="kiri">
        <div
          style={{
            marginTop: 210,
            display: "flex",
            alignItems: "center",
            gap: 30,
            backgroundColor: "#FFFDF6",
            border: `4px solid ${INK}`,
            borderRadius: 14,
            padding: "22px 30px",
            boxShadow: "0 16px 36px rgba(23,63,53,0.16)",
            opacity: ramp(f, S(W(21, 7) - M), 12),
            transform: `translateY(${(1 - ramp(f, S(W(21, 7) - M), 12)) * 50}px)`,
          }}
        >
          <div style={{ width: 132, height: 168, overflow: "hidden", border: `3px solid ${INK}`, flexShrink: 0 }}>
            <Img src={staticFile("ponzi-portrait.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div>
            <div style={{ fontFamily: ANTON, fontSize: 58, color: INK, letterSpacing: 1 }}>CHARLES PONZI</div>
            <div style={{ ...ITALIK, fontSize: 36, color: INK, marginTop: 6 }}>1882 – 1949</div>
            <div style={{ marginTop: 12, height: 4, width: 340, backgroundColor: AMBER }} />
          </div>
        </div>
        </Keluar>
        {/* tiga chip janji */}
        <Keluar t={W(23, 0) - M} v="bawah">
        <div style={{ display: "flex", gap: 22, marginTop: 26 }}>
          {chipData.map((c, i) => {
            const p = spring({ frame: Math.max(0, f - S(c.t)), fps: FPS, config: { damping: 11, stiffness: 230, mass: 0.6 } });
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 13,
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${INK}`,
                  borderRadius: 999,
                  padding: "13px 24px",
                  transform: `scale(${0.4 + 0.6 * p})`,
                  opacity: p > 0.02 ? 1 : 0,
                }}
              >
                <svg width="30" height="28" viewBox="0 0 30 28">
                  <path d="M15 2 L29 26 H1 Z" fill={AMBER} stroke={INK} strokeWidth="2.6" />
                  <rect x="13.4" y="11" width="3.2" height="8" fill={INK} />
                  <circle cx="15" cy="22.4" r="1.9" fill={INK} />
                </svg>
                <span style={{ fontFamily: ANTON, fontSize: 40, color: INK }}>{c.label}</span>
              </div>
            );
          })}
        </div>
        </Keluar>
        <Keluar t={W(23, 0) - M + 0.1} v="atas">
        <div style={{ fontFamily: ANTON, fontSize: 60, color: INK, marginTop: 30 }}>
          <Kata t={W(22, 11) - M} v="blur">INGAT SATU HAL.</Kata>
        </div>
        </Keluar>
        {/* beat senyap kalimat 24 */}
        <Keluar t={W(24, 0) - M} v="blur">
        <div style={{ marginTop: 44, width: 900 }}>
          <div style={{ ...ITALIK, fontSize: 44, color: INK }}>
            <Kata t={W(23, 0) - M} v="blur">kalau kamu tidak tahu</Kata>{" "}
            <Kata t={W(23, 4) - M} v="blur">uangnya datang dari mana,</Kata>
          </div>
          <div style={{ fontFamily: ANTON, fontSize: 84, color: INK, lineHeight: 1.12, marginTop: 12 }}>
            <Kata t={W(23, 10) - M}>UANGNYA DATANG DARI</Kata>{" "}
            <Sorot t={W(23, 13) - M}>
              <Kata t={W(23, 13) - M} v="pop">ORANG SEPERTI KAMU.</Kata>
            </Sorot>
          </div>
          <GarisBawah t={W(23, 15) - M} lebar={860} />
        </div>
        </Keluar>
      </div>
      {/* kartu CTA komentar */}
      <div
        style={{
          position: "absolute",
          top: 1330,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: ctaP > 0.02 ? 1 : 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -88,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(245,166,35,0.5) 0%, rgba(245,166,35,0) 68%)`,
            transform: `scale(${ctaP})`,
          }}
        />
        <div
          style={{
            position: "relative",
            backgroundColor: "#FFFFFF",
            border: `4px solid ${INK}`,
            borderRadius: 30,
            padding: "26px 36px",
            width: 800,
            transform: `scale(${0.6 + 0.4 * ctaP})`,
            boxShadow: "0 18px 40px rgba(23,63,53,0.20)",
          }}
        >
          <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 24, letterSpacing: 4, color: INK, opacity: 0.6 }}>
            KOMENTAR
          </div>
          <div style={{ fontFamily: "Jakarta", fontWeight: 800, fontSize: 43, color: INK, marginTop: 8, lineHeight: 1.25 }}>
            Pernah ditawari untung besar tanpa risiko?
          </div>
          <div
            style={{
              position: "absolute",
              bottom: -22,
              left: 90,
              width: 38,
              height: 38,
              backgroundColor: "#FFFFFF",
              borderRight: `4px solid ${INK}`,
              borderBottom: `4px solid ${INK}`,
              transform: "rotate(45deg)",
            }}
          />
        </div>
        <div style={{ position: "relative", fontFamily: ANTON, fontSize: 92, color: INK, marginTop: 46 }}>
          <Kata t={W(24, 6) - M}>TULIS DI</Kata>{" "}
          <Sorot t={W(24, 8) - M}>
            <Kata t={W(24, 8) - M} v="pop">KOMEN</Kata>
          </Sorot>
        </div>
      </div>
    </Bab>
  );
};

// ---------- komposisi utama ----------
export const VideoPonzi3: React.FC = () => {
  useFontsReady([
    "40px Anton",
    "italic 700 40px Playfair",
    "700 40px Jakarta",
    "700 40px Baloo",
  ]);
  const bab: { dari: number; komponen: React.ReactNode }[] = [
    { dari: 0, komponen: <BabJanji /> },
    { dari: W(2, 0), komponen: <BabTokoh /> },
    { dari: W(4, 0), komponen: <BabKedok /> },
    { dari: W(7, 0), komponen: <BabDemam /> },
    { dari: W(11, 0), komponen: <BabMasalah /> },
    { dari: W(14, 0), komponen: <BabMesin /> },
    { dari: W(18, 0), komponen: <BabRuntuh /> },
    { dari: W(21, 0), komponen: <BabPelajaran /> },
  ];
  // Peta isyarat SFX lengkap (aturan Format 2 v3: setiap gerak bersuara).
  // [detik absolut, berkas, volume] — waktu mengikuti timing kata ASR.
  const CUES: { t: number; f: string; v: number }[] = [
    // transisi antar bab: sapuan blur-wipe
    { t: W(2, 0), f: "whoosh-bulu.wav", v: 0.25 },
    { t: W(4, 0), f: "whoosh-bulu.wav", v: 0.25 },
    { t: W(7, 0), f: "whoosh-bulu.wav", v: 0.25 },
    { t: W(11, 0), f: "whoosh-bulu.wav", v: 0.25 },
    { t: W(14, 0), f: "whoosh-bulu.wav", v: 0.25 },
    { t: W(21, 0), f: "whoosh-bulu.wav", v: 0.25 },
    // Bab 1 · Janji
    { t: W(0, 3), f: "whoosh-bulu.wav", v: 0.3 },
    { t: W(0, 5), f: "pop.wav", v: 0.5 },
    { t: 2.3, f: "koin.wav", v: 0.35 },
    { t: 3.5, f: "koin.wav", v: 0.3 },
    { t: 4.9, f: "pop.wav", v: 0.3 },
    { t: W(1, 0), f: "whoosh-bulu.wav", v: 0.2 },
    // Bab 2 · Tokoh
    { t: W(2, 0) + 0.1, f: "geser-kertas.wav", v: 0.4 },
    { t: W(2, 2), f: "pop.wav", v: 0.45 },
    { t: W(3, 1), f: "klik.wav", v: 0.4 },
    { t: W(3, 2), f: "geser-kertas.wav", v: 0.25 },
    // Bab 3 · Kedok
    { t: W(4, 3), f: "geser-kertas.wav", v: 0.4 },
    { t: W(4, 0) + 2.62, f: "pop.wav", v: 0.55 },
    { t: W(5, 0) - 0.35, f: "whoosh.wav", v: 0.3 },
    { t: W(5, 0), f: "pop.wav", v: 0.35 },
    { t: W(5, 7), f: "klik.wav", v: 0.35 },
    { t: W(5, 10), f: "naik.wav", v: 0.3 },
    { t: W(6, 0) + 0.15, f: "whoosh-bulu.wav", v: 0.3 },
    { t: W(6, 0), f: "pop.wav", v: 0.3 },
    // Bab 4 · Demam
    { t: W(7, 1), f: "koin.wav", v: 0.35 },
    { t: W(7, 5), f: "koin.wav", v: 0.3 },
    { t: W(8, 3), f: "pop.wav", v: 0.4 },
    { t: W(8, 3) + 0.55, f: "pop.wav", v: 0.3 },
    { t: W(9, 5), f: "pop.wav", v: 0.45 },
    { t: W(10, 4) - 0.1, f: "tik-koin.wav", v: 0.5 },
    { t: 39.4, f: "ding.wav", v: 0.6 },
    // Bab 5 · Masalah
    { t: W(11, 3), f: "pop.wav", v: 0.5 },
    { t: W(12, 6) - 0.1, f: "tik-koin.wav", v: 0.5 },
    { t: 46.92, f: "ding.wav", v: 0.55 },
    { t: W(12, 10), f: "koin.wav", v: 0.3 },
    { t: W(12, 6) + 0.9, f: "naik.wav", v: 0.3 },
    { t: W(13, 6), f: "turun.wav", v: 0.4 },
    // Bab 6 · Mesin
    { t: W(14, 1), f: "pop.wav", v: 0.45 },
    { t: W(16, 0) + 0.3, f: "geser-kertas.wav", v: 0.3 },
    { t: W(16, 3), f: "koin.wav", v: 0.5 },
    { t: W(17, 2), f: "naik.wav", v: 0.3 },
    { t: W(17, 7), f: "turun.wav", v: 0.35 },
    { t: W(17, 8) + 0.9, f: "klik.wav", v: 0.4 },
    // Bab 7 · Runtuh
    { t: W(18, 0), f: "whoosh.wav", v: 0.35 },
    { t: W(18, 3), f: "geser-kertas.wav", v: 0.35 },
    { t: W(18, 8), f: "pop.wav", v: 0.45 },
    { t: W(19, 6), f: "turun.wav", v: 0.45 },
    { t: W(19, 9), f: "pop.wav", v: 0.4 },
    { t: W(20, 0), f: "klik.wav", v: 0.35 },
    { t: W(20, 9), f: "pop.wav", v: 0.4 },
    // Bab 8 · Pelajaran
    { t: W(21, 7), f: "geser-kertas.wav", v: 0.3 },
    { t: W(21, 13), f: "pop.wav", v: 0.55 },
    { t: W(22, 5), f: "pop.wav", v: 0.4 },
    { t: W(22, 7), f: "pop.wav", v: 0.35 },
    { t: W(22, 9), f: "pop.wav", v: 0.35 },
    { t: W(23, 13), f: "ding.wav", v: 0.4 },
    { t: W(24, 0), f: "lonceng.wav", v: 0.35 },
    { t: W(24, 6), f: "klik.wav", v: 0.6 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER }}>
      <FontStyles />
      <Audio src={staticFile("narasi-ponzi.wav")} />
      <Audio src={staticFile("sfx/musik-latar.wav")} loop volume={0.15} />
      {CUES.map((c, i) => (
        <Sequence key={i} from={S(c.t)} durationInFrames={42}>
          <Audio src={staticFile(`sfx/${c.f}`)} volume={c.v} />
        </Sequence>
      ))}
      {bab.map((b, i) => {
        const akhir = i + 1 < bab.length ? bab[i + 1].dari : props.duration + 0.8;
        return (
          <Sequence key={i} from={S(b.dari)} durationInFrames={S(akhir - b.dari)}>
            {b.komponen}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
