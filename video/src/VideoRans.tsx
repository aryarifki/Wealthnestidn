import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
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
  LatarAdegan,
  Sfx,
  Sitiran,
  Stempel,
  GrafikBatang,
  PapanJejakTape,
  KartuBuktiTape,
  DaftarPeriksa,
  PenutupCTA,
  TutupPotong,
} from "./kit";
import props from "./propsRans3.json";

/**
 * VIDEO #9 (kandidat, MENUNGGU audit Adryan) — Format 1 Jejak Tape: RANS.
 * REVISI v2 (audit Adryan 2026-12-07): sting pembuka huruf-berurutan
 * DIHAPUS (perangkat #13-6 dicabut dari aturan; pembuka langsung ke kartu
 * kail RANS, seluruh garis waktu bergeser −1,0 dtk, props propsRans2.json
 * tanpa offset sting) dan redaksi CTA penutup menjadi "ikuti akun ini"
 * (segmen VO kalimat 22 dirender ulang terukur timbre + disambung ke
 * narasi-rans-v2.wav; teks layar CTA diselaraskan "akun ini").
 * REVISI v4 (audit Adryan 2026-12-07 11:48 + 11:50): kalimat pembuka
 * ditulis ulang total — kalimat 1 kini HOOK (klaim +34,9% sehari tanpa
 * kabar yang menjelaskannya) yang SEKALIGUS memperkenalkan RANS
 * (perusahaan media & hiburan milik Raffi Ahmad & Nagita Slavina);
 * kalimat 2 kontras tidur 83-86; naskah menjadi 23 kalimat. Segmen VO
 * pembuka dirender ulang terukur timbre (kandidat 4, jarak 0,160) dan
 * disambung ke trek v2 -> narasi-rans-v3.wav; kalimat 3-23 identik.
 * REVISI v3 (audit Adryan 2026-12-07): jeda latar kosong ±0,8 dtk di kepala
 * video (LEAD_MASUK) — hanya latar adegan 1, tanpa teks/elemen/sting;
 * seluruh garis waktu materi bergeser +0,8 dtk, isi tidak berubah.
 * Standar BARU terkunci penuh: prinsip bisu-dulu + perangkat Aturan Produksi
 * #13 yang melayani cerita ini (sitiran persisten + pil legenda,
 * penunggang ujung garis, balon bicara maskot, iris + objek persisten, pil
 * rantai sebab-akibat dengan varian rantai keliru dicoret). Tanpa misteri A/B
 * (cerita satu saham; tidak dipaksakan).
 * Data SMtracker diverifikasi ulang ke basis data deb-arya 2026-12-07:
 * penutupan 26/11–4/12, tape, broker CP, asing, aksi korporasi (nihil).
 * Pengucapan TAPE = "TEP" (koreksi Adryan 2026-12-07) pada varian TTS.
 */

/** Jeda latar kosong pembuka ±0,8 dtk (audit Adryan 2026-12-07, v3): hanya
 * latar adegan pertama (dasar terminal + bg abstrak), tanpa teks, tanpa
 * elemen isi, tanpa sting; seluruh garis waktu materi (visual + VO +
 * caption + SFX) bergeser sebesar ini. */
export const LEAD_MASUK = S(0.8);
export const RANS_FRAMES = 3562 + LEAD_MASUK;

const K = props.sentences.map((s) => s.start);
const E = props.sentences.map((s) => s.end);
const DUR = (i: number) => E[i] - K[i];

const GELAP = { dari: K[7], sampai: K[18] };

const TGL_ALL = ["26/11", "27/11", "30/11", "1/12", "2/12"];
const TUTUP_SLEEP = [83, 83, 84, 86];
const LBL_SLEEP = ["26/11", "27/11", "30/11", "1/12"];
const TUTUP_SPIKE = [83, 83, 84, 86, 116];
const VOL_JT = [12.8, 12.1, 15.8, 440.8];
const LBL_VOL = ["27/11", "30/11", "1/12", "2/12"];

const SINYAL_RANS = [
  { tgl: "27/11", teks: "DISTRIBUSI KUAT", jenis: "neg" as const },
  { tgl: "30/11", teks: "AKUMULASI KUAT", jenis: "pos" as const },
  { tgl: "1/12", teks: "AKUMULASI KUAT", jenis: "pos" as const },
  { tgl: "2/12", teks: "AKUMULASI KUAT", jenis: "pos" as const },
  { tgl: "3/12", teks: "DISTRIBUSI KUAT", jenis: "neg" as const },
  { tgl: "4/12", teks: "NETRAL", jenis: "net" as const },
];
const SUMBER_TAPE = "Data: SMtracker · sinyal tape & aliran broker IDX · 26 Nov–4 Des 2026";

const SfxKu: React.FC<{ nama: string; pada: number; volume?: number }> = ({ nama, pada, volume }) => (
  <Sfx at={pada} src={`sfx/${nama}.wav`} volume={volume} />
);

