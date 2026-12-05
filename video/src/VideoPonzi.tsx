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
import { SocialStrip } from "./StyleLab";
import props from "./propsPonzi.json";

// Video #5 — SKEMA PONZI. Format 2 Kinetik (BRAND.md "Dua Format Resmi").
// Seluruh timing layar berasal dari timing kata ASR propsPonzi.json.
const FPS = 30;
const S = (sec: number) => Math.round(sec * FPS);
export const PONZI_FRAMES = Math.ceil((props.duration + 0.6) * FPS);

const PAPER = "#F4F2EC";
const DARK = "#101410";
const LIME = "#BFF747";
const INK = "#131511";
const PUTIH = "#F4F2EC";

const KAL = props.sentences; // 25 kalimat ter-align ASR
const kata = (kal: number, idx: number) => KAL[kal].words[idx].start;
const rel = (base: number, kal: number, idx: number) =>
  S(kata(kal, idx) - KAL[base].start);
const relKal = (base: number, kal: number) => S(KAL[kal].start - KAL[base].start);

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

/** Penanda bab kiri atas: nomor Anton + label Jakarta berjarak. */
const Bab: React.FC<{ no: string; label: string; gelap?: boolean }> = ({
  no,
  label,
  gelap,
}) => (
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
    <span
      style={{
        fontFamily: "Anton",
        fontSize: 56,
        color: gelap ? PUTIH : INK,
        lineHeight: 1,
      }}
    >
      {no}
    </span>
    <span
      style={{
        fontFamily: "Jakarta",
        fontWeight: 700,
        fontSize: 30,
        letterSpacing: 7,
        color: gelap ? PUTIH : INK,
        opacity: 0.75,
      }}
    >
      {label}
    </span>
  </div>
);

/** Masuk kinetik: naik + blur hilang + opacity. */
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

/** Blok lime menyapu di belakang teks hitam. */
const Sorot: React.FC<{
  dari?: number;
  ukuran?: number;
  children: React.ReactNode;
}> = ({ dari = 0, ukuran = 150, children }) => {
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
          color: INK,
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

const Chip: React.FC<{
  gelap?: boolean;
  gaya?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ gelap, gaya, children }) => (
  <div
    style={{
      display: "inline-block",
      border: `4px solid ${gelap ? PUTIH : INK}`,
      borderRadius: 999,
      padding: "10px 30px",
      fontFamily: "Jakarta",
      fontWeight: 700,
      fontSize: 34,
      letterSpacing: 5,
      color: gelap ? PUTIH : INK,
      ...gaya,
    }}
  >
    {children}
  </div>
);

// ---------- motif perangko pos (dari PembukaPonzi, dekoratif senyap) ----------
const MotifPos: React.FC = () => (
  <svg width={1080} height={320} viewBox="0 0 1080 320" style={{ opacity: 0.13 }}>
    <g fill="none" stroke={INK} strokeWidth={5}>
      <circle cx={205} cy={150} r={92} />
      <circle cx={205} cy={150} r={66} strokeWidth={3} />
    </g>
    <text x={205} y={168} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={INK} letterSpacing={2}>
      1920
    </text>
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
    <g transform="rotate(4 880 160)">
      <rect x={782} y={52} width={196} height={216} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="11 9" />
      <rect x={800} y={70} width={160} height={180} fill="none" stroke={INK} strokeWidth={3} />
      <text x={880} y={182} textAnchor="middle" fontFamily="Anton" fontSize={52} fill={INK} letterSpacing={2}>
        1920
      </text>
    </g>
    <g fill="none" stroke={INK} strokeWidth={4}>
      <circle cx={560} cy={238} r={46} />
      <circle cx={560} cy={238} r={32} strokeWidth={2.5} />
    </g>
  </svg>
);

