import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import props from './propsUji.json';
import {
  BannerAksen, BatangProgres, BrandingAtas, CaptionPotongan, EASE,
  GrafikBatang, GrafikDatar, GrafikGaris, JudulTicker, Kartu, KartuBandingkan,
  KartuBuktiTape, LatarAdegan, Maskot, Muncul, PapanJejakTape, PenghitungAngka,
  PenutupCTA, Sfx, Sitiran, Stempel, TumpukanPenghitung, TutupPotong, VonisTape,
  fmtID, rpM, palet, S, FPS,
} from './kit';

// BUKTI PARITAS KIT: video uji FUTR (video #6) dirakit ULANG sepenuhnya dari
// komponen kit dengan data dan timing yang sama persis dengan ShortUjiF1 v2.
// Still pada cap waktu QC v2 harus setara visual. Elemen yang memang bespoke
// per cerita (kaca pembesar adegan 5, ikon kerumunan, dorong maskot CTA)
// tetap kode lokal adegan — kit menggeneralisasi arketipe yang berulang,
// bukan ilustrasi khas satu cerita. Lihat video/KIT.md.

export const KIT_UJI_FRAMES = 3800;
const T = {
  s2: 6.34, s3: 12.28, s4: 20.02, s5: 27.62, s6: 32.5, s7: 39.84,
  s8: 45.88, s9: 53.1, s10: 57.56, s11: 61.78, s12: 69.1, s13: 73.2,
  s14: 78.18, s15: 80.94, s16: 86.78, s17: 90.38, s18: 96.78, s19: 101.16,
  s20: 104.92, s21: 109.2, s22: 113.9, s23: 117.6, cta: 123.1,
};
const RENTANG_GELAP = { dari: T.s14, sampai: T.s21 };
const SERI = [108, 118, 155, 155, 182, 194];
const SERI_TGL = ['27/11', '30/11', '1/12', '2/12', '3/12', '4/12'];
const P = palet('terang');
const PD = palet('gelap');

// ---------- Adegan 1: pembuka — bg-04 ----------
const Adegan1: React.FC = () => (
  <>
    <LatarAdegan bg={4} />
    <div style={{ position: 'absolute', top: 500, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <JudulTicker teks="FUTR" />
    </div>
    <Kartu style={{ position: 'absolute', top: 770, left: 90, width: 900, height: 330 }}>
      <GrafikGaris data={SERI} labels={SERI_TGL} dari={0.55} sampai={1.51} warna={P.pos} tinggi={300} labelAkhir="+79,6%" />
    </Kartu>
    <Sequence from={S(1.51)} durationInFrames={S(T.s2) - S(1.51)}>
      <div style={{ position: 'absolute', top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Muncul>
          <div style={{ backgroundColor: P.aksenWadah, borderRadius: 999, padding: '12px 34px', boxShadow: '0 10px 24px rgba(30,26,23,0.22)' }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: P.aksenWadahTeks }}>+79,6% · 5 SESI PERDAGANGAN</span>
          </div>
        </Muncul>
      </div>
    </Sequence>
    <Sequence from={S(T.s2)} durationInFrames={S(T.s3) - S(T.s2)}>
      <Maskot pose="sambut" width={175} style={{ left: 96, top: 1100 }} delay={S(0.15)} />
      <div style={{ position: 'absolute', top: 1170, left: 0, right: 0, display: 'flex', justifyContent: 'center', paddingLeft: 150 }}>
        <Muncul delay={S(0.25)}>
          <BannerAksen text="TIDUR → MELEDAK" size={54} />
        </Muncul>
      </div>
    </Sequence>
  </>
);

// ---------- Adegan 2: tidur — bg-01 ----------
const Adegan2: React.FC = () => (
  <>
    <LatarAdegan bg={1} />
    <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 540, left: 90 }}>
      <Kartu style={{ width: 900, height: 470 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '26px 34px 0' }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: P.teks }}>PENUTUPAN · 13–27 NOV 2026</span>
          <span style={{ backgroundColor: P.lapis3, borderRadius: 999, padding: '6px 20px', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 28, color: P.sub }}>SEPI</span>
        </div>
        <GrafikDatar labelAtas="128" labelBawah="105" />
        <div style={{ padding: '0 34px', fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 26, color: P.sub }}>bergerak sempit di kisaran 105–128, berhari-hari</div>
      </Kartu>
    </Muncul>
    <div style={{ position: 'absolute', top: 1065, left: 90, width: 900, display: 'flex', justifyContent: 'space-between' }}>
      <Muncul delay={S(T.s4 - T.s3 + 0.35)}>
        <div style={{ backgroundColor: P.aksenWadah, borderRadius: 16, padding: '13px 24px', boxShadow: '0 10px 24px rgba(30,26,23,0.2)' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: P.aksenWadahTeks }}>NILAI ±Rp1–6 M / HARI</span>
        </div>
      </Muncul>
      <Muncul delay={S(T.s4 - T.s3 + 1.25)}>
        <div style={{ backgroundColor: P.kartu, border: `3px solid ${P.garis}`, borderRadius: 16, padding: '13px 24px', boxShadow: '0 10px 24px rgba(30,26,23,0.16)' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: P.teks }}>FREKUENSI &lt; 4.000× / HARI</span>
        </div>
      </Muncul>
    </div>
    <Sitiran style={{ position: 'absolute', top: 1185, left: 90 }} />
  </>
);

