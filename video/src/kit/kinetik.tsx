import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, palet } from './theme';

// ============================================================================
// Kinetik Format 2 — primitif tipografi kinetik + mekanisme SERAH-TERIMA
// (carry-over menyusut-mengabu sebagai SERAH-TERIMA BATAS, bukan kohabitasi),
// dibangun dari bedah terukur reel referensi Unio
// (content/spesifikasi-gerak-format2-unio.md). Model serah-terima dibuktikan
// oleh komposisi VideoOpiniPilot3 (pilot v3) setelah koreksi Adryan
// 2026-12-06 atas model kohabitasi pilot v2: frame kembali ke disiplin awal
// bagian per bagian — pada setiap momen tenang frame memuat TEPAT SATU blok
// kalimat aktif; blok selesai menyusut-mengabu SAMBIL KELUAR pada jeda antar
// kalimat dan hilang sebelum blok berikutnya mapan. Standar yang mengikat
// tertulis di BRAND.md (bagian Format 2, "Standar kinetik terukur").
// ============================================================================

export const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Ramp halus 0→1 mulai pada detik `dari` selama `dur` detik. */
export const ramp = (t: number, dari: number, dur: number) =>
  interpolate(t, [dari, dari + dur], [0, 1], { ...CLAMP, easing: Easing.out(Easing.cubic) });

export const useT = () => useCurrentFrame() / FPS;

/**
 * Tangga tipe terukur (font px @1080×1920, Anton; tinggi tinta ≈ 0,72×font).
 * PAHLAWAN: tinta 15,1–15,5%H di referensi — di produksi dibatasi lebar aman
 * platform (x 90..990): kata/baris pendek mencapai kelas penuh, baris panjang
 * diskalakan muat tetapi WAJIB tetap kelas terbesar di beat-nya. Maksimal
 * SATU baris PAHLAWAN per beat; rasio PAHLAWAN:STANDAR 2,2–2,7×.
 */
export const TANGGA_TIPE = {
  pahlawan: { min: 380, maks: 430 },
  besar: { min: 250, maks: 330 },
  standar: { min: 135, maks: 210 },
  sambung: { min: 64, maks: 130 },
  label: { min: 24, maks: 76 },
} as const;

// ---------- Kata: satu kata narasi dengan koreografi masuk terukur ----------
export type ModeKata = 'pop' | 'riseBlur' | 'dropBlur' | 'slideL' | 'slideR' | 'wipe' | 'pudar';

export const Kata: React.FC<{
  at: number;
  children: React.ReactNode;
  size?: number;
  font?: 'Anton' | 'Playfair' | 'Jakarta';
  italic?: boolean;
  color?: string;
  mode?: ModeKata;
  /** warna blok aksen untuk mode 'wipe' (blok menyapu di belakang kata) */
  blok?: string;
  style?: React.CSSProperties;
}> = ({ at, children, size = 60, font = 'Anton', italic, color, mode = 'pop', blok, style }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet('terang');
  const fontFamily =
    font === 'Playfair' ? 'Playfair, serif' : font === 'Jakarta' ? 'Jakarta, sans-serif' : 'Anton, sans-serif';
  const base: React.CSSProperties = {
    fontFamily,
    fontStyle: italic ? 'italic' : 'normal',
    fontWeight: font === 'Jakarta' ? 800 : 400,
    fontSize: size,
    lineHeight: 1.04,
    color: color ?? p.teks,
    letterSpacing: font === 'Anton' ? 1 : 0,
    whiteSpace: 'nowrap',
    display: 'inline-block',
  };
  if (mode === 'wipe') {
    // Sapuan blok aksen 0,2–0,3 dtk mendahului kata (spesifikasi target butir 4).
    const sweep = ramp(t, at, 0.22);
    const fade = ramp(t, at + 0.05, 0.16);
    return (
      <span style={{ position: 'relative', display: 'inline-block', ...style }}>
        <span
          style={{
            position: 'absolute', left: -14, right: -14, top: '6%', bottom: '2%',
            backgroundColor: blok ?? p.aksen, borderRadius: 10,
            transform: `scaleX(${sweep}) rotate(-1.2deg)`, transformOrigin: '0 50%',
          }}
        />
        <span style={{ ...base, position: 'relative', opacity: fade, transform: `translateX(${(1 - fade) * -16}px)` }}>
          {children}
        </span>
      </span>
    );
  }
  if (mode === 'pop') {
    // Pop penekanan: spring dengan overshoot terukur ×1,12–1,24 di referensi.
    const m = spring({ frame: frame - Math.round(at * FPS), fps: FPS, config: { damping: 10, stiffness: 250 } });
    return <span style={{ ...base, transform: `scale(${0.35 + m * 0.65})`, opacity: Math.min(m * 1.6, 1), ...style }}>{children}</span>;
  }
  if (mode === 'riseBlur' || mode === 'dropBlur') {
    const k = ramp(t, at, 0.3);
    const arah = mode === 'riseBlur' ? 1 : -1;
    return (
      <span style={{ ...base, transform: `translateY(${(1 - k) * 54 * arah}px)`, opacity: k, filter: `blur(${(1 - k) * 9}px)`, ...style }}>
        {children}
      </span>
    );
  }
  if (mode === 'slideL' || mode === 'slideR') {
    const k = ramp(t, at, 0.34);
    const arah = mode === 'slideL' ? -1 : 1;
    return (
      <span style={{ ...base, transform: `translateX(${(1 - k) * 135 * arah}px)`, opacity: k, filter: `blur(${(1 - k) * 5}px)`, ...style }}>
        {children}
      </span>
    );
  }
  const k = ramp(t, at, 0.4);
  return <span style={{ ...base, opacity: k, ...style }}>{children}</span>;
};

