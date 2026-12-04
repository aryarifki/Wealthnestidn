import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {Owl} from './Owl';

// Ronde gaya baru Wealthnest: bahasa visual kanal explainer berkarakter
// (ilustrasi vektor datar, banner amber miring, tinta hijau gelap),
// maskot burung hantu berkacamata, tata letak: logo ikon saja di kanan atas,
// caption kecil, strip sosial media di bawah area caption.

export const INK = '#173F35';
export const AMBER = '#F5A623';
export const GREEN = '#1FA84A';
export const RED = '#E5484D';
export const PAPER = '#F7F5EF';
export const SAGE = '#DCE8DC';

export const LogoCorner: React.FC<{size?: number}> = ({size = 108}) => (
  <div style={{position: 'absolute', top: 40, right: 40}}>
    <Img src={staticFile('logo-mark.png')} style={{width: size, height: size}} />
  </div>
);

const Glyph: React.FC<{kind: 'ig' | 'tt' | 'yt'}> = ({kind}) => {
  if (kind === 'ig')
    return (
      <svg width="34" height="34" viewBox="0 0 34 34">
        <rect x="3" y="3" width="28" height="28" rx="8" fill="none" stroke={INK} strokeWidth="3.4" />
        <circle cx="17" cy="17" r="6.4" fill="none" stroke={INK} strokeWidth="3.4" />
        <circle cx="25.4" cy="8.6" r="2.4" fill={INK} />
      </svg>
    );
  if (kind === 'yt')
    return (
      <svg width="38" height="34" viewBox="0 0 38 34">
        <rect x="2" y="5" width="34" height="24" rx="7" fill={INK} />
        <path d="M15.5 12.5 L24.5 17 L15.5 21.5 Z" fill="#FFFFFF" />
      </svg>
    );
  return (
    <svg width="30" height="34" viewBox="0 0 30 34">
      <path d="M19 3 v17.5 a6.8 6.8 0 1 1 -4.6 -6.4" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M19 3 q1.5 6.5 8 8" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
    </svg>
  );
};

export const SocialStrip: React.FC<{bottom: number}> = ({bottom}) => (
  <div style={{position: 'absolute', bottom, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18}}>
    <div style={{display: 'flex', gap: 12, backgroundColor: '#FFFFFF', borderRadius: 999, padding: '10px 18px', boxShadow: '0 6px 18px rgba(23,63,53,0.15)', alignItems: 'center', transform: 'scale(0.68)'}}>
      <Glyph kind="ig" />
      <Glyph kind="tt" />
      <Glyph kind="yt" />
      <span style={{fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 38, color: INK, marginLeft: 6}}>@wealthnestidn</span>
    </div>
  </div>
);

