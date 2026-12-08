import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FontStyles, useFontsReady } from "./fonts";

// Sampul FUSI video #12 — "MENABUNG SAJA TIDAK MEMBUATMU KAYA".
// Desain ulang cover #12 memakai skill fusi wealthnest-dynamic-illustration:
// poster ini adalah FRAME BEKU dari primitif gerak videonya sendiri.
// Satu ide visual tunggal menjalankan seluruh poster (audit Hallmark):
// balapan dua kurva KurvaGambarDiri (katalog A2) — tabungan 0,5%/thn vs
// harga 3%/thn berangkat dari titik yang sama dan berpisah selama 10 tahun,
// persis ketukan K8/K9/K13 video. Elemen lain melayani ide itu:
//  - celah antar kurva diarsir sebagai "jurang" + retakan beku
//    RetakanMenyebar (C4; motif K10/K14: selisih menjadi jurang),
//  - titik ujung kurva membawa cincin denyut beku B5 (penanda hidup),
//  - figur ujung adalah nilai mendarat persis A5 (figur nyata selalu menang),
//  - tekstur titik redup D2 di latar (tekstur, bukan isi).
// Aturan cover BRAND.md tetap menang: poster tipografi kinetik TANPA
// maskot, Anton raksasa, Baloo ExtraBold baris kail, SATU angka pahlawan
// (-21,8%), logo hitam-putih tengah atas + strip sosial 0,4, palet
// terminal MODE GELAP (sama dengan cover lama, apel-ke-apel), sitasi
// kecil BPS, TANPA banner "PSIKOLOGI UANG".
// Zona aman: elemen esensial x 90..990, dasar <= y 1530.
// Kejujuran data: kedua kurva diplot pada sumbu nilai yang SAMA dari
// rumus majemuk naskah (10 jt x 1,005^t dan 10 jt x 1,03^t).

const BG = "#141210";
const DEEP = "#0B0A08";
const PANEL = "#1C1916";
const CARD = "#2B2622";
const INK = "#EBE0D9";
const SECOND = "#D7C2B4";
const ACCENT = "#FFB879";
const NEG = "#F43F5E";
const LINE = "#52443C";
const ANTON = "Anton";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

const GlyphIG: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 30 30">
    <rect x="3" y="3" width="24" height="24" rx="7" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="15" cy="15" r="5.6" fill="none" stroke={INK} strokeWidth="3" />
    <circle cx="22.4" cy="7.6" r="1.9" fill={INK} />
  </svg>
);
const GlyphTT: React.FC = () => (
  <svg width="30" height="34" viewBox="0 0 30 34">
    <path d="M19 3 v17.5 a6.8 6.8 0 1 1 -4.6 -6.4" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
    <path d="M19 3 q1.5 6.5 8 8" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
  </svg>
);
const GlyphYT: React.FC = () => (
  <svg width="34" height="30" viewBox="0 0 34 30">
    <rect x="2.5" y="4" width="29" height="22" rx="6" fill="none" stroke={INK} strokeWidth="3" />
    <path d="M14 10.5 L22.5 15 L14 19.5 Z" fill={INK} />
  </svg>
);

/** Branding tengah atas mode gelap: logo mark putih + strip sosial 0,4. */
const Kepala: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 40,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      zIndex: 60,
    }}
  >
    <Img src={staticFile("logo-mark-white.png")} style={{ width: 76, height: 76 }} />
    <div style={{ opacity: 0.4 }}>
      <div
        style={{
          display: "flex",
          gap: 12,
          backgroundColor: CARD,
          border: `2px solid ${LINE}`,
          borderRadius: 999,
          padding: "10px 18px",
          alignItems: "center",
          transform: "scale(0.68)",
        }}
      >
        <GlyphIG />
        <GlyphTT />
        <GlyphYT />
        <span style={{ fontFamily: "Baloo", fontWeight: 700, fontSize: 38, color: INK, marginLeft: 6 }}>
          @wealthnestidn
        </span>
      </div>
    </div>
  </div>
);

/** Tekstur titik latar D2 yang dibekukan: grid deterministik sangat redup. */
const TeksturTitik: React.FC = () => {
  const dots: React.ReactNode[] = [];
  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 9; col++) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={60 + col * 120 + (row % 2 === 0 ? 0 : 60)}
          cy={70 + row * 124}
          r={3}
          fill={SECOND}
          opacity={0.05}
        />,
      );
    }
  }
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      {dots}
    </svg>
  );
};