/** Baris kata: flex wrap rata kiri, tiap kata elemen Kata sendiri.
 *  `gap` dalam px — WAJIB diisi sadar: em pada wadah flex dihitung dari
 *  font induk, bukan dari kata. */
export const Baris: React.FC<{ children: React.ReactNode; gap?: number; style?: React.CSSProperties }> = ({ children, gap = 16, style }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: gap, rowGap: 4, ...style }}>
    {children}
  </div>
);

// ---------- BlokKinetik: blok teks satu kalimat + serah-terima batas ----------
/**
 * SERAH-TERIMA BATAS (carry-over menyusut-mengabu, definisi baku sejak
 * koreksi Adryan 2026-12-06; dibuktikan VideoOpiniPilot3). Disiplinnya:
 * SATU bagian narasi = SATU frame; pada setiap momen tenang frame memuat
 * TEPAT SATU blok kalimat aktif. Carry-over BUKAN retensi: pada jeda antar
 * kalimat blok yang selesai MENYUSUT ke ±0,51× dan terdesaturasi penuh ke
 * abu SAMBIL KELUAR (naik + memudar + blur ringan), dan HILANG sebelum blok
 * bagian berikutnya mapan. Tidak ada zona konteks menetap, tidak ada
 * `topDibawa`.
 *
 * Pemakaian baku: isi `serahPada` (mulai serah-terima, di jeda antar
 * kalimat: akhir kalimat blok ini + jeda tenang ±0,15–0,25 dtk) dan
 * `durSerah` (baku 0,8–0,9 dtk, seorde jeda + masuknya blok berikutnya;
 * easing out cubic membuat keluarnya tegas di awal jendela). `arahSerah`
 * merotasikan arah naik keluar mengikuti kosakata keluar kit ('atas',
 * 'atasKiri', 'atasKanan'). Setelah jendela rampung komponen mengembalikan
 * null: blok lama dijamin TIDAK ADA pada frame tenang berikutnya. Elemen
 * pendukung bagian yang sama keluar lewat `KeluarSerah` pada jendela yang
 * sama. Blok aktif TIDAK keluar di tengah kalimatnya sendiri (aturan tahan
 * baca berlaku penuh).
 *
 * MODE WARISAN (NON-BAKU, jangan dipakai produksi baru): prop `dibawaPada`/
 * `topDibawa` mereproduksi model KOHABITASI pilot v2 (blok menyusut ke
 * zona konteks atas dan MENETAP di frame bersama blok aktif). Model itu
 * ditolak Adryan 2026-12-06 karena frame terlihat ditumpuk paksa; prop ini
 * dipertahankan hanya agar komposisi VideoOpiniPilot2 tetap dapat
 * dirender apa adanya sebagai artefak pembanding. Bila `serahPada` terisi,
 * serah-terima selalu menang atas mode warisan.
 */