// ---------- Adegan 3: ledakan dimulai — bg-06 ----------
const Adegan3: React.FC = () => (
  <>
    <LatarAdegan bg={6} />
    <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 520, left: 90 }}>
      <GrafikBatang
        judul="NILAI TRANSAKSI HARIAN"
        skalaMaks={55}
        garisMaks={{ nilai: 6.3, label: 'MAKS HARI SEPI: Rp6,3 M' }}
        chips={[{ label: '108' }, { label: '118', aktifPada: 0.3 }, { label: '155', aktifPada: 4.88 }]}
        posisiX={[190, 520]}
        batang={[
          { label: '30 NOV', nilai: 3.69, labelNilai: 'Rp3,69 M', nada: 'redup', tumbuhPada: 0.38 },
          { label: '1 DES', nilai: 49.41, labelNilai: 'Rp49,41 M', posisiLabel: 'dalam', nada: 'aksen', tumbuhPada: 5.19 },
        ]}
        sitiran="Data: SMtracker/IDX"
      />
    </Muncul>
    <Stempel text="+31% DALAM SEHARI" at={7.64} warna={P.neg} style={{ position: 'absolute', top: 706, left: 250 }} />
    <Sequence from={S(T.s7 - T.s5)} durationInFrames={S(T.s8 - T.s7)}>
      <div style={{ position: 'absolute', top: 1165, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: P.sub }}>VOLUME 1 DES</span>
          <PenghitungAngka to={331984900} mulai={0.09} durasi={2.85} format={fmtID} size={60} />
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: P.sub }}>LEMBAR</span>
        </div>
        <Muncul delay={S(2.9)}>
          <div style={{ backgroundColor: P.aksenWadah, borderRadius: 999, padding: '8px 26px' }}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 36, color: P.aksenWadahTeks }}>SENILAI Rp49,41 M</span>
          </div>
        </Muncul>
      </div>
    </Sequence>
  </>
);

// ---------- Adegan 4: hari tergila — bg-02 ----------
const Adegan4: React.FC = () => (
  <>
    <LatarAdegan bg={2} />
    <Sequence from={0} durationInFrames={S(T.s10 - T.s8)}>
      <TumpukanPenghitung
        judul="3 DESEMBER 2026 — HARI TERGILA"
        tinggiKartu={570}
        sitiran="Data: SMtracker/IDX"
        baris={[
          { label: 'VOLUME (LEMBAR)', to: 579539300, mulai: 0.22, durasi: 4.28, format: fmtID },
          { label: 'NILAI TRANSAKSI', to: 10643, mulai: 4.64, durasi: 2.0, format: rpM, color: P.aksen },
          { label: 'FREKUENSI (KALI)', to: 46873, mulai: 7.22, durasi: 3.48, format: fmtID },
        ]}
      />
    </Sequence>
    <Sequence from={S(T.s10 - T.s8)} durationInFrames={S(T.s12 - T.s10)}>
      <Muncul delay={S(0.1)} style={{ position: 'absolute', top: 520, left: 90 }}>
        <Kartu style={{ width: 900, height: 570 }}>
          <div style={{ padding: '26px 34px 0', fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 31, color: P.teks }}>HARGA PENUTUPAN — 5 SESI LEDAKAN</div>
          <GrafikGaris data={SERI} labels={SERI_TGL} dari={1.08} sampai={6.21} warna={P.pos} tinggi={310} />
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
            <Muncul delay={S(T.s11 - T.s10 + 0.35)}>
              <div style={{ backgroundColor: P.aksenWadah, borderRadius: 999, padding: '10px 30px' }}>
                <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: P.aksenWadahTeks }}>108 → 194 · +79,6% DALAM 5 SESI</span>
              </div>
            </Muncul>
          </div>
          <Sitiran style={{ padding: '10px 34px 0' }} />
        </Kartu>
      </Muncul>
    </Sequence>
  </>
);

