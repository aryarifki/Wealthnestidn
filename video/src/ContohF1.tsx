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
} from "remotion";
import { FontStyles, useFontsReady } from "./fonts";
import {
  FPS,
  Mode,
  S,
  palet,
  BatangProgres,
  BrandingAtas,
  CaptionPotongan,
  Kartu,
  Muncul,
  Maskot,
  PoseMaskot,
  PenghitungAngka,
  RangkaAdegan,
  Sfx,
  Sitiran,
  Stempel,
  TutupPotong,
  BannerAksen,
  GrafikBatang,
  GrafikDatar,
  PapanJejakTape,
  KartuBuktiTape,
  DaftarPeriksa,
  PenutupCTA,
} from "./kit";
import props from "./propsContohF1.json";

/**
 * CONTOH FORMAT 1 — tujuh adaptasi dari analisis Saham dari Nol (BUKAN untuk
 * diterbitkan; contoh audit Adryan). Cerita Jejak Tape A/B: SUPA vs PIPA,
 * data SMtracker per penutupan Jumat 4 Des 2026, jendela 27 Nov–4 Des 2026.
 * Gerbang utama: pemahaman BISU — setiap klaim terbaca dari visual.
 */

export const CONTOH_FRAMES = 3250;

const K = props.sentences.map((s) => s.start);
const E = props.sentences.map((s) => s.end);
const DUR = (i: number) => E[i] - K[i];
const TOTAL = CONTOH_FRAMES / FPS;

const GELAP = { dari: K[8], sampai: K[20] };

const TGL = ["27/11", "30/11", "1/12", "2/12", "3/12", "4/12"];
const SUPA_TUTUP = [380, 394, 392, 414, 416, 440];
const SUPA_NILAI = [3370000000, 4320000000, 4310000000, 10030000000, 7170000000, 5960000000];
const PIPA_TUTUP = [77, 77, 81, 78, 87, 92];
const PIPA_VOL = [26, 29, 23, 20, 616, 240];

const fmtRpM = (v: number) => `Rp${(v / 1e9).toFixed(2).replace(".", ",")} M`;

/** Pembungkus Sfx kit: nama berkas pendek → src sfx/<nama>.wav, waktu absolut. */
const SfxKu: React.FC<{ nama: string; pada: number; volume?: number }> = ({ nama, pada, volume }) => (
  <Sfx at={pada} src={`sfx/${nama}.wav`} volume={volume} />
);

/* ---------------- komponen lokal ---------------- */

/** Pil legenda grafik: selalu tampil selama grafik tampil (adaptasi 5). */
const PilLegenda: React.FC<{ teks: string; mode?: Mode; warna: string; style?: React.CSSProperties }> = ({
  teks,
  mode = "terang",
  warna,
  style,
}) => {
  const p = palet(mode);
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: p.lapis2,
        border: `2px solid ${p.garisRedup}`,
        borderRadius: 999,
        padding: "8px 18px",
        ...style,
      }}
    >
      <span style={{ width: 18, height: 18, borderRadius: 4, backgroundColor: warna, display: "inline-block" }} />
      <span style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 23, color: p.teks, letterSpacing: 0.4 }}>
        {teks}
      </span>
    </div>
  );
};

/** Sting huruf-berurutan (adaptasi 6, adaptasi proporsional ±1 dtk). */
const Sting: React.FC = () => {
  const frame = useCurrentFrame();
  const p = palet("terang");
  const huruf = "WEALTHNEST".split("");
  const keluar = interpolate(frame, [S(1.0), S(1.3)], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const garis = spring({ frame: frame - S(0.62), fps: FPS, config: { damping: 16, stiffness: 130 } });
  return (
    <AbsoluteFill style={{ opacity: keluar }}>
      <div style={{ position: "absolute", top: 800, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
        {huruf.map((h, i) => (
          <Muncul key={i} delay={Math.round((0.05 + i * 0.07) * FPS)} varian="pop">
            <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 92, color: p.teks, lineHeight: 1 }}>{h}</span>
          </Muncul>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: 916,
          left: "50%",
          width: 560,
          height: 10,
          borderRadius: 5,
          backgroundColor: p.aksen,
          transform: `translateX(-50%) scaleX(${Math.max(0, garis)})`,
          transformOrigin: "left center",
        }}
      />
      <Muncul delay={S(0.72)} varian="pop">
        <div style={{ position: "absolute", top: 946, left: 0, right: 0, textAlign: "center" }}>
          <span
            style={{
              fontFamily: "Baloo, sans-serif",
              fontWeight: 800,
              fontSize: 34,
              color: p.aksenTeks,
              backgroundColor: p.aksen,
              borderRadius: 999,
              padding: "6px 26px",
            }}
          >
            IDN
          </span>
        </div>
      </Muncul>
    </AbsoluteFill>
  );
};

/** Balon ucapan maskot (adaptasi 1): pertanyaan/reaksi naif tinggal di balon. */
const BalonUcapan: React.FC<{
  pose: PoseMaskot;
  teks: string;
  mode?: Mode;
  top: number;
  lebarMaskot?: number;
}> = ({ pose, teks, mode = "terang", top, lebarMaskot = 180 }) => {
  const p = palet(mode);
  return (
    <div style={{ position: "absolute", top, left: 70, right: 70, display: "flex", alignItems: "flex-start", gap: 8 }}>
      <div style={{ position: "relative", width: lebarMaskot, height: lebarMaskot, flexShrink: 0 }}>
        <Maskot pose={pose} width={lebarMaskot} style={{ left: 0, top: 0 }} />
      </div>
      <Muncul delay={5} varian="pop" style={{ flex: 1 }}>
        <div
          style={{
            position: "relative",
            backgroundColor: mode === "gelap" ? p.lapis3 : "#FFFFFF",
            border: `3px solid ${mode === "gelap" ? p.garis : p.teks}`,
            borderRadius: 30,
            padding: "26px 32px",
            marginTop: 26,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -17,
              top: 44,
              width: 30,
              height: 30,
              backgroundColor: mode === "gelap" ? p.lapis3 : "#FFFFFF",
              borderLeft: `3px solid ${mode === "gelap" ? p.garis : p.teks}`,
              borderBottom: `3px solid ${mode === "gelap" ? p.garis : p.teks}`,
              transform: "rotate(45deg)",
            }}
          />
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 44, color: p.teks, lineHeight: 1.25 }}>
            {teks}
          </span>
        </div>
      </Muncul>
    </div>
  );
};

