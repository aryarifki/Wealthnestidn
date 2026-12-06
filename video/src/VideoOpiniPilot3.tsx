import React from 'react';
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FontStyles } from './fonts';
import props from './propsOpini.json';
import {
  FPS, S, palet, BrandingAtas, BatangProgres, Sfx,
  Kata, Baris, BlokKinetik, KeluarSerah, ramp, useT,
} from './kit';

// PILOT KINETIK Format 2 v3 — hook video #7 (K1–K4, 0–18,4 dtk), dibangun
// dari kit/kinetik.tsx mengikuti SPESIFIKASI GERAK TERUKUR reel Unio
// (content/spesifikasi-gerak-format2-unio.md) dengan MODEL SERAH-TERIMA
// BATAS, koreksi Adryan 2026-12-06 atas pilot v2:
//  - v2 mengelompokkan kalimat jadi adegan (K1+K2, K3+K4) dan blok selesai
//    MENETAP menyusut-mengabu di frame bersama blok aktif -> layar terlihat
//    ditumpuk paksa, dan lapisan ilustrasi pendukung tersisih.
//  - v3 kembali ke disiplin awal pilot v1: SATU bagian narasi = SATU frame.
//    Carry-over menyusut-mengabu dan tangga tipe naik dari v2 TETAP, tetapi
//    carry-over kini SERAH-TERIMA: pada jeda antar kalimat blok selesai
//    menyusut ke ±0,51x dan mengabu SAMBIL KELUAR (BlokKinetik serahPada),
//    hilang sebelum blok berikutnya mapan. Pada setiap momen tenang frame
//    memuat TEPAT SATU blok aktif. Lapisan pendukung (pita diagonal +
//    tumpukan koin K1, tangga kartu K2, motif K3/K4) kembali ke peran
//    pendukungnya seperti v1 dan keluar lewat KeluarSerah pada jendela yang
//    sama dengan bloknya.
// Branding dalam video TANPA logo mark W (Adryan 2026-12-06).
// Kandidat audit; video #7 terbit tidak diubah; v1/v2 tidak ditimpa.

export const PILOT3_FRAMES = S(18.4);
const KAL = props.sentences;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const W = (kal: number, idx: number) => KAL[kal].words[idx].start;

const GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'240\' height=\'240\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'240\' height=\'240\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E")';

const Latar: React.FC = () => (
  <>
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #F9EDE1 55%, #E7D8CB 100%)',
      }}
    />
    <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />
  </>
);

// ===================== BAGIAN 1 · K1 (0–3,68): premis kontrarian =====================
const BagianK1: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const sapu = ramp(t, 0.85, 0.5);
  return (
    <>
      {/* Pendukung v1: pita diagonal aksen + tumpukan koin; keluar serah-terima */}
      <KeluarSerah pada={3.86} dur={0.85}>
        <div
          style={{
            position: 'absolute', left: -160, top: 1060, width: 1420, height: 300,
            backgroundColor: p.aksenWadah, transform: `rotate(-7deg) translateX(${(1 - sapu) * -115}%)`,
            opacity: 0.85, zIndex: 0,
          }}
        />
        <svg style={{ position: 'absolute', left: 668, top: 1396, zIndex: 0 }} width="322" height="130" viewBox="0 0 322 130">
          {[0, 1, 2].map((s) =>
            Array.from({ length: [2, 4, 6][s] }, (_, i) => {
              const masuk = ramp(t, 1.3 + s * 0.55 + i * 0.09, 0.3);
              return (
                <ellipse
                  key={`${s}-${i}`}
                  cx={58 + s * 104} cy={116 - i * 15} rx={52} ry={13}
                  fill={p.lapis3} stroke={p.garis} strokeWidth={3}
                  opacity={masuk} transform={`translate(0 ${(1 - masuk) * -26})`}
                />
              );
            }),
          )}
        </svg>
      </KeluarSerah>
      <BlokKinetik topAktif={420} serahPada={3.86} durSerah={0.85} arahSerah="atas" zIndex={2}>
        <Baris gap={26}>
          <Kata at={W(0, 0)} size={190} mode="slideL">INVESTASI</Kata>
        </Baris>
        <Baris gap={15} style={{ marginTop: 18 }}>
          <Kata at={W(0, 1)} size={92} font="Playfair" italic color={p.sub} mode="riseBlur">tidak</Kata>
          <Kata at={W(0, 2)} size={92} font="Playfair" italic color={p.sub} mode="riseBlur">dirancang</Kata>
          <Kata at={W(0, 3)} size={60} font="Jakarta" color={p.sub} mode="pudar">untuk</Kata>
          <Kata at={W(0, 4)} size={60} font="Jakarta" color={p.sub} mode="pudar">mengubah</Kata>
          <Kata at={W(0, 5)} size={60} font="Jakarta" color={p.sub} mode="pudar">orang</Kata>
        </Baris>
        <Baris style={{ marginTop: 14 }}>
          <Kata at={W(0, 6)} size={320} mode="pop">MISKIN</Kata>
        </Baris>
        <Baris gap={24} style={{ marginTop: 14 }}>
          <Kata at={W(0, 7)} size={80} font="Playfair" italic color={p.sub} mode="riseBlur">menjadi</Kata>
          <Kata at={W(0, 8)} size={265} mode="wipe" blok={p.aksen} color="#FFFFFF">KAYA.</Kata>
        </Baris>
      </BlokKinetik>
    </>
  );
};

