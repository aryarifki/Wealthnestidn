// VideoBBCA — video #13 "Setengah Triliun Masuk, Harga Diam" (Jejak Tape
// BBCA, Format 1 Maskot). Data SATU-SATUNYA dari content/pindaian-tape-
// 20261208.md (basis data bandarmology): broker_activity 4 Des 2026,
// prices s.d. 8 Des 2026. KEJUJURAN TAPE: angka apa adanya, tanpa sinyal.
// Logo emiten ASLI: public/logo-bbca.png (berkas "Bank Central Asia.svg",
// Wikimedia Commons, unduh 2026-12-08) dikomposit apa adanya; di adegan
// gelap duduk di atas chip putih (kontras) tanpa mengubah bentuk/warnanya.
// REVISI v2 (koreksi Adryan 2026-12-08 23:46; BRAND #15 & #16): narasi kini
// selalu "Broker Tape" (take VO v2-a, terucap "broker tep" satu kata,
// lolos gerbang pengucapan ASR); logo resmi adalah identitas visual utama
// dan kode saham "BBCA" hanya teks kecil di kanan atas kartu logo.
// Struktur: jeda latar kosong 0,8 dtk (BRAND koreksi #1), lalu S1 pembuka
// terang → S2 Jejak Tape gelap → S3 kontras harga gelap → S4 pelajaran
// terang → S5 penutup dinamis → S6 PenutupCTA baku.
import React from 'react';
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame,
} from 'remotion';
import { FontStyles, useFontsReady } from './fonts';
import propsData from './propsBBCA.json';
import {
  AntreanMengalir, BatangProgres, BrandingAtas, CaptionPotongan, DaftarPeriksa,
  FPS, GrafikDatar, Kartu, KartuBandingkan, KartuBuktiTape,
  KurvaGambarDiri, LatarAmbienHidup, Maskot, Muncul, MunculKata, PapanJejakTape,
  PenghitungAngka, PenutupCTA, S, Sfx, Sitiran, Stempel, TumpukanTumbuh,
  TutupPotong, VonisTape, fmtID, palet,
} from './kit';

type Kata = { w: string; s: number; e: number };
type Kalimat = { text: string; start: number; end: number; words: Kata[] };
const KAL = (propsData as { sentences: Kalimat[] }).sentences;
const DURASI = (propsData as { durasi: number }).durasi;
const LEAD = 0.8;
const A = (k: number) => KAL[k].start + LEAD;
const W = (k: number, i: number) => KAL[k].words[i].s + LEAD;
const WE = (k: number, i: number) => KAL[k].words[i].e + LEAD;
const TOTAL_DTK = 110.0;
export const BBCA_FRAMES = Math.ceil(TOTAL_DTK * FPS);

const TERANG = palet('terang');
const GELAP = palet('gelap');
const fmtRpM = (n: number) => 'Rp' + n.toFixed(2).replace('.', ',') + ' M';
const fmtPersen = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') +
  Math.abs(n).toFixed(2).replace('.', ',') + '%';

// Caption memakai waktu komposisi (naskah + LEAD)
const kataGeser = (propsData as { words: { text: string; start: number; end: number; cap: number }[] }).words
  .map((w) => ({ ...w, start: w.start + LEAD, end: w.end + LEAD }));
const kalimatGeser = KAL.map((s) => ({ text: s.text, start: s.start + LEAD, end: s.end + LEAD }));
const RENTANG_GELAP = { dari: A(3), sampai: A(12) };

// ---------- Komponen lokal ----------

/** Chip putih pembawa logo asli (dipakai di adegan gelap agar kontras logo
 * biru #0060AF tetap terbaca tanpa mengubah logo). */
const LogoDiChip: React.FC<{ lebar: number }> = ({ lebar }) => (
  <div style={{
    backgroundColor: '#FFFFFF', borderRadius: 18, padding: '16px 22px',
    boxShadow: '0 14px 34px rgba(0,0,0,0.4)', display: 'inline-block',
  }}>
    <Img src={staticFile('logo-bbca.png')} style={{ width: lebar, display: 'block' }} />
  </div>
);

