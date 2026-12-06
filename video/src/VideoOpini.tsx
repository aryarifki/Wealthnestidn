import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import props from './propsOpini.json';
import {
  FPS, S, palet, BrandingAtas, BatangProgres, Stempel, Sfx,
  BatangBandingModal, KurvaMajemuk, PonselRetak, NotifikasiCuan, TigaPilar,
} from './kit';

// Video #7 — "INVESTASI BUKAN MESIN PENGUBAH NASIB", Format 2 Kinetik.
// Pilot lapisan IlustrasiProgram + standar PEMAHAMAN BISU (BRAND #11):
// klaim, angka, dan kontras tiap kalimat terbaca dari tipografi layar +
// ilustrasi itu sendiri, tanpa bergantung pada narasi.
// FORMAT 2 TANPA PITA CAPTION (koreksi Adryan 2026-12-06 18:09): teks
// narasi DIBAWA tipografi kinetik itu sendiri — setiap kalimat tampil
// LENGKAP kata per kata secara kumulatif mengikuti timing ASR, bukan
// hanya klaim kunci. CaptionPotongan adalah sistem Format 1 saja.
// Narasi: narasi-opini.wav (Orus, DISETUJUI Adryan 2026-12-06, tidak diubah).
// Timing: propsOpini.json (ASR trek final ber-jeda). Palet: Terminal resmi.

export const OPINI_FRAMES = Math.ceil((props.duration + 0.25) * FPS);
const KAL = props.sentences;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const W = (kal: number, idx: number) => KAL[kal].words[idx].start;
const ramp = (t: number, dari: number, dur: number) =>
  interpolate(t, [dari, dari + dur], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });
const useT = () => useCurrentFrame() / FPS;

const GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'240\' height=\'240\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E")';

const LatarMode: React.FC<{ mode: 'terang' | 'gelap'; masuk?: boolean }> = ({ mode, masuk = true }) => {
  const t = useT();
  const op = masuk ? ramp(t, 0, 0.3) : 1;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill
        style={{
          background: mode === 'gelap'
            ? 'radial-gradient(ellipse at 50% 42%, #211D1A 0%, #141210 55%, #0B0A08 100%)'
            : 'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #F9EDE1 55%, #E7D8CB 100%)',
        }}
      />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />
    </AbsoluteFill>
  );
};

export type VarianFrasa = 'pop' | 'naik' | 'pudar' | 'kiri' | 'kanan' | 'diagKi' | 'diagKa' | 'putar' | 'zoom' | 'jatuh';

/** Gaya gerak masuk Frasa dari progres pegas `m` (0..1). */
const gayaFrasa = (varian: VarianFrasa, m: number): React.CSSProperties => {
  switch (varian) {
    case 'naik': return { transform: `translateY(${(1 - m) * 70}px)`, opacity: m };
    case 'kiri': return { transform: `translateX(${(1 - m) * -120}px)`, opacity: m };
    case 'kanan': return { transform: `translateX(${(1 - m) * 120}px)`, opacity: m };
    case 'diagKi': return { transform: `translate(${(1 - m) * -105}px, ${(1 - m) * 62}px)`, opacity: m };
    case 'diagKa': return { transform: `translate(${(1 - m) * 105}px, ${(1 - m) * 62}px)`, opacity: m };
    case 'putar': return { transform: `rotate(${(1 - m) * -7}deg) scale(${0.55 + m * 0.45})`, opacity: m };
    case 'zoom': return { transform: `scale(${1.5 - m * 0.5})`, opacity: m };
    case 'jatuh': return { transform: `translateY(${(1 - m) * -100}px)`, opacity: m };
    case 'pudar': return { opacity: m };
    default: return { transform: `scale(${m})`, opacity: m };
  }
};

const FONT_FRASA = (font: 'Anton' | 'Playfair' | 'Jakarta' | 'Baloo') =>
  font === 'Playfair' ? 'Playfair, serif' : font === 'Jakarta' ? 'Jakarta, sans-serif' : font === 'Baloo' ? 'Baloo, sans-serif' : 'Anton, sans-serif';

/** Frasa tipografi yang masuk pada detik lokal `at` dengan varian arah. */
const Frasa: React.FC<{
  at: number;
  children: React.ReactNode;
  size?: number;
  font?: 'Anton' | 'Playfair' | 'Jakarta' | 'Baloo';
  italic?: boolean;
  color?: string;
  varian?: VarianFrasa;
  style?: React.CSSProperties;
  align?: 'left' | 'center';
}> = ({ at, children, size = 60, font = 'Anton', italic, color, varian = 'pop', style, align = 'center' }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const m = varian === 'pudar'
    ? ramp(t, at, 0.45)
    : spring({ frame: frame - Math.round(at * FPS), fps: FPS, config: { damping: 13, stiffness: 190 } });
  return (
    <div style={{ ...gayaFrasa(varian, m), textAlign: align, ...style }}>
      <span
        style={{
          fontFamily: FONT_FRASA(font),
          fontStyle: italic ? 'italic' : 'normal',
          fontWeight: font === 'Jakarta' || font === 'Baloo' ? 800 : 400,
          fontSize: size, lineHeight: 1.12, color: color ?? palet('terang').teks, letterSpacing: font === 'Anton' ? 0.6 : 0, whiteSpace: 'nowrap',
        }}
      >
        {children}
      </span>
    </div>
  );
};

/**
 * Baris yang masuk KATA PER KATA dengan arah CAMPURAN di dalam satu baris
 * (tipografi kinetik): kata ke-i masuk dari varian `arah[i % len]`, jeda
 * `jedaKata` detik antar kata. Untuk baris pahlawan, bukan semua teks.
 */
const FrasaKata: React.FC<{
  at: number;
  teks: string;
  size?: number;
  font?: 'Anton' | 'Playfair' | 'Jakarta' | 'Baloo';
  italic?: boolean;
  color?: string;
  arah?: VarianFrasa[];
  jedaKata?: number;
  style?: React.CSSProperties;
  align?: 'left' | 'center';
}> = ({ at, teks, size = 60, font = 'Anton', italic, color, arah = ['kiri', 'naik', 'kanan', 'pop', 'diagKa', 'diagKi'], jedaKata = 0.09, style, align = 'center' }) => {
  const frame = useCurrentFrame();
  const kata = teks.split(' ');
  return (
    <div style={{ textAlign: align, ...style }}>
      <span style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: '0.26em' }}>
        {kata.map((k, i) => {
          const m = spring({ frame: frame - Math.round((at + i * jedaKata) * FPS), fps: FPS, config: { damping: 12, stiffness: 205 } });
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                fontFamily: FONT_FRASA(font),
                fontStyle: italic ? 'italic' : 'normal',
                fontWeight: font === 'Jakarta' || font === 'Baloo' ? 800 : 400,
                fontSize: size, lineHeight: 1.12, color: color ?? palet('terang').teks, letterSpacing: font === 'Anton' ? 0.6 : 0,
                ...gayaFrasa(arah[i % arah.length], m),
              }}
            >
              {k}
            </span>
          );
        })}
      </span>
    </div>
  );
};

/**
 * Baris eja LENGKAP satu kalimat: semua kata kalimat `kal` tampil satu
 * per satu pada timing ASR-nya dan BERTAHAN (Bangun Kumulatif), lalu
 * memudar pada detik lokal `keluar`. Dipakai untuk kalimat yang
 * buktinya berupa angka pada diagram (K5–K6): penonton bisu tetap
 * menerima setiap kata, bukan hanya angka. Waktu dihitung terhadap
 * detik lokal Sequence induk; `basis` = awal absolut kalimat pertama
 * segmen (W(kalAwalSegmen, 0)).
 */