/** Kartu misteri A/B (adaptasi 4): identitas disembunyikan, dibuka lewat flip. */
const KartuMisteri: React.FC<{
  huruf: "A" | "B";
  persen: string;
  mode?: Mode;
  delay?: number;
  tinggi?: number;
  flipPada?: number;
  ungkap?: { ticker: string; nama: string; lencana: string; lencanaWarna: "pos" | "neg" };
  lencanaSudut?: { teks: string; nada: "pos" | "neg"; pada: number };
  style?: React.CSSProperties;
}> = ({ huruf, persen, mode = "terang", delay = 0, tinggi = 500, flipPada, ungkap, lencanaSudut, style }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const t = frame / FPS;
  let skalaX = 1;
  let terbuka = false;
  if (flipPada !== undefined && ungkap) {
    const f = (t - flipPada) / 0.55;
    if (f >= 0.5) terbuka = true;
    skalaX = f <= 0 ? 1 : f >= 1 ? 1 : Math.abs(Math.cos(f * Math.PI));
  }
  const isiMisteri = (
    <>
      <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 37, color: p.sub, letterSpacing: 2 }}>
        SAHAM {huruf}
      </div>
      <div
        style={{
          margin: "20px auto 0",
          width: 148,
          height: 148,
          borderRadius: "50%",
          backgroundColor: p.aksenWadah,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 100, color: p.aksen, lineHeight: 1 }}>?</span>
      </div>
      <svg width={140} height={74} viewBox="0 0 150 86" style={{ margin: "14px auto 0", display: "block" }}>
        <path d="M14 72 L62 40 L96 52 L136 14" fill="none" stroke={p.pos} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M104 12 L138 10 L136 44" fill="none" stroke={p.pos} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ marginTop: 12 }}>
        <span
          style={{
            fontFamily: "Baloo, sans-serif",
            fontWeight: 800,
            fontSize: 56,
            color: p.pos,
            backgroundColor: mode === "gelap" ? p.lapis2 : "#EAF6EE",
            borderRadius: 18,
            padding: "4px 22px",
          }}
        >
          {persen}
        </span>
      </div>
    </>
  );
  const isiUngkap = ungkap && (
    <>
      <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 33, color: p.sub, letterSpacing: 2 }}>
        SAHAM {huruf} ADALAH
      </div>
      <div style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 118, color: p.teks, lineHeight: 1.1, marginTop: 18 }}>
        {ungkap.ticker}
      </div>
      <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 700, fontSize: 29, color: p.teks, lineHeight: 1.3, marginTop: 8, padding: "0 12px" }}>
        {ungkap.nama}
      </div>
      <div style={{ marginTop: 24 }}>
        <span
          style={{
            fontFamily: "Baloo, sans-serif",
            fontWeight: 800,
            fontSize: 38,
            color: "#FFFFFF",
            backgroundColor: ungkap.lencanaWarna === "pos" ? p.pos : p.neg,
            borderRadius: 999,
            padding: "8px 30px",
          }}
        >
          {ungkap.lencana}
        </span>
      </div>
    </>
  );
  return (
    <Muncul delay={Math.round(delay * FPS)} varian="naik" style={style}>
      <div style={{ transform: `scaleX(${Math.max(0.02, skalaX)})` }}>
        <Kartu mode={mode} style={{ width: 430, height: tinggi, padding: "34px 20px", textAlign: "center", position: "relative" }}>
          {terbuka ? isiUngkap : isiMisteri}
          {lencanaSudut && !terbuka && (
            <Muncul delay={Math.round(lencanaSudut.pada * FPS)} varian="pop" style={{ position: "absolute", top: -20, right: -14 }}>
              <span
                style={{
                  fontFamily: "Baloo, sans-serif",
                  fontWeight: 800,
                  fontSize: 33,
                  color: "#FFFFFF",
                  backgroundColor: lencanaSudut.nada === "pos" ? p.pos : p.neg,
                  borderRadius: 999,
                  padding: "7px 22px",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
                }}
              >
                {lencanaSudut.teks}
              </span>
            </Muncul>
          )}
        </Kartu>
      </div>
    </Muncul>
  );
};

/** Grafik garis yang MENGGAMBAR DIRI dengan maskot detektif MENUNGGANGI ujung
 * garisnya (adaptasi 2). dari/sampai dalam detik lokal konteks Sequence. */