export const BlokKinetik: React.FC<{
  topAktif: number;
  kiri?: number;
  lebar?: number;
  /** SERAH-TERIMA (baku): detik mulai keluar menyusut-mengabu. */
  serahPada?: number;
  /** Durasi serah-terima (baku 0,8–0,9 dtk). */
  durSerah?: number;
  /** Arah naik keluar saat serah-terima. */
  arahSerah?: 'atas' | 'atasKiri' | 'atasKanan';
  /** Skala akhir penyusutan saat serah-terima (bawaan 0,51). */
  skalaSerah?: number;
  /** MODE WARISAN kohabitasi pilot v2 (non-baku, lihat catatan di atas). */
  dibawaPada?: number;
  topDibawa?: number;
  skalaDibawa?: number;
  durDibawa?: number;
  zIndex?: number;
  children: React.ReactNode;
}> = ({
  topAktif, kiri = 96, lebar = 888,
  serahPada, durSerah = 0.85, arahSerah = 'atas', skalaSerah = 0.51,
  dibawaPada, topDibawa, skalaDibawa = 0.51, durDibawa = 0.5,
  zIndex, children,
}) => {
  const t = useT();
  if (serahPada !== undefined) {
    const k = ramp(t, serahPada, durSerah);
    if (k >= 1) return null;
    const geserX = arahSerah === 'atasKiri' ? -150 * k : arahSerah === 'atasKanan' ? 150 * k : 0;
    return (
      <div
        style={{
          position: 'absolute', left: kiri, top: topAktif, width: lebar, zIndex,
          transform: `translate(${geserX}px, ${-360 * k}px) scale(${1 + (skalaSerah - 1) * k})`,
          transformOrigin: '0 0',
          filter: k > 0 ? `saturate(${1 - k}) brightness(${1 + 0.35 * k}) contrast(${1 - 0.22 * k}) blur(${2.5 * k}px)` : undefined,
          opacity: 1 - k,
        }}
      >
        {children}
      </div>
    );
  }
  const k = dibawaPada !== undefined ? ramp(t, dibawaPada, durDibawa) : 0;
  const top = topDibawa !== undefined ? topAktif + (topDibawa - topAktif) * k : topAktif;
  const skala = 1 + (skalaDibawa - 1) * k;
  return (
    <div
      style={{
        position: 'absolute', left: kiri, top, width: lebar, zIndex,
        transform: `scale(${skala})`, transformOrigin: '0 0',
        filter: k > 0 ? `saturate(${1 - k}) brightness(${1 + 0.45 * k}) contrast(${1 - 0.28 * k})` : undefined,
        opacity: 1 - 0.1 * k,
      }}
    >
      {children}
    </div>
  );
};

/** Kemajuan serah-terima 0→1 pada jendela [pada, pada+dur] (easing baku). */
export const useSerahK = (pada?: number, dur = 0.85) => {
  const t = useT();
  return pada === undefined ? 0 : ramp(t, pada, dur);
};

/**
 * Keluar serah-terima untuk LAPISAN PENDUKUNG satu bagian (koin, kartu,
 * motif, pita): memudar + naik ringan + menyusut sedikit pada jendela yang
 * sama dengan `serahPada` blok teksnya, lalu hilang (null). Pendukung tidak
 * menyusut ke 0,51× — angka itu milik blok teks yang diserahkan.
 */
export const KeluarSerah: React.FC<{
  pada?: number;
  dur?: number;
  naik?: number;
  children: React.ReactNode;
}> = ({ pada, dur = 0.85, naik = 130, children }) => {
  const k = useSerahK(pada, dur);
  if (pada !== undefined && k >= 1) return null;
  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${-naik * k}px) scale(${1 - 0.06 * k})`,
        opacity: 1 - k,
        filter: k > 0 ? `blur(${3 * k}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Bungkus keluar ADEGAN: blur-wipe terukur (pola keluar dominan referensi).
 *  Dipakai HANYA pada pergantian adegan yang sungguhan dalam produksi
 *  panjang; pergantian kalimat/bagian memakai SERAH-TERIMA `BlokKinetik`
 *  (prop `serahPada`), bukan pembungkus ini. Arah/varian dirotasikan antar
 *  adegan (aturan variasi keluar BRAND). */
export const KeluarAdegan: React.FC<{
  mulai: number;
  dur?: number;
  varian: 'atas' | 'kiri' | 'susut';
  children: React.ReactNode;
}> = ({ mulai, dur = 0.45, varian, children }) => {
  const t = useT();
  const k = ramp(t, mulai, dur);
  const style: React.CSSProperties =
    varian === 'atas'
      ? { transform: `translateY(${-120 * k}px)`, opacity: 1 - k, filter: `blur(${8 * k}px)` }
      : varian === 'kiri'
        ? { transform: `translateX(${-170 * k}px)`, opacity: 1 - k, filter: `blur(${6 * k}px)` }
        : { transform: `scale(${1 - 0.13 * k})`, opacity: 1 - k, filter: `blur(${4 * k}px)` };
  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};
