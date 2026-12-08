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
    // HUKUM KONTRAS DI ATAS AKSEN (koreksi Adryan 2026-12-07, audit video #8
    // v1: "DOLAR," hitam di atas blok coklat tidak terbaca): teks di atas blok
    // isian aksen WAJIB memakai warna pasangan on-accent palet (`aksenTeks`:
    // terang putih di atas #8C5000; gelap #4B2800 di atas #FFB879), BUKAN
    // warna tinta baku. `color` eksplisit dari pemanggil tetap menang (untuk
    // blok kustom non-aksen, pemanggil wajib memasok pasangan on-nya sendiri).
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
        <span style={{ ...base, color: color ?? p.aksenTeks, position: 'relative', opacity: fade, transform: `translateX(${(1 - fade) * -16}px)` }}>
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

/**
 * Kosakata KELUAR serah-terima (koreksi Adryan 2026-12-07, audit video #8
 * v1: keluar produksi monoton, "stuck itu-itu saja", kalah rapi dan
 * bervariasi dari pilot v4). Enam jurus keluar yang sah di dalam jendela
 * serah-terima yang sama (±0,8–0,9 dtk, hilang penuh sebelum blok berikut
 * mapan, satu blok aktif per frame tenang — hukum serah-terima TIDAK
 * berubah): produksi WAJIB merotasikannya antar batas dan dua bagian
 * BERURUTAN tidak boleh memakai jurus yang sama.
 * - `susutNaik`  : baku lama — menyusut ±0,51× + desaturasi + naik keluar.
 * - `susutJatuh` : menyusut + desaturasi + jatuh ke bawah keluar frame.
 * - `geserKiri`  : meluncur keluar ke tepi kiri (skala nyaris utuh).
 * - `geserKanan` : meluncur keluar ke tepi kanan (skala nyaris utuh).
 * - `susutDasar` : runtuh menyusut ke garis dasar bloknya sendiri.
 * - `susutHilang`: menyusut di tempat + blur kuat + memudar (tanpa geser).
 */