// ---- Panel balapan kurva: KurvaGambarDiri dibekukan pada keadaan akhir ----
// Geometri: plot x 64..852 (t=0..10), sumbu nilai 9,6 jt..13,8 jt,
// y 56 (atas) .. 392 (sumbu x). Titik dihitung dari rumus majemuk naskah.
const PX0 = 64;
const PX1 = 844;
const PYT = 56;
const PYB = 392;
const VMIN = 9_600_000;
const VMAX = 13_800_000;
const pxT = (t: number) => PX0 + (t / 10) * (PX1 - PX0);
const pyV = (v: number) => PYB - ((v - VMIN) / (VMAX - VMIN)) * (PYB - PYT);
const fTabungan = (t: number) => 10_000_000 * Math.pow(1.005, t);
const fHarga = (t: number) => 10_000_000 * Math.pow(1.03, t);
const jalurKurva = (f: (t: number) => number) =>
  Array.from({ length: 11 }, (_, t) => `${t === 0 ? "M" : "L"} ${pxT(t).toFixed(1)} ${pyV(f(t)).toFixed(1)}`).join(" ");
const jalurCelah =
  jalurKurva(fHarga) +
  Array.from({ length: 11 }, (_, i) => {
    const t = 10 - i;
    return ` L ${pxT(t).toFixed(1)} ${pyV(fTabungan(t)).toFixed(1)}`;
  }).join(" ") +
  " Z";

const PanelBalapan: React.FC = () => {
  const ujungHarga = { x: pxT(10), y: pyV(fHarga(10)) };
  const ujungTab = { x: pxT(10), y: pyV(fTabungan(10)) };
  return (
    <svg width="900" height="470" viewBox="0 0 900 470">
      <rect x="1" y="1" width="898" height="468" rx="24" fill={PANEL} stroke={LINE} strokeWidth="2" />
      {/* legenda bertumpuk di kiri atas: satu hal per seri (tata bahasa
          grafik huashu); kanan atas sengaja dikosongkan bagi figur ujung
          kurva harga agar tidak ada teks yang bertumpuk */}
      <line x1="40" y1="34" x2="86" y2="34" stroke={NEG} strokeWidth="9" strokeLinecap="round" />
      <text x="100" y="46" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="24" fill={INK}>
        HARGA · NAIK 3%/TAHUN
      </text>
      <line x1="40" y1="70" x2="86" y2="70" stroke={ACCENT} strokeWidth="9" strokeLinecap="round" />
      <text x="100" y="82" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="24" fill={INK}>
        TABUNGAN · 0,5%/TAHUN
      </text>
      {/* sumbu L menggambar lebih dulu (keadaan beku: sudah tergambar) */}
      <path d={`M ${PX0} 24 L ${PX0} ${PYB} L 872 ${PYB}`} fill="none" stroke={LINE} strokeWidth="5" />
      {/* celah antar kurva = jurang (arsir sangat redup) */}
      <path d={jalurCelah} fill={NEG} opacity="0.07" />
      {/* retakan beku RetakanMenyebar di dalam jurang (x ~742, di antara
          kurva harga y~129 dan kurva tabungan y~325 pada t yang sama) */}
      <g stroke={SECOND} strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round">
        <path d="M 742 142 L 726 184 L 754 220 L 730 264 L 748 306" />
        <path d="M 754 220 L 788 238" />
        <path d="M 730 264 L 700 282" />
      </g>
      {/* kurva tabungan (aksen) lalu kurva harga (negatif) */}
      <path d={jalurKurva(fTabungan)} fill="none" stroke={ACCENT} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d={jalurKurva(fHarga)} fill="none" stroke={NEG} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      {/* label nilai awal bersama — di bawah titik berangkat, di atas
          sumbu, agar tidak dilintasi kedua kurva yang naik dari sana */}
      <text x="78" y="386" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="20" fill={SECOND}>
        MULAI Rp10.000.000
      </text>
      {/* ujung harga: titik + cincin denyut beku B5 + figur mendarat A5 */}
      <circle cx={ujungHarga.x} cy={ujungHarga.y} r="30" fill="none" stroke={NEG} strokeWidth="3" opacity="0.5" />
      <circle cx={ujungHarga.x} cy={ujungHarga.y} r="46" fill="none" stroke={NEG} strokeWidth="2" opacity="0.25" />
      <circle cx={ujungHarga.x} cy={ujungHarga.y} r="14" fill={NEG} stroke={PANEL} strokeWidth="4" />
      <text x={ujungHarga.x - 26} y={ujungHarga.y - 16} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="40" fill={INK}>
        Rp13.439.164
      </text>
      <text x={ujungHarga.x - 26} y={ujungHarga.y + 16} textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="20" fill={SECOND}>
        HARGA KERANJANG YANG SAMA
      </text>
      {/* ujung tabungan: titik + figur mendarat A5 */}
      <circle cx={ujungTab.x} cy={ujungTab.y} r="24" fill="none" stroke={ACCENT} strokeWidth="3" opacity="0.45" />
      <circle cx={ujungTab.x} cy={ujungTab.y} r="12" fill={ACCENT} stroke={PANEL} strokeWidth="4" />
      <text x={ujungTab.x - 24} y={ujungTab.y - 14} textAnchor="end" fontFamily="Baloo, sans-serif" fontWeight="800" fontSize="40" fill={INK}>
        Rp10.511.401
      </text>
      <text x={ujungTab.x - 24} y={ujungTab.y + 46} textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="20" fill={SECOND}>
        TABUNGANMU 10 TAHUN LAGI
      </text>
      {/* label sumbu waktu */}
      <text x={PX0} y="430" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="22" fill={SECOND}>
        SEKARANG
      </text>
      <text x="872" y="430" textAnchor="end" fontFamily="Jakarta, sans-serif" fontWeight="700" fontSize="22" fill={SECOND}>
        10 TAHUN LAGI
      </text>
    </svg>
  );
};