// ===================== BAGIAN 2 · K2 (4,16–9,38): yang bermodal =====================
const BagianK2: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const kartu1 = ramp(t, W(1, 10), 0.42);
  const kartu2 = ramp(t, W(1, 13), 0.42);
  const panah = ramp(t, W(1, 12), 0.5);
  return (
    <>
      <BlokKinetik topAktif={462} serahPada={9.6} durSerah={0.9} arahSerah="atasKiri" zIndex={2}>
        <Baris gap={26}>
          <Kata at={W(1, 0)} size={150} mode="slideR">INVESTASI</Kata>
        </Baris>
        <Baris gap={26} style={{ marginTop: 4 }}>
          <Kata at={W(1, 1)} size={150} mode="pop">DIRANCANG</Kata>
        </Baris>
        <Baris gap={12} style={{ marginTop: 18 }}>
          <Kata at={W(1, 2)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">untuk</Kata>
          <Kata at={W(1, 3)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">membuat</Kata>
          <Kata at={W(1, 4)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">orang</Kata>
          <Kata at={W(1, 5)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">yang</Kata>
          <Kata at={W(1, 6)} size={52} font="Jakarta" color={p.sub} mode="riseBlur">sudah</Kata>
        </Baris>
        <Baris style={{ marginTop: 14 }}>
          <Kata at={W(1, 7)} size={200} mode="pop">PUNYA</Kata>
        </Baris>
        <Baris style={{ marginTop: 2 }}>
          <Kata at={W(1, 8)} size={200} mode="wipe" blok={p.aksenWadah} color={p.aksenWadahTeks}>MODAL,</Kata>
        </Baris>
      </BlokKinetik>
      {/* Pendukung v1: tangga dua kartu tetap kaya -> makin kaya (kata penutup
          kalimat hidup di kartu, bukan di blok teks — tanpa duplikasi) */}
      <KeluarSerah pada={9.6} dur={0.9}>
        <div style={{ position: 'absolute', left: 96, top: 1368, width: 400, height: 118, backgroundColor: p.lapis2, border: `4px solid ${p.garis}`, borderRadius: 14, transform: `scaleX(${kartu1})`, transformOrigin: '0 50%', opacity: kartu1, zIndex: 1 }}>
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 52, color: p.teks, letterSpacing: 1 }}>TETAP KAYA</span>
          </div>
        </div>
        <svg style={{ position: 'absolute', left: 505, top: 1322, zIndex: 1 }} width="90" height="90" viewBox="0 0 90 90">
          <path d="M12,74 L66,20" stroke={p.aksen} strokeWidth={9} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - panah)} />
          {panah > 0.9 && <path d="M44,14 L70,12 L68,38" fill="none" stroke={p.aksen} strokeWidth={9} strokeLinecap="round" />}
        </svg>
        <div style={{ position: 'absolute', left: 512, top: 1418, zIndex: 1 }}>
          <Kata at={W(1, 11)} size={46} font="Playfair" italic color={p.sub} mode="pudar">dan</Kata>
        </div>
        <div style={{ position: 'absolute', left: 584, top: 1300, width: 400, height: 118, backgroundColor: p.aksen, borderRadius: 14, boxShadow: '0 14px 30px rgba(30,26,23,0.28)', transform: `scale(${0.6 + kartu2 * 0.4})`, opacity: kartu2, zIndex: 1 }}>
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Anton, sans-serif', fontSize: 52, color: p.aksenTeks, letterSpacing: 1 }}>MAKIN KAYA</span>
          </div>
        </div>
      </KeluarSerah>
    </>
  );
};