const BarisEja: React.FC<{
  kal: number;
  basis: number;
  keluar: number;
  style?: React.CSSProperties;
}> = ({ kal, basis, keluar, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet('terang');
  const op = 1 - ramp(t, keluar, 0.3);
  return (
    <div style={{ position: 'absolute', left: 90, width: 900, textAlign: 'center', opacity: op, transform: `translateY(${-20 * (1 - op)}px)`, ...style }}>
      <span style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 14, rowGap: 6 }}>
        {KAL[kal].words.map((w, i) => {
          const m = spring({ frame: frame - Math.round((w.start - basis) * FPS), fps: FPS, config: { damping: 13, stiffness: 210 } });
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 42, lineHeight: 1.25, color: p.teks,
                transform: `scale(${0.55 + m * 0.45}) rotate(${(1 - m) * (i % 2 === 0 ? -2.5 : 2.5)}deg)`, opacity: m,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </span>
    </div>
  );
};

/** Bungkus keluar adegan: varian berbeda per segmen (aturan variasi keluar). */
const Keluar: React.FC<{
  mulai: number;
  dur?: number;
  varian: 'atas' | 'pudar' | 'susut' | 'turun' | 'kiri' | 'kanan' | 'diag' | 'putar';
  children: React.ReactNode;
}> = ({ mulai, dur = 0.5, varian, children }) => {
  const t = useT();
  const k = ramp(t, mulai, dur);
  const style: React.CSSProperties =
    varian === 'atas' ? { transform: `translateY(${-130 * k}px)`, opacity: 1 - k, filter: `blur(${7 * k}px)` }
    : varian === 'susut' ? { transform: `scale(${1 - 0.16 * k})`, opacity: 1 - k }
    : varian === 'turun' ? { transform: `translateY(${95 * k}px)`, opacity: 1 - k }
    : varian === 'kiri' ? { transform: `translateX(${-150 * k}px)`, opacity: 1 - k, filter: `blur(${5 * k}px)` }
    : varian === 'kanan' ? { transform: `translateX(${150 * k}px)`, opacity: 1 - k, filter: `blur(${5 * k}px)` }
    : varian === 'diag' ? { transform: `translate(${-110 * k}px, ${-80 * k}px)`, opacity: 1 - k }
    : varian === 'putar' ? { transform: `rotate(${-2.5 * k}deg) scale(${1 - 0.08 * k})`, opacity: 1 - k }
    : { opacity: 1 - k };
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};

const ISI: React.CSSProperties = { position: 'absolute', left: 90, width: 900 };

/** Halo gelap di belakang teks mode gelap: teks selalu menang atas ilustrasi. */
const HALO_GELAP = '0 3px 22px rgba(11,10,8,0.95), 0 0 8px rgba(11,10,8,0.9)';

// ---------- Segmen A · Premis kontrarian (K1–K2) ----------
const SegA: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const susut = ramp(t, W(1, 0), 0.55);
  const coret = ramp(t, 1.1, 0.45);
  const panah = ramp(t, 2.95, 0.35);
  const retak = t >= W(0, 8) ? 1 : 0;
  return (
    <Keluar mulai={10.02} dur={0.48} varian="atas">
      <LatarMode mode="terang" masuk={false} />
      {/* badge label meta di teks layar — keluar saat K2 masuk agar tidak tertimpa blok K1 yang menyusut */}
      <div style={{ ...ISI, top: 462, display: 'flex', justifyContent: 'center', opacity: 1 - ramp(t, W(1, 0), 0.4) }}>
        <Frasa at={0} size={30} font="Baloo" varian="kiri" color={p.aksenWadahTeks} style={{ backgroundColor: p.aksenWadah, padding: '8px 28px', borderRadius: 999, boxShadow: '0 8px 22px rgba(30,26,23,0.18)' }}>
          OPINI TIDAK POPULER
        </Frasa>
      </div>
      {/* blok K1 — menyusut ke atas saat K2 masuk */}
      <div style={{ ...ISI, top: 548, transform: `scale(${1 - susut * 0.38}) translateY(${-susut * 205}px)`, opacity: 1 - susut * 0.12, transformOrigin: '50% 0%' }}>
        <Frasa at={0} size={118} varian="jatuh">INVESTASI</Frasa>
        <div style={{ position: 'relative', width: 'fit-content', margin: '6px auto 0' }}>
          <Frasa at={W(0, 1)} size={57} font="Playfair" italic varian="kiri">tidak dirancang</Frasa>
          <div style={{ position: 'absolute', left: -8, right: -8, top: '54%', height: 7, backgroundColor: p.aksen, borderRadius: 4, transform: `scaleX(${coret})`, transformOrigin: '0 50%', opacity: 0.9 }} />
        </div>
        <Frasa at={W(0, 3)} size={47} font="Jakarta" color={p.sub} varian="pudar" style={{ marginTop: 8 }}>untuk mengubah</Frasa>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: 30 }}>
          <Frasa at={W(0, 5)} size={40} font="Jakarta" color={p.sub} varian="pudar">orang</Frasa>
          <Frasa at={W(0, 6)} size={88} color={p.teks} varian="kiri">MISKIN</Frasa>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <svg width="215" height="60" viewBox="0 0 215 60">
              {panah > 0.01 && <line x1="6" y1="30" x2={6 + 168 * panah * (retak ? 0.52 : 1)} y2="30" stroke={p.aksen} strokeWidth="9" strokeLinecap="round" />}
              {retak === 0 && panah > 0.85 && <path d="M168,12 L206,30 L168,48" fill="none" stroke={p.aksen} strokeWidth="9" strokeLinecap="round" />}
              {retak === 1 && (
                <>
                  <path d="M96,8 L112,30 L98,52" fill="none" stroke={p.neg} strokeWidth="7" strokeLinecap="round" />
                  <line x1="128" y1="30" x2="196" y2="30" stroke={p.garis} strokeWidth="9" strokeLinecap="round" strokeDasharray="4 16" />
                </>
              )}
            </svg>
            <Frasa at={W(0, 7)} size={30} font="Playfair" italic color={p.sub} varian="pudar">menjadi</Frasa>
          </div>
          <div style={{ opacity: 0.85, transform: `translateY(${retak * 7}px)` }}>
            <Frasa at={W(0, 8)} size={88} color={p.sub} varian="kanan">KAYA</Frasa>
          </div>
        </div>
      </div>
      {/* blok K2 */}
      <div style={{ ...ISI, top: 716 }}>
        <Frasa at={W(1, 0)} size={58} varian="kanan">INVESTASI DIRANCANG</Frasa>
        <Frasa at={W(1, 2)} size={45} font="Jakarta" color={p.sub} varian="diagKi" style={{ marginTop: 8 }}>untuk membuat orang yang sudah</Frasa>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
          <Frasa at={W(1, 7)} size={86} varian="zoom" color={p.aksenWadahTeks} style={{ backgroundColor: p.aksenWadah, padding: '2px 34px 8px', borderRadius: 16 }}>PUNYA MODAL</Frasa>
        </div>
      </div>
      {/* kata sambung K2 "dan" di antara dua tingkat tangga */}
      <div style={{ position: 'absolute', left: 474, top: 1036 }}>
        <Frasa at={W(1, 11)} size={40} font="Playfair" italic color={p.sub} varian="pudar">dan</Frasa>
      </div>
      {/* tangga dua tingkat */}
      <div style={{ ...ISI, top: 1084 }}>
        <div style={{ position: 'absolute', left: 118, top: 66, width: 308, transform: `scaleX(${ramp(t, W(1, 9), 0.4)})`, transformOrigin: '0 50%', backgroundColor: p.lapis3, border: `4px solid ${p.garis}`, borderRadius: 12, padding: '13px 0', textAlign: 'center' }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 43, color: p.teks }}>TETAP KAYA</span>
        </div>
        <div style={{ position: 'absolute', left: 452, top: 0, width: 308, transform: `scaleX(${ramp(t, W(1, 11), 0.4)})`, transformOrigin: '0 50%', backgroundColor: p.aksen, borderRadius: 12, padding: '13px 0', textAlign: 'center', boxShadow: '0 12px 28px rgba(30,26,23,0.25)' }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 43, color: p.aksenTeks }}>MAKIN KAYA</span>
        </div>
      </div>
    </Keluar>
  );
};