// ============================================================
// Bab 01 · JANJI (kalimat 1–2) — komposisi PembukaPonzi, dianimasikan
// ============================================================
const Bab01: React.FC = () => {
  const b = 0;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="01" label="BOSTON, 1920" />
      <Logo />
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
        <Masuk dari={rel(b, 0, 0)}>
          <Serif ukuran={66}>satu orang menjanjikan</Serif>
        </Masuk>
        <div style={{ marginTop: 64, textAlign: "center" }}>
          <Masuk dari={rel(b, 0, 3)}>
            <Anton ukuran={215}>UANGMU</Anton>
          </Masuk>
          <Masuk dari={rel(b, 0, 4)}>
            <Anton ukuran={215}>
              NAIK <Sorot dari={rel(b, 0, 5) + 3} ukuran={215}>50%</Sorot>
            </Anton>
          </Masuk>
          <Masuk dari={rel(b, 0, 8)}>
            <Anton ukuran={168}>DALAM 45 HARI</Anton>
          </Masuk>
        </div>
        <Masuk dari={relKal(b, 1)} gaya={{ marginTop: 58 }}>
          <Serif ukuran={62}>dan ribuan orang percaya.</Serif>
        </Masuk>
      </div>
      <div style={{ position: "absolute", left: 0, bottom: 150, width: 1080 }}>
        <MotifPos />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 02 · TOKOH (kalimat 3–4)
// ============================================================
const Bab02: React.FC = () => {
  const b = 2;
  const f = useCurrentFrame();
  const fotoMasuk = spring({ frame: f - 2, fps: FPS, config: { damping: 14, stiffness: 90 } });
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="02" label="TOKOH" />
      <Logo />
      {/* foto Ponzi, domain publik */}
      <div
        style={{
          position: "absolute",
          left: 92,
          top: 250,
          transform: `translateY(${(1 - fotoMasuk) * 60}px) rotate(-1.5deg)`,
          opacity: fotoMasuk,
        }}
      >
        <Img
          src={staticFile("ponzi-portrait.jpg")}
          style={{
            width: 470,
            height: 609,
            objectFit: "cover",
            border: `6px solid ${INK}`,
            display: "block",
          }}
        />
        <div
          style={{
            marginTop: 12,
            fontFamily: "Jakarta",
            fontWeight: 500,
            fontSize: 24,
            color: INK,
            opacity: 0.65,
          }}
        >
          Foto: Wikimedia Commons (domain publik)
        </div>
      </div>
      <div style={{ position: "absolute", left: 610, top: 330, width: 390 }}>
        <Masuk dari={rel(b, 2, 0)}>
          <Serif ukuran={54}>namanya…</Serif>
        </Masuk>
        <Masuk dari={rel(b, 2, 1)} gaya={{ marginTop: 30 }}>
          <Anton ukuran={100}>CHARLES</Anton>
        </Masuk>
        <Masuk dari={rel(b, 2, 2)}>
          <Anton ukuran={148}>PONZI</Anton>
          <div style={{ marginTop: 14, width: 300, height: 20, background: LIME }} />
        </Masuk>
      </div>
      <div style={{ position: "absolute", left: 92, top: 1180 }}>
        <Masuk dari={relKal(b, 3)}>
          <Anton ukuran={120}>
            BOSTON · <span style={{ color: INK, background: LIME, padding: "0 16px" }}>1920</span>
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 3, 1) + 4} gaya={{ marginTop: 34 }}>
          <Serif ukuran={56}>tahun seribu sembilan ratus dua puluh.</Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 03 · KEDOK (kalimat 5–7)
// ============================================================
const KartuKupon: React.FC<{
  judul: string;
  tag: string;
  catatan: string;
  dari: number;
  dariTag: number;
}> = ({ judul, tag, catatan, dari, dariTag }) => (
  <Masuk dari={dari}>
    <div
      style={{
        width: 356,
        border: `6px solid ${INK}`,
        borderRadius: 18,
        background: "#FFFFFF",
        padding: "30px 26px 26px",
        textAlign: "center",
        boxShadow: "0 14px 30px rgba(19,21,17,0.12)",
      }}
    >
      <div
        style={{
          border: `3px dashed ${INK}`,
          borderRadius: 10,
          padding: "22px 6px",
          fontFamily: "Anton",
          fontSize: 62,
          color: INK,
          letterSpacing: 2,
        }}
      >
        {judul}
      </div>
      <Masuk dari={dariTag}>
        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            background: INK,
            color: PAPER,
            fontFamily: "Jakarta",
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: 4,
            padding: "8px 22px",
            borderRadius: 999,
          }}
        >
          {tag}
        </div>
        <Serif ukuran={36} gaya={{ marginTop: 16 }}>
          {catatan}
        </Serif>
      </Masuk>
    </div>
  </Masuk>
);

const Bab03a: React.FC = () => {
  // kalimat 5: kedok + kartu kupon
  const b = 4;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="03" label="KEDOK" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 260 }}>
        <Masuk dari={0}>
          <Serif ukuran={64}>kedoknya terdengar pintar:</Serif>
        </Masuk>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 480,
          width: 1080,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Masuk dari={rel(b, 4, 3)}>
          <svg width={700} height={430} viewBox="0 0 700 430">
            <g transform="rotate(-3 350 215)">
              <rect x={70} y={40} width={560} height={350} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
              <rect x={70} y={40} width={560} height={350} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="14 12" transform="translate(18 18) scale(0.95)" />
              <circle cx={350} cy={170} r={72} fill="none" stroke={INK} strokeWidth={5} />
              <text x={350} y={188} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={INK}>
                1920
              </text>
              <text x={350} y={310} textAnchor="middle" fontFamily="Anton" fontSize={46} fill={INK} letterSpacing={3}>
                KUPON POS
              </text>
              <text x={350} y={356} textAnchor="middle" fontFamily="Jakarta" fontWeight={700} fontSize={26} fill={INK} letterSpacing={5}>
                BALASAN INTERNASIONAL
              </text>
            </g>
          </svg>
        </Masuk>
        <Masuk dari={rel(b, 4, 5) + 4}>
          <Anton ukuran={92} gaya={{ marginTop: 26 }}>
            KUPON BALASAN POS
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 4, 6) + 2}>
          <Serif ukuran={58}>internasional.</Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

