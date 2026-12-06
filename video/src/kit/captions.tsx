import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FPS, palet } from './theme';
import { Rentang, modePada } from './branding';
import { KalimatWaktu, KataWaktu } from './timing';

// Caption potongan kata (SISTEM BRAND, dikunci Adryan 2026-12-05): potongan
// 2–3 kata berurutan, SEMUA kata potongan terlihat bersamaan, kata aktif di
// atas pil aksen solid rapat (pasangan aksen mode Terminal), kata lain putih
// solid berhalo tinta tipis, Baloo extra-bold ±47px, pusat vertikal 72%,
// perpindahan potongan keras. Teks selalu dari naskah tampil; timing dari
// ASR render final (props words/sentences dari langkah timing).

export const ukuranPotongan = (n: number): number[] => {
  const s: number[] = [];
  let r = n;
  while (r > 0) {
    if (r === 4) { s.push(2, 2); r = 0; }
    else if (r <= 3) { s.push(r); r = 0; }
    else { s.push(3); r -= 3; }
  }
  return s;
};

export type Potongan = { kalimat: number; kata: { tampil: string; mulai: number }[] };

/** Bangun daftar potongan dari words (ASR) + sentences (naskah tampil). */
export const buatPotongan = (words: KataWaktu[], sentences: KalimatWaktu[], jumlahKalimat: number): Potongan[] => {
  const hasil: Potongan[] = [];
  for (let cap = 0; cap < jumlahKalimat; cap++) {
    const asr = words.filter((w) => w.cap === cap);
    const naskah = sentences[cap].text.split(' ');
    let idx = 0;
    for (const uk of ukuranPotongan(asr.length)) {
      const kata = [];
      for (let k = 0; k < uk; k++) {
        kata.push({ tampil: naskah[idx], mulai: asr[idx].start });
        idx++;
      }
      hasil.push({ kalimat: cap, kata });
    }
  }
  return hasil;
};

const HALO = '#1E1A17';

/**
 * Lapisan caption video penuh. Kalimat terakhir (CTA) tidak dicaption di
 * sini — adegan penutup punya tata letak sendiri; sampaikan indeksnya lewat
 * `kalimatTerakhirDikecualikan` (bawaan: kalimat terakhir props).
 */
export const CaptionPotongan: React.FC<{
  words: KataWaktu[];
  sentences: KalimatWaktu[];
  ctaMulai: number;
  rentangGelap?: Rentang;
  kalimatTerakhirDikecualikan?: number;
  /**
   * Pusat vertikal potongan (CSS top). Bawaan '72%' = standar BRAND.
   * Koreksi audit video #7 (2026-12-06): video dengan motion graphic
   * yang turun rendah memakai '75%' agar pita caption tidak ditempel
   * elemen MG — tepi bawah potongan tetap di atas y=1530 (zona aman).
   */
  pusatVertikal?: string;
}> = ({ words, sentences, ctaMulai, rentangGelap, kalimatTerakhirDikecualikan, pusatVertikal = '72%' }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const jumlah = sentences.length;
  const dikecualikan = kalimatTerakhirDikecualikan ?? jumlah - 1;
  const potonganSemua = React.useMemo(
    () => buatPotongan(words, sentences, dikecualikan),
    [words, sentences, dikecualikan],
  );
  if (t >= ctaMulai) return null;
  const gelap = modePada(t, rentangGelap) === 'gelap';
  let cap = -1;
  for (let i = 0; i < dikecualikan; i++) if (t >= sentences[i].start) cap = i;
  if (cap < 0) return null;
  const asr = words.filter((w) => w.cap === cap);
  let aktif = 0;
  asr.forEach((w, j) => { if (t >= w.start - 0.001) aktif = j; });
  const potongan = potonganSemua.filter((p) => p.kalimat === cap);
  let kumulatif = 0;
  let target: Potongan | undefined;
  let indeksAktif = 0;
  for (const p of potongan) {
    if (aktif < kumulatif + p.kata.length) { target = p; indeksAktif = aktif - kumulatif; break; }
    kumulatif += p.kata.length;
  }
  if (!target) { target = potongan[potongan.length - 1]; indeksAktif = target.kata.length - 1; }
  const gayaBiasa: React.CSSProperties = {
    fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, lineHeight: 1.15,
    color: '#FFFFFF',
    textShadow: `2px 0 0 ${HALO}, -2px 0 0 ${HALO}, 0 2px 0 ${HALO}, 0 -2px 0 ${HALO}, 2px 2px 0 ${HALO}, -2px 2px 0 ${HALO}, 2px -2px 0 ${HALO}, -2px -2px 0 ${HALO}, 0 6px 18px rgba(30,26,23,0.5)`,
  };
  const p = palet(gelap ? 'gelap' : 'terang');
  return (
    <div style={{ position: 'absolute', top: pusatVertikal, left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 15, flexWrap: 'wrap', padding: '0 40px' }}>
      {target.kata.map((k, i) => i === indeksAktif ? (
        <span key={i} style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 47, lineHeight: 1.15, color: p.aksenTeks, backgroundColor: p.aksen, borderRadius: 12, padding: '3px 12px 5px', boxShadow: '0 8px 20px rgba(30,26,23,0.3)' }}>{k.tampil}</span>
      ) : (
        <span key={i} style={gayaBiasa}>{k.tampil}</span>
      ))}
    </div>
  );
};