const GrafikPenunggang: React.FC<{
  data: number[];
  labels: string[];
  mode?: Mode;
  dari: number;
  sampai: number;
  warna?: string;
  formatNilai?: (n: number) => string;
  lebar?: number;
  tinggi?: number;
}> = ({ data, labels, mode = "terang", dari, sampai, warna, formatNilai = (n) => `${n}`, lebar = 820, tinggi = 300 }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const c = warna ?? p.pos;
  const W = lebar;
  const H = tinggi;
  const padL = 54;
  const padR = 54;
  const padT = 56;
  const padB = 46;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = Math.max(1, max - min);
  const lo = min - span * 0.1;
  const hi = max + span * 0.1;
  const X = (i: number) => padL + (i * (W - padL - padR)) / (data.length - 1);
  const Y = (v: number) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);
  const pts = data.map((v, i) => ({ x: X(i), y: Y(v), v }));
  const path = pts.map((q, i) => `${i === 0 ? "M" : "L"}${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");
  const t = Math.min(1, Math.max(0, (frame / FPS - dari) / Math.max(0.1, sampai - dari)));
  const headX = padL + t * (W - padL - padR);
  const cariY = () => {
    for (let i = 0; i < pts.length - 1; i++) {
      if (headX >= pts[i].x && headX <= pts[i + 1].x) {
        const f = (headX - pts[i].x) / Math.max(1, pts[i + 1].x - pts[i].x);
        return pts[i].y + f * (pts[i + 1].y - pts[i].y);
      }
    }
    return pts[pts.length - 1].y;
  };
  const headY = cariY();
  const bob = Math.sin(frame / 4.5) * 3;
  // setelah garis tuntas, penunggang bergeser agar label nilai akhir terbaca
  const settle = interpolate(frame / FPS, [sampai + 0.1, sampai + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "relative", width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {[0.25, 0.55, 0.85].map((f, i) => (
          <line key={i} x1={padL} x2={W - padR} y1={padT + f * (H - padT - padB)} y2={padT + f * (H - padT - padB)} stroke={p.garisRedup} strokeWidth={1.5} strokeDasharray="3 7" />
        ))}
        <path d={path} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 * (1 - t)} />
        {pts.map((q, i) => {
          const muncul = t >= i / (data.length - 1) - 0.001;
          return (
            <g key={i} opacity={muncul ? 1 : 0}>
              <circle cx={q.x} cy={q.y} r={8} fill={c} stroke={mode === "gelap" ? p.lapis1 : "#FFFFFF"} strokeWidth={3} />
              <text x={q.x} y={q.y - 20} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={27} fill={p.teks}>
                {formatNilai(q.v)}
              </text>
              <text x={q.x} y={H - 12} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize={22} fill={p.sub}>
                {labels[i]}
              </text>
            </g>
          );
        })}
      </svg>
      {/* penunggang: burung hantu detektif duduk di ujung garis */}
      <div style={{ position: "absolute", left: headX - 49 + settle * 68, top: headY - 96 + bob - settle * 42, width: 98, pointerEvents: "none" }}>
        <Img src={staticFile("maskot2d-detektif.png")} style={{ width: 98, display: "block" }} />
      </div>
      <div
        style={{
          position: "absolute",
          left: headX - 13,
          top: headY - 13,
          width: 26,
          height: 26,
          borderRadius: "50%",
          border: `4px solid ${c}`,
          opacity: 0.35 + 0.3 * Math.sin(frame / 5),
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/** Transisi iris lingkaran + lencana kaca pembesar yang MENYEBERANG dan menetap
 * di adegan berikutnya (adaptasi 3). mulaiAbs = detik absolut batas adegan. */
const IrisTransisi: React.FC<{ mulaiAbs: number }> = ({ mulaiAbs }) => {
  const p = palet("gelap");
  return (
    <Sequence from={S(mulaiAbs - 0.5)} durationInFrames={S(1.0)}>
      <IrisIsi />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <LencanaMenyeberang />
      </AbsoluteFill>
      <div style={{ display: "none" }}>{p.bg}</div>
    </Sequence>
  );
};

const IrisIsi: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame / FPS; // 0..1
  const r =
    f < 0.5
      ? interpolate(f, [0, 0.5], [1750, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(f, [0.5, 1], [0, 1750], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <mask id="iris-contoh">
            <rect x={0} y={0} width={1080} height={1920} fill="white" />
            <circle cx={540} cy={880} r={Math.max(0, r)} fill="black" />
          </mask>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="#141210" mask="url(#iris-contoh)" />
      </svg>
    </AbsoluteFill>
  );
};

const LencanaKaca: React.FC<{ size: number }> = ({ size }) => {
  const p = palet("gelap");
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: p.aksen,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 26px rgba(0,0,0,0.4)",
      }}
    >
      <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 48 48">
        <circle cx={20} cy={20} r={12} fill="none" stroke={p.aksenTeks} strokeWidth={5} />
        <line x1={29} y1={29} x2={42} y2={42} stroke={p.aksenTeks} strokeWidth={6} strokeLinecap="round" />
      </svg>
    </div>
  );
};

const LencanaMenyeberang: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, S(1.0)], [-150, 1120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = 830 + Math.sin((frame / S(1.0)) * Math.PI) * -70;
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <LencanaKaca size={124} />
    </div>
  );
};

/** Rantai sebab-akibat pil vertikal (adaptasi 7). */
const RantaiPil: React.FC<{
  items: { teks: string; nada: "neg" | "wadah" | "aksen" }[];
  mode?: Mode;
  mulaiPada?: number;
  jedaAntar?: number;
}> = ({ items, mode = "terang", mulaiPada = 0.25, jedaAntar = 0.85 }) => {
  const p = palet(mode);
  const gaya = (nada: "neg" | "wadah" | "aksen"): React.CSSProperties =>
    nada === "neg"
      ? { backgroundColor: p.neg, color: "#FFFFFF" }
      : nada === "wadah"
        ? { backgroundColor: p.aksenWadah, color: p.aksenWadahTeks }
        : { backgroundColor: p.aksen, color: p.aksenTeks };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <Muncul delay={Math.round((mulaiPada + i * jedaAntar - 0.3) * FPS)} varian="pop">
              <div style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 46, color: p.sub, lineHeight: 1, margin: "7px 0" }}>↓</div>
            </Muncul>
          )}
          <Muncul delay={Math.round((mulaiPada + i * jedaAntar) * FPS)} varian="pop">
            <div
              style={{
                minWidth: 620,
                textAlign: "center",
                borderRadius: 999,
                padding: "24px 36px",
                fontFamily: "Baloo, sans-serif",
                fontWeight: 800,
                fontSize: 45,
                lineHeight: 1.15,
                ...gaya(it.nada),
              }}
            >
              {it.teks}
            </div>
          </Muncul>
        </React.Fragment>
      ))}
    </div>
  );
};

/** Silang besar yang menggambar dirinya di atas sebuah pil. */
const SilangBesar: React.FC<{ pada: number; style?: React.CSSProperties }> = ({ pada, style }) => {
  const frame = useCurrentFrame();
  const p = palet("terang");
  const t = Math.min(1, Math.max(0, (frame / FPS - pada) / 0.4));
  return (
    <svg width={640} height={130} viewBox="0 0 640 130" style={{ position: "absolute", ...style }}>
      <line x1={14} y1={12} x2={626} y2={118} stroke={p.neg} strokeWidth={15} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.min(1, t * 1.6))} />
      <line x1={626} y1={12} x2={14} y2={118} stroke={p.neg} strokeWidth={15} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.max(0, Math.min(1, t * 1.6 - 0.6)))} />
    </svg>
  );
};

/* ---------------- adegan ---------------- */

/** Adegan 1 — misteri A/B (kalimat 1–4). */
const Adegan1: React.FC = () => {
  const mulai = K[0];
  const L = (i: number) => K[i] - mulai;
  const p = palet("terang");
  return (
    <RangkaAdegan bg={4}>
      <KartuMisteri huruf="A" persen="+15,8%" delay={0.15} style={{ position: "absolute", top: 520, left: 90 }} />
      <KartuMisteri huruf="B" persen="+19,5%" delay={0.45} style={{ position: "absolute", top: 520, left: 560 }} />
      <Muncul delay={S(L(0) + 1.0)} varian="pop" style={{ position: "absolute", top: 1062, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 36, color: p.aksenWadahTeks, backgroundColor: p.aksenWadah, borderRadius: 999, padding: "9px 30px" }}>
          6 SESI PERDAGANGAN
        </span>
      </Muncul>
      {/* panah berlawanan arah (kalimat 2) */}
      <Sequence from={S(L(1))} durationInFrames={S(L(2) - L(1))}>
        <Muncul delay={S(0.25)} varian="pop" style={{ position: "absolute", top: 1150, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 44, color: p.teks }}>
            <span style={{ color: p.pos }}>MASUK ↑</span>
            <span style={{ color: p.sub }}> ⇄ </span>
            <span style={{ color: p.neg }}>↓ KELUAR</span>
          </span>
        </Muncul>
      </Sequence>
      {/* balon pertanyaan naif (kalimat 3) */}
      <Sequence from={S(L(2))} durationInFrames={S(L(3) - L(2))}>
        <BalonUcapan pose="bingung" teks="Mana yang dibeli, mana yang dilepas?" top={1120} lebarMaskot={170} />
      </Sequence>
      {/* gerbang Jejak Tape (kalimat 4) */}
      <Sequence from={S(L(3))}>
        <Maskot pose="detektif" width={150} style={{ left: 56, top: 1140 }} delay={S(0.1)} />
        <Muncul delay={S(0.25)} varian="pop" style={{ position: "absolute", top: 1180, left: 300 }}>
          <BannerAksen text="JEJAK TAPE" mode="terang" size={48} />
        </Muncul>
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 2 — grafik A + tangga + nilai (kalimat 5–8). */
const Adegan2: React.FC = () => {
  const mulai = K[4];
  const L = (i: number) => K[i] - mulai;
  const p = palet("terang");
  return (
    <RangkaAdegan bg={6}>
      {/* blok grafik harga + tangga: kalimat 5–6 */}
      <Sequence from={0} durationInFrames={S(L(6))}>
        <PilLegenda teks="HARGA PENUTUPAN (Rp)" warna={p.pos} style={{ top: 466, left: 90 }} />
        <Kartu mode="terang" style={{ position: "absolute", top: 520, left: 90, width: 900, height: 478, padding: "26px 40px" }}>
          <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 30, color: p.teks }}>
            SAHAM A — HARGA PENUTUPAN
          </div>
          <GrafikPenunggang data={SUPA_TUTUP} labels={TGL} dari={L(4) + 0.2} sampai={L(4) + DUR(4) - 0.15} />
        </Kartu>
        <Sequence from={S(L(5))}>
          <TanggaBeat pada={0} />
        </Sequence>
      </Sequence>
      {/* blok nilai transaksi: kalimat 7–8 */}
      <Sequence from={S(L(6))}>
        <PilLegenda teks="NILAI TRANSAKSI (Rp M)" warna={p.aksen} style={{ top: 466, left: 90 }} />
        <div style={{ position: "absolute", top: 520, left: 90 }}>
          <GrafikBatang
            judul="SAHAM A — NILAI TRANSAKSI HARIAN"
            batang={SUPA_NILAI.map((v, i) => ({
              label: TGL[i],
              nilai: v,
              labelNilai: (v / 1e9).toFixed(2).replace(".", ","),
              tumbuhPada: 0.2 + i * 0.3,
              nada: i === 3 ? ("aksen" as const) : undefined,
            }))}
            skalaMaks={11000000000}
            mode="terang"
          />
        </div>
        <Stempel text="TIDAK ADA AKSI KORPORASI" gaya="garis" warna={p.aksen} at={DUR(6) + 0.35} rotate={-7} style={{ position: "absolute", top: 1052, left: 262 }} />
      </Sequence>
      <Sitiran teks="Data: SMtracker · harga & nilai transaksi IDX · 27 Nov–4 Des 2026" mode="terang" style={{ position: "absolute", top: 1300, left: 90 }} />
    </RangkaAdegan>
  );
};

/** Tangga naik + roket disilang: "tangga, bukan roket" (kalimat 6). */
const TanggaBeat: React.FC<{ pada: number }> = ({ pada }) => {
  const frame = useCurrentFrame();
  const p = palet("terang");
  const t = frame / FPS;
  const langkah = 6;
  return (
    <div style={{ position: "absolute", top: 1030, left: 90, width: 900, display: "flex", gap: 26, alignItems: "flex-end" }}>
      <svg width={520} height={180} viewBox="0 0 520 180">
        {Array.from({ length: langkah }).map((_, i) => {
          const w = 74;
          const h = 26 + i * 27;
          const x = 8 + i * (w + 10);
          const y = 172 - h;
          const s = spring({ frame: frame - S(pada + 0.15 + i * 0.16), fps: FPS, config: { damping: 15, stiffness: 160 } });
          return <rect key={i} x={x} y={y + h * (1 - Math.max(0, s))} width={w} height={h * Math.max(0, s)} rx={7} fill={p.pos} opacity={0.92} />;
        })}
      </svg>
      <div style={{ position: "relative", width: 330, paddingBottom: 8 }}>
        <Muncul delay={S(pada + 1.15)} varian="pop">
          <div style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 47, color: p.teks, lineHeight: 1.12 }}>
            TANGGA,
            <br />
            BUKAN ROKET
          </div>
        </Muncul>
        <Muncul delay={S(pada + 1.35)} varian="pop">
          <div style={{ position: "relative", width: 92, marginTop: 8 }}>
            <svg width={92} height={92} viewBox="0 0 92 92">
              <path d="M46 6 C60 20 66 36 64 54 L50 62 L42 62 L28 54 C26 36 32 20 46 6 Z" fill={p.sub} />
              <circle cx={46} cy={34} r={9} fill="#FFFFFF" />
              <path d="M28 54 L16 74 L30 68 M64 54 L76 74 L62 68" stroke={p.sub} strokeWidth={7} fill="none" strokeLinecap="round" />
            </svg>
            <svg width={92} height={92} viewBox="0 0 92 92" style={{ position: "absolute", left: 0, top: 0 }}>
              <line x1={10} y1={10} x2={82} y2={82} stroke={p.neg} strokeWidth={9} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.min(1, Math.max(0, (t - pada - 1.5) / 0.3)))} />
            </svg>
          </div>
        </Muncul>
      </div>
    </div>
  );
};

/** Adegan 3 — tape A (kalimat 9–12), mode gelap. */
const Adegan3: React.FC = () => {
  const mulai = K[8];
  const L = (i: number) => K[i] - mulai;
  const p = palet("gelap");
  return (
    <RangkaAdegan bg={14}>
      <PapanJejakTape
        periode="SAHAM A · 27 NOV–4 DES 2026"
        sinyal={[
          { tgl: "27/11", teks: "NETRAL", jenis: "net" },
          { tgl: "30/11", teks: "AKUMULASI KUAT", jenis: "pos" },
          { tgl: "1/12", teks: "AKUMULASI", jenis: "pos" },
          { tgl: "2/12", teks: "AKUMULASI", jenis: "pos" },
          { tgl: "3/12", teks: "AKUMULASI KUAT", jenis: "pos" },
          { tgl: "4/12", teks: "AKUMULASI KUAT", jenis: "pos" },
        ]}
        sinyalPada={[L(9) + 0.3, L(9) + 1.1, L(9) + 1.9, L(10) + 0.3, L(10) + 1.0, L(10) + 1.7]}
        indeksSorot={5}
        sumber="Data: SMtracker · sinyal tape & aliran broker IDX · 27 Nov–4 Des 2026"
      />
      <Sequence from={S(L(11))}>
        <div style={{ position: "absolute", top: 985, left: 90 }}>
          <KartuBuktiTape judul="TOTAL BELI BERSIH · 5 BROKER TERBESAR · 6 SESI" nada="pos">
            <PenghitungAngka to={1.97} mulai={0.35} durasi={1.7} format={(n) => `+Rp${n.toFixed(2).replace(".", ",")} M`} size={66} color={p.pos} />
          </KartuBuktiTape>
        </div>
      </Sequence>
      <Stempel text="A: DIBELI KONSISTEN" gaya="penuh" warna={p.pos} at={L(11) + 2.2} rotate={-5} style={{ position: "absolute", top: 1200, left: 512 }} />
    </RangkaAdegan>
  );
};

/** Adegan 4 — B tidur lalu meledak (kalimat 13–16), mode gelap. */
const Adegan4: React.FC = () => {
  const mulai = K[12];
  const L = (i: number) => K[i] - mulai;
  const p = palet("gelap");
  return (
    <RangkaAdegan bg={16}>
      {/* lencana kaca pembesar menetap di pojok (lanjutan adaptasi 3) */}
      <Muncul delay={S(0.35)} varian="pop" style={{ position: "absolute", top: 452, right: 60 }}>
        <LencanaKaca size={76} />
      </Muncul>
      {/* blok tidur: kalimat 13–14 */}
      <Sequence from={0} durationInFrames={S(L(14))}>
        <PilLegenda teks="HARGA PENUTUPAN (Rp)" mode="gelap" warna={p.aksen} style={{ top: 466, left: 90 }} />
        <Kartu mode="gelap" style={{ position: "absolute", top: 520, left: 90, width: 900, height: 452, padding: "26px 0" }}>
          <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 30, color: p.teks, padding: "0 40px" }}>
            SAHAM B — TIDUR DI KISARAN 77–81
          </div>
          <GrafikDatar labelAtas="81" labelBawah="77" mode="gelap" />
        </Kartu>
        {/* penunggang tertidur di ujung kanan pita datar */}
        <Maskot pose="detektif" width={104} style={{ left: 620, top: 650 }} delay={S(L(12) + 0.5)} />
        <Zzz pada={L(12) + 0.9} />
        <Muncul delay={S(L(13) + 0.3)} varian="pop" style={{ position: "absolute", top: 1012, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 36, color: p.aksenWadahTeks, backgroundColor: p.aksenWadah, borderRadius: 999, padding: "9px 30px" }}>
            NILAI ±Rp1 M / HARI
          </span>
        </Muncul>
      </Sequence>
      {/* blok ledakan harga: kalimat 15 */}
      <Sequence from={S(L(14))} durationInFrames={S(L(15) - L(14))}>
        <PilLegenda teks="HARGA PENUTUPAN (Rp)" mode="gelap" warna={p.pos} style={{ top: 466, left: 90 }} />
        <Kartu mode="gelap" style={{ position: "absolute", top: 520, left: 90, width: 900, height: 452, padding: "26px 40px" }}>
          <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 30, color: p.teks }}>
            SAHAM B — DUA HARI MELEDAK
          </div>
          <GrafikPenunggang data={PIPA_TUTUP} labels={TGL} mode="gelap" dari={0.15} sampai={DUR(14) - 0.15} formatNilai={(n) => `${n}`} />
        </Kartu>
      </Sequence>
      {/* blok volume: kalimat 16 */}
      <Sequence from={S(L(15))}>
        <PilLegenda teks="VOLUME (JT LEMBAR)" mode="gelap" warna={p.aksen} style={{ top: 466, left: 90 }} />
        <div style={{ position: "absolute", top: 520, left: 90 }}>
          <GrafikBatang
            judul="SAHAM B — VOLUME HARIAN"
            batang={PIPA_VOL.map((v, i) => ({
              label: TGL[i],
              nilai: v,
              labelNilai: `${v}`,
              tumbuhPada: [0.2, 0.45, 0.7, 0.95, 1.3, 1.75][i],
              nada: i === 4 ? ("aksen" as const) : undefined,
            }))}
            skalaMaks={660}
            mode="gelap"
          />
        </div>
        <Muncul delay={S(2.0)} varian="pop" style={{ position: "absolute", top: 1150, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 40, color: p.aksenTeks, backgroundColor: p.aksen, borderRadius: 999, padding: "10px 32px" }}>
            616 JT LEMBAR DALAM SEHARI
          </span>
        </Muncul>
      </Sequence>
      <Sitiran teks="Data: SMtracker · harga, volume & nilai transaksi IDX · Nov–Des 2026" mode="gelap" style={{ position: "absolute", top: 1300, left: 90 }} />
    </RangkaAdegan>
  );
};

/** Huruf Z melayang untuk penunggang yang tertidur. */
const Zzz: React.FC<{ pada: number }> = ({ pada }) => {
  const frame = useCurrentFrame();
  const p = palet("gelap");
  const t = frame / FPS;
  if (t < pada) return null;
  return (
    <div style={{ position: "absolute", top: 600, left: 726, pointerEvents: "none" }}>
      {[0, 1, 2].map((i) => {
        const fase = (t - pada + i * 0.55) % 1.9;
        const o = fase < 0.2 ? fase / 0.2 : fase > 1.5 ? Math.max(0, (1.9 - fase) / 0.4) : 1;
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: i * 34,
              top: -fase * 30,
              fontFamily: "Baloo, sans-serif",
              fontWeight: 800,
              fontSize: 30 + i * 9,
              color: p.aksen,
              opacity: o * 0.9,
            }}
          >
            Z
          </span>
        );
      })}
    </div>
  );
};

/** Adegan 5 — tape B (kalimat 17–20), mode gelap. */
const Adegan5: React.FC = () => {
  const mulai = K[16];
  const L = (i: number) => K[i] - mulai;
  const p = palet("gelap");
  return (
    <RangkaAdegan bg={19}>
      {/* balon pertanyaan kedua (kalimat 17) */}
      <Sequence from={0} durationInFrames={S(L(17))}>
        <BalonUcapan pose="detektif" teks="Siapa yang menjual di tengah keramaian itu?" mode="gelap" top={560} lebarMaskot={190} />
        <Muncul delay={S(L(16) + 1.2)} varian="pop" style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 40, color: p.neg, backgroundColor: p.lapis2, border: `3px solid ${p.neg}`, borderRadius: 999, padding: "10px 32px" }}>
            HARI LEDAKAN: KERUMUNAN MEMBELI
          </span>
        </Muncul>
      </Sequence>
      {/* papan tape B + bukti (kalimat 18–19) */}
      <Sequence from={S(L(17))} durationInFrames={S(L(19) - L(17))}>
        <PapanJejakTape
          periode="SAHAM B · 27 NOV–4 DES 2026"
          sinyal={[
            { tgl: "27/11", teks: "DISTRIBUSI KUAT", jenis: "neg" },
            { tgl: "30/11", teks: "DISTRIBUSI KUAT", jenis: "neg" },
            { tgl: "1/12", teks: "NETRAL", jenis: "net" },
            { tgl: "2/12", teks: "DISTRIBUSI", jenis: "neg" },
            { tgl: "3/12", teks: "NETRAL", jenis: "net" },
            { tgl: "4/12", teks: "DISTRIBUSI KUAT", jenis: "neg" },
          ]}
          sinyalPada={[0.3, 0.85, 1.4, 1.95, 2.5, 3.05]}
          indeksSorot={5}
          sumber="Data: SMtracker · sinyal tape & aliran broker IDX · 27 Nov–4 Des 2026"
        />
        <Sequence from={S(L(18) - L(17))}>
          <div style={{ position: "absolute", top: 985, left: 90 }}>
            <KartuBuktiTape judul="TOTAL LEPAS BERSIH · 5 BROKER TERBESAR · 6 SESI" nada="neg">
              <PenghitungAngka to={-845} mulai={0.35} durasi={1.7} format={(n) => `−Rp${Math.round(Math.abs(n))} JT`} size={66} color={p.neg} />
            </KartuBuktiTape>
          </div>
        </Sequence>
      </Sequence>
      {/* bukti asing (kalimat 20): kartu menutup posisi bukti sebelumnya */}
      <Sequence from={S(L(19))}>
        <PapanJejakTape
          periode="SAHAM B · 27 NOV–4 DES 2026"
          sinyal={[
            { tgl: "27/11", teks: "DISTRIBUSI KUAT", jenis: "neg" },
            { tgl: "30/11", teks: "DISTRIBUSI KUAT", jenis: "neg" },
            { tgl: "1/12", teks: "NETRAL", jenis: "net" },
            { tgl: "2/12", teks: "DISTRIBUSI", jenis: "neg" },
            { tgl: "3/12", teks: "NETRAL", jenis: "net" },
            { tgl: "4/12", teks: "DISTRIBUSI KUAT", jenis: "neg" },
          ]}
          sinyalPada={[0.02, 0.02, 0.02, 0.02, 0.02, 0.02]}
          indeksSorot={5}
          sumber="Data: SMtracker · sinyal tape & aliran broker IDX · 27 Nov–4 Des 2026"
        />
        <Muncul delay={S(0.15)} varian="naik" style={{ position: "absolute", top: 985, left: 90 }}>
          <Kartu mode="gelap" style={{ width: 900, height: 186, padding: "26px 36px" }}>
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 27, color: p.sub, letterSpacing: 0.6 }}>
              INVESTOR ASING · HARI LEDAKAN 3 DES
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 10 }}>
              <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 64, color: p.neg, lineHeight: 1 }}>
                −46,6 JT LEMBAR
              </span>
              <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 36, color: p.neg }}>JUAL BERSIH ↓</span>
            </div>
          </Kartu>
        </Muncul>
        <Stempel text="B: PEMAIN BESAR KELUAR" gaya="penuh" warna={p.neg} at={1.3} rotate={-5} style={{ position: "absolute", top: 1200, left: 470 }} />
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 6 — kalimat kunci + rantai sebab-akibat (kalimat 21–22). */
const Adegan6: React.FC = () => {
  const mulai = K[20];
  const L = (i: number) => K[i] - mulai;
  const p = palet("terang");
  return (
    <RangkaAdegan bg={2}>
      {/* kalimat kunci: HARGA NAIK ≠ PEMAIN BESAR MASUK */}
      <Sequence from={0} durationInFrames={S(L(21))}>
        <Stempel text="TIDAK SELALU" gaya="penuh" warna={p.aksen} at={0.35} rotate={-5} style={{ position: "absolute", top: 520, left: 372 }} />
        <div style={{ position: "absolute", top: 650, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Muncul delay={S(0.15)} varian="pop">
            <div style={{ minWidth: 620, textAlign: "center", borderRadius: 999, padding: "24px 36px", backgroundColor: p.aksenWadah, color: p.aksenWadahTeks, fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 45 }}>
              HARGA NAIK
            </div>
          </Muncul>
          <Muncul delay={S(0.55)} varian="pop">
            <div style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 46, color: p.sub, margin: "7px 0", lineHeight: 1 }}>↓</div>
          </Muncul>
          <div style={{ position: "relative" }}>
            <Muncul delay={S(0.85)} varian="pop">
              <div style={{ width: 640, textAlign: "center", borderRadius: 999, padding: "24px 36px", backgroundColor: "#FFFFFF", border: `4px solid ${p.pos}`, color: p.teks, fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 45 }}>
                PEMAIN BESAR MASUK
              </div>
            </Muncul>
            <SilangBesar pada={1.55} style={{ left: 0, top: 2 }} />
          </div>
        </div>
      </Sequence>
      {/* rantai sebab-akibat penuh (kalimat 22) */}
      <Sequence from={S(L(21))}>
        <div style={{ position: "absolute", top: 590, left: 0, right: 0 }}>
          <RantaiPil
            items={[
              { teks: "PEMAIN BESAR JUAL", nada: "neg" },
              { teks: "KERUMUNAN MENAMPUNG", nada: "wadah" },
              { teks: "HARGA NAIK SESAAT", nada: "aksen" },
            ]}
            mulaiPada={0.25}
            jedaAntar={0.9}
          />
        </div>
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 7 — buka kartu + pelajaran (kalimat 23–26). */
const Adegan7: React.FC = () => {
  const mulai = K[22];
  const L = (i: number) => K[i] - mulai;
  return (
    <RangkaAdegan bg={8}>
      <KartuMisteri
        huruf="A"
        persen="+15,8%"
        tinggi={430}
        delay={0.15}
        flipPada={L(23) + 0.25}
        ungkap={{ ticker: "SUPA", nama: "PT Super Bank Indonesia Tbk", lencana: "AKUMULASI", lencanaWarna: "pos" }}
        style={{ position: "absolute", top: 520, left: 90 }}
      />
      <KartuMisteri
        huruf="B"
        persen="+19,5%"
        tinggi={430}
        delay={0.35}
        flipPada={L(24) + 0.25}
        ungkap={{ ticker: "PIPA", nama: "PT Oxala Energy International Tbk", lencana: "DISTRIBUSI", lencanaWarna: "neg" }}
        style={{ position: "absolute", top: 520, left: 560 }}
      />
      <Sequence from={S(L(25))}>
        <div style={{ position: "absolute", top: 1010, left: 90 }}>
          <DaftarPeriksa
            judul="PELAJARAN"
            items={[
              { teks: "Menilai saham dari harganya saja", status: "tidak" },
              { teks: "Lihat siapa membeli, siapa melepas", status: "ya" },
            ]}
            mulaiPada={0.3}
            jedaAntar={1.1}
          />
        </div>
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 8 — CTA (kalimat 27). */
const Adegan8: React.FC = () => {
  const kata = props.sentences[26].words;
  const tFollow = (kata.find((w) => w.text.toLowerCase().startsWith("follow"))?.start ?? K[26]) - K[26];
  const tBagikan = (kata.find((w) => w.text.toLowerCase().startsWith("bagikan"))?.start ?? K[26] + 1.5) - K[26];
  return (
    <RangkaAdegan bg={5}>
      <PenutupCTA mode="terang" tekanFollowPada={tFollow} tekanBagikanPada={tBagikan} />
    </RangkaAdegan>
  );
};

/* ---------------- komposisi utama ---------------- */

export const ContohF1: React.FC = () => {
  useFontsReady(["800 47px Baloo", "700 30px Jakarta", "800 30px Jakarta", "400 92px 'Archivo Black'"]);
  const adegan: { dari: number; isi: React.ReactNode }[] = [
    { dari: 0, isi: <Adegan1 /> },
    { dari: K[4], isi: <Adegan2 /> },
    { dari: K[8], isi: <Adegan3 /> },
    { dari: K[12], isi: <Adegan4 /> },
    { dari: K[16], isi: <Adegan5 /> },
    { dari: K[20], isi: <Adegan6 /> },
    { dari: K[22], isi: <Adegan7 /> },
    { dari: K[26], isi: <Adegan8 /> },
  ];
  const batas = [K[4], K[8], K[16], K[20], K[22], K[26]];
  const sfx: React.ReactNode[] = [];
  // sting: bunyi per huruf
  "WEALTHNEST".split("").forEach((_, i) => {
    sfx.push(<SfxKu key={`st${i}`} nama="klik" pada={0.05 + i * 0.07} volume={0.4} />);
  });
  sfx.push(<SfxKu key="std" nama="ding" pada={0.78} volume={0.35} />);
  // adegan 1
  sfx.push(<SfxKu key="a1a" nama="pop" pada={K[0] + 0.15} />);
  sfx.push(<SfxKu key="a1b" nama="pop" pada={K[0] + 0.45} />);
  sfx.push(<SfxKu key="a1c" nama="klik" pada={K[0] + 1.0} />);
  sfx.push(<SfxKu key="a1d" nama="whoosh" pada={K[1] + 0.25} volume={0.5} />);
  sfx.push(<SfxKu key="a1e" nama="pop" pada={K[2] + 0.1} />);
  sfx.push(<SfxKu key="a1f" nama="pop" pada={K[2] + 0.3} />);
  sfx.push(<SfxKu key="a1g" nama="pop" pada={K[2] + 0.9} />);
  sfx.push(<SfxKu key="a1h" nama="ding" pada={K[3] + 0.25} volume={0.4} />);
  // adegan 2
  sfx.push(<SfxKu key="a2a" nama="naik" pada={K[4] + 0.2} volume={0.5} />);
  sfx.push(<SfxKu key="a2b" nama="pop" pada={K[5] + 0.2} />);
  sfx.push(<SfxKu key="a2c" nama="pop" pada={K[5] + 1.15} />);
  sfx.push(<SfxKu key="a2d" nama="pop" pada={K[6] + 1.1} volume={0.6} />);
  sfx.push(<SfxKu key="a2e" nama="pop" pada={K[7] + 0.35} />);
  // adegan 3
  [0.3, 1.1, 1.9].forEach((x, i) => sfx.push(<SfxKu key={`a3a${i}`} nama="klik" pada={K[9] + x} volume={0.5} />));
  [0.3, 1.0, 1.7].forEach((x, i) => sfx.push(<SfxKu key={`a3b${i}`} nama="klik" pada={K[10] + x} volume={0.5} />));
  sfx.push(<SfxKu key="a3c" nama="tik-koin" pada={K[11] + 0.35} volume={0.5} />);
  sfx.push(<SfxKu key="a3d" nama="ding" pada={K[11] + 2.05} volume={0.5} />);
  sfx.push(<SfxKu key="a3e" nama="pop" pada={K[11] + 2.2} />);
  // adegan 4
  sfx.push(<SfxKu key="a4a" nama="pop" pada={K[13] + 0.3} volume={0.6} />);
  sfx.push(<SfxKu key="a4b" nama="naik" pada={K[14] + 0.15} volume={0.5} />);
  sfx.push(<SfxKu key="a4c" nama="naik" pada={K[15] + 1.3} volume={0.6} />);
  sfx.push(<SfxKu key="a4d" nama="ding" pada={K[15] + 2.0} volume={0.5} />);
  // adegan 5
  sfx.push(<SfxKu key="a5a" nama="pop" pada={K[16] + 0.1} />);
  sfx.push(<SfxKu key="a5b" nama="pop" pada={K[16] + 1.2} volume={0.6} />);
  [0.3, 0.85, 1.4, 1.95, 2.5, 3.05].forEach((x, i) => sfx.push(<SfxKu key={`a5c${i}`} nama="klik" pada={K[17] + x} volume={0.5} />));
  sfx.push(<SfxKu key="a5d" nama="tik-koin" pada={K[18] + 0.35} volume={0.5} />);
  sfx.push(<SfxKu key="a5e" nama="ding" pada={K[18] + 2.05} volume={0.5} />);
  sfx.push(<SfxKu key="a5f" nama="pop" pada={K[19] + 0.15} />);
  sfx.push(<SfxKu key="a5g" nama="pop" pada={K[19] + 1.3} />);
  // adegan 6
  sfx.push(<SfxKu key="a6a" nama="pop" pada={K[20] + 0.35} />);
  sfx.push(<SfxKu key="a6b" nama="turun" pada={K[20] + 1.55} volume={0.5} />);
  [0.25, 1.15, 2.05].forEach((x, i) => sfx.push(<SfxKu key={`a6c${i}`} nama="pop" pada={K[21] + x} />));
  // adegan 7 + CTA
  sfx.push(<SfxKu key="a7a" nama="whoosh" pada={K[23] + 0.25} volume={0.5} />);
  sfx.push(<SfxKu key="a7b" nama="ding" pada={K[23] + 0.8} volume={0.45} />);
  sfx.push(<SfxKu key="a7c" nama="whoosh" pada={K[24] + 0.25} volume={0.5} />);
  sfx.push(<SfxKu key="a7d" nama="ding" pada={K[24] + 0.8} volume={0.45} />);
  sfx.push(<SfxKu key="a7e" nama="pop" pada={K[25] + 0.3} />);
  sfx.push(<SfxKu key="a7f" nama="pop" pada={K[25] + 1.4} />);
  const kata27 = props.sentences[26].words;
  const tF = kata27.find((w) => w.text.toLowerCase().startsWith("follow"))?.start ?? K[26] + 1;
  const tB = kata27.find((w) => w.text.toLowerCase().startsWith("bagikan"))?.start ?? K[26] + 2;
  sfx.push(<SfxKu key="cta1" nama="klik" pada={tF} />);
  sfx.push(<SfxKu key="cta2" nama="lonceng" pada={tB} volume={0.6} />);

  return (
    <AbsoluteFill>
      <FontStyles />
      {/* latar pra-sting: bg adegan 1 tampil sejak frame 0 di bawah sting */}
      <Sequence from={0} durationInFrames={S(K[0])}>
        <RangkaAdegan bg={4}>
          <></>
        </RangkaAdegan>
      </Sequence>
      {adegan.map((a, i) => (
        <Sequence key={i} from={S(i === 0 ? K[0] : a.dari)} durationInFrames={i === 0 ? S(K[4] - K[0]) : undefined}>
          {a.isi}
        </Sequence>
      ))}
      {/* transisi potong di batas adegan (iris menggantikan potong di K[12]) */}
      {batas.map((b, i) => (
        <Sequence key={i} from={S(b) - 9} durationInFrames={19}>
          <TutupPotong kind={i === 1 ? "gelap" : i === 3 ? "bulu" : i === 0 ? "papan" : "aksen"} />
        </Sequence>
      ))}
      <IrisTransisi mulaiAbs={K[12]} />
      <Sequence from={0} durationInFrames={S(1.4)}>
        <Sting />
      </Sequence>
      <Sequence from={S(1.0)}>
        <Audio src={staticFile("narasi-contoh-f1.wav")} />
      </Sequence>
      <Audio
        src={staticFile("sfx/musik-latar.wav")}
        loop
        volume={(f) => (f < S(1.2) ? interpolate(f, [0, S(1.2)], [0, 0.15], { extrapolateRight: "clamp" }) : f >= S(K[26]) ? 0.12 : 0.15)}
      />
      {sfx}
      <CaptionPotongan words={props.words} sentences={props.sentences} rentangGelap={GELAP} ctaMulai={K[26]} />
      <BrandingAtas rentangGelap={GELAP} />
      <BatangProgres selesaiPada={K[26]} rentangGelap={GELAP} />
    </AbsoluteFill>
  );
};