// ---------- Adegan 5: tanpa katalis — bg-03 (kaca pembesar tetap bespoke) ----------
const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const kacaX = 300 + Math.sin(Math.max(0, t - 0.5) * 1.5) * 150;
  return (
    <>
      <LatarAdegan bg={3} />
      <Muncul delay={S(0.15)} style={{ position: 'absolute', top: 540, left: 90 }}>
        <div style={{ width: 600, height: 470, backgroundColor: P.kartu, border: `5px dashed ${P.garis}`, borderRadius: 24, boxShadow: '0 18px 44px rgba(30,26,23,0.18)', padding: '28px 32px' }}>
          <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 34, color: P.teks }}>PENGUMUMAN · AKSI KORPORASI</div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ height: 20, borderRadius: 8, backgroundColor: P.lapis2, marginTop: 30, width: `${88 - i * 13}%` }} />
          ))}
          <div style={{ marginTop: 36, fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 28, color: P.sub }}>tidak ada isinya…</div>
        </div>
      </Muncul>
      <svg style={{ position: 'absolute', top: 660, left: 0 }} width={1080} height={300}>
        <g transform={`translate(${kacaX}, 60)`} opacity={t > 0.5 ? 1 : 0}>
          <circle cx={0} cy={0} r={72} fill="rgba(255,255,255,0.3)" stroke={P.teks} strokeWidth={11} />
          <line x1={52} y1={52} x2={118} y2={118} stroke={P.teks} strokeWidth={17} strokeLinecap="round" />
        </g>
      </svg>
      <Stempel text="TIDAK ADA AKSI KORPORASI" at={1.77} gaya="garis" warna={P.neg} size={50} style={{ position: 'absolute', top: 800, left: 105 }} />
      <Maskot pose="bingung" width={205} style={{ left: 755, top: 600 }} delay={S(0.6)} />
      <Sequence from={S(T.s13 - T.s12)} durationInFrames={S(T.s14 - T.s13)}>
        <div style={{ position: 'absolute', top: 1130, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Muncul key={i} delay={S(0.3 + i * 0.32)}>
              <svg width="46" height="62" viewBox="0 0 46 62">
                <circle cx={23} cy={15} r={12} fill={P.teks} />
                <path d="M5 62 a18 20 0 0 1 36 0 Z" fill={P.teks} />
              </svg>
            </Muncul>
          ))}
          <svg width="90" height="62" viewBox="0 0 90 62">
            <path d="M6 50 L58 18" stroke={P.pos} strokeWidth="8" strokeLinecap="round" />
            <path d="M40 14 L62 12 L60 34" fill="none" stroke={P.pos} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Muncul delay={S(2.3)}>
            <div style={{ backgroundColor: P.kartu, border: `3px solid ${P.teks}`, borderRadius: 999, padding: '9px 24px' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 32, color: P.teks }}>HANYA HARGA NAIK + KERUMUNAN</span>
            </div>
          </Muncul>
        </div>
      </Sequence>
    </>
  );
};