export const CaptionMini: React.FC<{bottom: number; text: string}> = ({bottom, text}) => (
  <div style={{position: 'absolute', bottom, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{backgroundColor: INK, borderRadius: 999, padding: '12px 30px', maxWidth: '86%'}}>
      <span style={{fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 44, color: '#F7EBD7'}}>{text}</span>
    </div>
  </div>
);

export const Banner: React.FC<{text: string; size?: number; rotate?: number; bg?: string; color?: string}> = ({text, size = 96, rotate = -2, bg = AMBER, color = INK}) => (
  <div style={{display: 'inline-block', backgroundColor: bg, transform: `rotate(${rotate}deg)`, padding: '14px 34px', borderRadius: 10, boxShadow: '0 8px 20px rgba(23,63,53,0.18)'}}>
    <span style={{fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: size, color, letterSpacing: 0.5}}>{text}</span>
  </div>
);

const Progress: React.FC = () => (
  <div style={{position: 'absolute', bottom: 0, left: 0, height: 14, width: '62%', backgroundColor: AMBER}} />
);

// ---------- Adegan 1: kantor (9:16) ----------
export const GayaKantor916: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden'}}>
    {/* jendela + kota */}
    <div style={{position: 'absolute', top: 250, left: 70, width: 560, height: 620, backgroundColor: '#BFD9E8', borderRadius: 18, border: '10px solid #FFFFFF'}} />
    <div style={{position: 'absolute', top: 560, left: 120, width: 90, height: 310, backgroundColor: '#9DB8C4'}} />
    <div style={{position: 'absolute', top: 470, left: 260, width: 120, height: 400, backgroundColor: '#8FA9B8'}} />
    <div style={{position: 'absolute', top: 610, left: 430, width: 80, height: 260, backgroundColor: '#9DB8C4'}} />
    {/* jendela jendela gedung agar terbaca sebagai bangunan */}
    {[0, 1, 2, 3].map((r) =>
      [0, 1].map((c) => (
        <div key={`a${r}${c}`} style={{position: 'absolute', top: 600 + r * 62, left: 138 + c * 38, width: 22, height: 26, backgroundColor: '#E8F2F8', borderRadius: 3}} />
      )),
    )}
    {[0, 1, 2, 3, 4].map((r) =>
      [0, 1, 2].map((c) => (
        <div key={`b${r}${c}`} style={{position: 'absolute', top: 512 + r * 62, left: 278 + c * 36, width: 22, height: 26, backgroundColor: '#E8F2F8', borderRadius: 3}} />
      )),
    )}
    {[0, 1, 2].map((r) => (
      <div key={`c${r}`} style={{position: 'absolute', top: 650 + r * 62, left: 458, width: 22, height: 26, backgroundColor: '#E8F2F8', borderRadius: 3}} />
    ))}
    {/* lampu gantung */}
    <div style={{position: 'absolute', top: 0, right: 430, width: 8, height: 150, backgroundColor: INK}} />
    <div style={{position: 'absolute', top: 150, right: 378, width: 112, height: 54, backgroundColor: INK, borderRadius: '0 0 60px 60px'}} />
    <div style={{position: 'absolute', top: 198, right: 398, width: 72, height: 40, backgroundColor: '#FFE1A1', borderRadius: '0 0 40px 40px', opacity: 0.9}} />
    {/* meja */}
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 430, backgroundColor: '#5F7263'}} />
    <div style={{position: 'absolute', bottom: 430, left: 0, right: 0, height: 26, backgroundColor: '#4C5D51'}} />
    {/* tanaman */}
    <div style={{position: 'absolute', bottom: 420, left: 56, width: 54, height: 190, backgroundColor: '#2E7D32', borderRadius: '60px 60px 10px 10px', transform: 'rotate(-8deg)'}} />
    <div style={{position: 'absolute', bottom: 420, left: 118, width: 54, height: 240, backgroundColor: '#388E3C', borderRadius: '60px 60px 10px 10px', transform: 'rotate(7deg)'}} />
    <div style={{position: 'absolute', bottom: 380, left: 66, width: 110, height: 74, backgroundColor: '#E8DCC8', borderRadius: '8px 8px 20px 20px'}} />
    {/* banner judul */}
    <div style={{position: 'absolute', top: 120, left: 64}}>
      <Banner text="SAHAM ITU APA?" size={104} />
      <div style={{marginTop: 30, marginLeft: 10}}>
        <Banner text="Penjelasan dari nol" size={58} bg="#FFFFFF" rotate={1.4} />
      </div>
    </div>
    <LogoCorner />
    {/* maskot */}
    <div style={{position: 'absolute', bottom: 300, right: 90}}>
      <Owl pose="jelaskan" width={500} />
    </div>
    <SocialStrip bottom={52} />
    <CaptionMini bottom={150} text="karena otakmu membunyikan alarm bahaya" />
    <Progress />
  </AbsoluteFill>
);