/** Batang proporsi satu baris (K6: konsentrasi CR3 77,0%). */
const BatangProporsi: React.FC<{ mulai: number; durasi: number }> = ({ mulai, durasi }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = interpolate(t, [mulai, mulai + durasi], [0, 77], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div style={{ width: 900 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
        <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 30, color: GELAP.teks }}>
          3 BROKER TERBESAR
        </span>
        <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 40, color: GELAP.aksen }}>
          {p.toFixed(1).replace('.', ',')}%
        </span>
      </div>
      <div style={{ height: 64, borderRadius: 14, backgroundColor: GELAP.lapis3, overflow: 'hidden', display: 'flex' }}>
        <div style={{ width: `${p}%`, backgroundColor: GELAP.aksen, height: '100%' }} />
      </div>
      <div style={{ marginTop: 12, fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 26, color: GELAP.sub }}>
        Sisa 23,0% tersebar ke semua broker lain
      </div>
    </div>
  );
};

/** Pil rantai sebab-akibat lokal (perangkat 6 Format 1). */
const PilRantai: React.FC<{
  mata: string[]; mode: 'terang' | 'gelap'; pada: number[]; coret?: boolean; coretPada?: number;
  ukuran?: number;
}> = ({ mata, mode, pada, coret, coretPada, ukuran = 36 }) => {
  const p = palet(mode);
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const skalaCoret = coret ? interpolate(t, [coretPada ?? 0, (coretPada ?? 0) + 0.35], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) : 0;
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 16 }}>
      {mata.map((m, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: Math.round(ukuran * 1.22), color: p.aksen }}>→</span>
          )}
          <Muncul delay={S(pada[i])} varian={i % 2 ? 'kanan' : 'kiri'}>
            <span style={{
              display: 'inline-block', backgroundColor: p.aksenWadah, color: p.aksenWadahTeks,
              borderRadius: 999, padding: '14px 28px', fontFamily: 'Baloo, sans-serif',
              fontWeight: 800, fontSize: ukuran, whiteSpace: 'nowrap',
            }}>{m}</span>
          </Muncul>
        </React.Fragment>
      ))}
      {coret && (
        <div style={{
          position: 'absolute', left: -8, right: -8, top: '50%', height: 8, borderRadius: 4,
          backgroundColor: p.neg, transform: `scaleX(${skalaCoret}) rotate(-2deg)`,
          transformOrigin: '0 50%',
        }} />
      )}
    </div>
  );
};

/** Gerbang isyarat: anak TIDAK dirender sebelum detik lokal `pada`
 * (gerbang 7 — penghitung tidak pernah beristirahat di angka nol dan
 * label tidak mendahului frasa angkanya). */
const Gerbang: React.FC<{ pada: number; children: React.ReactNode }> = ({ pada, children }) => {
  const frame = useCurrentFrame();
  if (frame < S(pada)) return null;
  return <>{children}</>;
};

/** Balon bicara maskot (perangkat 1 Format 1). */
const Balon: React.FC<{ teks: string; pada: number }> = ({ teks, pada }) => (
  <Muncul delay={S(pada)} varian="kanan">
    <div style={{
      position: 'relative', backgroundColor: '#FFFFFF', borderRadius: 26,
      padding: '24px 32px', boxShadow: '0 16px 38px rgba(30,26,23,0.22)', maxWidth: 560,
    }}>
      <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 40, color: TERANG.teks }}>{teks}</span>
      <div style={{
        position: 'absolute', left: -16, top: '55%', width: 34, height: 34,
        backgroundColor: '#FFFFFF', transform: 'rotate(45deg)', borderRadius: 6,
      }} />
    </div>
  </Muncul>
);

// ---------- S1 · Pembuka (K1–K3, terang) ----------