// ---------- Adegan 6: Jejak Tape — bg-16 GELAP ----------
const SINYAL = [
  { tgl: '24/11', teks: 'DISTRIBUSI KUAT', jenis: 'neg' as const },
  { tgl: '25/11', teks: 'DISTRIBUSI KUAT', jenis: 'neg' as const },
  { tgl: '26/11', teks: 'DISTRIBUSI KUAT', jenis: 'neg' as const },
  { tgl: '27/11', teks: 'DISTRIBUSI', jenis: 'neg' as const },
  { tgl: '30/11', teks: 'AKUMULASI KUAT', jenis: 'pos' as const },
  { tgl: '1/12', teks: 'NETRAL', jenis: 'net' as const },
  { tgl: '2/12', teks: 'AKUMULASI', jenis: 'pos' as const },
  { tgl: '3/12', teks: 'DISTRIBUSI KUAT', jenis: 'neg' as const },
  { tgl: '4/12', teks: 'AKUMULASI KUAT', jenis: 'pos' as const },
];
const SINYAL_AT = [3.1, 4.67, 6.05, 7.6, 9.39, 12.99, 13.44, 14.14, 23.41];

const Adegan6: React.FC = () => {
  const L = (abs: number) => abs - T.s14;
  return (
    <>
      <LatarAdegan bg={16} />
      <PapanJejakTape
        periode="PAPAN BUKTI · 24 NOV – 4 DES 2026"
        sinyal={SINYAL}
        sinyalPada={SINYAL_AT}
        indeksSorot={7}
        sumber="Sumber: SMtracker (broker_flow & broker_activity), 24 Nov–4 Des 2026"
      />
      <Sequence from={S(L(T.s17))} durationInFrames={S(L(T.s18) - L(T.s17))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <KartuBuktiTape judul="3 DES — HARI VOLUME TERBESAR" nada="neg">
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 45, color: PD.teks }}>TOP-5 MELEPAS <span style={{ color: PD.neg }}>−Rp1,42 M</span> (−28,8%)</span>
          </KartuBuktiTape>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s18))} durationInFrames={S(L(T.s19) - L(T.s18))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <KartuBuktiTape judul="ASING — JUAL BERSIH DI 4 HARI LEDAKAN" nada="neg">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 26 }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 48, color: PD.neg }}>−48,1 JT LEMBAR</span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 9 }}>
                {[9.9, 6.2, 26.7, 5.3].map((v, i) => (
                  <div key={i} style={{ width: 26, height: 8 + (v / 26.7) * 52, backgroundColor: PD.neg, borderRadius: 4 }} />
                ))}
              </div>
              <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 22, color: PD.sub }}>1/12 · 2/12 · 3/12 · 4/12</span>
            </div>
          </KartuBuktiTape>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s19))} durationInFrames={S(L(T.s20) - L(T.s19))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <KartuBuktiTape judul="PEMBELI TERBESAR 4 DES — BROKER LOKAL" nada="pos">
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 45, color: PD.teks }}>MG <span style={{ color: PD.pos }}>+Rp2,09 M</span> · AZ <span style={{ color: PD.pos }}>+Rp1,76 M</span></span>
          </KartuBuktiTape>
        </div>
      </Sequence>
      <Sequence from={S(L(T.s20))} durationInFrames={S(L(T.s21) - L(T.s20))}>
        <div style={{ position: 'absolute', top: 1105, left: 90 }}>
          <VonisTape baris={['PEMAIN BESAR TIDAK SEPAKAT', 'KERUMUNAN MENGEJAR']} />
        </div>
      </Sequence>
    </>
  );
};