// ---------- Segmen B · Matematika sederhana (K3–K4) ----------
const SegB: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const kalk = ramp(t, 2.2, 1.0);
  const k3Keluar = ramp(t, 2.8, 0.45);
  return (
    <Keluar mulai={7.35} dur={0.5} varian="susut">
      <LatarMode mode="terang" />
      <div style={{ opacity: 1 - k3Keluar, transform: `scale(${1 - k3Keluar * 0.1}) translateY(${-k3Keluar * 44}px)` }}>
        <div style={{ ...ISI, top: 500 }}>
          <Frasa at={0} size={58} font="Playfair" italic color={p.sub} varian="diagKa">kedengarannya kejam,</Frasa>
          <Frasa at={W(2, 2) - W(2, 0)} size={44} font="Playfair" italic color={p.sub} varian="pudar" style={{ marginTop: 2 }}>tapi</Frasa>
          <Frasa at={W(2, 3) - W(2, 0)} size={99} varian="diagKi" style={{ marginTop: 10 }}>MATEMATIKANYA</Frasa>
          <Frasa at={W(2, 4) - W(2, 0)} size={99} color={p.aksen} varian="putar">SEDERHANA</Frasa>
        </div>
        <div style={{ position: 'absolute', left: 465, top: 986 }}>
          <svg width="150" height="186" viewBox="0 0 150 186">
            <rect x="8" y="8" width="134" height="170" rx="14" fill="none" stroke={p.teks} strokeWidth="6" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - kalk)} />
            <rect x="26" y="26" width="98" height="34" rx="7" fill={p.aksenWadah} opacity={kalk} />
            <text x="75" y="52" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="24" fill={p.aksenWadahTeks} opacity={ramp(t, 2.85, 0.35)}>10%</text>
            {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
              <circle key={`${r}${c}`} cx={44 + c * 31} cy={88 + r * 28} r="7" fill={p.sub} opacity={Math.min(Math.max(kalk * 3 - (r * 3 + c) * 0.3, 0), 1)} />
            )))}
            <rect x="36" y="152" width="34" height="12" rx="4" fill={p.pos} opacity={ramp(t, 2.95, 0.3)} />
            <rect x="80" y="152" width="34" height="12" rx="4" fill={p.aksen} opacity={ramp(t, 3.05, 0.3)} />
          </svg>
        </div>
      </div>
      {/* K4 */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: 'Anton, sans-serif', fontSize: 620, color: p.aksenWadah, opacity: 0.5 * ramp(t, 3.0, 0.6), zIndex: 0 }}>%</div>
      <div style={{ ...ISI, top: 516, zIndex: 1 }}>
        <Frasa at={W(3, 0) - W(2, 0)} size={66} varian="kiri">IMBAL HASIL DIHITUNG</Frasa>
        <Frasa at={W(3, 4) - W(2, 0)} size={55} font="Playfair" italic color={p.sub} varian="pudar" style={{ marginTop: 6 }}>dalam persen,</Frasa>
        <Frasa at={W(3, 5) - W(2, 0)} size={44} font="Playfair" italic color={p.sub} varian="pudar" style={{ marginTop: 2 }}>dan</Frasa>
        <Frasa at={W(3, 6) - W(2, 0)} size={74} varian="kanan" style={{ marginTop: 8 }}>persen <span style={{ color: p.aksen }}>TIDAK PEDULI</span></Frasa>
        <Frasa at={W(3, 9) - W(2, 0)} size={47} font="Jakarta" color={p.sub} varian="diagKa" style={{ marginTop: 8 }}>pada besarnya modalmu</Frasa>
      </div>
    </Keluar>
  );
};

// ---------- Segmen C · Bukti matematika (K5–K7, tipografi di atas diagram) ----------
const SegC: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  return (
    <Keluar mulai={16.85} dur={0.6} varian="pudar">
      {/* K5–K6 dieja LENGKAP kata per kata di pita atas; diagram di bawah
          membuktikan angkanya. Tiap baris memudar saat kalimat berikutnya
          mulai, digantikan barisnya. */}
      <BarisEja kal={4} basis={W(4, 0)} keluar={W(5, 0) - W(4, 0)} style={{ top: 512 }} />
      <BarisEja kal={5} basis={W(4, 0)} keluar={W(6, 0) - W(4, 0)} style={{ top: 512 }} />
      {/* K7: kata pembuka + tiga stempel SAMA */}
      <Frasa at={W(6, 0) - W(4, 0)} size={40} font="Playfair" italic color={p.sub} varian="pudar" style={{ position: 'absolute', left: 90, width: 900, top: 446 }}>persentasenya</Frasa>
      <div style={{ position: 'absolute', left: 96, top: 492 }}>
        <Stempel text="PERSEN SAMA" at={W(6, 1) - W(4, 0)} gaya="garis" warna={p.aksen} size={37} rotate={-6} />
      </div>
      <div style={{ position: 'absolute', left: 386, top: 492 }}>
        <Stempel text="RISIKO SAMA" at={W(6, 3) - W(4, 0)} gaya="garis" warna={p.aksen} size={37} rotate={3} />
      </div>
      <div style={{ position: 'absolute', left: 668, top: 492 }}>
        <Stempel text="ILMU SAMA" at={W(6, 5) - W(4, 0)} gaya="garis" warna={p.aksen} size={37} rotate={-3} />
      </div>
      <div style={{ opacity: 1 - ramp(t, W(6, 0) - W(4, 0), 0.3) }}>
        <Frasa at={W(5, 0) - W(4, 0)} size={25} font="Jakarta" color={p.sub} varian="pudar" style={{ position: 'absolute', left: 190, width: 700, top: 806 }}>satu diagram · angka persis, tinggi batang dimampatkan</Frasa>
      </div>
      <Frasa at={W(6, 6) - W(4, 0)} size={42} font="Jakarta" color={p.teks} varian="naik" style={{ position: 'absolute', left: 90, width: 900, top: 602 }}>tapi hasilnya terpaut</Frasa>
      <Frasa at={W(6, 9) - W(4, 0)} size={185} color={p.aksen} varian="zoom" style={{ position: 'absolute', left: 90, width: 900, top: 668, textShadow: '0 10px 44px rgba(249,237,225,0.95)' }}>10.000×<span style={{ fontSize: 56, color: p.sub }}> KALI LIPAT</span></Frasa>
      <Frasa at={W(6, 13) - W(4, 0)} size={40} font="Playfair" italic color={p.sub} varian="diagKi" style={{ position: 'absolute', left: 90, width: 900, top: 884 }}>karena titik awalnya berbeda.</Frasa>
    </Keluar>
  );
};

// ---------- Segmen D · Bunga majemuk (K8–K9) ----------
const SegD: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const progres = interpolate(t, [1.0, 4.68, 5.1, 8.38, 9.42], [0, 0.42, 0.42, 0.8, 0.86], CLAMP);
  const susut = ramp(t, 5.1, 0.55);
  const roket = ramp(t, 8.72, 0.4);
  const coretRoket = ramp(t, 8.98, 0.3);
  const roketHilang = ramp(t, 9.3, 0.35);
  return (
    <Keluar mulai={9.95} dur={0.5} varian="turun">
      <LatarMode mode="terang" />
      <div style={{ ...ISI, top: 472, transform: `scale(${1 - susut * 0.26}) translateY(${-susut * 66}px)`, transformOrigin: '50% 0%' }}>
        <Frasa at={0} size={88} varian="diagKi">BUNGA MAJEMUK</Frasa>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20, marginTop: 6 }}>
          <Frasa at={W(7, 2) - W(7, 0)} size={50} font="Playfair" italic color={p.sub} varian="pudar">memang</Frasa>
          <Frasa at={W(7, 3) - W(7, 0)} size={88} color={p.pos}>BEKERJA</Frasa>
        </div>
        <Frasa at={W(7, 4) - W(7, 0)} size={48} font="Playfair" italic color={p.sub} varian="diagKa" style={{ marginTop: 6 }}>hanya saja ia bekerja dengan</Frasa>
        <Frasa at={W(7, 9) - W(7, 0)} size={84} varian="zoom" style={{ marginTop: 8 }}>SABAR dan LAMBAT</Frasa>
      </div>
      <div style={{ ...ISI, top: 806 }}>
        <Frasa at={W(8, 0) - W(7, 0)} size={43} font="Jakarta" color={p.sub} varian="kiri">bagi modal kecil, investasi yang jujur</Frasa>
        <Frasa at={W(8, 5) - W(7, 0)} size={43} font="Jakarta" color={p.sub} varian="pudar">menawarkan</Frasa>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
          <Frasa at={W(8, 7) - W(7, 0)} size={80} color={p.pos} align="left" varian="kanan">PERTUMBUHAN</Frasa>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: 1 - roketHilang }}>
            <svg width="86" height="118" viewBox="0 0 86 118">
              <path d="M43,6 C58,22 64,44 64,66 L58,84 L28,84 L22,66 C22,44 28,22 43,6 Z" fill="none" stroke={p.teks} strokeWidth="5" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - roket)} />
              <circle cx="43" cy="46" r="9" fill="none" stroke={p.teks} strokeWidth="5" opacity={roket} />
              <path d="M28,84 L16,104 M58,84 L70,104 M43,88 L43,108" stroke={p.aksen} strokeWidth="5" strokeLinecap="round" opacity={roket} />
              <line x1="8" y1="108" x2="78" y2="14" stroke={p.neg} strokeWidth="7" strokeLinecap="round" strokeDasharray={100} pathLength={100} strokeDashoffset={100 * (1 - coretRoket)} />
              <line x1="8" y1="14" x2="78" y2="108" stroke={p.neg} strokeWidth="7" strokeLinecap="round" strokeDasharray={100} pathLength={100} strokeDashoffset={100 * (1 - coretRoket)} />
            </svg>
            <Frasa at={W(8, 8) - W(7, 0)} size={44} font="Playfair" italic color={p.neg} align="left" varian="kiri">bukan<br />pelarian</Frasa>
          </div>
        </div>
      </div>
      <KurvaMajemuk mode="terang" progres={progres} progresSumbu={ramp(t, 0.1, 1.0)} style={{ left: 176, top: 1000, transform: 'scale(0.72)', transformOrigin: '0 0' }} />
    </Keluar>
  );
};