const S1: React.FC = () => (
  <Sequence from={0} durationInFrames={S(A(3))}>
    <LatarAmbienHidup mode="terang" periode={18} />
    {/* K1: logo asli sebagai identitas utama; kode saham hanya teks kecil
        di kanan atas kartu logo (BRAND #16 — kode tidak seukuran logo) */}
    <Sequence from={S(LEAD)} durationInFrames={S(A(1) - LEAD)}>
      <Muncul delay={S(0.35)} varian="pop" style={{ position: 'absolute', top: 600, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative' }}>
          <Kartu style={{ padding: '44px 50px' }}>
            <Img src={staticFile('logo-bbca.png')} style={{ width: 620, display: 'block' }} />
          </Kartu>
          <div style={{
            position: 'absolute', top: -20, right: -20, backgroundColor: TERANG.aksen,
            color: '#FFFFFF', borderRadius: 999, padding: '9px 22px',
            fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 36,
            letterSpacing: 1, boxShadow: '0 10px 24px rgba(30,26,23,0.28)',
          }}>BBCA</div>
        </div>
      </Muncul>
      <Muncul delay={S(1.7)} varian="naik" style={{ position: 'absolute', top: 950, left: 0, right: 0, textAlign: 'center' }}>
        <div style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 42, color: TERANG.teks, letterSpacing: 1 }}>
          PT BANK CENTRAL ASIA TBK
        </div>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 30, color: TERANG.sub, marginTop: 8 }}>
          Bank swasta terbesar di Indonesia · milik Grup Djarum
        </div>
      </Muncul>
    </Sequence>
    <Maskot pose="sambut" width={196} style={{ left: 92, top: 1120 }} delay={S(1.15)} outAt={S(A(2) - 0.25)} />
    {/* K2: harga nyaris diam */}
    <Sequence from={S(A(1))} durationInFrames={S(A(2) - A(1))}>
      <div style={{ position: 'absolute', top: 545, left: 90 }}>
        <GrafikDatar labelAtas="HARGA BBCA" labelBawah="4 DES — 8 DES" mode="terang" />
      </div>
      <div style={{ position: 'absolute', top: 960, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Stempel text="HARGA NYARIS DIAM" gaya="garis" warna={TERANG.neg} size={56}
          at={W(1, 3) - A(1)} rotate={-6} />
      </div>
    </Sequence>
    {/* K3: detektif + balon */}
    <Sequence from={S(A(2))} durationInFrames={S(A(3) - A(2))}>
      <Maskot pose="detektif" width={300} style={{ left: 110, top: 700 }} delay={S(0.15)} />
      <div style={{ position: 'absolute', left: 460, top: 760 }}>
        <Balon teks="Apa kata catatannya?" pada={W(2, 2) - A(2)} />
      </div>
    </Sequence>
  </Sequence>
);

// ---------- S2 · Jejak Tape (K4–K8, gelap) ----------

const S2: React.FC = () => {
  const dari = A(3);
  return (
    <Sequence from={S(dari)} durationInFrames={S(A(8) - dari)}>
      <LatarAmbienHidup mode="gelap" periode={20} />
      <Muncul delay={S(0.35)} varian="pudar" style={{ position: 'absolute', left: 90, top: 246 }}>
        <LogoDiChip lebar={225} />
      </Muncul>
      <PapanJejakTape
        periode="KAMIS · 4 DESEMBER 2026"
        sumber="Data: SMtracker · broker_activity 4 Des 2026 · prices s.d. 8 Des 2026"
        indeksSorot={0}
        sinyal={[
          { tgl: '4 DES', teks: 'YU +Rp287,55 M', jenis: 'pos' },
          { tgl: '5 HARI', teks: '+Rp516,90 M', jenis: 'pos' },
          { tgl: '4 DES', teks: 'CR3 BELI 77,0%', jenis: 'net' },
          { tgl: '4 DES', teks: 'ASING +54,2 JT', jenis: 'pos' },
        ]}
        sinyalPada={[W(3, 7) - dari, A(4) - dari + 0.3, A(5) - dari + 0.3, A(7) - dari + 0.3]}
      />
      {/* K4: bukti broker dominan — kartu masuk pada kata "CGS",
          penghitung hanya tampil mulai frasa angkanya (gerbang 7) */}
      <Sequence from={S(W(3, 7) - dari)} durationInFrames={S(A(4) - W(3, 7))}>
        <div style={{ position: 'absolute', left: 90, top: 985 }}>
          <KartuBuktiTape judul="BROKER DOMINAN · CGS INTERNATIONAL (YU)" nada="pos">
            <Gerbang pada={W(3, 13) - W(3, 7)}>
              <PenghitungAngka to={287.55} mulai={W(3, 13) - W(3, 7)} durasi={WE(3, 19) - W(3, 13)}
                format={fmtRpM} size={84} color={GELAP.pos} />
            </Gerbang>
          </KartuBuktiTape>
        </div>
      </Sequence>
      {/* K5: tumpukan akumulasi 5 hari — seluruh tumpukan (angka + blok +
          label) baru ada mulai frasa angkanya (gerbang 7) */}
      <Sequence from={S(A(4) - dari)} durationInFrames={S(A(5) - A(4))}>
        <Sequence from={S(W(4, 8) - A(4))} durationInFrames={S(A(5) - W(4, 8))}>
          <TumpukanTumbuh mode="gelap" ke={516.90} mulai={0.05}
            durasi={WE(4, 13) - W(4, 8)} jumlahBlok={4} format={fmtRpM}
            label="AKUMULASI 5 HARI · YU (CGS INTERNATIONAL)"
            style={{ position: 'absolute', left: 90, top: 838, width: 900 }} />
        </Sequence>
        <Muncul delay={S(WE(4, 13) - A(4) + 0.15)} varian="naik"
          style={{ position: 'absolute', left: 90, top: 1218 }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 26, color: GELAP.sub }}>
            4 hari pertama +Rp229,35 M · lalu 4 Des +Rp287,55 M
          </span>
        </Muncul>
      </Sequence>
      {/* K6: konsentrasi CR3 — seluruh batang (label + rel + isian) masuk
          pada frasa angkanya, bukan perancah kosong (gerbang 7) */}
      <Sequence from={S(A(5) - dari)} durationInFrames={S(A(6) - A(5))}>
        <Muncul delay={S(W(5, 7) - A(5) - 0.1)} varian="naik"
          style={{ position: 'absolute', left: 90, top: 1010 }}>
          <BatangProporsi mulai={W(5, 7) - A(5)} durasi={WE(5, 10) - W(5, 7)} />
        </Muncul>
      </Sequence>
      {/* K7: arus lewat segelintir pintu */}
      <Sequence from={S(A(6) - dari)} durationInFrames={S(A(7) - A(6))}>
        <Muncul delay={S(0.2)} varian="naik" style={{ position: 'absolute', left: 90, top: 968 }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 30, color: GELAP.sub }}>
            ARUS BELI LEWAT SEGELINTIR PINTU
          </span>
        </Muncul>
        <div style={{ position: 'absolute', left: 90, top: 1030 }}>
          <AntreanMengalir mode="gelap" mulai={0.15} jumlahChip={6}
            labelChip={['YU', 'AK', 'ZP', 'MG', 'OD', 'CC']} kecepatan={150} lebar={900} />
        </div>
      </Sequence>
      {/* K8: arus asing per lembar — kartu masuk pada kata "asing",
          penghitung tergerbang ke frasa angkanya (gerbang 7) */}
      <Sequence from={S(W(7, 3) - dari)} durationInFrames={S(A(8) - W(7, 3))}>
        <div style={{ position: 'absolute', left: 90, top: 985 }}>
          <KartuBuktiTape judul="ARUS ASING · 4 DES (PRICES)" nada="pos">
            <Gerbang pada={W(7, 6) - W(7, 3)}>
              <PenghitungAngka to={54.2} mulai={W(7, 6) - W(7, 3)} durasi={WE(7, 12) - W(7, 6)}
                format={(n) => n.toFixed(1).replace('.', ',') + ' JT SAHAM'} size={84} color={GELAP.pos} />
            </Gerbang>
          </KartuBuktiTape>
        </div>
      </Sequence>
    </Sequence>
  );
};