// ===================== BAGIAN 3 · K3 (10,52–13,02): aforisme =====================
const BagianK3: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const garis = ramp(t, W(2, 4) + 0.1, 0.45);
  const motif = ramp(t, W(2, 0), 0.8);
  return (
    <>
      {/* Pendukung: motif tanda kutip raksasa pudar di kanan bawah */}
      <KeluarSerah pada={13.2} dur={0.8}>
        <div style={{ position: 'absolute', left: 660, top: 1020, fontFamily: 'Playfair, serif', fontStyle: 'italic', fontSize: 460, lineHeight: 1, color: p.aksenWadah, opacity: 0.65 * motif, zIndex: 0 }}>
          &rdquo;
        </div>
      </KeluarSerah>
      <BlokKinetik topAktif={500} serahPada={13.2} durSerah={0.8} arahSerah="atasKanan" zIndex={2}>
        <Baris gap={16}>
          <Kata at={W(2, 0)} size={88} font="Playfair" italic mode="dropBlur">Kedengarannya</Kata>
          <Kata at={W(2, 1)} size={88} font="Playfair" italic mode="dropBlur">kejam,</Kata>
          <Kata at={W(2, 2)} size={64} font="Playfair" italic color={p.sub} mode="pudar">tapi</Kata>
        </Baris>
        <Baris style={{ marginTop: 24 }}>
          <Kata at={W(2, 3)} size={150} mode="slideL">MATEMATIKANYA</Kata>
        </Baris>
        <div style={{ position: 'relative', width: 'fit-content', marginTop: 14 }}>
          <Kata at={W(2, 4)} size={200} color={p.aksen} mode="pop">SEDERHANA.</Kata>
          <div style={{ position: 'absolute', left: 2, right: 2, bottom: -14, height: 9, backgroundColor: p.aksen, borderRadius: 5, transform: `scaleX(${garis})`, transformOrigin: '0 50%' }} />
        </div>
      </BlokKinetik>
    </>
  );
};