/* ---------------- komponen lokal (pola ContohF1/KIT 6d) ---------------- */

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

/** Balon ucapan maskot (perangkat #13-1): teks balon memikul beat-nya. */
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

/** Grafik garis menggambar diri + penunggang detektif di ujung garis (#13-2). */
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

/** Huruf Z melayang untuk penunggang yang tertidur di garis datar. */
const Zzz: React.FC<{ pada: number; mode?: Mode }> = ({ pada, mode = "terang" }) => {
  const frame = useCurrentFrame();
  const p = palet(mode);
  const t = frame / FPS;
  if (t < pada) return null;
  return (
    <div style={{ position: "absolute", top: 596, left: 700, pointerEvents: "none" }}>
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

/** Iris lingkaran + lencana kaca pembesar menyeberang (perangkat #13-3). */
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

const IrisIsi: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame / FPS;
  const r =
    f < 0.5
      ? interpolate(f, [0, 0.5], [1750, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : interpolate(f, [0.5, 1], [0, 1750], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <mask id="iris-rans">
            <rect x={0} y={0} width={1080} height={1920} fill="white" />
            <circle cx={540} cy={880} r={Math.max(0, r)} fill="black" />
          </mask>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="#141210" mask="url(#iris-rans)" />
      </svg>
    </AbsoluteFill>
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

const IrisTransisi: React.FC<{ mulaiAbs: number }> = ({ mulaiAbs }) => (
  <Sequence from={S(mulaiAbs - 0.5)} durationInFrames={S(1.0)}>
    <IrisIsi />
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <LencanaMenyeberang />
    </AbsoluteFill>
  </Sequence>
);

/** Rantai sebab-akibat pil vertikal (perangkat #13-7). */
const RantaiPil: React.FC<{
  items: { teks: string; nada: "neg" | "wadah" | "aksen" | "pos" }[];
  mode?: Mode;
  mulaiPada?: number;
  jedaAntar?: number;
}> = ({ items, mode = "terang", mulaiPada = 0.25, jedaAntar = 0.85 }) => {
  const p = palet(mode);
  const gaya = (nada: "neg" | "wadah" | "aksen" | "pos"): React.CSSProperties =>
    nada === "neg"
      ? { backgroundColor: p.neg, color: "#FFFFFF" }
      : nada === "wadah"
        ? { backgroundColor: p.aksenWadah, color: p.aksenWadahTeks }
        : nada === "pos"
          ? { backgroundColor: p.pos, color: "#FFFFFF" }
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

/** Busur intraday 3 Des: buka 128 → puncak 130 → tutup 108 (kalimat 12). */
const BusurIntraday: React.FC<{ dari: number; sampai: number }> = ({ dari, sampai }) => {
  const frame = useCurrentFrame();
  const p = palet("gelap");
  const W = 820;
  const H = 300;
  const pts = [
    { x: 70, v: 128, label: "BUKA 128" },
    { x: 330, v: 130, label: "PUNCAK 130" },
    { x: 560, v: 116, label: "" },
    { x: 760, v: 108, label: "TUTUP 108" },
  ];
  const Y = (v: number) => 40 + (1 - (v - 100) / 35) * (H - 90);
  const path = pts.map((q, i) => `${i === 0 ? "M" : "L"}${q.x},${Y(q.v).toFixed(1)}`).join(" ");
  const t = Math.min(1, Math.max(0, (frame / FPS - dari) / Math.max(0.1, sampai - dari)));
  return (
    <div style={{ position: "relative", width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <path d={path} fill="none" stroke={p.neg} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray={1000} strokeDashoffset={1000 * (1 - t)} />
        {pts.map((q, i) => {
          const muncul = t >= i / (pts.length - 1) - 0.001 && q.label;
          return (
            <g key={i} opacity={muncul ? 1 : 0}>
              <circle cx={q.x} cy={Y(q.v)} r={8} fill={p.neg} stroke={p.lapis1} strokeWidth={3} />
              <text x={q.x} y={Y(q.v) - 20} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={27} fill={p.teks}>
                {q.label}
              </text>
            </g>
          );
        })}
        <text x={760} y={H - 10} textAnchor="middle" fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize={22} fill={p.sub}>
          3 DES 2026
        </text>
      </svg>
    </div>
  );
};

/** Satu kode broker pecah menjadi banyak nasabah (kalimat 15–16). */
const SiluetNasabah: React.FC<{ mulaiPecah: number }> = ({ mulaiPecah }) => {
  const p = palet("gelap");
  const orang = (key: number, x: number, y: number, s: number, delay: number) => (
    <Muncul key={key} delay={S(delay)} varian="pop" style={{ position: "absolute", left: x, top: y }}>
      <svg width={86 * s} height={104 * s} viewBox="0 0 86 104">
        <circle cx={43} cy={30} r={24} fill={p.sub} />
        <path d="M8 104 C8 66 78 66 78 104 Z" fill={p.sub} />
      </svg>
    </Muncul>
  );
  return (
    <div style={{ position: "absolute", top: 560, left: 90, width: 900, height: 560 }}>
      <Muncul delay={S(0.2)} varian="pop" style={{ position: "absolute", left: 330, top: 130 }}>
        <div
          style={{
            width: 240,
            textAlign: "center",
            backgroundColor: p.aksen,
            color: p.aksenTeks,
            borderRadius: 24,
            padding: "26px 0",
            fontFamily: "Baloo, sans-serif",
            fontWeight: 800,
            fontSize: 92,
            lineHeight: 1,
            boxShadow: "0 14px 34px rgba(0,0,0,0.45)",
          }}
        >
          CP
        </div>
      </Muncul>
      {orang(1, 60, 40, 1, mulaiPecah)}
      {orang(2, 770, 30, 0.9, mulaiPecah + 0.25)}
      {orang(3, 130, 330, 0.95, mulaiPecah + 0.5)}
      {orang(4, 700, 320, 1.05, mulaiPecah + 0.75)}
      {orang(5, 410, 400, 0.85, mulaiPecah + 1.0)}
      {orang(6, 250, 180, 0.7, mulaiPecah + 1.25)}
      {orang(7, 590, 170, 0.75, mulaiPecah + 1.5)}
      <Muncul delay={S(mulaiPecah + 1.7)} varian="pop" style={{ position: "absolute", top: 500, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 40, color: p.teks, backgroundColor: p.lapis2, border: `3px solid ${p.garis}`, borderRadius: 999, padding: "10px 32px" }}>
          BANYAK NASABAH BERBEDA
        </span>
      </Muncul>
    </div>
  );
};

/* ---------------- adegan ---------------- */

/** Adegan 1 — kail (kalimat 1–3), terang. */
const Adegan1: React.FC = () => {
  const mulai = K[0];
  const L = (i: number) => K[i] - mulai;
  const p = palet("terang");
  return (
    <RangkaAdegan bg={4}>
      <Kartu mode="terang" style={{ position: "absolute", top: 500, left: 90, width: 900, height: 430, padding: "36px 44px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 120, color: p.teks, lineHeight: 1 }}>
              RANS
            </div>
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 700, fontSize: 26, color: p.sub, marginTop: 10, maxWidth: 430, lineHeight: 1.3 }}>
              PT RANS ENTERTAINMEN INDONESIA TBK
            </div>
          </div>
          <Muncul delay={S(L(0) + 4.9)} varian="pop" style={{ textAlign: "right" }}>
            <PenghitungAngka to={34.9} mulai={L(0) + 5.2} durasi={2.4} format={(n) => `+${n.toFixed(1).replace(".", ",")}%`} size={104} color={p.pos} />
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 25, color: p.sub, letterSpacing: 1, marginTop: 4 }}>
              DALAM SEHARI · 2 DES
            </div>
          </Muncul>
        </div>
        <svg width={812} height={150} viewBox="0 0 812 150" style={{ marginTop: 26 }}>
          <path d="M10 108 L190 104 L370 96 L520 92 L700 18" fill="none" stroke={p.pos} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={700} cy={18} r={10} fill={p.pos} stroke="#FFFFFF" strokeWidth={3} />
          <text x={30} y={142} fontFamily="Jakarta, sans-serif" fontWeight={700} fontSize={23} fill={p.sub}>
            TIDUR 83–86
          </text>
          <text x={640} y={64} fontFamily="Jakarta, sans-serif" fontWeight={800} fontSize={27} fill={p.teks}>
            116
          </text>
        </svg>
      </Kartu>
      <Sequence from={0} durationInFrames={S(L(2))}>
        <Muncul delay={S(0.5)} varian="pop" style={{ position: "absolute", top: 962, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 40, color: p.aksenTeks, backgroundColor: p.aksen, borderRadius: 999, padding: "10px 34px" }}>
            PERUSAHAAN MEDIA &amp; HIBURAN
          </span>
        </Muncul>
        <Muncul delay={S(2.3)} varian="pop" style={{ position: "absolute", top: 1052, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 40, color: p.aksenWadahTeks, backgroundColor: p.aksenWadah, borderRadius: 999, padding: "10px 34px" }}>
            MILIK RAFFI AHMAD &amp; NAGITA SLAVINA
          </span>
        </Muncul>
      </Sequence>
      <Sequence from={S(L(2))} durationInFrames={S(L(3) - L(2))}>
        <Stempel text="TIDAK ADA AKSI KORPORASI" gaya="garis" warna={p.aksen} at={0.3} rotate={-6} style={{ position: "absolute", top: 990, left: 190 }} />
      </Sequence>
      <Sequence from={S(L(2))} durationInFrames={S(L(3) - L(2))}>
        <Sitiran teks="Data: SMtracker · harga penutupan IDX · 26 Nov–4 Des 2026" mode="terang" style={{ position: "absolute", top: 1300, left: 90 }} />
      </Sequence>
      <Sequence from={S(L(3))}>
        <BalonUcapan pose="bingung" teks="Kalau volume meledak, berarti pemain besar sedang masuk, kan?" top={1080} lebarMaskot={175} />
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 2 — tidur lalu meledak (kalimat 4–6), terang. */
const Adegan2: React.FC = () => {
  const mulai = K[4];
  const L = (i: number) => K[i] - mulai;
  const p = palet("terang");
  return (
    <RangkaAdegan bg={6}>
      {/* blok tidur: kalimat 4–5 */}
      <Sequence from={0} durationInFrames={S(L(6))}>
        <PilLegenda teks="HARGA PENUTUPAN (Rp)" warna={p.pos} style={{ top: 466, left: 90 }} />
        <Kartu mode="terang" style={{ position: "absolute", top: 520, left: 90, width: 900, height: 452, padding: "26px 40px" }}>
          <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 30, color: p.teks }}>
            RANS — EMPAT PENUTUPAN TIDUR
          </div>
          <GrafikPenunggang data={TUTUP_SLEEP} labels={LBL_SLEEP} dari={L(4) + 0.2} sampai={L(5) + DUR(5) - 0.2} />
        </Kartu>
        <Zzz pada={L(4) + 1.4} />
        <Muncul delay={S(L(5) + 0.3)} varian="pop" style={{ position: "absolute", top: 1030, left: 90 }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 38, color: p.aksenWadahTeks, backgroundColor: p.aksenWadah, borderRadius: 999, padding: "9px 30px" }}>
            VOLUME 12–16 JT LEMBAR / HARI
          </span>
        </Muncul>
        <Muncul delay={S(L(5) + 1.1)} varian="pop" style={{ position: "absolute", top: 1118, left: 90 }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 38, color: p.aksenWadahTeks, backgroundColor: p.aksenWadah, borderRadius: 999, padding: "9px 30px" }}>
            NILAI ±Rp1 M / HARI
          </span>
        </Muncul>
      </Sequence>
      {/* blok ledakan: kalimat 6 */}
      <Sequence from={S(L(6))}>
        <Sequence from={0} durationInFrames={S(3.3)}>
          <PilLegenda teks="HARGA PENUTUPAN (Rp)" warna={p.pos} style={{ top: 466, left: 90 }} />
          <Kartu mode="terang" style={{ position: "absolute", top: 520, left: 90, width: 900, height: 452, padding: "26px 40px" }}>
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 30, color: p.teks }}>
              RANS — 2 DESEMBER MELEDAK
            </div>
            <GrafikPenunggang data={TUTUP_SPIKE} labels={TGL_ALL} dari={0.15} sampai={2.9} />
          </Kartu>
        </Sequence>
        <Sequence from={S(3.3)}>
          <PilLegenda teks="VOLUME (JT LEMBAR)" warna={p.aksen} style={{ top: 466, left: 380 }} />
          <div style={{ position: "absolute", top: 520, left: 90 }}>
            <GrafikBatang
              judul="RANS — VOLUME HARIAN"
              batang={VOL_JT.map((v, i) => ({
                label: LBL_VOL[i],
                nilai: v,
                labelNilai: v.toFixed(1).replace(".", ","),
                tumbuhPada: 0.15 + i * 0.28,
                nada: i === 3 ? ("aksen" as const) : undefined,
              }))}
              skalaMaks={470}
              mode="terang"
            />
          </div>
          <Muncul delay={S(2.2)} varian="pop" style={{ position: "absolute", top: 1150, left: 0, right: 0, textAlign: "center" }}>
            <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 44, color: p.aksenTeks, backgroundColor: p.aksen, borderRadius: 999, padding: "10px 34px" }}>
              27,9× LIPAT DARI HARI SEBELUMNYA
            </span>
          </Muncul>
          <Muncul delay={S(3.6)} varian="pop" style={{ position: "absolute", top: 1252, left: 0, right: 0, textAlign: "center" }}>
            <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 34, color: p.teks, backgroundColor: p.lapis2, border: `2px solid ${p.garisRedup}`, borderRadius: 999, padding: "8px 28px" }}>
              FREKUENSI: 926 → 16.814 KALI
            </span>
          </Muncul>
        </Sequence>
      </Sequence>
      <Sitiran teks="Data: SMtracker · harga, volume & nilai transaksi IDX · 26 Nov–4 Des 2026" mode="terang" style={{ position: "absolute", top: 1330, left: 90 }} />
    </RangkaAdegan>
  );
};