// ---------- S3 · Kontras harga (K9–K12, gelap) ----------

const S3: React.FC = () => {
  const dari = A(8);
  return (
    <Sequence from={S(dari)} durationInFrames={S(A(12) - dari)}>
      <LatarAmbienHidup mode="gelap" periode={20} />
      <Sitiran mode="gelap" teks="Data: prices SMtracker · 4–8 Des 2026"
        style={{ position: 'absolute', left: 90, top: 1300 }} />
      {/* K9–K10: kurva gerak kumulatif harga */}
      <Sequence from={0} durationInFrames={S(A(10) - dari)}>
        <Muncul delay={S(0.2)} varian="pudar" style={{ position: 'absolute', left: 90, top: 430 }}>
          <span style={{
            backgroundColor: GELAP.aksenWadah, color: GELAP.aksenWadahTeks, borderRadius: 999,
            padding: '9px 24px', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 29,
          }}>
            GERAK KUMULATIF HARGA · TITIK TERCATAT 4 &amp; 8 DES
          </span>
        </Muncul>
        <div style={{ position: 'absolute', left: 90, top: 520 }}>
          <KurvaGambarDiri mode="gelap" data={[0, 2.52, 1.68]} mulai={0.35}
            durasi={A(10) - A(8) - 1.5} formatNilai={fmtPersen} lebar={900} tinggi={470} />
        </div>
        <Muncul delay={S(0.35 + 0.62 + (A(10) - A(8) - 1.5) * 0.5)} varian="naik"
          style={{ position: 'absolute', left: 468, top: 1025 }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 27, color: GELAP.sub }}>4 DES</span>
        </Muncul>
        <Muncul delay={S(0.35 + 0.62 + (A(10) - A(8) - 1.5))} varian="naik"
          style={{ position: 'absolute', left: 852, top: 1025 }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 27, color: GELAP.sub }}>8 DES</span>
        </Muncul>
      </Sequence>
      {/* K11: kartu banding + vonis */}
      <Sequence from={S(A(10) - dari)} durationInFrames={S(A(11) - A(10))}>
        <div style={{ position: 'absolute', left: 90, top: 470 }}>
          <KartuBandingkan mode="gelap" layout="bertumpuk" mulaiPada={0.25} jedaAntar={0.9}
            varianMasuk="naik" lebar={900}
            items={[
              { judul: 'UANG ASING MASUK · 5 HARI', vonis: '+Rp516,90 M', nada: 'pos' },
              { judul: 'HARGA · 4 DES → 8 DES', vonis: '+1,68%', nada: 'netral' },
            ]} />
        </div>
        <Sequence from={S(3.1)} durationInFrames={S(A(11) - A(10) - 3.1)}>
          <div style={{ position: 'absolute', left: 90, top: 1000 }}>
            <VonisTape baris={['UANG BESAR MASUK', 'HARGA HAMPIR DIAM']} />
          </div>
        </Sequence>
      </Sequence>
      {/* K12: kalimat kunci sebagai tipografi */}
      <Sequence from={S(A(11) - dari)} durationInFrames={S(A(12) - A(11))}>
        <div style={{ position: 'absolute', top: 600, left: 90, width: 900, textAlign: 'center' }}>
          <MunculKata teks="Harga menunjukkan apa yang sudah terjadi" at={0.05} jedaKata={4}
            gayaKata={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 57, color: GELAP.teks, lineHeight: 1.25 }} />
        </div>
        <div style={{
          position: 'absolute', top: 820, left: 90, width: 900, display: 'flex',
          flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 24,
        }}>
          <Muncul delay={S(W(11, 6) - A(11))} varian="pop">
            <span style={{
              backgroundColor: GELAP.aksen, color: GELAP.aksenTeks, borderRadius: 14,
              padding: '8px 26px', fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 54,
              whiteSpace: 'nowrap',
            }}>BROKER TAPE</span>
          </Muncul>
          <div style={{ width: 900, textAlign: 'center' }}>
            <MunculKata teks="menunjukkan siapa yang sedang bergerak" at={W(11, 8) - A(11)} jedaKata={4}
              gayaKata={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 57, color: GELAP.teks }} />
          </div>
        </div>
      </Sequence>
    </Sequence>
  );
};

