// Kit Format 1 — tema & konstanta bersama.
// Palet = Palet Warna Resmi Terminal (BRAND.md), tidak diubah dari aslinya.
export const FPS = 30;
export const S = (sec: number) => Math.round(sec * FPS);
export const fmtID = (n: number) => Math.round(n).toLocaleString('id-ID');

export type Mode = 'terang' | 'gelap';

export type Palet = {
  bg: string;
  lapis1: string;
  lapis2: string;
  lapis3: string;
  lapis4: string;
  kartu: string;
  teks: string;
  sub: string;
  aksen: string;
  /** Warna teks di atas isian aksen. */
  aksenTeks: string;
  aksenWadah: string;
  aksenWadahTeks: string;
  pos: string;
  neg: string;
  garis: string;
  garisRedup: string;
};

export const PALET_TERANG: Palet = {
  bg: '#F9EDE1',
  lapis1: '#F3E7DB',
  lapis2: '#EDDFD3',
  lapis3: '#E7D8CB',
  lapis4: '#E2D1C4',
  kartu: '#FFFFFF',
  teks: '#1E1A17',
  sub: '#4E453F',
  aksen: '#8C5000',
  aksenTeks: '#FFFFFF',
  aksenWadah: '#FFDCC2',
  aksenWadahTeks: '#2D1600',
  pos: '#166534',
  neg: '#991B1B',
  garis: '#84746A',
  garisRedup: '#D7C2B4',
};

export const PALET_GELAP: Palet = {
  bg: '#141210',
  lapis1: '#1C1916',
  lapis2: '#211D1A',
  lapis3: '#2B2622',
  lapis4: '#36302A',
  kartu: '#211D1A',
  teks: '#EBE0D9',
  sub: '#D7C2B4',
  aksen: '#FFB879',
  aksenTeks: '#4B2800',
  aksenWadah: '#6B3B00',
  aksenWadahTeks: '#FFDCC2',
  pos: '#10B981',
  neg: '#F43F5E',
  garis: '#9F8D83',
  garisRedup: '#52443C',
};

export const palet = (mode: Mode): Palet => (mode === 'gelap' ? PALET_GELAP : PALET_TERANG);

/** Nama berkas latar dari nomor pustaka bg-abstrak (1–20). 1–10 terang, 11–20 gelap. */
export const berkasBg = (id: number) => `bg-${String(id).padStart(2, '0')}.jpg`;
export const modeBg = (id: number): Mode => (id >= 11 ? 'gelap' : 'terang');