export type VarianSerah =
  | 'susutNaik' | 'susutJatuh' | 'geserKiri' | 'geserKanan' | 'susutDasar' | 'susutHilang';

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
  /**
   * Jurus keluar serah-terima dari kosakata `VarianSerah` (koreksi Adryan
   * 2026-12-07). Bila terisi, prop ini MENANG atas `arahSerah`. Rotasikan
   * antar batas; dua bagian berurutan tidak boleh sama.
   */
  varianSerah?: VarianSerah;
  /**
   * RETENSI KONTEKS (amendemen Adryan 2026-12-07 malam): bila bagian
   * berikutnya masih satu konteks, blok menyusut ke ±0,51×, mengabu, dan
   * naik memberi ruang, lalu BERTAHAN sebagai konteks (maks. satu blok).
   * Isi `retensiPada` (mulai transisi retensi, di jeda antar kalimat).
   * Bila blok konteks ini harus ikut keluar pada pergantian konteks, isi
   * juga `serahPada` + `varianSerah`: keluar dimulai dari keadaan tertahan.
   */
  retensiPada?: number;
  /** Durasi transisi retensi (baku 0,8–0,9 dtk). */
  durRetensi?: number;
  /** Kenaikan blok saat tertahan (px, bawaan 330). */
  retensiNaik?: number;
  /** Skala akhir saat tertahan (bawaan 0,51). */
  retensiSkala?: number;
  /** Arah naik keluar saat serah-terima (dipakai hanya bila `varianSerah` kosong). */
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
  serahPada, durSerah = 0.85, arahSerah = 'atas', skalaSerah = 0.51, varianSerah,
  retensiPada, durRetensi = 0.85, retensiNaik = 330, retensiSkala = 0.51,
  dibawaPada, topDibawa, skalaDibawa = 0.51, durDibawa = 0.5,
  zIndex, children,
}) => {
  const t = useT();
  // Keadaan retensi konteks: 0 = aktif penuh, 1 = tertahan menyusut-mengabu.
  const kR = retensiPada !== undefined ? ramp(t, retensiPada, durRetensi) : 0;
  if (serahPada !== undefined) {
    const k = ramp(t, serahPada, durSerah);
    if (k >= 1) return null;
    // Kosakata keluar (lihat `VarianSerah`): semua jurus berbagi filter
    // desaturasi + memudar yang sama dan jendela yang sama; yang berbeda
    // adalah lintasan geraknya. Keluar dihitung sebagai FAKTOR yang
    // dikomposisikan di atas keadaan retensi (blok konteks keluar dari
    // posisi tertahannya, bukan melompat kembali ke skala penuh). Tanpa
    // `varianSerah`, perilaku warisan `arahSerah` dipertahankan.
    let keluarX = 0;
    let keluarY = 0;
    let faktorKeluar = 1;
    let origin = '0 0';
    let blur = 2.5;
    if (varianSerah === 'susutJatuh') {
      keluarY = 430 * k; faktorKeluar = 1 + (0.55 - 1) * k;
    } else if (varianSerah === 'geserKiri') {
      keluarX = -1250 * k; keluarY = -40 * k; faktorKeluar = 1 - 0.06 * k;
      blur = 3;
    } else if (varianSerah === 'geserKanan') {
      keluarX = 1250 * k; keluarY = -40 * k; faktorKeluar = 1 - 0.06 * k;
      blur = 3;
    } else if (varianSerah === 'susutDasar') {
      keluarY = 26 * k; faktorKeluar = 1 + (0.28 - 1) * k;
      origin = '0 100%';
    } else if (varianSerah === 'susutHilang') {
      faktorKeluar = 1 + (0.6 - 1) * k;
      origin = '0 50%';
      blur = 6;
    } else {
      keluarX = arahSerah === 'atasKiri' ? -150 * k : arahSerah === 'atasKanan' ? 150 * k : 0;
      keluarY = -360 * k; faktorKeluar = 1 + (skalaSerah - 1) * k;
    }
    const skalaDasar = 1 + (retensiSkala - 1) * kR;
    const transform = `translate(${keluarX}px, ${-retensiNaik * kR + keluarY}px) scale(${skalaDasar * faktorKeluar})`;
    const jenuh = Math.max(k, kR);
    return (
      <div
        style={{
          position: 'absolute', left: kiri, top: topAktif, width: lebar, zIndex,
          transform,
          transformOrigin: origin,
          filter: jenuh > 0 ? `saturate(${1 - jenuh}) brightness(${1 + 0.35 * jenuh}) contrast(${1 - 0.22 * jenuh}) blur(${blur * k + 1.2 * kR * (1 - k)}px)` : undefined,
          opacity: (1 - 0.08 * kR) * (1 - k),
        }}
      >
        {children}
      </div>
    );
  }
  if (retensiPada !== undefined) {
    // Tertahan sebagai konteks: menyusut-mengabu-naik lalu BERTAHAN
    // (tanpa memudar habis, tanpa null) selama bagian berikutnya aktif.
    return (
      <div
        style={{
          position: 'absolute', left: kiri, top: topAktif, width: lebar, zIndex,
          transform: `translate(0px, ${-retensiNaik * kR}px) scale(${1 + (retensiSkala - 1) * kR})`,
          transformOrigin: '0 0',
          filter: kR > 0 ? `saturate(${1 - kR}) brightness(${1 + 0.38 * kR}) contrast(${1 - 0.24 * kR})` : undefined,
          opacity: 1 - 0.08 * kR,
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
 * motif, pita): memudar + gerak ringan + menyusut sedikit pada jendela yang
 * sama dengan `serahPada` blok teksnya, lalu hilang (null). Pendukung tidak
 * menyusut ke 0,51× — angka itu milik blok teks yang diserahkan.
 *
 * `varian` (koreksi Adryan 2026-12-07) mencerminkan jurus keluar blok
 * teksnya agar pendukung dan teks meninggalkan frame sebagai satu gerak
 * yang koheren, bukan dua gerak yang bertabrakan: samakan keluarga arahnya
 * dengan `varianSerah` blok bagian itu ('naik'↔susutNaik, 'turun'↔
 * susutJatuh, 'kiri'↔geserKiri, 'kanan'↔geserKanan, 'dasar'↔susutDasar,
 * 'hilang'↔susutHilang). Bawaan 'naik' mempertahankan perilaku lama.
 */
export const KeluarSerah: React.FC<{
  pada?: number;
  dur?: number;
  naik?: number;
  varian?: 'naik' | 'turun' | 'kiri' | 'kanan' | 'dasar' | 'hilang';
  children: React.ReactNode;
}> = ({ pada, dur = 0.85, naik = 130, varian = 'naik', children }) => {
  const k = useSerahK(pada, dur);
  if (pada !== undefined && k >= 1) return null;
  let transform: string;
  let blur = 3;
  if (varian === 'turun') {
    transform = `translateY(${150 * k}px) scale(${1 - 0.06 * k})`;
  } else if (varian === 'kiri') {
    transform = `translateX(${-280 * k}px) scale(${1 - 0.05 * k})`;
  } else if (varian === 'kanan') {
    transform = `translateX(${280 * k}px) scale(${1 - 0.05 * k})`;
  } else if (varian === 'dasar') {
    transform = `translateY(${70 * k}px) scale(${1 - 0.16 * k})`;
  } else if (varian === 'hilang') {
    transform = `scale(${1 - 0.1 * k})`;
    blur = 5;
  } else {
    transform = `translateY(${-naik * k}px) scale(${1 - 0.06 * k})`;
  }
  return (
    <AbsoluteFill
      style={{
        transform,
        opacity: 1 - k,
        filter: k > 0 ? `blur(${blur * k}px)` : undefined,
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

// =====================================================================
// BlokFrasa — model teks per kelompok frasa (amendemen 2026-12-08).
// Satu blok = satu kelompok frasa (klausa/napas), BUKAN satu kalimat.
// Kata-kata terbangun kumulatif per kata DI DALAM blok ini saja; pada
// serahPada blok keluar (gerak rotasi enam gerak) memberi jalan bagi
// kelompok frasa berikutnya. Bila retensiSampai diisi, blok tidak keluar
// pada serahPada melainkan menyusut menjadi frasa tertahan (maksimal
// frasa terakhir kalimat sebelumnya) dan baru keluar pada retensiSampai.
// Serah terima diperlambat (durSerah 0,6–0,75 dtk) dengan easing
// in-out agar ritme bernapas (klausul ritme amendemen yang sama).
// =====================================================================
export const BlokFrasa: React.FC<{
  topAktif: number;
  kiri?: number;
  lebar?: number;
  masukPada: number;
  selesaiPada?: number;
  serahPada?: number;
  varianSerah?: VarianSerah;
  durSerah?: number;
  retensiSampai?: number;
  retensiNaik?: number;
  children: React.ReactNode;
}> = ({ topAktif, kiri, lebar, masukPada, selesaiPada, serahPada, varianSerah = 'susutNaik', durSerah = 0.7, retensiSampai, retensiNaik = 330, children }) => {
  const t = useT();
  if (t < masukPada - 0.02) return null;
  let style: React.CSSProperties = {};
  // Kosakata keluar yang sama dengan BlokKinetik: lintasan per varian +
  // filter desaturasi/cerah/kontras/blur bersama, faktor k 0..1.
  const keluar = (k: number): React.CSSProperties => {
    let x = 0; let y = 0; let f = 1; let origin = '50% 0%'; let blur = 2.5;
    if (varianSerah === 'susutJatuh') { y = 430 * k; f = 1 + (0.55 - 1) * k; }
    else if (varianSerah === 'geserKiri') { x = -1250 * k; y = -40 * k; f = 1 - 0.06 * k; blur = 3; }
    else if (varianSerah === 'geserKanan') { x = 1250 * k; y = -40 * k; f = 1 - 0.06 * k; blur = 3; }
    else if (varianSerah === 'susutDasar') { y = 26 * k; f = 1 + (0.28 - 1) * k; origin = '50% 100%'; }
    else if (varianSerah === 'susutHilang') { f = 1 + (0.6 - 1) * k; origin = '50% 50%'; blur = 6; }
    else { y = -360 * k; f = 1 + (0.55 - 1) * k; }
    return {
      transform: `translate(${x}px, ${y}px) scale(${f})`,
      transformOrigin: origin,
      filter: `saturate(${1 - k}) brightness(${1 + 0.35 * k}) contrast(${1 - 0.22 * k}) blur(${blur * k}px)`,
      opacity: 1 - k,
    } as React.CSSProperties;
  };
  // Waktu mulai keluar: frasa ditahan mapan sesudah kata terakhirnya
  // (tahan 0,10–0,45 dtk mengikuti panjang jeda klausa), lalu keluar
  // perlahan 0,7 dtk; pada jeda panjang gerak selesai sebelum frasa
  // berikutnya masuk, menyisakan celah napas visual yang bersih.
  let exitStart = serahPada;
  if (serahPada !== undefined && selesaiPada !== undefined) {
    const hold = Math.min(0.45, Math.max(0.10, (serahPada - selesaiPada) - durSerah));
    exitStart = selesaiPada + hold;
  }
  if (retensiSampai !== undefined && serahPada !== undefined) {
    const shrinkStart = selesaiPada !== undefined ? selesaiPada + 0.05 : serahPada;
    if (t >= retensiSampai + durSerah) return null;
    if (t >= retensiSampai) {
      const k = ramp(t, retensiSampai, durSerah);
      const m = keluar(k);
      style = {
        transform: `translateY(${-retensiNaik}px) scale(0.42) ${m.transform ?? ''}`,
        opacity: (1 - k) * 0.55,
        filter: m.filter,
      };
    } else if (t >= shrinkStart) {
      const k = ramp(t, shrinkStart, 0.5);
      style = {
        transform: `translateY(${-retensiNaik * k}px) scale(${1 - 0.58 * k})`,
        opacity: 1 - 0.45 * k,
        filter: `saturate(${1 - 0.55 * k})`,
      };
    }
  } else if (serahPada !== undefined && exitStart !== undefined) {
    if (t >= exitStart + durSerah) return null;
    if (t >= exitStart) style = keluar(ramp(t, exitStart, durSerah));
  }
  return (
    <div
      style={{
        position: 'absolute',
        top: topAktif,
        left: kiri ?? 90,
        width: lebar ?? 900,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        transformOrigin: '50% 0%',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