// ---------- S4 · Pelajaran + penutup dinamis (K13–K19, terang) ----------

const S4: React.FC = () => {
  const dari = A(12);
  return (
    <Sequence from={S(dari)} durationInFrames={S(A(19) - dari)}>
      <LatarAmbienHidup mode="terang" periode={16} />
      {/* K13: stempel kejujuran */}
      <Sequence from={0} durationInFrames={S(A(13) - dari)}>
        <div style={{ position: 'absolute', top: 620, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Stempel text="BUKAN SINYAL BELI" gaya="penuh" warna={TERANG.neg} size={66}
            at={W(12, 7) - A(12)} rotate={-7} />
        </div>
        <Maskot pose="tunjuk" width={225} style={{ left: 110, top: 900 }} delay={S(0.35)} />
      </Sequence>
      {/* K14: daftar periksa ketidaktahuan */}
      <Sequence from={S(A(13) - dari)} durationInFrames={S(A(14) - A(13))}>
        <div style={{ position: 'absolute', left: 90, top: 520 }}>
          <DaftarPeriksa mode="terang" judul="YANG TIDAK DIKETAHUI DARI BROKER TAPE" mulaiPada={0.3}
            jedaAntar={1.05} varianMasuk="kiri" lebar={900}
            items={[
              { teks: 'Rencana pembeli besar — tidak diketahui', status: 'info' },
              { teks: 'Arah harga berikutnya — tidak dijanjikan broker tape', status: 'tidak' },
              { teks: 'Arus uang 4 Des — tercatat di basis data', status: 'ya' },
            ]} />
        </div>
      </Sequence>
      {/* K15: arus lambat yang tenang */}
      <Sequence from={S(A(14) - dari)} durationInFrames={S(A(15) - A(14))}>
        <Muncul delay={S(W(14, 4) - A(14))} varian="pudar"
          style={{ position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 96, color: TERANG.teks, letterSpacing: 3 }}>
            TENANG
          </span>
        </Muncul>
        <div style={{ position: 'absolute', left: 90, top: 720 }}>
          <AntreanMengalir mode="terang" mulai={0.2} jumlahChip={3}
            labelChip={['Rp']} kecepatan={45} lebar={900} />
        </div>
        <Muncul delay={S(W(14, 5) - A(14))} varian="naik"
          style={{ position: 'absolute', left: 90, top: 920 }}>
          <span style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 800, fontSize: 30, color: TERANG.sub }}>
            UANG SEBESAR ITU MASUK TANPA KERIBUTAN
          </span>
        </Muncul>
      </Sequence>
      {/* K16: banding kerumunan vs uang besar */}
      <Sequence from={S(A(15) - dari)} durationInFrames={S(A(16) - A(15))}>
        <div style={{ position: 'absolute', left: 90, top: 540 }}>
          <KartuBandingkan mode="terang" layout="sejajar" mulaiPada={0.25} jedaAntar={1.0}
            varianMasuk="kanan" lebar={900}
            items={[
              { judul: 'KERUMUNAN PANIK', vonis: 'GERAKAN 1%', nada: 'neg' },
              { judul: 'UANG BESAR', vonis: 'BERGERAK DIAM', nada: 'pos' },
            ]} />
        </div>
      </Sequence>
      {/* K17: rantai keliru tampil */}
      <Sequence from={S(A(16) - dari)} durationInFrames={S(A(17) - A(16))}>
        <div style={{ position: 'absolute', left: 130, top: 620 }}>
          <PilRantai mode="terang" mata={['HARGA BERGERAK', 'IKUT MASUK']} pada={[0.3, 1.15]} />
        </div>
        <Maskot pose="pikir" width={205} style={{ left: 770, top: 900 }} delay={S(0.4)} />
      </Sequence>
      {/* K18: rantai keliru dicoret, rantai benar terbangun */}
      <Sequence from={S(A(17) - dari)} durationInFrames={S(A(18) - A(17))}>
        <div style={{ position: 'absolute', left: 130, top: 560 }}>
          <PilRantai mode="terang" mata={['HARGA BERGERAK', 'IKUT MASUK']} pada={[0, 0]}
            coret coretPada={W(17, 0) - A(17) + 0.1} />
        </div>
        <div style={{ position: 'absolute', left: 130, top: 760 }}>
          <PilRantai mode="terang" mata={['HARGA + BROKER TAPE', 'INFORMASI LEBIH UTUH']} ukuran={29}
            pada={[W(17, 3) - A(17), W(17, 7) - A(17)]} />
        </div>
        <Maskot pose="ide" width={205} style={{ left: 110, top: 980 }} delay={S(0.5)} />
      </Sequence>
      {/* K19: penutup dinamis — diam bukan tidur */}
      <Sequence from={S(A(18) - dari)} durationInFrames={S(A(19) - A(18))}>
        <div style={{ position: 'absolute', top: 520, left: 90 }}>
          <GrafikDatar labelAtas="PASAR TERLIHAT DIAM" labelBawah="BELUM TENTU TIDUR" mode="terang" />
        </div>
        <Muncul delay={S(W(18, 9) - A(18))} varian="pop"
          style={{ position: 'absolute', top: 950, left: 0, right: 0, textAlign: 'center' }}>
          <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 88, color: TERANG.teks }}>
            DIAM ≠ TIDUR
          </span>
        </Muncul>
      </Sequence>
    </Sequence>
  );
};