/** Adegan 3 — papan Jejak Tape (kalimat 7–10), gelap. */
const Adegan3: React.FC = () => {
  const mulai = K[7];
  const L = (i: number) => K[i] - mulai;
  const p = palet("gelap");
  return (
    <RangkaAdegan bg={14}>
      <Muncul delay={S(0.35)} varian="pop" style={{ position: "absolute", top: 452, right: 60 }}>
        <LencanaKaca size={76} />
      </Muncul>
      <PapanJejakTape
        periode="RANS · 26 NOV–4 DES 2026"
        sinyal={SINYAL_RANS}
        sinyalPada={[L(9) + 0.3, L(8) + 0.3, L(8) + 1.1, L(8) + 1.9, 999, 999]}
        indeksSorot={3}
        sumber={SUMBER_TAPE}
      />
      <Sequence from={S(L(10))}>
        <div style={{ position: "absolute", top: 985, left: 90 }}>
          <KartuBuktiTape judul="BROKER ASING CP · BELI BERSIH · 2 DES 2026" nada="pos">
            <PenghitungAngka to={2.85} mulai={0.35} durasi={1.7} format={(n) => `+Rp${n.toFixed(2).replace(".", ",")} M`} size={66} color={p.pos} />
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 700, fontSize: 24, color: p.sub, marginTop: 6 }}>
              PEMBELI BERSIH TERBESAR DI HARI LEDAKAN
            </div>
          </KartuBuktiTape>
        </div>
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 4 — balik arah (kalimat 11–14), gelap. */
const Adegan4: React.FC = () => {
  const mulai = K[11];
  const L = (i: number) => K[i] - mulai;
  const p = palet("gelap");
  return (
    <RangkaAdegan bg={16}>
      {/* balon detektif: kalimat 11 */}
      <Sequence from={0} durationInFrames={S(L(12))}>
        <BalonUcapan pose="detektif" teks="Tapi siapa yang menjual keesokan harinya?" mode="gelap" top={560} lebarMaskot={190} />
        <Muncul delay={S(L(11) + 1.3)} varian="pop" style={{ position: "absolute", top: 920, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 38, color: p.pos, backgroundColor: p.lapis2, border: `3px solid ${p.pos}`, borderRadius: 999, padding: "9px 30px" }}>
            KEMARIN: CP BELI +Rp2,85 M
          </span>
        </Muncul>
      </Sequence>
      {/* busur intraday: kalimat 12 */}
      <Sequence from={S(L(12))} durationInFrames={S(L(13) - L(12))}>
        <PilLegenda teks="HARGA 3 DES (Rp)" mode="gelap" warna={p.neg} style={{ top: 466, left: 90 }} />
        <Kartu mode="gelap" style={{ position: "absolute", top: 520, left: 90, width: 900, height: 452, padding: "26px 40px" }}>
          <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 30, color: p.teks }}>
            RANS — 3 DES: NAIK DULU, JATUH KEMUDIAN
          </div>
          <BusurIntraday dari={0.15} sampai={DUR(12) - 0.3} />
        </Kartu>
      </Sequence>
      {/* flip CP: kalimat 13 */}
      <Sequence from={S(L(13))} durationInFrames={S(L(14) - L(13))}>
        <Muncul delay={S(0.15)} varian="pop" style={{ position: "absolute", top: 500, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 38, color: p.pos, backgroundColor: p.lapis2, border: `3px solid ${p.pos}`, borderRadius: 999, padding: "9px 30px" }}>
            2 DES — CP PEMBELI TERBESAR +Rp2,85 M
          </span>
        </Muncul>
        <div style={{ position: "absolute", top: 620, left: 90 }}>
          <KartuBuktiTape judul="BROKER ASING CP · JUAL BERSIH · 3 DES 2026" nada="neg">
            <PenghitungAngka to={-2.88} mulai={0.35} durasi={1.7} format={(n) => `−Rp${Math.abs(n).toFixed(2).replace(".", ",")} M`} size={66} color={p.neg} />
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 700, fontSize: 24, color: p.sub, marginTop: 6 }}>
              PENJUAL BERSIH TERBESAR DI HARI BERIKUTNYA
            </div>
          </KartuBuktiTape>
        </div>
        <Stempel text="BROKER YANG SAMA" gaya="penuh" warna={p.aksen} at={2.5} rotate={-5} style={{ position: "absolute", top: 1030, left: 480 }} />
      </Sequence>
      {/* papan + harga jatuh: kalimat 14 */}
      <Sequence from={S(L(14))}>
        <PapanJejakTape
          periode="RANS · 26 NOV–4 DES 2026"
          sinyal={SINYAL_RANS}
          sinyalPada={[0.02, 0.02, 0.02, 0.02, 0.3, 1.1]}
          indeksSorot={4}
          sumber={SUMBER_TAPE}
        />
        <Muncul delay={S(1.6)} varian="naik" style={{ position: "absolute", top: 985, left: 90 }}>
          <Kartu mode="gelap" style={{ width: 900, height: 186, padding: "26px 36px" }}>
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 27, color: p.sub, letterSpacing: 0.6 }}>
              HARGA PENUTUPAN · 4 DES
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 10 }}>
              <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 64, color: p.neg, lineHeight: 1 }}>
                101
              </span>
              <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 36, color: p.neg }}>−12,9% DARI PUNCAK 116 ↓</span>
            </div>
          </Kartu>
        </Muncul>
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 5 — kejujuran tape (kalimat 15–17), gelap. */
const Adegan5: React.FC = () => {
  const mulai = K[15];
  const L = (i: number) => K[i] - mulai;
  const p = palet("gelap");
  return (
    <RangkaAdegan bg={19}>
      {/* satu kode ≠ satu orang: kalimat 15–16 */}
      <Sequence from={0} durationInFrames={S(L(17))}>
        <Muncul delay={S(0.15)} varian="pop" style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 46, color: p.teks }}>
            SATU KODE <span style={{ color: p.neg }}>≠</span> SATU ORANG
          </span>
        </Muncul>
        <SiluetNasabah mulaiPecah={L(16) + 0.3} />
        <Stempel text="TAPE ≠ BUKTI NIAT" gaya="penuh" warna={p.aksen} at={L(16) + 3.4} rotate={-5} style={{ position: "absolute", top: 1150, left: 470 }} />
      </Sequence>
      {/* dua lensa asing: kalimat 17 */}
      <Sequence from={S(L(17))}>
        <Muncul delay={S(0.15)} varian="naik" style={{ position: "absolute", top: 520, left: 90 }}>
          <Kartu mode="gelap" style={{ width: 900, padding: "30px 38px" }}>
            <div style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 28, color: p.teks, letterSpacing: 0.5 }}>
              ASING KESELURUHAN · JUAL BERSIH
            </div>
            {[
              { tgl: "2 DES", v: 19.4, w: 58 },
              { tgl: "3 DES", v: 33.4, w: 100 },
            ].map((b, i) => (
              <div key={i} style={{ marginTop: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 25, color: p.sub }}>{b.tgl}</span>
                  <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 40, color: p.neg }}>
                    −{b.v.toFixed(1).replace(".", ",")} JT LEMBAR
                  </span>
                </div>
                <Muncul delay={S(0.4 + i * 0.8)} varian="pop">
                  <div style={{ height: 34, borderRadius: 10, backgroundColor: p.neg, width: `${b.w}%`, marginTop: 8 }} />
                </Muncul>
              </div>
            ))}
            <div style={{ marginTop: 28, borderTop: `2px solid ${p.garisRedup}`, paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "Jakarta, sans-serif", fontWeight: 800, fontSize: 24, color: p.sub }}>BANDINGKAN — CP (SATU KODE):</span>
              <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 34, color: p.pos }}>+Rp2,85 M</span>
            </div>
          </Kartu>
        </Muncul>
      </Sequence>
      <Sitiran teks="Data: SMtracker · aliran asing & broker IDX · 26 Nov–4 Des 2026" mode="gelap" style={{ position: "absolute", top: 1300, left: 90 }} />
    </RangkaAdegan>
  );
};