export const CoverMenabungFusi: React.FC = () => {
  useFontsReady([
    "400 150px 'Anton'",
    "400 112px 'Anton'",
    "400 190px 'Anton'",
    "400 128px 'Anton'",
    "400 46px 'Anton'",
    "800 42px 'Baloo'",
    "800 40px 'Baloo'",
    "700 38px 'Baloo'",
    "700 24px 'Jakarta'",
    "700 22px 'Jakarta'",
    "700 21px 'Jakarta'",
    "700 20px 'Jakarta'",
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: BG, overflow: "hidden" }}>
      <FontStyles />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, #211D1A 0%, ${BG} 58%, ${DEEP} 135%)`,
        }}
      />
      <TeksturTitik />
      <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.05 }} />

      <Kepala />

      {/* judul dominan Anton — judul video, sama dengan cover lama */}
      <div style={{ position: "absolute", top: 248, left: 90, fontFamily: ANTON, lineHeight: 1.04 }}>
        <div style={{ fontSize: 150, color: INK }}>MENABUNG SAJA</div>
        <div style={{ fontSize: 112, color: ACCENT }}>TIDAK MEMBUATMU</div>
        <div style={{ fontSize: 190, color: INK }}>KAYA</div>
      </div>

      {/* baris kail Baloo ExtraBold — keterangan langsung bagi kurva */}
      <div
        style={{
          position: "absolute",
          top: 740,
          left: 92,
          fontFamily: "Baloo",
          fontWeight: 800,
          fontSize: 42,
          color: SECOND,
          whiteSpace: "nowrap",
        }}
      >
        uangmu berlari 0,5% — harga berlari 3%.
      </div>

      {/* panel balapan kurva: elemen visual utama */}
      <div style={{ position: "absolute", top: 812, left: 90 }}>
        <PanelBalapan />
      </div>

      {/* blok angka pahlawan tunggal: -21,8% (tinggi 220 seperti cover
          lama — sitasi dua baris eksplisit di bawah HILANG, tidak menimpa) */}
      <div
        style={{
          position: "absolute",
          top: 1306,
          left: 90,
          width: 900,
          height: 220,
          backgroundColor: NEG,
          boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ position: "absolute", top: 36, left: 42, fontFamily: ANTON, fontSize: 128, color: "#FFFFFF" }}>
          −21,8%
        </div>
        <div style={{ position: "absolute", top: 30, left: 492, fontFamily: ANTON, fontSize: 46, lineHeight: 1.08, color: "#FFFFFF" }}>
          DAYA BELI
          <br />
          HILANG
        </div>
        <div
          style={{
            position: "absolute",
            top: 142,
            left: 494,
            width: 400,
            lineHeight: 1.3,
            fontFamily: "Jakarta",
            fontWeight: 700,
            fontSize: 19,
            color: "#FFFFFF",
            opacity: 0.92,
          }}
        >
          daya beli riil Rp10 jt yang ditabung 10 tahun
          <br />
          inflasi 3,01% yoy — BPS, Nov 2026
        </div>
      </div>
    </AbsoluteFill>
  );
};