// ---------- Adegan 2: papan tulis (9:16) ----------
const CheckCard: React.FC<{text: string; top: number; done?: boolean}> = ({text, top, done = true}) => (
  <div style={{position: 'absolute', top, left: 70, width: 700, backgroundColor: '#FFFFFF', border: `5px solid ${done ? GREEN : '#C9D4CC'}`, borderRadius: 22, padding: '30px 30px', display: 'flex', alignItems: 'center', gap: 24, boxShadow: '0 8px 20px rgba(23,63,53,0.10)'}}>
    <div style={{flexShrink: 0, width: 74, height: 74, borderRadius: 999, backgroundColor: done ? GREEN : '#C9D4CC', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width="40" height="40" viewBox="0 0 40 40"><path d="M8 21 L17 29 L32 11" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
    <span style={{fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 52, color: INK, lineHeight: 1.15}}>{text}</span>
  </div>
);

export const GayaPapan916: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#EDF1EC', fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden'}}>
    <div style={{position: 'absolute', top: 90, left: 50, right: 50, bottom: 130, backgroundColor: '#FFFFFF', borderRadius: 26, border: '6px solid #D8DEDA'}} />
    {/* baki spidol */}
    <div style={{position: 'absolute', bottom: 430, left: 90, display: 'flex', gap: 12}}>
      <div style={{width: 92, height: 20, backgroundColor: INK, borderRadius: 6}} />
      <div style={{width: 92, height: 20, backgroundColor: GREEN, borderRadius: 6}} />
      <div style={{width: 92, height: 20, backgroundColor: RED, borderRadius: 6}} />
    </div>
    <div style={{position: 'absolute', top: 150, left: 90}}>
      <Banner text="YANG HARUS DIPANTAU" size={80} />
    </div>
    <CheckCard text="Laba bersih di laporan keuangan" top={400} />
    <CheckCard text="Arus kas tetap positif" top={660} />
    <CheckCard text="Utang masih terkendali" top={920} done={false} />
    <div style={{position: 'absolute', bottom: 190, right: 70}}>
      <Owl pose="pikir" width={430} />
    </div>
    <LogoCorner />
    <SocialStrip bottom={52} />
    <CaptionMini bottom={150} text="bagian yang paling penting justru ini" />
    <Progress />
  </AbsoluteFill>
);

// ---------- Adegan data: dipakai 9:16 dan 16:9 ----------
const Bars: React.FC<{scale?: number}> = ({scale = 1}) => {
  const bar = (h: number, color: string, label: string, year: string, tag?: string) => (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 * scale}}>
      <span style={{fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 54 * scale, color: INK}}>{label}</span>
      {tag ? (
        <div style={{backgroundColor: RED, borderRadius: 8, padding: '4px 16px', transform: 'rotate(-4deg)'}}>
          <span style={{fontFamily: 'Baloo, sans-serif', fontWeight: 700, fontSize: 34 * scale, color: '#FFFFFF'}}>{tag}</span>
        </div>
      ) : null}
      <div style={{width: 170 * scale, height: h, backgroundColor: color, borderRadius: '16px 16px 0 0'}} />
      <span style={{fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: 48 * scale, color: INK}}>{year}</span>
    </div>
  );
  return (
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 90 * scale}}>
      {bar(150 * scale, RED, 'Rp6 T', '2008', 'krisis global')}
      {bar(560 * scale, GREEN, 'Rp31,06 T', '2019')}
      {bar(300 * scale, RED, 'Rp14 T', '2020')}
    </div>
  );
};

export const GayaData916: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden'}}>
    <div style={{position: 'absolute', top: 130, left: 64}}>
      <Banner text="LABA BERSIH BRI" size={92} />
    </div>
    <div style={{position: 'absolute', top: 430, left: 90}}>
      <Bars />
    </div>
    <div style={{position: 'absolute', top: 305, left: 70, fontSize: 30, color: '#7A8A80', fontWeight: 600}}>
      Angka contoh untuk contoh gaya visual
    </div>
    <div style={{position: 'absolute', bottom: 270, left: 60}}>
      <Owl pose="tunjuk" width={400} />
    </div>
    <LogoCorner />
    <SocialStrip bottom={52} />
    <CaptionMini bottom={150} text="lihat polanya, bukan satu tahun saja" />
    <Progress />
  </AbsoluteFill>
);