/** Adegan 6 — pelajaran & rantai (kalimat 18–21), terang. */
const Adegan6: React.FC = () => {
  const mulai = K[18];
  const L = (i: number) => K[i] - mulai;
  const p = palet("terang");
  return (
    <RangkaAdegan bg={2}>
      {/* rantai keliru dicoret: kalimat 18 */}
      <Sequence from={0} durationInFrames={S(L(19))}>
        <Stempel text="TIDAK DI SINI" gaya="penuh" warna={p.neg} at={2.35} rotate={-6} style={{ position: "absolute", top: 500, left: 356 }} />
        <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Muncul delay={S(0.2)} varian="pop">
            <div style={{ minWidth: 620, textAlign: "center", borderRadius: 999, padding: "24px 36px", backgroundColor: p.aksenWadah, color: p.aksenWadahTeks, fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 45 }}>
              VOLUME MELEDAK
            </div>
          </Muncul>
          <Muncul delay={S(0.6)} varian="pop">
            <div style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 46, color: p.sub, margin: "7px 0", lineHeight: 1 }}>↓</div>
          </Muncul>
          <div style={{ position: "relative" }}>
            <Muncul delay={S(0.95)} varian="pop">
              <div style={{ width: 640, textAlign: "center", borderRadius: 999, padding: "24px 36px", backgroundColor: "#FFFFFF", border: `4px solid ${p.pos}`, color: p.teks, fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 45 }}>
                AKUMULASI SEHAT
              </div>
            </Muncul>
            <SilangBesar pada={1.7} style={{ left: 0, top: 2 }} />
          </div>
        </div>
      </Sequence>
      {/* rantai benar: kalimat 19 */}
      <Sequence from={S(L(19))} durationInFrames={S(L(20) - L(19))}>
        <div style={{ position: "absolute", top: 590, left: 0, right: 0 }}>
          <RantaiPil
            items={[
              { teks: "VOLUME MELEDAK", nada: "wadah" },
              { teks: "BROKER BESAR MEMBELI", nada: "aksen" },
              { teks: "BROKER YANG SAMA MELEPAS", nada: "neg" },
            ]}
            mulaiPada={0.25}
            jedaAntar={0.95}
          />
        </div>
      </Sequence>
      {/* kalimat quotable: kalimat 20 */}
      <Sequence from={S(L(20))} durationInFrames={S(L(21) - L(20))}>
        <Muncul delay={S(0.2)} varian="pop" style={{ position: "absolute", top: 620, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 58, color: p.teks, lineHeight: 1.25 }}>
            VOLUME MELEDAK
            <br />
            <span style={{ color: p.aksen }}>= ADA KERAMAIAN</span>
          </span>
        </Muncul>
        <Muncul delay={S(1.9)} varian="pop" style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center" }}>
          <span style={{ fontFamily: "Baloo, sans-serif", fontWeight: 800, fontSize: 58, color: p.teks, lineHeight: 1.25 }}>
            JEJAK TAPE
            <br />
            <span style={{ color: p.aksen }}>= SIAPA YANG PERGI</span>
          </span>
        </Muncul>
      </Sequence>
      {/* pelajaran: kalimat 21 */}
      <Sequence from={S(L(21))}>
        <div style={{ position: "absolute", top: 700, left: 90 }}>
          <DaftarPeriksa
            judul="PELAJARAN"
            items={[
              { teks: "Menilai dari setinggi apa harga terbang", status: "tidak" },
              { teks: "Lihat siapa yang masih memegang barangnya", status: "ya" },
            ]}
            mulaiPada={0.4}
            jedaAntar={1.3}
          />
        </div>
      </Sequence>
    </RangkaAdegan>
  );
};