const Bab03b: React.FC = () => {
  // kalimat 6: diagram Eropa -> Amerika
  const b = 5;
  const f = useCurrentFrame();
  const gambarPanah = interpolate(
    f,
    [rel(b, 5, 6), rel(b, 5, 7) + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) },
  );
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="03" label="KEDOK" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 240 }}>
        <Masuk dari={0}>
          <Serif ukuran={56}>dibeli murah di Eropa, ditukar di Amerika:</Serif>
        </Masuk>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 560,
          width: 1080,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: 0,
        }}
      >
        <KartuKupon judul="EROPA" tag="MURAH" catatan="dibeli murah" dari={rel(b, 5, 5)} dariTag={rel(b, 5, 3)} />
        <div style={{ width: 190, paddingTop: 120 }}>
          <svg width={190} height={80} viewBox="0 0 190 80">
            <line
              x1={8}
              y1={40}
              x2={168}
              y2={40}
              stroke={INK}
              strokeWidth={8}
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 - gambarPanah * 100}
            />
            <polygon points="182,40 148,20 148,60" fill={INK} opacity={gambarPanah > 0.9 ? 1 : 0} />
          </svg>
        </div>
        <KartuKupon judul="AMERIKA" tag="MAHAL" catatan="nilai jauh lebih tinggi" dari={rel(b, 5, 9)} dariTag={rel(b, 5, 12)} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 1290, width: 1080, textAlign: "center" }}>
        <Masuk dari={rel(b, 5, 12)}>
          <Serif ukuran={54}>dengan nilai jauh lebih tinggi.</Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