/**
 * Latar SegE sebagai lapisan TERPISAH yang dirender sebelum PonselSeq:
 * ponsel duduk di atas latar tetapi selalu di BELAKANG teks SegE
 * (audit v2 temuan 4). Waktu lokal sama dengan Sequence SegE (dari W(9,0)).
 */
const LatarSegE: React.FC = () => {
  const t = useT();
  const p = palet('gelap');
  const retakGaris = ramp(t, 0.15, 1.0);
  const kisi = ramp(t, W(12, 0) - W(9, 0), 0.9);
  return (
    <>
      <LatarMode mode="gelap" />
      {/* kisi titik redup (tempat yang jarang tersentuh) */}
      <svg style={{ position: 'absolute', left: 0, top: 300 }} width="1080" height="1100" opacity={0.13 * kisi}>
        {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 13 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={50 + c * 82} cy={40 + r * 88} r="3.4" fill={p.sub} />
        )))}
      </svg>
      {/* retakan di bawah bingkai — pita bawah bebas (Format 2 tanpa
          caption), kartu janji terbit darinya */}
      <svg style={{ position: 'absolute', left: 0, top: 1252 }} width="1080" height="120">
        <polyline points="0,72 140,54 262,76 392,50 522,72 662,52 792,74 922,56 1080,68" fill="none" stroke={p.aksen} strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - retakGaris)} />
        <polyline points="392,50 448,96 520,110" fill="none" stroke={p.aksen} strokeWidth="3" opacity={0.7} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - retakGaris)} />
      </svg>
    </>
  );
};