const TombolCTA: React.FC<{label: string; bg: string; color: string; bell?: boolean}> = ({label, bg, color, bell}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, backgroundColor: bg, borderRadius: 999, padding: '22px 44px', boxShadow: '0 10px 24px rgba(23,63,53,0.22)', border: bg === '#FFFFFF' ? `4px solid ${INK}` : '4px solid transparent'}}>
    {bell ? (
      <svg width="40" height="44" viewBox="0 0 40 44"><path d="M20 3 a13 13 0 0 1 13 13 c0 9 3 12 5 14 H2 c2 -2 5 -5 5 -14 A13 13 0 0 1 20 3 Z" fill={color} /><circle cx="20" cy="38" r="5" fill={color} /></svg>
    ) : (
      <svg width="42" height="40" viewBox="0 0 42 40"><path d="M24 4 L38 16 L24 28 V20 C14 20 7 24 3 32 C4 18 12 10 24 9 Z" fill={color} /></svg>
    )}
    <span style={{fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 52, color}}>{label}</span>
  </div>
);

export const PenutupCTA916: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden'}}>
    <div style={{position: 'absolute', top: 180, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
      <Banner text="SUPPORT KANAL INI" size={88} />
      <div style={{width: '82%', textAlign: 'center', fontSize: 46, fontWeight: 700, color: INK, lineHeight: 1.35}}>
        Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.
      </div>
    </div>
    <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <Img src={staticFile('maskot-senang.png')} style={{width: 600}} />
    </div>
    <div style={{position: 'absolute', bottom: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 30}}>
      <TombolCTA label="FOLLOW" bg={AMBER} color={INK} bell />
      <TombolCTA label="BAGIKAN" bg="#FFFFFF" color={INK} />
    </div>
    <LogoCorner />
    <SocialStrip bottom={52} />
    <Progress />
  </AbsoluteFill>
);

export const PenutupCTA169: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: SAGE, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden'}}>
    <div style={{position: 'absolute', top: 130, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
      <Banner text="SUPPORT KANAL INI" size={80} />
      <div style={{width: '60%', textAlign: 'center', fontSize: 40, fontWeight: 700, color: INK, lineHeight: 1.35}}>
        Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.
      </div>
    </div>
    <div style={{position: 'absolute', bottom: 190, left: 130}}>
      <Img src={staticFile('maskot-senang.png')} style={{width: 430}} />
    </div>
    <div style={{position: 'absolute', bottom: 300, right: 150, display: 'flex', gap: 28}}>
      <TombolCTA label="FOLLOW" bg={AMBER} color={INK} bell />
      <TombolCTA label="BAGIKAN" bg="#FFFFFF" color={INK} />
    </div>
    <LogoCorner size={104} />
    <SocialStrip bottom={30} />
    <Progress />
  </AbsoluteFill>
);

export const GayaData169: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: PAPER, fontFamily: 'Plus Jakarta Sans, sans-serif', overflow: 'hidden'}}>
    <div style={{position: 'absolute', top: 84, left: 84}}>
      <Banner text="LABA BERSIH BRI" size={86} />
    </div>
    <div style={{position: 'absolute', top: 270, right: 180}}>
      <Bars scale={0.8} />
    </div>
    <div style={{position: 'absolute', top: 252, left: 110, fontSize: 28, color: '#7A8A80', fontWeight: 600}}>
      Angka contoh untuk contoh gaya visual
    </div>
    <div style={{position: 'absolute', bottom: 150, left: 90}}>
      <Owl pose="tunjuk" width={430} />
    </div>
    <LogoCorner size={104} />
    <SocialStrip bottom={30} />
    <CaptionMini bottom={104} text="lihat polanya, bukan satu tahun saja" />
    <Progress />
  </AbsoluteFill>
);