// ---------- S6 · CTA baku (K20) ----------

const S6: React.FC = () => (
  <Sequence from={S(A(19))} durationInFrames={S(TOTAL_DTK - A(19))}>
    <LatarAmbienHidup mode="terang" periode={16} />
    <PenutupCTA mode="terang" poseMaskot="senang" teksBanner="SUPPORT AKUN INI"
      kalimat="Satu follow dan satu share darimu membuat akun edukasi ini tetap hidup dan gratis."
      tekanFollowPada={2.0} tekanBagikanPada={2.9} />
  </Sequence>
);

// ---------- Isyarat SFX (waktu absolut komposisi) ----------

const CUES: { t: number; f: string; v: number }[] = (() => {
  const c: { t: number; f: string; v: number }[] = [];
  const add = (t: number, f: string, v: number) => c.push({ t, f, v });
  add(A(0) + 0.1, 'pop.wav', 0.4);
  add(W(0, 12), 'koin.wav', 0.5);
  add(A(1) + 0.2, 'turun.wav', 0.4);
  add(W(1, 3), 'pop.wav', 0.5);
  add(A(2) + 0.15, 'geser-kertas.wav', 0.4);
  add(W(2, 2), 'pop.wav', 0.45);
  add(A(3) - 0.3, 'whoosh.wav', 0.5);
  // K4 penghitung: tangga volume menurun + alternasi sampel (gerbang 23)
  add(W(3, 13), 'tik-koin.wav', 0.5);
  add(W(3, 16), 'koin.wav', 0.4);
  add(W(3, 18), 'tik-koin.wav', 0.32);
  add(WE(3, 19), 'ding.wav', 0.6);
  // K5 tumpukan
  add(W(4, 8), 'tik-koin.wav', 0.5);
  add(W(4, 8) + 0.55, 'koin.wav', 0.42);
  add(W(4, 8) + 1.1, 'tik-koin.wav', 0.34);
  add(WE(4, 13), 'ding.wav', 0.6);
  add(A(8) - 0.3, 'whoosh.wav', 0.45);
  add(W(5, 7), 'naik.wav', 0.45);
  add(A(6) + 0.1, 'whoosh.wav', 0.3);
  // K8 penghitung
  add(W(7, 6), 'tik-koin.wav', 0.5);
  add(W(7, 9), 'koin.wav', 0.38);
  add(WE(7, 12), 'ding.wav', 0.6);
  add(A(8) + 0.35, 'geser-kertas.wav', 0.35);
  add(A(9) + 0.3, 'turun.wav', 0.4);
  add(A(10) + 0.25, 'pop.wav', 0.45);
  add(A(10) + 1.15, 'pop.wav', 0.4);
  add(A(10) + 3.4, 'ding.wav', 0.5);
  add(W(11, 6), 'pop.wav', 0.5);
  add(W(11, 8), 'klik.wav', 0.35);
  add(A(12) - 0.3, 'whoosh-bulu.wav', 0.5);
  add(W(12, 7), 'pop.wav', 0.7);
  add(W(12, 7) + 0.18, 'klik.wav', 0.4);
  add(A(13) + 0.3, 'pop.wav', 0.4);
  add(A(13) + 1.35, 'pop.wav', 0.35);
  add(A(13) + 2.4, 'pop.wav', 0.3);
  add(W(14, 4), 'pop.wav', 0.45);
  add(A(15) + 0.25, 'pop.wav', 0.45);
  add(A(15) + 1.25, 'naik.wav', 0.4);
  add(A(16) + 0.3, 'pop.wav', 0.4);
  add(A(16) + 1.15, 'pop.wav', 0.35);
  add(W(17, 0) + 0.1, 'geser-kertas.wav', 0.45);
  add(W(17, 7), 'ding.wav', 0.5);
  add(W(18, 9), 'pop.wav', 0.45);
  add(A(19) - 0.3, 'geser-kertas.wav', 0.45);
  add(A(19) + 2.0, 'klik.wav', 0.6);
  add(A(19) + 2.38, 'lonceng.wav', 0.55);
  add(A(19) + 2.9, 'klik.wav', 0.5);
  return c;
})();

