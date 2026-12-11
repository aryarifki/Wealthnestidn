// VideoTakutKehilangan — Format 2 Kinetik GELAP
// "Kita Lebih Takut Kehilangan daripada Ingin Kaya" (judul pernyataan,
// keputusan Adryan 2026-12-11; isi menjawab kenapa).
// VO satu take penuh Orus disetujui + terkunci Adryan 2026-12-11 22:18 WIB.
// Kata tampil dijadwalkan pada onset ASR kata lisan yang diwakilinya
// (frasaTakutKehilangan.json, at = W(wi,k)); metronom DILARANG.
// 82 frasa, 267 kata tampil dari 272 lisan (5 kata angka dieja diwakili
// figur 464 / 13). Latensi median 0 ms, maks 0 ms, telat >150 ms nol.
// Pola penutup visual: callback ke pembuka (timbangan beat 1 kembali
// seimbang), berbeda dari dollar (loop mulus).
// Data: Mani dkk., Science 2013 (464 petani tebu Tamil Nadu, -13 poin IQ).
// Musik final v3: mix audio v2 (ambient_sad_01 publishable + VO terkunci
// + 111 cue SFX) ditempel saat mux; trek di komposisi hanya untuk render.
// Background v2 acak ter-seed per beat, seed konten 20261211 (random.Random,
// choice dari 20 bg-gelap katalog, tanpa pengulangan berurutan):
// B1 kubah-kaca, B2 gelombang-sutra, B3 aurora, B4 tetesan-kaca,
// B5 sungai-cahaya, B6 gelembung-dalam, B7 gelombang-sutra, B8 cincin-halo,
// B9 gelembung-dalam (pustaka gelap tools sendiri build-bg-gelap-tools.py
// sejak 2026-12-12, Flow dilarang untuk background demi kecepatan
// render; urutan nomor beat sama, peredaman katalog wajib).
import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, staticFile } from 'remotion';
import propsData from './propsTakutKehilangan.json';
import frasaData from './frasaTakutKehilangan.json';
import { FontStyles, useFontsReady } from './fonts';
import {
  Baris, BatangProgres, BlokFrasa, BrandingAtas, FPS, Kata, KeluarSerah,
  Sfx, palet, ramp, useT,
} from './kit';
import type { VarianSerah } from './kit';

type Kalimat = { start: number; end: number; words: { w: string; s: number; e: number }[] };
const KAL = (propsData as { sentences: Kalimat[] }).sentences;
export const DURASI_TAKUT = (propsData as { durasi: number }).durasi;

const W = (i: number, k: number) => KAL[k].words[i].s;
const WE = (i: number, k: number) => KAL[k].words[i].e;
const P = palet('gelap');
const SERAH_DUR = 0.7;
const BG_BEAT = [
  'bg-abstrak-v2/bg-gelap-16.jpg',
  'bg-abstrak-v2/bg-gelap-05.jpg',
  'bg-abstrak-v2/bg-gelap-04.jpg',
  'bg-abstrak-v2/bg-gelap-10.jpg',
  'bg-abstrak-v2/bg-gelap-13.jpg',
  'bg-abstrak-v2/bg-gelap-14.jpg',
  'bg-abstrak-v2/bg-gelap-05.jpg',
  'bg-abstrak-v2/bg-gelap-07.jpg',
  'bg-abstrak-v2/bg-gelap-14.jpg',
];

// Beat storyboard: rentang kalimat, posisi ilustrasi berotasi.
const BEATS: { dari: number; sampai: number; posisi: string; keluar: 'naik'|'turun'|'kiri'|'kanan'|'dasar'|'hilang'; tx: number; ty: number }[] = [
  { dari: 0,  sampai: 2,  posisi: 'TENGAH', keluar: 'naik',   tx: 0,   ty: 14 },
  { dari: 3,  sampai: 6,  posisi: 'KANAN',  keluar: 'kiri',   tx: -18, ty: 0 },
  { dari: 7,  sampai: 9,  posisi: 'KIRI',   keluar: 'turun',  tx: 18,  ty: 0 },
  { dari: 10, sampai: 12, posisi: 'BAWAH',  keluar: 'kanan',  tx: 0,   ty: 16 },
  { dari: 13, sampai: 16, posisi: 'ATAS',   keluar: 'dasar',  tx: 0,   ty: -14 },
  { dari: 17, sampai: 20, posisi: 'TENGAH', keluar: 'hilang', tx: 0,   ty: 12 },
  { dari: 21, sampai: 23, posisi: 'KANAN',  keluar: 'naik',   tx: -18, ty: 0 },
  { dari: 24, sampai: 27, posisi: 'KIRI',   keluar: 'kiri',   tx: 18,  ty: 0 },
  { dari: 28, sampai: 30, posisi: 'TENGAH', keluar: 'naik',   tx: 0,   ty: 10 },
];
const leadBeat = (b: number) => (b === 0 ? 0.82 : Math.max(0.02, KAL[BEATS[b].dari].start - 0.35));
const serahBeat = (b: number) => (b + 1 < BEATS.length ? KAL[BEATS[b + 1].dari].start : DURASI_TAKUT + 0.45);
const keluarBeat = (b: number) => {
  const akhir = serahBeat(b) - 0.15;
  const mulai = Math.min(KAL[BEATS[b].sampai].end + 0.03, akhir - 0.3);
  return { pada: mulai, dur: Math.max(0.3, akhir - mulai) };
};