// ---------- Segmen E · Penjual mimpi (K10–K15, GELAP) ----------
const SegE: React.FC = () => {
  const t = useT();
  const p = palet('gelap');
  const keluarKartu = ramp(t, 3.62, 0.5);
  const cepatKeluar = ramp(t, W(10, 13) - W(9, 0), 0.3);
  const k12Keluar = ramp(t, W(12, 0) - W(9, 0) - 0.25, 0.35);
  const k13Keluar = ramp(t, W(13, 0) - W(9, 0) - 0.25, 0.35);
  const k14Keluar = ramp(t, W(14, 0) - W(9, 0) - 0.22, 0.35);
  const kartuJanji = [
    { teks: 'CUAN CEPAT', pada: 1.82, x: 96 },
    { teks: 'UNTUNG BESAR', pada: 2.22, x: 396 },
    { teks: 'TANPA RISIKO', pada: 2.62, x: 696 },
  ];
  return (
    <Keluar mulai={29.0} dur={0.4} varian="pudar">
      {/* K10 — keluar saat K11 masuk (ponsel mulai terbangun) */}
      <div style={{ ...ISI, top: 512, opacity: 1 - ramp(t, W(10, 0) - W(9, 0), 0.35), transform: `translateY(${-ramp(t, W(10, 0) - W(9, 0), 0.35) * 60}px)` }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 20 }}>
          <Frasa at={W(9, 0) - W(9, 0)} size={62} color={p.aksen} varian="kanan" style={{ textShadow: HALO_GELAP }}>DI CELAH KEKECEWAAN</Frasa>
          <Frasa at={W(9, 3) - W(9, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar" style={{ textShadow: HALO_GELAP }}>itulah</Frasa>
        </div>
        <Frasa at={W(9, 4) - W(9, 0)} size={88} color={p.teks} varian="kiri" style={{ marginTop: 10, textShadow: HALO_GELAP }}>PENJUAL MIMPI MASUK</Frasa>
      </div>
      {kartuJanji.map((k, i) => (
        <div key={i} style={{ position: 'absolute', left: k.x, top: 1212, transform: `translateY(${(1 - ramp(t, k.pada, 0.45)) * 130 + keluarKartu * 120}px)`, opacity: ramp(t, k.pada, 0.45) * (1 - keluarKartu) }}>
          <div style={{ backgroundColor: p.lapis3, border: `3px solid ${p.garisRedup}`, borderRadius: 16, padding: '14px 22px', textAlign: 'center' }}>
            <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 32, color: p.aksen }}>{k.teks}</span>
          </div>
        </div>
      ))}
      {/* K11 — tiga stempel nama skema (pelat belakang solid: teks menang atas ponsel) */}
      <div style={{ position: 'absolute', left: 90, top: 700, display: 'flex', flexDirection: 'column', gap: 20, opacity: 1 - cepatKeluar, transform: `translateX(${-cepatKeluar * 90}px)` }}>
        {([
          { teks: 'JUDI ONLINE', pada: W(10, 0) - W(9, 0), varian: 'kiri' as const },
          { teks: 'SKEMA PONZI', pada: W(10, 2) - W(9, 0), varian: 'kanan' as const },
          { teks: 'MLM BERKEDOK SYARIAH', pada: W(10, 5) - W(9, 0), varian: 'diagKi' as const },
        ]).map((s, i) => (
          <React.Fragment key={i}>
            {i === 2 && (
              <Frasa at={W(10, 4) - W(9, 0)} size={32} font="Playfair" italic color={p.aksen} align="left" varian="pudar" style={{ paddingLeft: 26, textShadow: HALO_GELAP }}>dan</Frasa>
            )}
            <Frasa at={s.pada} size={42} color={p.aksen} align="left" varian={s.varian} style={{ border: `4px solid ${p.aksen}`, borderRadius: 14, padding: '8px 22px', width: 'fit-content', backgroundColor: 'rgba(11,10,8,0.88)', boxShadow: '0 10px 30px rgba(0,0,0,0.55)' }}>{s.teks}</Frasa>
          </React.Fragment>
        ))}
        {/* penutup kalimat K11: barang yang dijual ketiganya */}
        <Frasa at={W(10, 8) - W(9, 0)} size={38} font="Jakarta" color={p.teks} align="left" varian="kiri" style={{ marginTop: 6, textShadow: HALO_GELAP }}>menjual satu barang<br />yang sama:</Frasa>
      </div>
      <div style={{ position: 'absolute', left: 90, top: 700, opacity: 1 - ramp(t, W(11, 0) - W(9, 0), 0.3), transform: `translateX(${-ramp(t, W(11, 0) - W(9, 0), 0.3) * 90}px)` }}>
        <Frasa at={W(10, 13) - W(9, 0)} size={104} color={p.aksen} align="left" varian="zoom" style={{ textShadow: HALO_GELAP }}>KECEPATAN</Frasa>
      </div>
      {/* K12 */}
      <div style={{ ...ISI, top: 452, opacity: 1 - k12Keluar }}>
        <Frasa at={W(11, 0) - W(9, 0)} size={36} font="Jakarta" color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>mereka tidak menjual</Frasa>
      </div>
      <div style={{ ...ISI, top: 512, opacity: 1 - k12Keluar }}>
        <div style={{ position: 'relative', width: 'fit-content' }}>
          <Frasa at={W(11, 0) - W(9, 0)} size={56} color={p.teks} align="left" varian="kiri" style={{ textShadow: HALO_GELAP }}>BUKAN IMBAL HASIL</Frasa>
          <div style={{ position: 'absolute', left: -6, right: -6, top: '52%', height: 6, backgroundColor: p.neg, borderRadius: 3, transform: `scaleX(${ramp(t, W(11, 3) - W(9, 0), 0.35)})`, transformOrigin: '0 50%' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 16 }}>
          <Frasa at={W(11, 5) - W(9, 0)} size={36} font="Jakarta" color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>mereka menjual</Frasa>
          <Frasa at={W(11, 7) - W(9, 0)} size={97} font="Playfair" italic color={p.aksen} align="left" style={{ textShadow: HALO_GELAP }}>harapan</Frasa>
        </div>
        <Frasa at={W(11, 8) - W(9, 0)} size={45} font="Jakarta" color={p.teks} align="left" varian="naik" style={{ marginTop: 8, textShadow: HALO_GELAP }}>berubah nasib dalam semalam</Frasa>
      </div>
      {/* K13 */}
      <div style={{ ...ISI, top: 452, opacity: 1 - k13Keluar }}>
        <Frasa at={W(12, 0) - W(9, 0)} size={38} font="Jakarta" color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>Dan harapan itu</Frasa>
      </div>
      <div style={{ ...ISI, top: 512, opacity: 1 - k13Keluar }}>
        <Frasa at={W(12, 3) - W(9, 0)} size={80} color={p.aksen} align="left" varian="kanan" style={{ textShadow: HALO_GELAP }}>PALING LAKU</Frasa>
        <Frasa at={W(12, 5) - W(9, 0)} size={40} font="Jakarta" color={p.teks} align="left" varian="pudar" style={{ marginTop: 12, textShadow: HALO_GELAP }}>di tempat yang paling jarang</Frasa>
        <Frasa at={W(12, 10) - W(9, 0)} size={40} font="Jakarta" color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>tersentuh literasi keuangan</Frasa>
      </div>
      {/* K14 — empati */}
      <div style={{ ...ISI, top: 540, opacity: 1 - k14Keluar }}>
        <Frasa at={W(13, 0) - W(9, 0)} size={50} font="Playfair" italic color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>bukan karena orangnya bodoh,</Frasa>
        <Frasa at={W(13, 5) - W(9, 0)} size={50} font="Playfair" italic color={p.teks} align="left" varian="pudar" style={{ marginTop: 12, textShadow: HALO_GELAP }}>tapi karena tidak ada yang pernah</Frasa>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14 }}>
          <Frasa at={W(13, 10) - W(9, 0)} size={50} font="Playfair" italic color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>menjelaskan</Frasa>
          <Frasa at={W(13, 11) - W(9, 0)} size={60} color={p.aksen} align="left" style={{ textShadow: HALO_GELAP }}>MATEMATIKA</Frasa>
          <Frasa at={W(13, 12) - W(9, 0)} size={50} font="Playfair" italic color={p.teks} align="left" varian="pudar" style={{ textShadow: HALO_GELAP }}>tadi</Frasa>
        </div>
        <Frasa at={W(13, 13) - W(9, 0)} size={50} font="Playfair" italic color={p.teks} align="left" varian="pudar" style={{ marginTop: 12, textShadow: HALO_GELAP }}>kepada mereka.</Frasa>
      </div>
      <div style={{ position: 'absolute', left: 90, top: 1058, opacity: 0.16 * ramp(t, W(13, 11) - W(9, 0), 0.6) }}>
        <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 92, color: p.teks }}>10.000×</span>
      </div>
      {/* K15 — aforisme */}
      <div style={{ ...ISI, top: 520 }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18 }}>
          <Frasa at={W(14, 0) - W(9, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar" style={{ textShadow: HALO_GELAP }}>Selama</Frasa>
          <Frasa at={W(14, 1) - W(9, 0)} size={74} color={p.teks} varian="kiri" style={{ textShadow: HALO_GELAP }}>KEBENARAN</Frasa>
          <Frasa at={W(14, 2) - W(9, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar" style={{ textShadow: HALO_GELAP }}>terasa terlalu</Frasa>
          <Frasa at={W(14, 4) - W(9, 0)} size={74} color={p.teks} varian="zoom" style={{ textShadow: HALO_GELAP }}>LAMBAT</Frasa>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18, marginTop: 22 }}>
          <Frasa at={W(14, 5) - W(9, 0)} size={74} color={p.teks} varian="kanan" style={{ textShadow: HALO_GELAP }}>KEBOHONGAN</Frasa>
          <Frasa at={W(14, 6) - W(9, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar" style={{ textShadow: HALO_GELAP }}>yang</Frasa>
          <Frasa at={W(14, 7) - W(9, 0)} size={74} color={p.aksen} style={{ textShadow: HALO_GELAP }}>CEPAT</Frasa>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18, marginTop: 22 }}>
          <Frasa at={W(14, 8) - W(9, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar" style={{ textShadow: HALO_GELAP }}>akan</Frasa>
          <Frasa at={W(14, 9) - W(9, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar" style={{ textShadow: HALO_GELAP }}>selalu punya</Frasa>
          <Frasa at={W(14, 11) - W(9, 0)} size={74} color={p.teks} varian="naik" style={{ textShadow: HALO_GELAP }}>PEMBELI</Frasa>
        </div>
      </div>
    </Keluar>
  );
};

/** Ponsel retak sebagai Sequence sendiri: terbangun K11, menyala K12–K13, meredup K14, mengecil di bawah aforisme K15. */
const PonselSeq: React.FC = () => {
  const t = useT(); // lokal terhadap awal Sequence (abs 50,12)
  const abs = t + W(10, 0);
  const turun = ramp(abs, W(13, 0) - 0.1, 0.8);
  const kecil = ramp(abs, W(14, 0) - 0.2, 0.8);
  const skala = (1 - turun * 0.22) * (1 - kecil * 0.3);
  // ZONA LARANGAN TEKS (revisi v3, Gerbang Anti-Cacat Visual butir 1):
  // ponsel duduk di top 830 — SELURUH blok teks K12–K13 (y 452..~760)
  // berada di atasnya dan tidak pernah tertimpa pada frame mana pun.
  // Garis retakan latar di ±1252 adalah dekorasi di BELAKANG ponsel,
  // bukan teks, jadi ponsel berdiri di depannya dengan wajar.
  return (
    <div style={{ transform: `scale(${skala}) translateY(${turun * 215 + kecil * 80}px)`, transformOrigin: '85% 20%', position: 'absolute', inset: 0 }}>
      <PonselRetak
        mode="gelap"
        gambar={ramp(abs, W(10, 0) + 0.2, 1.3)}
        retak={interpolate(abs, [W(10, 7), W(12, 12)], [0.12, 1], CLAMP)}
        nyala={interpolate(abs, [W(11, 0), W(12, 0), W(12, 9)], [0.3, 0.75, 1], CLAMP)}
        redup={ramp(abs, W(13, 0), 1.9)}
        lebar={330}
        style={{ left: 656, top: 830 }}
      />
    </div>
  );
};

// ---------- Segmen F · Jawaban jujur (K16–K18) ----------
const SegF: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  // DISIPLIN TRANSISI K16→K17 (Gerbang Anti-Cacat Visual butir 1):
  // blok K16 keluar TUNTAS (lokal 4,28–4,70) SEBELUM baris pembuka K17
  // boleh masuk (4,86) — teks kalimat berikutnya tidak pernah bocor di
  // atas blok yang masih tampil. K17 pun keluar tuntas (9,01–9,41)
  // sebelum judul K18 masuk (9,56).
  const k16Keluar = ramp(t, W(16, 0) - W(15, 0) - 0.28, 0.42);
  const k17Keluar = ramp(t, W(17, 0) - W(15, 0) - 0.55, 0.4);
  const perisai = ramp(t, W(16, 6) - W(15, 0), 0.7);
  const tunas = ramp(t, W(16, 8) - W(15, 0), 0.7);
  const bola = ramp(t, W(16, 9) - W(15, 0), 0.45);
  const bolaCoret = ramp(t, W(16, 9) - W(15, 0) + 0.35, 0.3);
  const bolaKeluar = ramp(t, W(16, 9) - W(15, 0) + 0.62, 0.4);
  const jawab = spring({ frame: Math.round((t - (W(15, 8) - W(15, 0))) * FPS), fps: FPS, config: { damping: 12, stiffness: 200 } });
  return (
    <Keluar mulai={15.35} dur={0.55} varian="turun">
      <LatarMode mode="terang" />
      <div style={{ ...ISI, top: 446, transform: `translateY(${-k16Keluar * 80}px) scale(${1 - k16Keluar * 0.05})`, transformOrigin: '50% 0%', opacity: 1 - k16Keluar }}>
        {/* pengisi bingkai ketukan K16 (Gerbang butir 5): tanda tanya
            raksasa samar + tumpukan koin kecil, setia pada narasi
            pertanyaan modal kecil; keluar bersama bloknya */}
        <div style={{ position: 'absolute', left: 540, top: 420, fontFamily: 'Anton, sans-serif', fontSize: 400, lineHeight: 1, color: p.aksenWadah, opacity: 0.55 * ramp(t, W(15, 1) - W(15, 0), 0.5) }}>?</div>
        <svg style={{ position: 'absolute', left: 30, top: 838, opacity: ramp(t, 1.4, 0.5) }} width="170" height="120" viewBox="0 0 170 120">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0 ${-i * 17})`}>
              <ellipse cx="62" cy="100" rx="52" ry="14" fill={p.aksenWadah} stroke={p.aksen} strokeWidth="3.5" />
              <ellipse cx="62" cy="96" rx="52" ry="14" fill={p.aksenWadah} stroke={p.aksen} strokeWidth="3.5" />
            </g>
          ))}
          <text x="62" y="103" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="17" fill={p.aksenWadahTeks}>Rp</text>
          <path d="M118,96 C118,74 118,64 118,50" fill="none" stroke={p.pos} strokeWidth="6" strokeLinecap="round" />
          <path d="M118,62 C102,62 92,52 90,36 C106,38 116,46 118,62 Z" fill="none" stroke={p.pos} strokeWidth="4.5" />
          <path d="M118,50 C134,50 144,40 146,24 C130,26 120,34 118,50 Z" fill="none" stroke={p.pos} strokeWidth="4.5" />
        </svg>
        <Frasa at={W(15, 0) - W(15, 0)} size={46} font="Playfair" italic color={p.sub} varian="pudar">Lalu,</Frasa>
        <FrasaKata at={W(15, 1) - W(15, 0)} teks="APAKAH ORANG BER-MODAL KECIL" size={58} arah={['kiri', 'naik', 'kanan', 'diagKi']} jedaKata={0.11} style={{ marginTop: 8 }} />
        <Frasa at={W(15, 5) - W(15, 0)} size={66} varian="kanan" style={{ marginTop: 8 }}>TIDAK USAH BERINVESTASI?</Frasa>
        <div style={{ transform: `rotate(${-2 * jawab}deg) scale(${jawab})`, opacity: jawab, marginTop: 26, textAlign: 'center' }}>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 102, color: p.teks }}>JUSTRU </span>
          <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 102, color: p.aksen, borderBottom: `10px solid ${p.aksen}` }}>TETAP HARUS</span>
        </div>
      </div>
      {/* K17 — baris pembuka masuk SETELAH blok K16 tuntas keluar */}
      <div style={{ ...ISI, top: 428, opacity: 1 - k17Keluar }}>
        <Frasa at={W(16, 0) - W(15, 0) + 0.3} size={40} font="Jakarta" color={p.sub} varian="pudar">Tapi sadari peran aslinya:</Frasa>
      </div>
      <div style={{ ...ISI, top: 496, opacity: 1 - k17Keluar }}>
        <Frasa at={W(16, 5) - W(15, 0)} size={47} font="Jakarta" color={p.sub} varian="pudar">investasi adalah</Frasa>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 150, marginTop: 30 }}>
          <div style={{ textAlign: 'center' }}>
            <svg width="170" height="190" viewBox="0 0 100 112">
              <path d="M50,4 L90,19 V54 C90,80 73,96 50,106 C27,96 10,80 10,54 V19 Z" fill="none" stroke={p.aksen} strokeWidth="6" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - perisai)} />
              <path d="M32,56 L45,69 L70,40" fill="none" stroke={p.pos} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.max(perisai - 0.55, 0) / 0.45)} />
            </svg>
            <Frasa at={W(16, 6) - W(15, 0)} size={45} varian="kiri">PENJAGA</Frasa>
          </div>
          <Frasa at={W(16, 7) - W(15, 0)} size={44} font="Playfair" italic color={p.sub} varian="pudar">dan</Frasa>
          <div style={{ textAlign: 'center' }}>
            <svg width="170" height="190" viewBox="0 0 100 112">
              <path d="M50,106 C50,78 50,62 50,44" fill="none" stroke={p.pos} strokeWidth="6" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - tunas)} />
              <path d="M50,58 C32,58 20,46 18,28 C36,30 48,40 50,58 Z" fill="none" stroke={p.pos} strokeWidth="5" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.max(tunas - 0.3, 0) / 0.7)} />
              <path d="M50,44 C68,44 80,32 82,14 C64,16 52,26 50,44 Z" fill="none" stroke={p.pos} strokeWidth="5" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - Math.max(tunas - 0.45, 0) / 0.55)} />
              <line x1="22" y1="106" x2="78" y2="106" stroke={p.garis} strokeWidth="6" strokeLinecap="round" opacity={tunas} />
            </svg>
            <Frasa at={W(16, 8) - W(15, 0)} size={45} varian="kanan">PENUMBUH</Frasa>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1030, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: 1 - bolaKeluar, transform: `translateY(${bolaKeluar * 150}px)` }}>
        <svg width="104" height="104" viewBox="0 0 104 104">
          <circle cx="52" cy="52" r="44" fill="none" stroke={p.teks} strokeWidth="6" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - bola)} />
          {[30, 52, 74].map((x) => [34, 56].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.5" fill={p.sub} opacity={bola} />))}
          <line x1="18" y1="86" x2="86" y2="18" stroke={p.neg} strokeWidth="8" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - bolaCoret)} />
          <line x1="18" y1="18" x2="86" y2="86" stroke={p.neg} strokeWidth="8" strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - bolaCoret)} />
        </svg>
        <Frasa at={W(16, 9) - W(15, 0)} size={52} color={p.sub} varian="diagKa">bukan LOTERE</Frasa>
      </div>
      {/* K18 — judul memakai warna tinta UTAMA (bukan sub redup) */}
      <div style={{ ...ISI, top: 462 }}>
        <Frasa at={W(17, 0) - W(15, 0)} size={60} varian="jatuh">MESIN PENGUBAH NASIB</Frasa>
        <Frasa at={W(17, 5) - W(15, 0)} size={60} varian="diagKa" style={{ marginTop: 4 }}>YANG SEBENARNYA ADALAH</Frasa>
      </div>
      <TigaPilar
        mode="terang"
        t0={W(15, 0)}
        pilar={[
          { label: 'PENGHASILAN NAIK', motif: 'tangga', pada: W(17, 6) },
          { label: 'SETORAN KONSISTEN', motif: 'koin', pada: W(17, 9) },
          { label: 'WAKTU PANJANG', motif: 'waktu', pada: W(17, 12) },
        ]}
        lintelPada={W(17, 15) + 0.05}
        lintelTeks=""
        style={{ left: 90, top: 740 }}
      />
      {/* kata sambung K18 di PITA BERSIH khusus (y 640, di antara judul
          yang berakhir ±600 dan lintel yang mulai 740): tinta utama,
          sepenuhnya terlihat, tidak pernah tertutup balok lintel
          (Gerbang Anti-Cacat Visual butir 1) */}
      {([
        { teks: 'yang', pada: W(17, 7) - W(15, 0), left: 180 },
        { teks: 'yang', pada: W(17, 10) - W(15, 0), left: 480 },
        { teks: 'dan', pada: W(17, 12) - W(15, 0), left: 630 },
        { teks: 'yang', pada: W(17, 14) - W(15, 0), left: 780 },
      ]).map((k, i) => (
        <div key={i} style={{ position: 'absolute', left: k.left, top: 640, width: 120, textAlign: 'center' }}>
          <Frasa at={k.pada} size={34} font="Playfair" italic varian="pudar">{k.teks}</Frasa>
        </div>
      ))}
      {/* pondasi berundak di bawah pilar (isi bingkai ketukan K18,
          Gerbang butir 5): mesin ini berdiri di atas dasar yang kokoh */}
      {([880, 790, 700] as const).map((lebar, i) => (
        <div key={i} style={{ position: 'absolute', left: 540 - lebar / 2, top: 1346 + i * 32, width: lebar, height: 24, backgroundColor: [p.lapis3, p.lapis4, p.lapis2][i], border: `4px solid ${p.garis}`, borderRadius: 9, boxSizing: 'border-box', transform: `scaleX(${ramp(t, W(17, 6) - W(15, 0) + i * 0.15, 0.4)})` }} />
      ))}
    </Keluar>
  );
};

// ---------- Segmen G · Klimaks (K19) ----------
const SegG: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const redup = ramp(t, W(18, 16) - W(18, 0), 0.25);
  const dirimu = spring({ frame: Math.round((t - (W(18, 16) - W(18, 0))) * FPS), fps: FPS, config: { damping: 11, stiffness: 210 } });
  return (
    <Keluar mulai={5.95} dur={0.4} varian="pudar">
      <LatarMode mode="terang" />
      <div style={{ ...ISI, top: 540, opacity: 1 - redup * 0.88 }}>
        <Frasa at={0} size={57} varian="kiri">SIAPA PUN YANG MENJANJIKANMU</Frasa>
        <Frasa at={W(18, 4) - W(18, 0)} size={86} color={p.aksen} varian="zoom" style={{ marginTop: 12 }}>KAYA MENDADAK</Frasa>
        <Frasa at={W(18, 6) - W(18, 0)} size={60} varian="kanan" style={{ marginTop: 12 }}>DARI MODAL KECIL,</Frasa>
        <Frasa at={W(18, 9) - W(18, 0)} size={60} varian="diagKi" style={{ marginTop: 10 }}>SEDANG MENJUAL SESUATU,</Frasa>
        <Frasa at={W(18, 12) - W(18, 0)} size={56} color={p.sub} varian="pudar" style={{ marginTop: 12 }}>dan sesuatu itu biasanya adalah</Frasa>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 742, textAlign: 'center', transform: `scale(${dirimu}) rotate(${(1 - dirimu) * -2.5}deg)`, opacity: dirimu }}>
        <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 238, color: p.teks, letterSpacing: 2 }}>DIRIMU</span>
        <div style={{ width: 640, height: 12, backgroundColor: p.aksen, borderRadius: 6, margin: '10px auto 0' }} />
      </div>
    </Keluar>
  );
};

// ---------- Segmen H · Penutup CTA gabungan (K20) ----------
const SegH: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const tekan = interpolate(t, [W(19, 12) - W(19, 0), W(19, 12) - W(19, 0) + 0.18, W(19, 12) - W(19, 0) + 0.4], [1, 0.9, 1], CLAMP);
  return (
    <>
      <LatarMode mode="terang" />
      <div style={{ ...ISI, top: 540, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg width="92" height="112" viewBox="0 0 92 112">
            <path d="M14,6 H78 V106 L46,80 L14,106 Z" fill={p.aksen} opacity={ramp(t, 0, 0.4)} />
          </svg>
        </div>
        <Frasa at={0} size={96} varian="naik" style={{ marginTop: 14 }}>SIMPAN</Frasa>
        <Frasa at={W(19, 3) - W(19, 0)} size={41} font="Jakarta" color={p.sub} varian="pudar" style={{ marginTop: 12 }}>kalimat ini, sebelum menyentuh aplikasi<br />apa pun yang menjanjikan cuan instan</Frasa>
        <Frasa at={W(19, 12) - W(19, 0)} size={40} font="Playfair" italic color={p.sub} varian="pudar" style={{ marginTop: 22 }}>dan</Frasa>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
          <div style={{ transform: `scale(${tekan})` }}>
            <Frasa at={W(19, 13) - W(19, 0)} size={44} font="Baloo" varian="zoom" color={p.aksenTeks} style={{ backgroundColor: p.aksen, padding: '14px 38px', borderRadius: 999, boxShadow: '0 14px 34px rgba(30,26,23,0.3)' }}>
              IKUTI @wealthnestidn
            </Frasa>
          </div>
        </div>
        <Frasa at={W(19, 16) - W(19, 0)} size={46} font="Playfair" italic color={p.teks} varian="diagKi" style={{ marginTop: 40 }}>untuk psikologi uang yang jujur,<br />tanpa janji manis</Frasa>
      </div>
    </>
  );
};

// ---------- Komposisi utama ----------
export const VideoOpini: React.FC = () => {
  useFontsReady(['40px Anton', 'italic 700 40px Playfair', '700 40px Jakarta', '800 40px Baloo']);
  const rentangGelap = { dari: W(9, 0), sampai: W(15, 0) };
  const CUES: { t: number; f: string; v: number }[] = [
    { t: 0.02, f: 'pop.wav', v: 0.4 }, { t: W(0, 6), f: 'pop.wav', v: 0.35 }, { t: W(0, 8), f: 'turun.wav', v: 0.4 },
    { t: W(1, 0), f: 'geser-kertas.wav', v: 0.3 }, { t: W(1, 7), f: 'pop.wav', v: 0.45 }, { t: W(1, 9), f: 'naik.wav', v: 0.35 }, { t: W(1, 11), f: 'naik.wav', v: 0.4 },
    { t: W(2, 0), f: 'whoosh-bulu.wav', v: 0.22 }, { t: W(2, 3), f: 'pop.wav', v: 0.4 }, { t: W(2, 4), f: 'pop.wav', v: 0.45 },
    { t: W(3, 7), f: 'pop.wav', v: 0.4 }, { t: W(4, 0) - 0.35, f: 'whoosh.wav', v: 0.3 },
    { t: W(4, 3), f: 'tik-koin.wav', v: 0.5 }, { t: W(4, 6) + 0.72, f: 'ding.wav', v: 0.3 },
    { t: W(4, 8), f: 'tik-koin.wav', v: 0.45 }, { t: W(4, 11) + 0.45, f: 'ding.wav', v: 0.28 },
    { t: W(5, 3), f: 'tik-koin.wav', v: 0.5 }, { t: W(5, 5) + 0.3, f: 'ding.wav', v: 0.5 },
    { t: W(5, 7), f: 'tik-koin.wav', v: 0.5 }, { t: W(5, 10) + 0.28, f: 'ding.wav', v: 0.6 },
    { t: W(6, 1), f: 'pop.wav', v: 0.4 }, { t: W(6, 3), f: 'pop.wav', v: 0.4 }, { t: W(6, 5), f: 'pop.wav', v: 0.4 },
    { t: W(6, 9), f: 'pop.wav', v: 0.55 }, { t: W(6, 9), f: 'ding.wav', v: 0.65 },
    { t: W(7, 0), f: 'whoosh-bulu.wav', v: 0.22 }, { t: W(7, 0) + 0.1, f: 'geser-kertas.wav', v: 0.3 },
    { t: W(7, 3), f: 'pop.wav', v: 0.4 }, { t: W(7, 11), f: 'turun.wav', v: 0.3 },
    { t: W(8, 7), f: 'pop.wav', v: 0.45 }, { t: W(8, 8), f: 'klik.wav', v: 0.35 }, { t: W(8, 9) + 0.3, f: 'turun.wav', v: 0.3 },
    { t: W(9, 0), f: 'whoosh.wav', v: 0.35 }, { t: W(9, 0) + 0.2, f: 'geser-kertas.wav', v: 0.35 },
    { t: W(9, 4), f: 'pop.wav', v: 0.45 }, { t: W(9, 4) + 0.7, f: 'pop.wav', v: 0.3 }, { t: W(9, 5) + 0.5, f: 'pop.wav', v: 0.3 }, { t: W(9, 6) + 0.25, f: 'pop.wav', v: 0.3 },
    { t: W(10, 0), f: 'pop.wav', v: 0.45 }, { t: W(10, 2), f: 'pop.wav', v: 0.45 }, { t: W(10, 5), f: 'pop.wav', v: 0.45 },
    { t: W(10, 0) + 0.25, f: 'geser-kertas.wav', v: 0.3 }, { t: W(10, 7) + 0.3, f: 'klik.wav', v: 0.35 },
    { t: W(10, 13), f: 'whoosh.wav', v: 0.35 }, { t: W(10, 13), f: 'pop.wav', v: 0.5 },
    { t: W(11, 1) + 0.6, f: 'pop.wav', v: 0.32 }, { t: W(11, 5) + 0.4, f: 'pop.wav', v: 0.32 }, { t: W(11, 8) + 1.0, f: 'pop.wav', v: 0.32 },
    { t: W(11, 7), f: 'pop.wav', v: 0.3 },
    { t: W(12, 1) + 0.25, f: 'pop.wav', v: 0.3 }, { t: W(12, 3) + 0.15, f: 'pop.wav', v: 0.3 }, { t: W(12, 6) + 0.3, f: 'pop.wav', v: 0.3 },
    { t: W(13, 0), f: 'turun.wav', v: 0.25 }, { t: W(14, 4), f: 'pop.wav', v: 0.4 }, { t: W(14, 7), f: 'pop.wav', v: 0.45 },
    { t: W(15, 0), f: 'whoosh-bulu.wav', v: 0.22 }, { t: W(15, 8), f: 'pop.wav', v: 0.5 },
    { t: W(16, 6), f: 'klik.wav', v: 0.4 }, { t: W(16, 8), f: 'klik.wav', v: 0.4 }, { t: W(16, 9) + 0.6, f: 'turun.wav', v: 0.35 },
    { t: W(17, 6), f: 'geser-kertas.wav', v: 0.35 }, { t: W(17, 6) + 0.7, f: 'pop.wav', v: 0.35 },
    { t: W(17, 9), f: 'geser-kertas.wav', v: 0.35 }, { t: W(17, 10) + 0.35, f: 'koin.wav', v: 0.4 },
    { t: W(17, 12), f: 'geser-kertas.wav', v: 0.35 }, { t: W(17, 15) + 0.05, f: 'ding.wav', v: 0.55 },
    { t: W(18, 0), f: 'whoosh-bulu.wav', v: 0.22 }, { t: W(18, 4), f: 'pop.wav', v: 0.35 }, { t: W(18, 9), f: 'pop.wav', v: 0.3 },
    { t: W(18, 16), f: 'turun.wav', v: 0.55 }, { t: W(18, 16), f: 'pop.wav', v: 0.5 },
    { t: W(19, 0), f: 'pop.wav', v: 0.45 }, { t: W(19, 12), f: 'klik.wav', v: 0.6 },
    { t: W(19, 12) + 0.35, f: 'lonceng.wav', v: 0.3 }, { t: W(19, 16), f: 'ding.wav', v: 0.3 },
  ];
  const bedVol = (f: number) => {
    const t = f / FPS;
    const duck = interpolate(t, [W(18, 16) + 0.42, W(18, 16) + 0.68, W(19, 0) + 0.35, W(19, 0) + 0.75], [0, 1, 1, 0], CLAMP);
    const fadeAkhir = interpolate(t, [105.6, 106.6], [1, 0.25], CLAMP);
    return 0.15 * (1 - duck * 0.78) * fadeAkhir;
  };
  const segs: { dari: number; sampai: number; el: React.ReactNode }[] = [
    { dari: 0, sampai: W(2, 0), el: <SegA /> },
    { dari: W(2, 0), sampai: W(4, 0), el: <SegB /> },
    { dari: W(4, 0) - 1.38, sampai: W(7, 0), el: (
      <BatangBandingModal
        mode="terang"
        t0={W(4, 0) - 1.38}
        skalaMaks={2000000000}
        tinggiPlot={380}
        kiri={{ chip: 'MODAL KECIL', nilaiModal: 200000, nilaiHasil: 20000, labelHasil: 'HASIL 10%', modalDari: W(4, 3), modalDur: W(4, 6) + 0.72 - W(4, 3), hasilDari: W(4, 8), hasilDur: W(4, 11) + 0.45 - W(4, 8), chipPada: W(4, 0) - 0.45 }}
        kanan={{ chip: 'MODAL BESAR', nilaiModal: 2000000000, nilaiHasil: 200000000, labelHasil: 'HASIL 10%', modalDari: W(5, 3), modalDur: W(5, 5) + 0.3 - W(5, 3), hasilDari: W(5, 7), hasilDur: W(5, 10) + 0.28 - W(5, 7), chipPada: W(4, 0) - 0.15 }}
        susutPada={W(6, 7)}
        susutSkala={0.5}
        style={{ left: 90, top: 880 }}
      />
    ) },
    { dari: W(4, 0), sampai: W(7, 0), el: <SegC /> },
    { dari: W(7, 0), sampai: W(9, 0), el: <SegD /> },
    // Urutan lapisan segmen gelap (audit v2 temuan 4): latar → ponsel →
    // teks SegE → kartu notifikasi. Ilustrasi tidak pernah menutupi teks.
    { dari: W(9, 0), sampai: W(15, 0), el: <LatarSegE /> },
    { dari: W(10, 0), sampai: W(15, 0), el: <PonselSeq /> },
    { dari: W(9, 0), sampai: W(15, 0), el: <SegE /> },
    { dari: W(11, 0), sampai: W(15, 0), el: (
      <NotifikasiCuan
        mode="gelap"
        kartu={[
          // ZONA LARANGAN TEKS K12–K13 (Gerbang Anti-Cacat Visual butir 1):
          // blok teks kalimat menempati y 452..~760, x 90..990. Kartu hanya
          // boleh hidup di kisi BAWAH zona itu (baris y 840/1045/1250,
          // kolom x 90/348, tepi kanan kartu 648 < ponsel 656), dihitung
          // termasuk jangkauan layang+goyang penuh (tepi atas min 823).
          { pada: W(11, 1) + 0.6 - W(11, 0), judul: '+999%', label: 'CUAN INSTAN', x: 90, y: 840, rotasi: -3 },
          { pada: W(11, 5) + 0.4 - W(11, 0), judul: 'SEMALAM', label: 'BERUBAH NASIB', x: 348, y: 840, rotasi: 2 },
          { pada: W(11, 8) + 1.0 - W(11, 0), judul: '+450%', label: 'CUAN INSTAN', x: 90, y: 1045, rotasi: -2 },
          { pada: W(12, 1) + 0.25 - W(11, 0), judul: '+780%', label: 'CUAN INSTAN', x: 348, y: 1045, rotasi: 3 },
          { pada: W(12, 3) + 0.15 - W(11, 0), judul: '+999%', label: 'TANPA RISIKO', x: 90, y: 1250, rotasi: -3 },
          { pada: W(12, 6) + 0.3 - W(11, 0), judul: 'JACKPOT', label: 'CUAN INSTAN', x: 348, y: 1250, rotasi: 2 },
        ]}
        pudarMulai={W(13, 0) + 0.15 - W(11, 0)}
      />
    ) },
    { dari: W(15, 0), sampai: W(18, 0), el: <SegF /> },
    { dari: W(18, 0), sampai: W(19, 0), el: <SegG /> },
    { dari: W(19, 0), sampai: props.duration + 0.25, el: <SegH /> },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: palet('terang').bg }}>
      <FontStyles />
      <Audio src={staticFile('narasi-opini.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={bedVol} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      {segs.map((s, i) => (
        <Sequence key={i} from={S(s.dari)} durationInFrames={S(s.sampai - s.dari)}>
          {s.el}
        </Sequence>
      ))}
      <BrandingAtas rentangGelap={rentangGelap} />
      <BatangProgres selesaiPada={W(19, 0)} rentangGelap={rentangGelap} />
    </AbsoluteFill>
  );
};