// ===================== BAGIAN 4 · K4 (13,52–17,48): persen tidak peduli =====================
const BagianK4: React.FC = () => {
  const t = useT();
  const p = palet('terang');
  const motif = ramp(t, W(3, 0), 0.7);
  return (
    <>
      <div style={{ position: 'absolute', left: 520, top: 400, fontFamily: 'Anton, sans-serif', fontSize: 600, color: p.aksenWadah, opacity: 0.5 * motif, transform: `scale(${0.8 + motif * 0.2})`, zIndex: 0 }}>
        %
      </div>
      <BlokKinetik topAktif={566} zIndex={2}>
        <Baris gap={16}>
          <Kata at={W(3, 0)} size={104} mode="slideL">IMBAL</Kata>
          <Kata at={W(3, 1)} size={104} mode="slideL">HASIL</Kata>
          <Kata at={W(3, 2)} size={104} mode="pop">DIHITUNG</Kata>
        </Baris>
        <Baris gap={14} style={{ marginTop: 18 }}>
          <Kata at={W(3, 3)} size={72} font="Playfair" italic color={p.sub} mode="riseBlur">dalam</Kata>
          <Kata at={W(3, 4)} size={76} font="Playfair" italic color={p.sub} mode="riseBlur">persen,</Kata>
          <Kata at={W(3, 5)} size={60} font="Playfair" italic color={p.sub} mode="pudar">dan</Kata>
        </Baris>
        <Baris style={{ marginTop: 16 }}>
          <Kata at={W(3, 6)} size={110} mode="slideR">persen</Kata>
        </Baris>
        <Baris style={{ marginTop: 12 }}>
          <Kata at={W(3, 7)} size={240} color={p.neg} mode="pop">TIDAK</Kata>
        </Baris>
        <Baris style={{ marginTop: 4 }}>
          <Kata at={W(3, 8)} size={240} color={p.neg} mode="pop">PEDULI</Kata>
        </Baris>
        <Baris gap={13} style={{ marginTop: 18 }}>
          <Kata at={W(3, 9)} size={58} font="Jakarta" color={p.sub} mode="riseBlur">pada</Kata>
          <Kata at={W(3, 10)} size={58} font="Jakarta" color={p.sub} mode="riseBlur">besarnya</Kata>
          <Kata at={W(3, 11)} size={58} font="Jakarta" color={p.sub} mode="riseBlur">modalmu.</Kata>
        </Baris>
      </BlokKinetik>
    </>
  );
};

const CUES: { t: number; f: string; v: number }[] = [
  { t: 0.02, f: 'pop.wav', v: 0.4 },
  { t: 0.88, f: 'geser-kertas.wav', v: 0.25 },
  { t: W(0, 6), f: 'pop.wav', v: 0.45 },
  { t: W(0, 8), f: 'koin.wav', v: 0.35 },
  { t: 3.86, f: 'geser-kertas.wav', v: 0.22 }, // serah-terima K1 -> K2
  { t: W(1, 0) + 0.05, f: 'pop.wav', v: 0.4 },
  { t: W(1, 7), f: 'pop.wav', v: 0.45 },
  { t: W(1, 10), f: 'naik.wav', v: 0.35 }, // kartu TETAP KAYA
  { t: W(1, 13), f: 'naik.wav', v: 0.4 }, // kartu MAKIN KAYA
  { t: 9.6, f: 'geser-kertas.wav', v: 0.22 }, // serah-terima K2 -> K3
  { t: W(2, 0), f: 'whoosh-bulu.wav', v: 0.22 },
  { t: W(2, 3), f: 'pop.wav', v: 0.4 },
  { t: W(2, 4), f: 'pop.wav', v: 0.45 },
  { t: 13.2, f: 'geser-kertas.wav', v: 0.22 }, // serah-terima K3 -> K4
  { t: W(3, 2), f: 'pop.wav', v: 0.4 },
  { t: W(3, 7), f: 'klik.wav', v: 0.4 },
  { t: W(3, 8), f: 'pop.wav', v: 0.45 },
];

export const VideoOpiniPilot3: React.FC = () => {
  const frame = useCurrentFrame();
  const bedVol = interpolate(frame, [0, 20, PILOT3_FRAMES - 25, PILOT3_FRAMES], [0, 0.15, 0.15, 0], CLAMP);
  return (
    <AbsoluteFill style={{ backgroundColor: palet('terang').bg }}>
      <FontStyles />
      <Latar />
      <Audio src={staticFile('narasi-opini.wav')} endAt={PILOT3_FRAMES} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={bedVol} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      {/* Empat bagian berdiri sendiri-sendiri: satu bagian = satu frame,
          pergantian antar bagian selalu serah-terima, tanpa pembungkus adegan */}
      <BagianK1 />
      <BagianK2 />
      <BagianK3 />
      <BagianK4 />
      <BrandingAtas />
      <BatangProgres selesaiPada={18.4} />
    </AbsoluteFill>
  );
};