/** Adegan 7 — CTA (kalimat 22). */
const Adegan7: React.FC = () => {
  const kata = props.sentences[22].words;
  const tIkuti = (kata.find((w) => w.text.toLowerCase().startsWith("ikuti"))?.start ?? K[22] + 1.2) - K[22];
  const tSimpan = (kata.find((w) => w.text.toLowerCase().startsWith("simpan"))?.start ?? K[22]) - K[22];
  return (
    <RangkaAdegan bg={5}>
      <PenutupCTA
        mode="terang"
        tekanFollowPada={tIkuti}
        tekanBagikanPada={Math.max(0.1, tSimpan)}
        teksBanner="SUPPORT AKUN INI"
        kalimat="Satu follow dan satu share darimu membuat akun edukasi ini tetap hidup dan gratis."
      />
    </RangkaAdegan>
  );
};

/* ---------------- komposisi utama ---------------- */

export const VideoRans: React.FC = () => {
  useFontsReady(["800 47px Baloo", "700 30px Jakarta", "800 30px Jakarta", "400 92px 'Archivo Black'"]);
  const adegan: { dari: number; isi: React.ReactNode }[] = [
    { dari: 0, isi: <Adegan1 /> },
    { dari: K[4], isi: <Adegan2 /> },
    { dari: K[7], isi: <Adegan3 /> },
    { dari: K[11], isi: <Adegan4 /> },
    { dari: K[15], isi: <Adegan5 /> },
    { dari: K[18], isi: <Adegan6 /> },
    { dari: K[22], isi: <Adegan7 /> },
  ];
  const batas: { t: number; kind: "papan" | "aksen" | "gelap" | "bulu" }[] = [
    { t: K[4], kind: "papan" },
    { t: K[11], kind: "gelap" },
    { t: K[15], kind: "aksen" },
    { t: K[18], kind: "bulu" },
    { t: K[22], kind: "papan" },
  ];
  const sfx: React.ReactNode[] = [];
  // adegan 1
  sfx.push(<SfxKu key="a1a" nama="tik-koin" pada={K[0] + 5.2} volume={0.5} />);
  sfx.push(<SfxKu key="a1b" nama="ding" pada={K[0] + 7.6} volume={0.5} />);
  sfx.push(<SfxKu key="a1c" nama="pop" pada={K[2] + 0.3} />);
  sfx.push(<SfxKu key="a1d" nama="pop" pada={K[3] + 0.1} />);
  // adegan 2
  sfx.push(<SfxKu key="a2a" nama="naik" pada={K[4] + 0.2} volume={0.4} />);
  sfx.push(<SfxKu key="a2b" nama="pop" pada={K[5] + 0.3} />);
  sfx.push(<SfxKu key="a2c" nama="pop" pada={K[5] + 1.1} />);
  sfx.push(<SfxKu key="a2d" nama="naik" pada={K[6] + 0.15} volume={0.5} />);
  sfx.push(<SfxKu key="a2e" nama="naik" pada={K[6] + 3.5} volume={0.5} />);
  sfx.push(<SfxKu key="a2f" nama="ding" pada={K[6] + 5.6} volume={0.5} />);
  sfx.push(<SfxKu key="a2g" nama="pop" pada={K[6] + 6.9} volume={0.6} />);
  // adegan 3
  [0.3, 1.1, 1.9].forEach((x, i) => sfx.push(<SfxKu key={`a3a${i}`} nama="klik" pada={K[8] + x} volume={0.5} />));
  sfx.push(<SfxKu key="a3b" nama="klik" pada={K[9] + 0.3} volume={0.5} />);
  sfx.push(<SfxKu key="a3c" nama="tik-koin" pada={K[10] + 0.35} volume={0.5} />);
  sfx.push(<SfxKu key="a3d" nama="ding" pada={K[10] + 2.05} volume={0.5} />);
  // adegan 4
  sfx.push(<SfxKu key="a4a" nama="pop" pada={K[11] + 0.1} />);
  sfx.push(<SfxKu key="a4b" nama="pop" pada={K[11] + 1.3} volume={0.6} />);
  sfx.push(<SfxKu key="a4c" nama="turun" pada={K[12] + 3.2} volume={0.5} />);
  sfx.push(<SfxKu key="a4d" nama="tik-koin" pada={K[13] + 0.35} volume={0.5} />);
  sfx.push(<SfxKu key="a4e" nama="ding" pada={K[13] + 2.05} volume={0.5} />);
  sfx.push(<SfxKu key="a4f" nama="pop" pada={K[13] + 2.5} />);
  sfx.push(<SfxKu key="a4g" nama="pop" pada={K[14] + 1.6} />);
  // adegan 5
  sfx.push(<SfxKu key="a5a" nama="pop" pada={K[15] + 0.15} />);
  [0.3, 0.8, 1.3, 1.8].forEach((x, i) => sfx.push(<SfxKu key={`a5b${i}`} nama="pop" pada={K[16] + x} volume={0.45} />));
  sfx.push(<SfxKu key="a5c" nama="pop" pada={K[16] + 3.4} />);
  sfx.push(<SfxKu key="a5d" nama="pop" pada={K[17] + 0.4} volume={0.6} />);
  sfx.push(<SfxKu key="a5e" nama="pop" pada={K[17] + 1.2} volume={0.6} />);
  // adegan 6
  sfx.push(<SfxKu key="a6a" nama="pop" pada={K[18] + 0.2} />);
  sfx.push(<SfxKu key="a6b" nama="turun" pada={K[18] + 1.7} volume={0.5} />);
  sfx.push(<SfxKu key="a6c" nama="pop" pada={K[18] + 2.35} />);
  [0.25, 1.2, 2.15].forEach((x, i) => sfx.push(<SfxKu key={`a6d${i}`} nama="pop" pada={K[19] + x} />));
  sfx.push(<SfxKu key="a6e" nama="pop" pada={K[20] + 0.2} />);
  sfx.push(<SfxKu key="a6f" nama="pop" pada={K[20] + 1.9} />);
  sfx.push(<SfxKu key="a6g" nama="pop" pada={K[21] + 0.4} />);
  sfx.push(<SfxKu key="a6h" nama="pop" pada={K[21] + 1.7} />);
  // CTA
  const kata22 = props.sentences[22].words;
  const tI = kata22.find((w) => w.text.toLowerCase().startsWith("ikuti"))?.start ?? K[22] + 1.2;
  const tS = kata22.find((w) => w.text.toLowerCase().startsWith("simpan"))?.start ?? K[22];
  sfx.push(<SfxKu key="cta1" nama="klik" pada={tI} />);
  sfx.push(<SfxKu key="cta2" nama="lonceng" pada={tS + 0.1} volume={0.6} />);

  return (
    <AbsoluteFill>
      <FontStyles />
      {/* Latar jeda pembuka (v3): lapisan latar adegan 1 tampil sendiri selama
          jeda ±0,8 dtk dan menjadi alas celah sebelum kalimat pertama;
          sesudahnya tertutup latar tiap adegan yang memang buram penuh. */}
      <LatarAdegan bg={4} />
      <Sequence from={LEAD_MASUK}>
      {adegan.map((a, i) => (
        <Sequence key={i} from={S(i === 0 ? K[0] : a.dari)} durationInFrames={i === 0 ? S(K[4] - K[0]) : undefined}>
          {a.isi}
        </Sequence>
      ))}
      {batas.map((b, i) => (
        <Sequence key={i} from={S(b.t) - 9} durationInFrames={19}>
          <TutupPotong kind={b.kind} />
        </Sequence>
      ))}
      <IrisTransisi mulaiAbs={K[7]} />
      <Sequence from={0}>
        <Audio src={staticFile("narasi-rans-v3.wav")} />
      </Sequence>
      <Audio
        src={staticFile("sfx/musik-latar.wav")}
        loop
        volume={(f) => (f < S(1.2) ? interpolate(f, [0, S(1.2)], [0, 0.15], { extrapolateRight: "clamp" }) : f >= S(K[22]) ? 0.12 : 0.15)}
      />
      {sfx}
      <CaptionPotongan words={props.words} sentences={props.sentences} rentangGelap={GELAP} ctaMulai={K[22]} />
      <BrandingAtas rentangGelap={GELAP} />
      <BatangProgres selesaiPada={K[22]} rentangGelap={GELAP} />
      </Sequence>
    </AbsoluteFill>
  );
};