// ---------- Komposisi utama ----------

const VideoBBCA: React.FC = () => {
  useFontsReady(['800 40px Baloo', '700 40px Jakarta', '800 40px Jakarta', '40px Anton', '900 40px "Archivo Black"']);
  return (
    <AbsoluteFill style={{ background: TERANG.bg, overflow: 'hidden' }}>
      <FontStyles />
      <S1 /><S2 /><S3 /><S4 /><S6 />
      {/* Transisi penutup-potong di batas adegan (potong saat tertutup penuh) */}
      <Sequence from={S(A(3)) - 9} durationInFrames={19}><TutupPotong kind="gelap" mode="gelap" /></Sequence>
      <Sequence from={S(A(8)) - 9} durationInFrames={19}><TutupPotong kind="aksen" mode="gelap" /></Sequence>
      <Sequence from={S(A(12)) - 9} durationInFrames={19}><TutupPotong kind="bulu" mode="terang" /></Sequence>
      <Sequence from={S(A(19)) - 9} durationInFrames={19}><TutupPotong kind="papan" mode="terang" /></Sequence>
      <BrandingAtas rentangGelap={RENTANG_GELAP} />
      <CaptionPotongan words={kataGeser} sentences={kalimatGeser} ctaMulai={A(19)}
        rentangGelap={RENTANG_GELAP} />
      <BatangProgres selesaiPada={A(19)} rentangGelap={RENTANG_GELAP} />
      {CUES.map((c, i) => (
        <Sfx key={i} at={c.t} src={`sfx/${c.f}`} volume={c.v} />
      ))}
      <Audio
        src={staticFile('sfx/musik-latar.wav')}
        volume={(f) => {
          const t = f / FPS;
          const masuk = interpolate(t, [0, 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const keluar = interpolate(t, [TOTAL_DTK - 3, TOTAL_DTK], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return 0.15 * masuk * keluar;
        }}
        loop
      />
      <Sequence from={S(LEAD)}>
        <Audio src={staticFile('narasi-bbca.wav')} />
      </Sequence>
    </AbsoluteFill>
  );
};
export default VideoBBCA;
export { VideoBBCA };
