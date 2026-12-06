// Kit Format 1 — model timing sadar-jeda (aturan napas batas adegan, BRAND.md
// Aturan Produksi no. 8, ditetapkan Adryan 2026-12-06).
//
// Modelnya: narasi final dirender SEKALI, lalu hening ±0,5 detik DISISIPKAN
// pada trek audio di setiap batas adegan (bukan time-stretch), dan seluruh
// timing kalimat/kata sesudahnya digeser kumulatif. Penyisipan itu sendiri
// terjadi di langkah persiapan audio (pola skrip build_jeda pada produksi
// FUTR v2); modul ini adalah sisi Remotion-nya: tipe waktu bersama, cara
// menurunkan awal adegan dari awal kalimat, dan validator yang memastikan
// celah di batas adegan pada props final memang memenuhi standar jeda —
// supaya pelanggaran ketahuan di stills/QC, bukan sesudah terbit.

export type KalimatWaktu = { text: string; start: number; end: number };
export type KataWaktu = { text: string; start: number; end: number; cap: number };

/** Standar jeda hening minimum di batas adegan (detik). */
export const JEDA_BATAS_ADEGAN = 0.5;

/** Awal adegan = awal kalimat pertamanya (detik absolut pada trek ber-jeda). */
export const mulaiAdegan = (kalimat: KalimatWaktu[], indeksKalimatPertama: number): number =>
  kalimat[indeksKalimatPertama].start;

/** Ubah waktu absolut menjadi waktu lokal adegan (untuk Sequence). */
export const lokal = (absolut: number, awalAdegan: number): number => absolut - awalAdegan;

/** Celah hening antara akhir kalimat i dan awal kalimat i+1. */
export const celahSetelah = (kalimat: KalimatWaktu[], i: number): number =>
  kalimat[i + 1].start - kalimat[i].end;

export type HasilPeriksaJeda = {
  /** Indeks kalimat terakhir sebelum batas (batas terjadi sesudah kalimat ini). */
  setelahKalimat: number;
  celah: number;
  lolos: boolean;
};

/**
 * Periksa semua batas adegan pada props final.
 * `batasSetelahKalimat` = daftar indeks kalimat yang menjadi kalimat terakhir
 * sebuah adegan (batas adegan terjadi tepat sesudahnya). Mengembalikan celah
 * terukur per batas dan status lolos terhadap `minimum` (bawaan 0,5 dtk).
 * Catatan: celah terukur pada trek ber-jeda selalu >= jeda sisipan, karena
 * napas alami antar kalimat ikut terhitung — yang divalidasi di sini adalah
 * hasil akhirnya, persis seperti yang didengar penonton.
 */
export const periksaJedaBatas = (
  kalimat: KalimatWaktu[],
  batasSetelahKalimat: number[],
  minimum: number = JEDA_BATAS_ADEGAN,
): HasilPeriksaJeda[] =>
  batasSetelahKalimat.map((i) => {
    const celah = celahSetelah(kalimat, i);
    return { setelahKalimat: i, celah, lolos: celah >= minimum };
  });