// ---------- Adegan 7: pelajaran FOMO — bg-05 ----------
const Adegan7: React.FC = () => {
  const L = (abs: number) => abs - T.s21;
  return (
    <>
      <LatarAdegan bg={5} />
      <div style={{ position: 'absolute', top: 505, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Muncul delay={S(0.25)}>
          <BannerAksen text="FOMO" size={104} />
        </Muncul>
      </div>
      <Muncul delay={S(0.9)} style={{ position: 'absolute', top: 700, left: 140 }}>
        <Kartu style={{ width: 800, padding: '24px 34px' }}>
          <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 36, color: P.teks, textAlign: 'center', lineHeight: 1.35 }}>
            Takut ketinggalan: membeli <span style={{ color: P.aksen }}>bukan karena nilainya</span>, tetapi karena harganya naik dan semua orang ikut masuk.
          </div>
        </Kartu>
      </Muncul>
      <Sequence from={S(L(T.s22))} durationInFrames={S(L(T.s23) - L(T.s22))}>
        <div style={{ position: 'absolute', top: 975, left: 90 }}>
          <KartuBandingkan
            layout="sejajar"
            mulaiPada={0.3}
            jedaAntar={0.8}
            items={[
              { judul: 'HARGA NAIK', vonis: '✗ BUKTI NILAI' },
              { judul: 'KERUMUNAN', vonis: '✗ SINYAL' },
            ]}
          />
        </div>
      </Sequence>
      <Sequence from={S(L(T.s23))} durationInFrames={S(L(T.cta) - L(T.s23))}>
        <Maskot pose="tunjuk" width={128} style={{ left: 92, top: 1200 }} delay={S(0.2)} />
        <div style={{ position: 'absolute', top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Muncul delay={S(1.84)}>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 38, color: P.neg }}>KAMU SEDANG IKUT ANTRI</span>
          </Muncul>
        </div>
        <div style={{ position: 'absolute', top: 1225, left: 250, display: 'flex', alignItems: 'center', gap: 13 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Muncul key={i} delay={S(0.35 + i * 0.3)}>
              <svg width="44" height="60" viewBox="0 0 46 62">
                <circle cx={23} cy={15} r={12} fill={P.sub} />
                <path d="M5 62 a18 20 0 0 1 36 0 Z" fill={P.sub} />
              </svg>
            </Muncul>
          ))}
          <svg width="70" height="50" viewBox="0 0 90 62">
            <path d="M6 31 L62 31" stroke={P.teks} strokeWidth="8" strokeLinecap="round" />
            <path d="M44 12 L66 31 L44 50" fill="none" stroke={P.teks} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Muncul delay={S(2.3)}>
            <div style={{ backgroundColor: P.aksen, borderRadius: 14, padding: '12px 26px' }}>
              <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 38, color: '#FFFFFF' }}>BELI</span>
            </div>
          </Muncul>
        </div>
      </Sequence>
    </>
  );
};