const Bab03c: React.FC = () => {
  // kalimat 7: selisih = untung
  const b = 6;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="03" label="KEDOK" />
      <Logo />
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
        <Masuk dari={0}>
          <Serif ukuran={60}>selisih itulah, kata Ponzi,</Serif>
        </Masuk>
        <div style={{ marginTop: 44 }}>
          <Masuk dari={rel(b, 6, 4)}>
            <Sorot dari={rel(b, 6, 4) + 3} ukuran={128}>
              SELISIH = UNTUNG
            </Sorot>
          </Masuk>
        </div>
        <Masuk dari={rel(b, 6, 5) + 3} gaya={{ marginTop: 40 }}>
          <Serif ukuran={56}>yang jadi keuntunganmu.</Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 04 · DEMAM (kalimat 8–11)
// ============================================================
const OrangIkon: React.FC<{ x: number; y: number; skala?: number }> = ({ x, y, skala = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${skala})`}>
    <circle cx={0} cy={-52} r={30} fill={INK} />
    <path d="M-46,58 Q-46,-16 0,-16 Q46,-16 46,58 Z" fill={INK} />
  </g>
);

const Bab04a: React.FC = () => {
  // kalimat 8: antre
  const b = 7;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="04" label="DEMAM" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 250 }}>
        <Masuk dari={rel(b, 7, 1)}>
          <Anton ukuran={230}>ANTRE</Anton>
        </Masuk>
        <Masuk dari={rel(b, 7, 2) + 2} gaya={{ marginTop: 20 }}>
          <Serif ukuran={58}>di kantornya, membawa uang tunai.</Serif>
        </Masuk>
      </div>
      <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: "absolute", left: 0, top: 900 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} opacity={1}>
            <OrangIkon x={150 + i * 155} y={200} skala={1.15} />
          </g>
        ))}
        <line x1={60} y1={290} x2={1020} y2={290} stroke={INK} strokeWidth={6} />
      </svg>
      {/* uang tunai */}
      <div style={{ position: "absolute", left: 0, top: 1420, width: 1080, display: "flex", justifyContent: "center", gap: 26 }}>
        {[0, 1, 2].map((i) => (
          <Masuk key={i} dari={rel(b, 7, 5) + i * 5}>
            <div
              style={{
                width: 190,
                height: 96,
                border: `5px solid ${INK}`,
                borderRadius: 10,
                background: LIME,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Anton",
                fontSize: 52,
                color: INK,
                transform: `rotate(${i === 1 ? 0 : i === 0 ? -5 : 5}deg)`,
              }}
            >
              $
            </div>
          </Masuk>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Bab04b: React.FC = () => {
  // kalimat 9: bercerita
  const b = 8;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="04" label="DEMAM" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 260 }}>
        <Masuk dari={0}>
          <Serif ukuran={60}>yang sudah dapat untung…</Serif>
        </Masuk>
        <div style={{ marginTop: 30 }}>
          <Masuk dari={rel(b, 8, 4)}>
            <Sorot dari={rel(b, 8, 4) + 3} ukuran={160}>
              BERCERITA
            </Sorot>
          </Masuk>
        </div>
        <Masuk dari={rel(b, 8, 5) + 2} gaya={{ marginTop: 34 }}>
          <Anton ukuran={110}>KE MANA-MANA.</Anton>
        </Masuk>
      </div>
      <svg width={1080} height={520} viewBox="0 0 1080 520" style={{ position: "absolute", left: 0, top: 1020 }}>
        <g transform="translate(300 130)">
          <rect x={-170} y={-95} width={340} height={170} rx={42} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          <polygon points="-60,75 -60,140 10,75" fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          <circle cx={-70} cy={-8} r={14} fill={INK} />
          <circle cx={0} cy={-8} r={14} fill={INK} />
          <circle cx={70} cy={-8} r={14} fill={INK} />
        </g>
        <g transform="translate(730 300) scale(0.8)">
          <rect x={-170} y={-95} width={340} height={170} rx={42} fill={LIME} stroke={INK} strokeWidth={7} />
          <polygon points="-60,75 -60,140 10,75" fill={LIME} stroke={INK} strokeWidth={7} />
          <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={56} fill={INK}>
            UNTUNG!
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Bab04c: React.FC = () => {
  // kalimat 10: tidak mau ketinggalan
  const b = 9;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="04" label="DEMAM" />
      <Logo />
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
        <Masuk dari={0}>
          <Serif ukuran={60}>yang baru datang…</Serif>
        </Masuk>
        <Masuk dari={rel(b, 9, 3)} gaya={{ marginTop: 36 }}>
          <Anton ukuran={170}>TIDAK MAU</Anton>
        </Masuk>
        <div style={{ marginTop: 18 }}>
          <Masuk dari={rel(b, 9, 5)}>
            <Sorot dari={rel(b, 9, 5) + 3} ukuran={168}>
              KETINGGALAN.
            </Sorot>
          </Masuk>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Bab04d: React.FC = () => {
  // kalimat 11: penghitung $15 juta
  const b = 10;
  const f = useCurrentFrame();
  const mulai = rel(b, 10, 3);
  const akhir = rel(b, 10, 8);
  const nilai = interpolate(f, [mulai, akhir], [0, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const teksNilai =
    f >= akhir
      ? "$15 JUTA"
      : `$${nilai.toFixed(1).replace(".", ",")} JUTA`;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="04" label="DEMAM" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 260 }}>
        <Masuk dari={0}>
          <Serif ukuran={60}>dalam delapan bulan, sekitar…</Serif>
        </Masuk>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 620,
          width: 1080,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Masuk dari={mulai - 4}>
          <div
            style={{
              background: f >= akhir ? LIME : "transparent",
              padding: "0 26px",
              transition: "none",
            }}
          >
            <Anton ukuran={185}>{teksNilai}</Anton>
          </div>
        </Masuk>
        <Masuk dari={akhir + 4} gaya={{ marginTop: 44 }}>
          <Anton ukuran={120}>DALAM 8 BULAN</Anton>
        </Masuk>
        <Masuk dari={rel(b, 10, 9) + 2} gaya={{ marginTop: 30 }}>
          <Serif ukuran={54}>mengalir ke tangannya.</Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 05 · MASALAH (kalimat 12–14) — GELAP
// ============================================================
const Bab05a: React.FC = () => {
  // kalimat 12: masalah kecil
  return (
    <AbsoluteFill>
      <Latar gelap />
      <Bab no="05" label="MASALAH" gelap />
      <Logo gelap />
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
        <Masuk dari={4}>
          <Serif ukuran={64} warna={PUTIH}>
            tapi ada satu masalah kecil.
          </Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

const Bab05b: React.FC = () => {
  // kalimat 13–14: 160 juta vs 27 ribu
  const b = 12;
  const f = useCurrentFrame();
  const lebar1 = interpolate(f, [rel(b, 12, 5), rel(b, 12, 10)], [0, 880], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const lebar2 = interpolate(f, [rel(b, 13, 5), rel(b, 13, 9)], [0, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill>
      <Latar gelap />
      <Bab no="05" label="MASALAH" gelap />
      <Logo gelap />
      <div style={{ position: "absolute", left: 92, top: 250 }}>
        <Masuk dari={0}>
          <Serif ukuran={54} warna={PUTIH}>
            untuk menutup janjinya, Ponzi butuh…
          </Serif>
        </Masuk>
        <Masuk dari={rel(b, 12, 5)} gaya={{ marginTop: 26 }}>
          <Anton ukuran={160} warna={PUTIH}>
            160 JUTA
          </Anton>
          <Anton ukuran={160} warna={LIME}>
            KUPON
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 12, 10) + 3}>
          <div
            style={{
              marginTop: 26,
              width: lebar1,
              height: 74,
              background: LIME,
            }}
          />
          <div
            style={{
              marginTop: 14,
              fontFamily: "Jakarta",
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: 4,
              color: PUTIH,
              opacity: 0.8,
            }}
          >
            KUPON YANG DIBUTUHKAN
          </div>
        </Masuk>
      </div>
      <div style={{ position: "absolute", left: 92, top: 1080 }}>
        <Masuk dari={relKal(b, 13)}>
          <Serif ukuran={54} warna={PUTIH}>
            kenyataannya, yang ada cuma…
          </Serif>
        </Masuk>
        <Masuk dari={rel(b, 13, 5)} gaya={{ marginTop: 22 }}>
          <Anton ukuran={150} warna={LIME}>
            27 RIBU
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 13, 9) + 2}>
          <div style={{ marginTop: 22, width: lebar2, height: 74, background: PUTIH }} />
          <div
            style={{
              marginTop: 14,
              fontFamily: "Jakarta",
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: 4,
              color: PUTIH,
              opacity: 0.8,
            }}
          >
            KUPON YANG BENAR-BENAR ADA
          </div>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 06 · MESIN (kalimat 15–18) — GELAP
// ============================================================
const Bab06a: React.FC = () => {
  // kalimat 15: pertanyaan
  const b = 14;
  return (
    <AbsoluteFill>
      <Latar gelap />
      <Bab no="06" label="MESIN" gelap />
      <Logo gelap />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 92px",
        }}
      >
        <Masuk dari={0}>
          <Serif ukuran={66} warna={PUTIH} gaya={{ textAlign: "center" }}>
            jadi dari mana uang
          </Serif>
        </Masuk>
        <Masuk dari={rel(b, 14, 3)} gaya={{ marginTop: 18 }}>
          <Anton ukuran={128} warna={PUTIH} gaya={{ textAlign: "center" }}>
            PEMBAYAR UNTUNG
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 14, 6)} gaya={{ marginTop: 18 }}>
          <Serif ukuran={66} warna={LIME} gaya={{ textAlign: "center" }}>
            itu datang?
          </Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

const Bab06b: React.FC = () => {
  // kalimat 16–18: diagram aliran + peringatan
  const b = 15;
  const f = useCurrentFrame();
  const dasarDiagram = relKal(b, 16); // kalimat 17 mulai
  // koin bergerak sepanjang panah, berulang
  const siklus = 44;
  const posisiKoin = (offset: number) => {
    const t = ((f - dasarDiagram + offset) % siklus) / siklus;
    return t;
  };
  const kedip = 0.72 + 0.28 * Math.sin(f / 9);
  return (
    <AbsoluteFill>
      <Latar gelap />
      <Bab no="06" label="MESIN" gelap />
      <Logo gelap />
      <div style={{ position: "absolute", left: 92, top: 235 }}>
        <Masuk dari={0}>
          <Serif ukuran={58} warna={PUTIH}>
            dari kantong orang
          </Serif>
        </Masuk>
        <Masuk dari={rel(b, 15, 4)} gaya={{ marginTop: 10 }}>
          <Anton ukuran={104} warna={PUTIH}>
            YANG DATANG
          </Anton>
          <Anton ukuran={104} warna={LIME}>
            SETELAHMU.
          </Anton>
        </Masuk>
      </div>
      {/* diagram aliran */}
      <div style={{ position: "absolute", left: 0, top: 760, width: 1080 }}>
        <Masuk dari={dasarDiagram}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div
              style={{
                width: 330,
                border: `6px solid ${LIME}`,
                borderRadius: 18,
                padding: "30px 10px",
                textAlign: "center",
              }}
            >
              <Anton ukuran={56} warna={PUTIH}>
                PENDATANG
              </Anton>
              <Anton ukuran={56} warna={LIME}>
                BARU
              </Anton>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: "Jakarta",
                  fontWeight: 700,
                  fontSize: 28,
                  letterSpacing: 3,
                  color: PUTIH,
                  opacity: 0.75,
                }}
              >
                UANG MASUK
              </div>
            </div>
            <div style={{ width: 230, position: "relative", height: 90 }}>
              <svg width={230} height={90} viewBox="0 0 230 90">
                <line x1={8} y1={45} x2={196} y2={45} stroke={PUTIH} strokeWidth={7} />
                <polygon points="222,45 188,26 188,64" fill={PUTIH} />
                {[0, 15, 30].map((off, i) => {
                  const t = posisiKoin(off);
                  return <circle key={i} cx={20 + t * 165} cy={45} r={15} fill={LIME} stroke={INK} strokeWidth={3} opacity={f >= dasarDiagram ? 1 : 0} />;
                })}
              </svg>
            </div>
            <div
              style={{
                width: 330,
                border: `6px solid ${PUTIH}`,
                borderRadius: 18,
                padding: "30px 10px",
                textAlign: "center",
              }}
            >
              <Anton ukuran={56} warna={PUTIH}>
                ORANG
              </Anton>
              <Anton ukuran={56} warna={PUTIH}>
                LAMA
              </Anton>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: "Jakarta",
                  fontWeight: 700,
                  fontSize: 28,
                  letterSpacing: 3,
                  color: LIME,
                }}
              >
                DIBAYAR “UNTUNG”
              </div>
            </div>
          </div>
        </Masuk>
        <Masuk dari={rel(b, 16, 3) + 4} gaya={{ marginTop: 40, textAlign: "center" }}>
          <Serif ukuran={50} warna={PUTIH}>
            uang pendatang baru membayar orang lama.
          </Serif>
        </Masuk>
      </div>
      {/* kalimat 18: mesin terlihat ajaib + peringatan */}
      <div style={{ position: "absolute", left: 0, top: 1330, width: 1080, textAlign: "center" }}>
        <Masuk dari={relKal(b, 17)}>
          <Serif ukuran={52} warna={PUTIH}>
            selama yang datang lebih banyak dari yang keluar,
          </Serif>
        </Masuk>
        <Masuk dari={rel(b, 17, 8)} gaya={{ marginTop: 26 }}>
          <Anton ukuran={92} warna={PUTIH}>
            MESIN INI TERLIHAT <span style={{ color: LIME }}>AJAIB.</span>
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 17, 11)} gaya={{ marginTop: 44 }}>
          <div
            style={{
              display: "inline-block",
              border: `5px solid ${LIME}`,
              borderRadius: 14,
              padding: "16px 34px",
              fontFamily: "Jakarta",
              fontWeight: 800,
              fontSize: 38,
              letterSpacing: 3,
              color: LIME,
              opacity: kedip,
            }}
          >
            ⚠ MESIN MACET KALAU ARUS BERHENTI
          </div>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 07 · RUNTUH (kalimat 19–21)
// ============================================================
const Bab07a: React.FC = () => {
  // kalimat 19: Boston Post
  const b = 18;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="07" label="RUNTUH" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 235 }}>
        <Masuk dari={0}>
          <Serif ukuran={56}>sampai satu koran mulai bertanya…</Serif>
        </Masuk>
      </div>
      <Masuk dari={rel(b, 18, 3)}>
        <div
          style={{
            position: "absolute",
            left: 92,
            top: 480,
            width: 896,
            background: "#FFFFFF",
            border: `6px solid ${INK}`,
            boxShadow: "0 18px 40px rgba(19,21,17,0.16)",
            padding: "44px 48px 40px",
          }}
        >
          <div style={{ borderBottom: `5px solid ${INK}`, paddingBottom: 18, textAlign: "center" }}>
            <span
              style={{
                fontFamily: "Playfair",
                fontWeight: 800,
                fontSize: 96,
                color: INK,
                letterSpacing: 2,
              }}
            >
              BOSTON POST
            </span>
          </div>
          <div style={{ borderBottom: `2px solid ${INK}`, height: 10 }} />
          <div style={{ marginTop: 34, textAlign: "center" }}>
            <Anton ukuran={76}>MEMBONGKAR</Anton>
            <Anton ukuran={76}>
              MASA LALU <span style={{ background: LIME, padding: "0 14px" }}>PONZI</span>
            </Anton>
          </div>
          <Serif ukuran={42} gaya={{ marginTop: 28, textAlign: "center" }}>
            koran ini membongkar masa lalu sang “jenius”.
          </Serif>
        </div>
      </Masuk>
    </AbsoluteFill>
  );
};

const Bab07b: React.FC = () => {
  // kalimat 20: panik + runtuh
  const b = 19;
  const f = useCurrentFrame();
  const goyang = f > rel(b, 19, 3) ? Math.sin(f * 1.7) * 1.6 : 0;
  const jatuh = interpolate(f, [rel(b, 19, 9), rel(b, 19, 9) + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="07" label="RUNTUH" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 250 }}>
        <Masuk dari={0}>
          <Serif ukuran={58}>antrean berubah jadi…</Serif>
        </Masuk>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 560,
          width: 1080,
          textAlign: "center",
          transform: `rotate(${goyang}deg)`,
        }}
      >
        <Masuk dari={rel(b, 19, 3)}>
          <Anton ukuran={300}>PANIK</Anton>
        </Masuk>
      </div>
      <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: "absolute", left: 0, top: 980, opacity: 0.9 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const miring = jatuh * (i % 2 === 0 ? -16 : 13) * (0.5 + i * 0.14);
          const turun = jatuh * (30 + i * 16);
          return (
            <g key={i} transform={`translate(${150 + i * 155} ${230 + turun}) rotate(${miring})`}>
              <circle cx={0} cy={-52} r={30} fill={INK} />
              <path d="M-46,58 Q-46,-16 0,-16 Q46,-16 46,58 Z" fill={INK} />
            </g>
          );
        })}
        <line x1={60} y1={310 + jatuh * 60} x2={1020} y2={310 + jatuh * 20} stroke={INK} strokeWidth={6} transform={`rotate(${jatuh * 2} 540 310)`} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 1460,
          width: 1080,
          textAlign: "center",
          transform: `translateY(${jatuh * 120}px) rotate(${jatuh * -3}deg)`,
          opacity: 1 - jatuh * 0.25,
        }}
      >
        <Masuk dari={rel(b, 19, 9)}>
          <Anton ukuran={118}>
            SEMUANYA <span style={{ background: LIME, padding: "0 18px" }}>RUNTUH.</span>
          </Anton>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

const Bab07c: React.FC = () => {
  // kalimat 21: garis waktu
  const b = 20;
  const f = useCurrentFrame();
  const gambarGaris = interpolate(f, [6, rel(b, 20, 10)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const Node: React.FC<{
    dari: number;
    atas: number;
    judul: string;
    sub: string;
    sorotNode?: boolean;
  }> = ({ dari, atas, judul, sub, sorotNode }) => (
    <div style={{ position: "absolute", left: 210, top: atas }}>
      <Masuk dari={dari}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <Anton ukuran={84} gaya={sorotNode ? { background: LIME, padding: "0 16px" } : undefined}>
            {judul}
          </Anton>
          <Serif ukuran={48}>{sub}</Serif>
        </div>
      </Masuk>
    </div>
  );
  const Titik: React.FC<{ atas: number; dari: number }> = ({ atas, dari }) => {
    const t = interpolate(f - dari, [0, 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          left: 118,
          top: atas + 16,
          width: 30,
          height: 30,
          borderRadius: 999,
          background: LIME,
          border: `5px solid ${INK}`,
          opacity: t,
          transform: `scale(${0.5 + 0.5 * t})`,
        }}
      />
    );
  };
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="07" label="RUNTUH" />
      <Logo />
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 300,
          width: 6,
          height: 1060 * gambarGaris,
          background: INK,
        }}
      />
      <Titik atas={300} dari={2} />
      <Node dari={2} atas={280} judul="1920" sub="kerajaan uangnya runtuh" />
      <Titik atas={560} dari={rel(b, 20, 1)} />
      <Node dari={rel(b, 20, 1)} atas={540} judul="PENJARA" sub="Ponzi dipenjara" />
      <Titik atas={820} dari={rel(b, 20, 2)} />
      <Node dari={rel(b, 20, 2)} atas={800} judul="DEPORTASI" sub="diusir dari Amerika" />
      <Titik atas={1080} dari={rel(b, 20, 9)} />
      <Node dari={rel(b, 20, 9)} atas={1060} judul="1949" sub="meninggal tanpa uang di Brasil" sorotNode />
    </AbsoluteFill>
  );
};

// ============================================================
// Bab 08 · PELAJARAN (kalimat 22–25)
// ============================================================
const Bab08a: React.FC = () => {
  // kalimat 22: cap skema ponzi
  const b = 21;
  const f = useCurrentFrame();
  const cap = spring({ frame: f - rel(b, 21, 13), fps: FPS, config: { damping: 12, stiffness: 210 } });
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="08" label="PELAJARAN" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 260 }}>
        <Masuk dari={0}>
          <Serif ukuran={60}>namanya abadi, bukan sebagai jenius investasi…</Serif>
        </Masuk>
        <Masuk dari={rel(b, 21, 7) + 2} gaya={{ marginTop: 22 }}>
          <Serif ukuran={60}>melainkan sebagai nama resmi penipuan ini:</Serif>
        </Masuk>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 800,
          width: 1080,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            border: `10px solid ${INK}`,
            borderRadius: 16,
            padding: "36px 54px",
            transform: `rotate(-4deg) scale(${0.6 + 0.4 * cap})`,
            opacity: cap,
            background: "rgba(255,255,255,0.55)",
          }}
        >
          <Anton ukuran={150} gaya={{ textAlign: "center" }}>
            SKEMA PONZI
          </Anton>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Bab08b: React.FC = () => {
  // kalimat 23: untung besar, cepat, tanpa risiko
  const b = 22;
  const Baris: React.FC<{ dari: number; children: React.ReactNode }> = ({ dari, children }) => (
    <div style={{ marginTop: 30 }}>
      <Masuk dari={dari}>
        <Sorot dari={dari + 3} ukuran={132}>
          {children}
        </Sorot>
      </Masuk>
    </div>
  );
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="08" label="PELAJARAN" />
      <Logo />
      <div style={{ position: "absolute", left: 92, top: 250 }}>
        <Masuk dari={0}>
          <Serif ukuran={58}>jadi kalau ada yang menjanjikan…</Serif>
        </Masuk>
        <Baris dari={rel(b, 22, 5)}>UNTUNG BESAR,</Baris>
        <Baris dari={rel(b, 22, 6)}>CEPAT,</Baris>
        <Baris dari={rel(b, 22, 9)}>TANPA RISIKO</Baris>
        <Masuk dari={rel(b, 22, 11) + 3} gaya={{ marginTop: 52 }}>
          <Serif ukuran={62}>ingat satu hal.</Serif>
        </Masuk>
      </div>
    </AbsoluteFill>
  );
};

const Bab08c: React.FC = () => {
  // kalimat 24: beat terbesar dan paling senyap
  const b = 23;
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="08" label="PELAJARAN" />
      <Logo />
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
        <Masuk dari={rel(b, 23, 0)}>
          <Anton ukuran={100} gaya={{ textAlign: "center" }}>
            KALAU KAMU TIDAK TAHU
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 23, 4)} gaya={{ marginTop: 10 }}>
          <Anton ukuran={88} gaya={{ textAlign: "center" }}>
            UANGNYA DATANG DARI MANA,
          </Anton>
        </Masuk>
        <Masuk dari={rel(b, 23, 8)} gaya={{ marginTop: 54 }}>
          <Serif ukuran={64} gaya={{ textAlign: "center" }}>
            kemungkinan besar uangnya…
          </Serif>
        </Masuk>
        <div style={{ marginTop: 30 }}>
          <Masuk dari={rel(b, 23, 12)}>
            <Anton ukuran={118} gaya={{ textAlign: "center" }}>
              DATANG DARI ORANG
            </Anton>
          </Masuk>
        </div>
        <div style={{ marginTop: 12 }}>
          <Masuk dari={rel(b, 23, 14)}>
            <Sorot dari={rel(b, 23, 14) + 3} ukuran={132}>
              SEPERTI KAMU.
            </Sorot>
          </Masuk>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Bab08d: React.FC = () => {
  // kalimat 25: kartu CTA komentar
  const b = 24;
  const f = useCurrentFrame();
  const popKartu = spring({ frame: f - 3, fps: FPS, config: { damping: 13, stiffness: 150 } });
  return (
    <AbsoluteFill>
      <Latar />
      <Bab no="08" label="PELAJARAN" />
      <Logo />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 92px",
        }}
      >
        <div
          style={{
            background: "#FFFFFF",
            border: `6px solid ${INK}`,
            borderRadius: 30,
            boxShadow: "0 20px 46px rgba(19,21,17,0.16)",
            padding: "54px 52px 48px",
            width: 896,
            transform: `scale(${0.8 + 0.2 * popKartu})`,
            opacity: popKartu,
          }}
        >
          <div style={{ display: "flex", justifyContent: "center" }}>
            <svg width={150} height={130} viewBox="0 0 150 130">
              <rect x={8} y={8} width={134} height={88} rx={26} fill={LIME} stroke={INK} strokeWidth={6} />
              <polygon points="48,94 48,124 84,94" fill={LIME} stroke={INK} strokeWidth={6} />
              <circle cx={48} cy={52} r={9} fill={INK} />
              <circle cx={75} cy={52} r={9} fill={INK} />
              <circle cx={102} cy={52} r={9} fill={INK} />
            </svg>
          </div>
          <Serif ukuran={56} gaya={{ textAlign: "center", marginTop: 30 }}>
            Pernah ditawari untung besar tanpa risiko?
          </Serif>
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <Masuk dari={rel(b, 24, 6)}>
              <Sorot dari={rel(b, 24, 6) + 3} ukuran={104}>
                TULIS DI KOMEN
              </Sorot>
            </Masuk>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================
// Komposisi utama
// ============================================================
export const VideoPonzi: React.FC = () => {
  useFontsReady([
    "400 215px 'Anton'",
    "400 300px 'Anton'",
    "italic 700 60px 'Playfair'",
    "800 96px 'Playfair'",
    "700 38px 'Jakarta'",
    "700 38px 'Baloo'",
  ]);
  const batas = (i: number) => S(KAL[i].start);
  const akhir = PONZI_FRAMES;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <FontStyles />
      <Audio src={staticFile("narasi-ponzi.wav")} />
      <Audio src={staticFile("sfx/musik-latar.wav")} loop volume={0.15} />

      {/* SFX hemat */}
      <Sequence from={rel(0, 0, 5)} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={batas(6)} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={S(kata(10, 8))} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={S(kata(13, 5))} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={S(kata(19, 9))} durationInFrames={FPS * 3}>
        <Audio src={staticFile("sfx/turun.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={S(kata(21, 13))} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S(kata(24, 6))} durationInFrames={FPS * 2}>
        <Audio src={staticFile("sfx/klik.wav")} volume={0.6} />
      </Sequence>

      {/* Bab 01 · JANJI */}
      <Sequence from={0} durationInFrames={batas(2)}>
        <Bab01 />
      </Sequence>
      {/* Bab 02 · TOKOH */}
      <Sequence from={batas(2)} durationInFrames={batas(4) - batas(2)}>
        <Bab02 />
      </Sequence>
      {/* Bab 03 · KEDOK */}
      <Sequence from={batas(4)} durationInFrames={batas(5) - batas(4)}>
        <Bab03a />
      </Sequence>
      <Sequence from={batas(5)} durationInFrames={batas(6) - batas(5)}>
        <Bab03b />
      </Sequence>
      <Sequence from={batas(6)} durationInFrames={batas(7) - batas(6)}>
        <Bab03c />
      </Sequence>
      {/* Bab 04 · DEMAM */}
      <Sequence from={batas(7)} durationInFrames={batas(8) - batas(7)}>
        <Bab04a />
      </Sequence>
      <Sequence from={batas(8)} durationInFrames={batas(9) - batas(8)}>
        <Bab04b />
      </Sequence>
      <Sequence from={batas(9)} durationInFrames={batas(10) - batas(9)}>
        <Bab04c />
      </Sequence>
      <Sequence from={batas(10)} durationInFrames={batas(11) - batas(10)}>
        <Bab04d />
      </Sequence>
      {/* Bab 05 · MASALAH */}
      <Sequence from={batas(11)} durationInFrames={batas(12) - batas(11)}>
        <Bab05a />
      </Sequence>
      <Sequence from={batas(12)} durationInFrames={batas(14) - batas(12)}>
        <Bab05b />
      </Sequence>
      {/* Bab 06 · MESIN */}
      <Sequence from={batas(14)} durationInFrames={batas(15) - batas(14)}>
        <Bab06a />
      </Sequence>
      <Sequence from={batas(15)} durationInFrames={batas(18) - batas(15)}>
        <Bab06b />
      </Sequence>
      {/* Bab 07 · RUNTUH */}
      <Sequence from={batas(18)} durationInFrames={batas(19) - batas(18)}>
        <Bab07a />
      </Sequence>
      <Sequence from={batas(19)} durationInFrames={batas(20) - batas(19)}>
        <Bab07b />
      </Sequence>
      <Sequence from={batas(20)} durationInFrames={batas(21) - batas(20)}>
        <Bab07c />
      </Sequence>
      {/* Bab 08 · PELAJARAN */}
      <Sequence from={batas(21)} durationInFrames={batas(22) - batas(21)}>
        <Bab08a />
      </Sequence>
      <Sequence from={batas(22)} durationInFrames={batas(23) - batas(22)}>
        <Bab08b />
      </Sequence>
      <Sequence from={batas(23)} durationInFrames={batas(24) - batas(23)}>
        <Bab08c />
      </Sequence>
      <Sequence from={batas(24)} durationInFrames={akhir - batas(24)}>
        <Bab08d />
      </Sequence>

      {/* strip sosial watermark 0,4 — tampil sepanjang video */}
      <div style={{ opacity: 0.4 }}>
        <SocialStrip bottom={52} />
      </div>
    </AbsoluteFill>
  );
};