// Opacity scrim per beat dari katalog bg-abstrak-v2 (peredaman standar
// gelap Flow: blur 18px -> scrim #141210 -> vignette radial; blur
// diterapkan offline ke turunan bg-abstrak-v2/ (CSS blur 18px
// layar penuh membuat render ~2,75 dtk/frame, hasil visual setara).
const SCRIM_BEAT = [0.45, 0.40, 0.50, 0.55, 0.60, 0.45, 0.40, 0.40, 0.45];
// Background abstrak v2 per beat, crossfade 0,7 dtk di batas beat.
const LatarBgV2: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: P.bg }}>
      {BG_BEAT.map((bg, b) => {
        const masuk = b === 0 ? 1 : ramp(t, leadBeat(b), SERAH_DUR);
        const keluar = b === BG_BEAT.length - 1 ? 1 : 1 - ramp(t, leadBeat(b + 1), SERAH_DUR);
        const op = Math.min(masuk, keluar);
        if (op <= 0.001) return null;
        return (
          <div key={b} style={{ position: 'absolute', inset: 0, opacity: op }}>
            <Img src={staticFile(bg)}
              style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover',
                transform: 'scale(1.02)' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundColor: '#141210',
              opacity: SCRIM_BEAT[b] }} />
            <div style={{ position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at 50% 46%, transparent 52%, rgba(11,10,8,0.35) 100%)' }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Kamera: React.FC<{
  dari: number; akhir: number; serahPada?: number; tx?: number; ty?: number;
  children: React.ReactNode;
}> = ({ dari, akhir, serahPada, tx = 0, ty = 0, children }) => {
  const t = useT();
  const target = Math.min(1 + 0.011 * Math.max(0, akhir - dari), 1.03);
  const u = Math.min(1, Math.max(0, (t - dari) / Math.max(0.1, akhir - dari)));
  const licin = u * u * (3 - 2 * u);
  let skala = 1 + (target - 1) * licin;
  let gx = tx * licin;
  let gy = ty * licin;
  if (serahPada !== undefined && t > serahPada) {
    const k = Math.min(1, (t - serahPada) / SERAH_DUR);
    const e = k * k * (3 - 2 * k);
    skala = skala + (1 - skala) * e;
    gx = gx * (1 - e);
    gy = gy * (1 - e);
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px) scale(${skala})`, transformOrigin: '50% 46%' }}>
      {children}
    </AbsoluteFill>
  );
};

const Gerbang: React.FC<{ dari: number; children: React.ReactNode }> = ({ dari, children }) => {
  const t = useT();
  const op = 0.3 * ramp(t, dari, 0.25) + 0.7 * ramp(t, dari + 0.25, 0.3);
  return (
    <div style={{ opacity: op, position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {children}
    </div>
  );
};

const Gambar: React.FC<{
  d: string; dari: number; dur: number; warna?: string; lebar?: number; isi?: string;
}> = ({ d, dari, dur, warna, lebar = 7, isi = 'none' }) => {
  const t = useT();
  const p = ramp(t, dari, dur);
  return (
    <path d={d} fill={isi} stroke={warna ?? P.teks} strokeWidth={lebar} strokeLinecap="round"
      strokeLinejoin="round" pathLength={1} strokeDasharray={1}
      strokeDashoffset={1 - p} opacity={p <= 0 ? 0 : 1} />
  );
};

const Lb: React.FC<{
  x: number; y: number; size?: number; warna?: string; anchor?: string; children: React.ReactNode;
}> = ({ x, y, size = 46, warna, anchor = 'middle', children }) => (
  <text x={x} y={y} fontFamily="Jakarta" fontWeight={700} fontSize={size}
    fill={warna ?? P.sub} textAnchor={anchor as 'middle'}>{children}</text>
);

const q4 = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 4);

const HitungTeks: React.FC<{
  x: number; y: number; dari: number; sampai: number; ke: number;
  format: (n: number) => string; size?: number; warna?: string;
}> = ({ x, y, dari, sampai, ke, format, size = 84, warna }) => {
  const t = useT();
  const v = ke * q4(ramp(t, dari, Math.max(0.1, sampai - dari)));
  return (
    <text x={x} y={y} fontFamily="Anton" fontSize={size} fill={warna ?? P.teks}
      textAnchor="middle" opacity={t < dari ? 0 : 1}>{format(v)}</text>
  );
};

const Sitiran: React.FC<{ dari: number; teks: string; top?: number }> = ({ dari, teks, top = 1440 }) => {
  const t = useT();
  return (
    <div style={{
      position: 'absolute', left: 90, top, fontFamily: 'Jakarta', fontWeight: 700,
      fontSize: 30, color: P.sub, opacity: ramp(t, dari, 0.4),
      backgroundColor: P.lapis2, border: `2px solid ${P.garisRedup}`,
      borderRadius: 999, padding: '8px 24px',
    }}>{teks}</div>
  );
};

const svgLebar = (top: number, height: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={900} height={height} viewBox={`0 0 900 ${height}`}
    style={{ position: 'absolute', left: 90, top, overflow: 'visible' }}>{isi}</svg>
);
const svgSisi = (left: number, top: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={470} height={980} viewBox="0 0 470 980"
    style={{ position: 'absolute', left, top, overflow: 'visible' }}>{isi}</svg>
);
const svgSkala = (left: number, top: number, skala: number, height: number, isi: React.ReactNode): React.ReactNode => (
  <svg width={900} height={height} viewBox={`0 0 900 ${height}`}
    style={{ position: 'absolute', left, top, overflow: 'visible',
      transform: `scale(${skala})`, transformOrigin: '0 0' }}>{isi}</svg>
);

// Kontrak bbox ilustrasi per beat (koordinat frame 1080x1920, elemen padat
// pada frame mapan). Preflight TEKS-ILUS mewajibkan deklarasi ini dan
// menggagalkan render bila bbox tinta frasa bertabrakan dengannya.
// Lahir dari kebocoran 2026-12-11 23:55 WIB: palang timbangan beat 9
// menutup kata "itu" dan DATANG, lolos preflight 24/24 + Gate 25.
const ILUS_BBOX: { beat: number; x: number; y: number; w: number; h: number }[] = [
  { beat: 0, x: 216, y: 940, w: 648, h: 430 },
  { beat: 1, x: 545, y: 270, w: 420, h: 990 },
  { beat: 2, x: 115, y: 350, w: 425, h: 860 },
  { beat: 3, x: 425, y: 985, w: 14, h: 210 },
  { beat: 3, x: 170, y: 1185, w: 340, h: 335 },
  { beat: 3, x: 820, y: 1085, w: 195, h: 365 },
  { beat: 4, x: 70, y: 190, w: 940, h: 680 },
  { beat: 5, x: 135, y: 916, w: 810, h: 530 },
  { beat: 6, x: 530, y: 390, w: 450, h: 770 },
  { beat: 7, x: 100, y: 480, w: 440, h: 700 },
  { beat: 8, x: 216, y: 970, w: 648, h: 436 },
  { beat: 8, x: 130, y: 1440, w: 820, h: 90 },
];

// ===================== TEKS FRASA (onset ASR eksplisit) =====================
type KataData = { t: string; wi: number; size: number; flag: string };
type FrasaData = { k: number; dari: number; sampai: number; top: number; kiri: number; lebar: number; baris: KataData[][] };
const FRASA = frasaData as FrasaData[];
const JURUS: VarianSerah[] = ['susutNaik', 'geserKiri', 'susutJatuh', 'geserKanan', 'susutDasar', 'susutHilang'];
const warnaFlag = (f: string) =>
  f === 'aksen' ? P.aksen : f === 'neg' ? P.neg : f === 'pos' ? P.pos : undefined;

const serahFrasa = (idx: number): number => {
  const f = FRASA[idx];
  const berikut = FRASA[idx + 1];
  if (berikut && berikut.k === f.k) return W(berikut.dari, f.k);
  if (berikut) return KAL[berikut.k].start;
  return DURASI_TAKUT + 0.45;
};

const FrasaKe: React.FC<{ idx: number }> = ({ idx }) => {
  const f = FRASA[idx];
  return (
    <BlokFrasa topAktif={f.top} kiri={f.kiri} lebar={f.lebar} masukPada={W(f.dari, f.k)}
      selesaiPada={WE(f.sampai, f.k)} serahPada={serahFrasa(idx)}
      varianSerah={JURUS[idx % JURUS.length]} durSerah={0.45}>
      {f.baris.map((b, bi) => (
        <Baris key={bi} gap={22}>
          {b.map((w, wi) => (
            <Kata key={wi} at={W(w.wi, f.k)} size={w.size}
              font={w.flag === 'pf' ? 'Playfair' : 'Anton'} italic={w.flag === 'pf'}
              color={w.flag === 'wipe' ? P.aksenTeks : (warnaFlag(w.flag) ?? P.teks)}
              mode={w.flag === 'wipe' ? 'wipe' : w.flag === 'pf' ? 'riseBlur' : 'pop'}
              blok={w.flag === 'wipe' ? P.aksen : undefined}>
              {w.t}
            </Kata>
          ))}
        </Baris>
      ))}
    </BlokFrasa>
  );
};

const TahapBeat: React.FC<{ b: number; children: React.ReactNode }> = ({ b, children }) => {
  const bt = BEATS[b];
  const akhir = b === BEATS.length - 1;
  const isi = (
    <>
      {FRASA.map((f, i) => (f.k >= bt.dari && f.k <= bt.sampai ? <FrasaKe key={i} idx={i} /> : null))}
      <Gerbang dari={leadBeat(b)}>
        {akhir ? children : (
          <KeluarSerah pada={keluarBeat(b).pada} dur={keluarBeat(b).dur} varian={bt.keluar}>
            {children}
          </KeluarSerah>
        )}
      </Gerbang>
    </>
  );
  return (
    <Kamera dari={leadBeat(b)} akhir={KAL[bt.sampai].end}
      serahPada={akhir ? undefined : serahBeat(b)} tx={bt.tx} ty={bt.ty}>
      {isi}
    </Kamera>
  );
};

// ===================== BEAT 1 — timbangan timpang (TENGAH) =====================
const Timbangan: React.FC<{ seimbang?: boolean; mulai: number }> = ({ seimbang, mulai }) => {
  const t = useT();
  const bangun = ramp(t, mulai, 0.7);
  const miringTarget = seimbang ? 0 : -8;
  const miring = miringTarget * ramp(t, mulai + 0.5, 1.4)
    + Math.sin(Math.max(0, t - mulai) * 2.1) * 1.6 * Math.exp(-Math.max(0, t - mulai) * 0.35)
    + Math.sin(t * 1.4) * 0.35;
  const rad = (miring * Math.PI) / 180;
  const cx = 450, yL = 120, setengah = 330;
  const ki = { x: cx - setengah * Math.cos(rad), y: yL - setengah * Math.sin(rad) };
  const ka = { x: cx + setengah * Math.cos(rad), y: yL + setengah * Math.sin(rad) };
  const panci = (u: { x: number; y: number }, label: string, warna: string, beban: number, labelPada: number) => (
    <g opacity={bangun}>
      <line x1={u.x} y1={u.y} x2={u.x - 105} y2={u.y + 150} stroke={P.garis} strokeWidth={6} />
      <line x1={u.x} y1={u.y} x2={u.x + 105} y2={u.y + 150} stroke={P.garis} strokeWidth={6} />
      {Array.from({ length: beban }).map((_, i) => (
        <rect key={i} x={u.x - 78 + (i % 2) * 18} y={u.y + 118 - i * 52} width={156 - (i % 2) * 36} height={48}
          rx={10} fill={warna} opacity={0.55 + i * 0.15} />
      ))}
      <path d={`M ${u.x - 150} ${u.y + 150} A 155 155 0 0 0 ${u.x + 150} ${u.y + 150} Z`}
        fill={P.aksenWadah} stroke={P.garis} strokeWidth={5} />
      <g opacity={ramp(t, labelPada, 0.35)}>
        <Lb x={u.x} y={u.y + 330} size={44} warna={warna}>{label}</Lb>
      </g>
    </g>
  );
  return (
    <g opacity={bangun}>
      <line x1={cx} y1={yL} x2={cx} y2={560} stroke={P.teks} strokeWidth={16} />
      <path d={`M ${cx - 95} 640 L ${cx} 540 L ${cx + 95} 640 Z`} fill={P.lapis4} stroke={P.garis} strokeWidth={5} />
      <line x1={cx - 220} y1={640} x2={cx + 220} y2={640} stroke={P.garis} strokeWidth={8} />
      <line x1={ki.x} y1={ki.y} x2={ka.x} y2={ka.y} stroke={P.teks} strokeWidth={16} strokeLinecap="round" />
      <circle cx={cx} cy={yL} r={24} fill={P.aksen} />
      {panci(ki, 'KEHILANGAN', P.neg, seimbang ? 2 : 3, seimbang ? mulai + 0.4 : W(3, 0))}
      {panci(ka, 'INGIN KAYA', P.aksen, seimbang ? 2 : 1, seimbang ? mulai + 0.4 : W(5, 0))}
    </g>
  );
};
const IlusB1: React.FC = () => svgSkala(216, 900, 0.72, 700, <Timbangan mulai={leadBeat(0)} />);

// ===================== BEAT 2 — dua lembar seratus ribu (KANAN) =====================
const Lembar: React.FC<{ y: number; label: string; warna: string; pada: number; retak?: boolean }> = ({ y, label, warna, pada, retak }) => {
  const t = useT();
  const masuk = ramp(t, pada, 0.5);
  const denyut = retak ? 1 + Math.sin(t * 3.0) * 0.012 : 1;
  return (
    <g opacity={masuk} transform={`translate(235 ${y}) scale(${denyut}) translate(-235 ${-y})`}>
      <rect x={25} y={y - 150} width={420} height={300} rx={22} fill={P.lapis3} stroke={warna} strokeWidth={6} />
      <rect x={48} y={y - 127} width={374} height={254} rx={16} fill="none" stroke={P.garisRedup} strokeWidth={3} />
      <circle cx={235} cy={y} r={92} fill={P.lapis2} stroke={warna} strokeWidth={5} />
      <text x={235} y={y + 30} fontFamily="Anton" fontSize={84} fill={warna} textAnchor="middle">100</text>
      <Lb x={235} y={y - 178} size={46} warna={warna}>{label}</Lb>
      <Lb x={235} y={y + 196} size={36}>seratus ribu</Lb>
      {retak ? (
        <g>
          <Gambar d={`M235 ${y - 150} L215 ${y - 70} L252 ${y - 10} L222 ${y + 70} L245 ${y + 150}`}
            dari={W(4, 3)} dur={0.9} warna={P.neg} lebar={7} />
          <Gambar d={`M252 ${y - 10} L340 ${y + 30} L425 ${y + 12}`} dari={W(4, 3) + 0.25} dur={0.6} warna={P.neg} lebar={6} />
          <Gambar d={`M222 ${y + 70} L140 ${y + 105} L55 ${y + 88}`} dari={W(4, 3) + 0.4} dur={0.6} warna={P.neg} lebar={6} />
        </g>
      ) : null}
    </g>
  );
};
const IlusB2: React.FC = () => {
  const t = useT();
  return svgSisi(510, 300, (
    <g>
      <Lembar y={300} label="RUGI" warna={P.neg} pada={W(0, 3)} retak />
      <Lembar y={760} label="UNTUNG" warna={P.pos} pada={W(0, 4)} />
    </g>
  ));
};

// ===================== BEAT 3 — gerbang alarm (KIRI) =====================
const IlusB3: React.FC = () => {
  const t = useT();
  const palang = ramp(t, W(3, 7), 0.7);
  const alarm = ramp(t, W(2, 8), 0.4);
  const denyut = 1 + Math.sin(t * 5.2) * 0.07;
  const peluang = ramp(t, W(5, 9), 0.5);
  return svgSisi(90, 300, (
    <g>
      {/* pintu peluang redup di belakang */}
      <g opacity={0.25 + peluang * 0.45}>
        <rect x={150} y={330} width={180} height={430} rx={14} fill={P.lapis2} stroke={P.pos} strokeWidth={5} />
        <circle cx={300} cy={560} r={13} fill={P.pos} />
        <g opacity={peluang}><Lb x={240} y={820} size={42} warna={P.pos}>PELUANG</Lb></g>
      </g>
      {/* tiang gerbang */}
      <rect x={40} y={240} width={52} height={560} rx={12} fill={P.lapis4} stroke={P.garis} strokeWidth={4} />
      <rect x={378} y={240} width={52} height={560} rx={12} fill={P.lapis4} stroke={P.garis} strokeWidth={4} />
      <rect x={30} y={205} width={410} height={52} rx={14} fill={P.lapis3} stroke={P.garis} strokeWidth={4} />
      {/* palang turun */}
      <g transform={`translate(0 ${-190 * (1 - palang)})`} opacity={palang > 0 ? 1 : 0}>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={52 + i * 74} y={430} width={56} height={330} rx={10}
            fill={i % 2 ? P.neg : P.lapis4} opacity={0.92} />
        ))}
        <rect x={40} y={430} width={390} height={40} fill={P.neg} />
      </g>
      {/* alarm */}
      <g opacity={alarm} transform={`translate(235 130) scale(${denyut})`}>
        <circle r={78} fill={P.neg} />
        <circle r={78} fill="none" stroke={P.neg} strokeWidth={8} opacity={0.4 + Math.sin(t * 5.2) * 0.25} transform="scale(1.35)" />
        <text y={30} fontFamily="Anton" fontSize={92} fill="#FFFFFF" textAnchor="middle">!</text>
      </g>
      <g opacity={alarm}><Lb x={235} y={905} size={44} warna={P.neg}>ANCAMAN DIDAHULUKAN</Lb></g>
    </g>
  ));
};

// ===================== BEAT 4 — beban ditahan (BAWAH) =====================
const IlusB4: React.FC = () => {
  const t = useT();
  const beban = ramp(t, W(5, 10), 0.7);
  const bayang = ramp(t, W(7, 12), Math.max(0.4, WE(8, 12) - W(7, 12)));
  const getar = Math.sin(t * 9) * 3;
  const peluang = ramp(t, W(10, 10), 0.5);
  return svgLebar(935, 700, (
    <g transform="translate(450 620) scale(1.14) translate(-450 -620)">
      {/* bayangan beban membesar */}
      <ellipse cx={250} cy={545} rx={190 + bayang * 150} ry={42 + bayang * 26} fill="#000000" opacity={0.35 + bayang * 0.3} />
      {/* tali menegang ke atas */}
      <path d={`M250 ${120 + getar} L250 300`} stroke={P.garis} strokeWidth={7} strokeDasharray="14 10" />
      {/* beban kerugian */}
      <g opacity={beban} transform={`translate(${getar} 0)`}>
        <path d="M110 470 q0 -170 140 -170 q140 0 140 170 z" fill={P.neg} opacity={0.9} />
        <rect x={85} y={462} width={330} height={58} rx={14} fill={P.lapis4} stroke={P.garis} strokeWidth={4} />
        <text x={250} y={425} fontFamily="Anton" fontSize={58} fill="#FFFFFF" textAnchor="middle">KERUGIAN</text>
        <Lb x={250} y={580} size={38} warna={P.neg}>ditahan bertahun-tahun</Lb>
      </g>
      {/* jejak langkah ragu */}
      {[0, 1, 2].map((i) => {
        const op = ramp(t, W(8, 10) + i * 0.3, 0.3);
        return (
          <ellipse key={i} cx={500 + i * 62} cy={520 + (i % 2) * 34} rx={30} ry={15}
            fill={P.sub} opacity={op * 0.75} transform={`rotate(-18 ${500 + i * 62} ${520 + (i % 2) * 34})`} />
        );
      })}
      {/* pintu peluang terang */}
      <g opacity={peluang}>
        <rect x={700} y={210} width={165} height={320} rx={14} fill={P.aksenWadah} stroke={P.pos} strokeWidth={6} />
        <rect x={722} y={232} width={121} height={276} rx={10} fill={P.pos} opacity={0.35 + Math.sin(t * 2.6) * 0.1} />
        <circle cx={838} cy={380} r={12} fill={P.pos} />
        <Lb x={782} y={585} size={42} warna={P.pos}>PELUANG</Lb>
      </g>
    </g>
  ));
};

// ===================== BEAT 5 — terowongan perhatian (ATAS) =====================
const IlusB5: React.FC = () => {
  const t = useT();
  const sempit = ramp(t, W(10, 14), Math.max(0.5, WE(13, 14) - W(10, 14)));
  const kalender = ramp(t, W(0, 14), 0.5);
  const jam = ramp(t, W(0, 16), 0.4);
  const jarum = t * 140;
  return svgLebar(190, 760, (
    <g transform="translate(450 340) scale(1.13) translate(-450 -340)">
      {[0, 1, 2, 3, 4].map((i) => {
        const skala = 1 - sempit * 0.16 - i * 0.155;
        const op = ramp(t, leadBeat(4) + i * 0.16, 0.4);
        return (
          <rect key={i} x={450 - 430 * skala} y={340 - 300 * skala} width={860 * skala} height={600 * skala}
            rx={60 * skala} fill="none" stroke={i === 4 ? P.neg : P.lapis4}
            strokeWidth={26 - i * 3} opacity={op} />
        );
      })}
      {/* kalender tagihan di ujung */}
      <g opacity={kalender} transform={`translate(450 340) scale(${0.85 + Math.sin(t * 2.8) * 0.02})`}>
        <rect x={-130} y={-150} width={260} height={300} rx={20} fill={P.kartu} stroke={P.neg} strokeWidth={6} />
        <rect x={-130} y={-150} width={260} height={66} rx={20} fill={P.neg} />
        <text y={-102} fontFamily="Anton" fontSize={44} fill="#FFFFFF" textAnchor="middle">TAGIHAN</text>
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={-105 + c * 56} y={-55 + r * 62} width={42} height={42} rx={8}
            fill={r === 2 && c === 3 ? P.neg : P.lapis3} />
        )))}
        <Lb x={0} y={205} size={40} warna={P.neg}>bertahan bulan ini</Lb>
      </g>
      {/* jam berputar cepat */}
      <g opacity={jam} transform="translate(790 110)">
        <circle r={72} fill={P.lapis2} stroke={P.aksen} strokeWidth={6} />
        <line x1={0} y1={0} x2={Math.cos(jarum * Math.PI / 180) * 48} y2={Math.sin(jarum * Math.PI / 180) * 48}
          stroke={P.aksen} strokeWidth={8} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.cos(jarum * 0.4 * Math.PI / 180) * 34} y2={Math.sin(jarum * 0.4 * Math.PI / 180) * 34}
          stroke={P.teks} strokeWidth={7} strokeLinecap="round" />
        <circle r={9} fill={P.aksen} />
      </g>
    </g>
  ));
};

// ===================== BEAT 6 — ladang tebu dua musim (TENGAH) =====================
const IlusB6: React.FC = () => {
  const t = useT();
  const musim = ramp(t, W(12, 17), Math.max(0.5, WE(15, 17) - W(12, 17)));
  const garisX = 120 + musim * 660;
  const batang = Array.from({ length: 15 }, (_, i) => 70 + i * 55);
  return (
    <>
      {svgSkala(135, 880, 0.9, 640, (
        <g>
          <rect x={20} y={470} width={860} height={90} rx={18} fill={P.lapis3} />
          {batang.map((x, i) => {
            const tumbuh = ramp(t, leadBeat(5) + i * 0.09, 0.45);
            const hijau = x < garisX;
            const goyang = Math.sin(t * 1.8 + i * 0.9) * 6;
            const h = (300 + (i % 4) * 45) * tumbuh;
            return (
              <g key={i} opacity={tumbuh}>
                <path d={`M${x} 480 Q ${x + goyang} ${480 - h * 0.6} ${x + goyang * 1.6} ${480 - h}`}
                  fill="none" stroke={hijau ? P.pos : P.aksen} strokeWidth={15} strokeLinecap="round" />
                {[0.35, 0.55, 0.75].map((u) => (
                  <path key={u} d={`M${x + goyang * u} ${480 - h * u} q ${i % 2 ? 58 : -58} ${-34} ${i % 2 ? 92 : -92} ${6}`}
                    fill="none" stroke={hijau ? P.pos : P.aksen} strokeWidth={9} strokeLinecap="round" opacity={0.85} />
                ))}
              </g>
            );
          })}
          <line x1={garisX} y1={60} x2={garisX} y2={560} stroke={P.aksen} strokeWidth={6} strokeDasharray="16 12" opacity={0.9} />
          <g opacity={ramp(t, W(12, 17), 0.35)}>
            <Lb x={230} y={625} size={40} warna={P.pos}>SESUDAH PANEN</Lb>
            <Lb x={700} y={625} size={40} warna={P.aksen}>SEBELUM PANEN</Lb>
          </g>
          {/* penghitung 13 */}
          <g opacity={ramp(t, W(8, 19), 0.3)}>
            <rect x={310} y={40} width={280} height={190} rx={24} fill={P.kartu} stroke={P.neg} strokeWidth={6} />
            <HitungTeks x={450} y={175} dari={W(8, 19)} sampai={WE(11, 19)} ke={13}
              format={(n) => `-${Math.round(n)}`} size={120} warna={P.neg} />
            <Lb x={450} y={212} size={34} warna={P.neg}>poin IQ</Lb>
          </g>
        </g>
      ))}
      <Sitiran dari={W(0, 17)} teks="Mani dkk., Science 2013" top={1465} />
    </>
  );
};

// ===================== BEAT 7 — meja sesak, pintu terdekat (KANAN) =====================
const TumpukanKertas: React.FC<{ sesak: boolean }> = ({ sesak }) => {
  const t = useT();
  const kertas: [number, number, number][] = sesak
    ? [[60,300,-8],[180,260,6],[90,420,4],[230,400,-6],[140,540,9],[40,640,-4],[250,620,7],[160,740,-9]]
    : [[60,640,-4],[250,620,7]];
  return (
    <g>
      {kertas.map(([x, y, r], i) => {
        const op = ramp(t, (sesak ? W(0, 21) : leadBeat(7)) + i * 0.22, 0.4);
        return (
          <g key={i} opacity={op} transform={`translate(${x + 90} ${y}) rotate(${r})`}>
            <rect x={-95} y={-65} width={190} height={130} rx={10} fill={P.lapis3} stroke={P.garisRedup} strokeWidth={4} />
            {[0, 1, 2].map((j) => (
              <line key={j} x1={-68} y1={-32 + j * 32} x2={68 - j * 18} y2={-32 + j * 32}
                stroke={j === 0 ? P.neg : P.sub} strokeWidth={7} strokeLinecap="round" />
            ))}
          </g>
        );
      })}
    </g>
  );
};
const IlusB7: React.FC = () => {
  const t = useT();
  const pintu = ramp(t, W(0, 23), 0.5);
  return svgSisi(510, 300, (
    <g>
      <rect x={10} y={800} width={450} height={46} rx={12} fill={P.lapis4} stroke={P.garis} strokeWidth={4} />
      <TumpukanKertas sesak />
      <g opacity={pintu}>
        <rect x={300} y={470} width={150} height={330} rx={14} fill={P.aksenWadah} stroke={P.aksen} strokeWidth={6} />
        <rect x={320} y={492} width={110} height={286} rx={10} fill={P.aksen} opacity={0.4 + Math.sin(t * 3.4) * 0.16} />
        <circle cx={422} cy={640} r={11} fill={P.aksen} />
        <Lb x={375} y={880} size={40} warna={P.aksen}>PINTU TERDEKAT</Lb>
      </g>
      <g opacity={ramp(t, W(5, 22), 0.35)}>
        <Lb x={250} y={130} size={40} warna={P.neg}>KEHABISAN RUANG</Lb>
      </g>
    </g>
  ));
};

// ===================== BEAT 8 — meja lega (KIRI) =====================
const IlusB8: React.FC = () => {
  const t = useT();
  const laci = ramp(t, W(8, 25), 0.6);
  const stempel = ramp(t, W(14, 25), 0.35);
  const jarak = ramp(t, W(3, 27), Math.max(0.5, WE(8, 27) - W(3, 27)));
  return svgSisi(90, 300, (
    <g>
      <rect x={10} y={800} width={450} height={46} rx={12} fill={P.lapis4} stroke={P.garis} strokeWidth={4} />
      <TumpukanKertas sesak={false} />
      {/* ruang kosong bernapas */}
      <ellipse cx={235} cy={560} rx={180} ry={120} fill={P.pos} opacity={0.10 + Math.sin(t * 1.7) * 0.04} />
      {/* laci dana darurat */}
      <g opacity={laci}>
        <rect x={70} y={640 - laci * 26} width={330} height={140} rx={16} fill={P.lapis2} stroke={P.pos} strokeWidth={6} />
        <rect x={95} y={665 - laci * 26} width={280} height={66} rx={12} fill={P.pos} opacity={0.3} />
        <text x={235} y={712 - laci * 26} fontFamily="Anton" fontSize={37} fill={P.pos} textAnchor="middle">DANA DARURAT MINI</text>
      </g>
      {/* stempel beres */}
      <g opacity={stempel} transform={`translate(330 430) rotate(-12) scale(${1.5 - stempel * 0.5})`}>
        <rect x={-105} y={-42} width={210} height={84} rx={14} fill="none" stroke={P.pos} strokeWidth={8} />
        <text y={20} fontFamily="Anton" fontSize={56} fill={P.pos} textAnchor="middle">BERES</text>
      </g>
      {/* jarak takut -> keputusan */}
      <g opacity={jarak}>
        <circle cx={90} cy={240} r={52} fill={P.neg} />
        <text x={90} y={262} fontFamily="Anton" fontSize={58} fill="#FFFFFF" textAnchor="middle">!</text>
        <Lb x={90} y={340} size={36} warna={P.neg}>TAKUT</Lb>
        <line x1={165} y1={240} x2={165 + jarak * 130} y2={240} stroke={P.pos} strokeWidth={9} strokeLinecap="round" strokeDasharray="18 14" />
        <circle cx={380} cy={240} r={52} fill={P.pos} />
        <path d="M352 242 l20 22 l42 -48" fill="none" stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        <Lb x={380} y={340} size={36} warna={P.pos}>KEPUTUSAN</Lb>
      </g>
    </g>
  ));
};

// ===================== BEAT 9 — callback timbangan seimbang (TENGAH) =====================
const IlusB9: React.FC = () => {
  const t = useT();
  const simpan = ramp(t, W(0, 30), 0.4);
  const ikuti = ramp(t, W(11, 30), 0.4);
  const tekan = (pada: number) => {
    const u = Math.min(1, Math.max(0, (t - pada) / 0.28));
    return 1 - Math.sin(u * Math.PI) * 0.09;
  };
  return (
    <>
      {svgSkala(216, 930, 0.68, 700, <Timbangan seimbang mulai={leadBeat(8)} />)}
      <div style={{
        position: 'absolute', left: 130, top: 1440, width: 820,
        display: 'flex', gap: 28, justifyContent: 'center',
      }}>
        <div style={{
          opacity: simpan, transform: `scale(${tekan(W(0, 30) + 0.25)})`,
          backgroundColor: P.aksen, color: P.aksenTeks, borderRadius: 999,
          padding: '22px 40px', fontFamily: 'Baloo', fontWeight: 800, fontSize: 40, whiteSpace: 'nowrap',
        }}>SIMPAN INI</div>
        <div style={{
          opacity: ikuti, transform: `scale(${tekan(W(11, 30) + 0.25)})`,
          backgroundColor: P.kartu, color: P.teks, border: `4px solid ${P.aksen}`,
          borderRadius: 999, padding: '22px 40px', whiteSpace: 'nowrap',
          fontFamily: 'Baloo', fontWeight: 800, fontSize: 40,
        }}>IKUTI AKUN INI</div>
      </div>
    </>
  );
};

// ===================== SFX (catatan produksi tahap 1) =====================
const CUES: { t: number; f: string; v?: number }[] = (() => {
  const c: { t: number; f: string; v?: number }[] = [];
  const add = (t: number, f: string, v = 0.4) => { if (t > 0.85) c.push({ t, f, v }); };
  const ticks = (dari: number, sampai: number, langkah: number, v: number) => {
    const rentang = sampai - dari;
    if (rentang <= langkah * 0.5) return;
    const n = Math.max(2, Math.round(rentang / langkah));
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const f = 1 - Math.pow(1 - u, 0.25);
      add(dari + rentang * f, i % 2 ? 'klik.wav' : 'tik-koin.wav', +(v * (1 - 0.45 * u)).toFixed(3));
    }
  };
  for (let b = 0; b < 9; b++) add(leadBeat(b), 'pop.wav', 0.3);
  FRASA.forEach((f, i) => {
    const berikut = FRASA[i + 1];
    if (berikut && berikut.k === f.k) add(W(berikut.dari, f.k), 'geser-kertas.wav', 0.1);
  });
  // B1 timbangan
  add(leadBeat(0) + 0.1, 'geser-kertas.wav', 0.3);
  add(W(3, 0), 'turun.wav', 0.42);
  add(WE(6, 0), 'ding.wav', 0.4);
  // B2 lembar
  add(W(0, 3), 'pop.wav', 0.42); add(W(4, 3), 'geser-kertas.wav', 0.34);
  add(W(0, 4), 'pop.wav', 0.38); add(W(1, 6), 'ding.wav', 0.45);
  // B3 gerbang alarm
  add(W(3, 7), 'klik.wav', 0.5);
  [0, 1, 2].forEach((i) => add(W(2, 8) + i * 0.55, 'ding.wav', +(0.3 - i * 0.05).toFixed(3)));
  add(W(5, 9), 'pop.wav', 0.36);
  // B4 beban
  add(W(5, 10), 'naik.wav', 0.36);
  [0, 1].forEach((i) => add(W(8, 10) + i * 0.45, 'klik.wav', +(0.34 - i * 0.06).toFixed(3)));
  add(W(7, 12), 'turun.wav', 0.36);
  // B5 terowongan
  add(W(10, 14), 'whoosh-bulu.wav', 0.3);
  ticks(W(0, 16), KAL[16].end, 0.32, 0.13);
  // B6 ladang + penghitung 13
  add(leadBeat(5), 'whoosh-bulu.wav', 0.22);
  ticks(W(8, 19), WE(11, 19), 0.3, 0.16);
  add(WE(11, 19), 'ding.wav', 0.52);
  add(W(0, 20), 'turun.wav', 0.34);
  // B7 meja sesak
  [0, 1, 2].forEach((i) => add(W(0, 21) + i * 0.5, 'geser-kertas.wav', +(0.3 - i * 0.04).toFixed(3)));
  add(W(0, 23), 'ding.wav', 0.22);
  // B8 meja lega
  add(W(8, 25), 'geser-kertas.wav', 0.36);
  add(W(14, 25), 'klik.wav', 0.58);
  add(W(17, 25), 'whoosh-bulu.wav', 0.3);
  add(W(3, 27), 'naik.wav', 0.34);
  // B9 callback
  add(W(6, 29), 'ding.wav', 0.48);
  add(W(0, 30) + 0.25, 'klik.wav', 0.5);
  add(W(11, 30) + 0.25, 'lonceng.wav', 0.6);
  add(WE(20, 30), 'ding.wav', 0.45);
  return c;
})();

// ===================== KOMPOSISI UTAMA ================================
const VideoTakutKehilangan: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const durMusik = Math.ceil(DURASI_TAKUT) + 2;
  return (
    <AbsoluteFill style={{ background: P.bg, overflow: 'hidden' }}>
      <FontStyles />
      <LatarBgV2 />
      <TahapBeat b={0}><IlusB1 /></TahapBeat>
      <TahapBeat b={1}><IlusB2 /></TahapBeat>
      <TahapBeat b={2}><IlusB3 /></TahapBeat>
      <TahapBeat b={3}><IlusB4 /></TahapBeat>
      <TahapBeat b={4}><IlusB5 /></TahapBeat>
      <TahapBeat b={5}><IlusB6 /></TahapBeat>
      <TahapBeat b={6}><IlusB7 /></TahapBeat>
      <TahapBeat b={7}><IlusB8 /></TahapBeat>
      <TahapBeat b={8}><IlusB9 /></TahapBeat>
      <BrandingAtas mode="gelap" />
      <BatangProgres selesaiPada={KAL[30].start} rentangGelap={{ dari: 0, sampai: DURASI_TAKUT + 1 }} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      <Audio
        src={staticFile('sfx/musik-latar.wav')}
        volume={(f) => {
          const t = f / FPS;
          const masuk = interpolate(t, [0, 0.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const keluar = interpolate(t, [durMusik - 1.5, durMusik - 0.5], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return 0.15 * masuk * keluar;
        }}
        loop
      />
      <Audio src={staticFile('narasi-takut-kehilangan.wav')} />
    </AbsoluteFill>
  );
};
export default VideoTakutKehilangan;

export const TAKUT_FRAMES = Math.ceil((DURASI_TAKUT + 0.5) * FPS);
export { VideoTakutKehilangan };