// ---------- Rangkaian utama ----------
export const KitBuktiFutr: React.FC = () => {
  const frame = useCurrentFrame();
  useFontsReady(['800 47px Baloo', '700 30px Baloo', '800 31px Jakarta', '700 36px Jakarta', '200px "Archivo Black"']);
  return (
    <AbsoluteFill style={{ backgroundColor: P.bg, fontFamily: 'Jakarta, sans-serif' }}>
      <FontStyles />
      <Audio src={staticFile('narasi-futr-take-a-jeda.wav')} />
      <Audio src={staticFile('sfx/musik-latar.wav')} loop volume={(f) => (f >= S(T.cta) ? 0.12 : 0.15)} />

      <Sequence from={0} durationInFrames={S(T.s3)}><Adegan1 /></Sequence>
      <Sequence from={S(T.s3)} durationInFrames={S(T.s5) - S(T.s3)}><Adegan2 /></Sequence>
      <Sequence from={S(T.s5)} durationInFrames={S(T.s8) - S(T.s5)}><Adegan3 /></Sequence>
      <Sequence from={S(T.s8)} durationInFrames={S(T.s12) - S(T.s8)}><Adegan4 /></Sequence>
      <Sequence from={S(T.s12)} durationInFrames={S(T.s14) - S(T.s12)}><Adegan5 /></Sequence>
      <Sequence from={S(T.s14)} durationInFrames={S(T.s21) - S(T.s14)}><Adegan6 /></Sequence>
      <Sequence from={S(T.s21)} durationInFrames={S(T.cta) - S(T.s21)}><Adegan7 /></Sequence>
      <Sequence from={S(T.cta)} durationInFrames={KIT_UJI_FRAMES - S(T.cta)}>
        <LatarAdegan bg={10} />
        <PenutupCTA />
      </Sequence>

      <Sequence from={S(T.s3) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s5) - 9} durationInFrames={19}><TutupPotong kind="papan" /></Sequence>
      <Sequence from={S(T.s8) - 9} durationInFrames={19}><TutupPotong kind="aksen" /></Sequence>
      <Sequence from={S(T.s12) - 9} durationInFrames={19}><TutupPotong kind="bulu" /></Sequence>
      <Sequence from={S(T.s14) - 9} durationInFrames={19}><TutupPotong kind="gelap" /></Sequence>
      <Sequence from={S(T.s21) - 9} durationInFrames={19}><TutupPotong kind="aksen" /></Sequence>

      <Sequence from={S(T.cta) - 10} durationInFrames={26}>
        <AbsoluteFill style={{ backgroundColor: P.aksenWadah, opacity: interpolate(frame, [S(T.cta) - 10, S(T.cta) - 2, S(T.cta) + 14], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interpolate(frame, [S(T.cta), S(T.cta) + 12], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <Img src={staticFile('maskot2d-senang.png')} style={{ width: 620, transform: `scale(${interpolate(frame, [S(T.cta) - 10, S(T.cta) + 6], [0.35, 2.6], { extrapolateRight: 'clamp', easing: EASE })})` }} />
        </div>
      </Sequence>

      {/* Efek suara per beat storyboard (identik dengan ShortUjiF1) */}
      <Sfx at={0.05} src="sfx/whoosh-bulu.wav" volume={0.8} />
      <Sfx at={0.05} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.21} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.37} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={0.53} src="sfx/pop.wav" volume={0.5} />
      <Sfx at={1.45} src="sfx/naik.wav" volume={0.8} />
      <Sfx at={1.54} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={6.55} src="sfx/pop.wav" />
      <Sfx at={12.56} src="sfx/pop.wav" />
      <Sfx at={20.29} src="sfx/pop.wav" />
      <Sfx at={20.89} src="sfx/pop.wav" volume={0.7} />
      <Sfx at={27.92} src="sfx/pop.wav" />
      <Sfx at={32.94} src="sfx/naik.wav" volume={0.7} />
      <Sfx at={35.26} src="sfx/pop.wav" volume={1.0} />
      <Sfx at={35.32} src="sfx/ding.wav" volume={0.6} />
      <Sfx at={39.93} src="sfx/tik-koin.wav" volume={0.7} />
      <Sfx at={42.68} src="sfx/ding.wav" volume={0.85} />
      <Sfx at={43.24} src="sfx/koin.wav" volume={0.7} />
      <Sfx at={46.07} src="sfx/tik-koin.wav" volume={0.7} />
      <Sfx at={50.44} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={50.97} src="sfx/tik-koin.wav" volume={0.55} />
      <Sfx at={52.37} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={53.3} src="sfx/tik-koin.wav" volume={0.55} />
      <Sfx at={57.18} src="sfx/ding.wav" volume={0.8} />
      <Sfx at={58.65} src="sfx/naik.wav" volume={0.7} />
      <Sfx at={63.92} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={65.11} src="sfx/pop.wav" />
      <Sfx at={69.33} src="sfx/geser-kertas.wav" volume={0.8} />
      <Sfx at={70.88} src="sfx/pop.wav" volume={1.0} />
      <Sfx at={73.55} src="sfx/naik.wav" volume={0.5} />
      <Sfx at={73.71} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={74.22} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={75.06} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={75.64} src="sfx/pop.wav" volume={0.3} />
      <Sfx at={78.8} src="sfx/whoosh.wav" volume={0.7} />
      {SINYAL_AT.map((at, i) => (
        <Sfx key={i} at={T.s14 + at} src="sfx/pop.wav" volume={0.3} />
      ))}
      <Sfx at={93.08} src="sfx/pop.wav" volume={0.8} />
      <Sfx at={97.29} src="sfx/pop.wav" volume={0.8} />
      <Sfx at={101.6} src="sfx/pop.wav" volume={0.8} />
      <Sfx at={105.52} src="sfx/ding.wav" volume={1.0} />
      <Sfx at={109.41} src="sfx/pop.wav" />
      <Sfx at={110.4} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={114.17} src="sfx/pop.wav" />
      <Sfx at={114.63} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={117.88} src="sfx/pop.wav" volume={0.6} />
      <Sfx at={119.65} src="sfx/ding.wav" volume={0.7} />
      <Sfx at={124.12} src="sfx/klik.wav" />
      <Sfx at={124.98} src="sfx/klik.wav" volume={0.8} />
      <Sfx at={125.24} src="sfx/lonceng.wav" volume={0.9} />

      <BrandingAtas rentangGelap={RENTANG_GELAP} />
      <CaptionPotongan words={props.words} sentences={props.sentences} ctaMulai={T.cta} rentangGelap={RENTANG_GELAP} />
      <BatangProgres selesaiPada={T.cta} rentangGelap={RENTANG_GELAP} />
    </AbsoluteFill>
  );
};
