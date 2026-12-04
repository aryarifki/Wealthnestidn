import React from 'react';

// Maskot Wealthnest: burung hantu berkacamata (karakter orisinal Wealthnest).
// Siluet burung hantu: kepala besar mendominasi, jambul telinga menyatu dengan
// kepala, cakram wajah krem berbentuk hati (dua lingkaran + titik turun ke
// paruh), mata besar menghadap depan, badan lebih kecil dari kepala.
// Pose: 'jelaskan' | 'tunjuk' | 'pikir' | 'senang'.

export type OwlPose = 'jelaskan' | 'tunjuk' | 'pikir' | 'senang';

const INK = '#173F35';
const BODY = '#8C5A2E';
const BODY_DARK = '#744A24';
const CREAM = '#F7EBD7';
const AMBER = '#F2A81D';

export const Owl: React.FC<{pose?: OwlPose; width?: number}> = ({pose = 'jelaskan', width = 440}) => {
  const eyesHappy = pose === 'senang';
  const headTilt = pose === 'pikir' ? -4 : 0;
  return (
    <svg width={width} height={width * (470 / 440)} viewBox="0 0 440 470">
      {/* kaki */}
      <path d="M182 440 q8 14 26 8 M232 448 q18 6 26 -8" stroke={AMBER} strokeWidth="11" fill="none" strokeLinecap="round" />
      {/* sayap kiri menempel */}
      <path d="M118 268 q-30 84 -8 156 q32 4 40 -32 q6 -80 -32 -124 Z" fill={BODY_DARK} />
      {/* sayap kanan per pose */}
      {pose === 'jelaskan' && (
        <path d="M318 258 q72 -22 92 -86 q5 -20 -13 -21 q-62 -2 -92 64 q-11 26 13 43 Z" fill={BODY_DARK} />
      )}
      {pose === 'tunjuk' && (
        <path d="M320 292 q84 4 118 -20 q15 -11 3 -24 q-10 -11 -34 -7 q-64 10 -98 28 q-13 17 11 23 Z" fill={BODY_DARK} />
      )}
      {pose === 'pikir' && (
        <path d="M312 322 q38 42 15 74 q-29 9 -46 -21 q-9 -33 31 -53 Z" fill={BODY_DARK} />
      )}
      {pose === 'senang' && (
        <path d="M318 262 q64 28 60 92 q-37 13 -56 -21 q-15 -43 -4 -71 Z" fill={BODY_DARK} />
      )}
      {/* badan: lebih kecil dari kepala */}
      <path d="M220 236 q96 0 102 96 q5 74 -38 106 q-30 20 -64 20 q-34 0 -64 -20 q-43 -32 -38 -106 q6 -96 102 -96 Z" fill={BODY} />
      {/* perut krem + tekstur bulu */}
      <ellipse cx="220" cy="368" rx="72" ry="66" fill={CREAM} />
      <path d="M178 344 q14 12 28 0 M206 344 q14 12 28 0 M234 344 q14 12 28 0" stroke={BODY} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M192 380 q14 12 28 0 M220 380 q14 12 28 0" stroke={BODY} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" />
      <g transform={`rotate(${headTilt} 220 200)`}>
        {/* jambul telinga menyatu dengan kepala */}
        <path d="M96 108 q-26 -58 -2 -84 q34 4 48 52 q4 22 -12 34 q-20 12 -34 -2 Z" fill={BODY} />
        <path d="M344 108 q26 -58 2 -84 q-34 4 -48 52 q-4 22 12 34 q20 12 34 -2 Z" fill={BODY} />
        {/* kepala besar */}
        <ellipse cx="220" cy="196" rx="152" ry="128" fill={BODY} />
        {/* cakram wajah bentuk hati: dua lingkaran + titik turun */}
        <circle cx="166" cy="200" r="64" fill={CREAM} />
        <circle cx="274" cy="200" r="64" fill={CREAM} />
        <path d="M166 236 L274 236 L220 292 Z" fill={CREAM} />
        <rect x="150" y="128" width="140" height="66" fill={CREAM} />
        {/* lekuk atas hati */}
        <path d="M220 118 L198 152 L242 152 Z" fill={BODY} />
        {/* mata */}
        {eyesHappy ? (
          <>
            <path d="M138 206 q28 -24 56 0" stroke={INK} strokeWidth="12" fill="none" strokeLinecap="round" />
            <path d="M246 206 q28 -24 56 0" stroke={INK} strokeWidth="12" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="166" cy="200" r="21" fill={INK} />
            <circle cx="274" cy="200" r="21" fill={INK} />
            <circle cx="174" cy="192" r="7" fill="#FFFFFF" />
            <circle cx="282" cy="192" r="7" fill="#FFFFFF" />
          </>
        )}
        {/* kacamata bundar mengikuti cakram wajah */}
        <circle cx="166" cy="200" r="52" fill="none" stroke={INK} strokeWidth="10" />
        <circle cx="274" cy="200" r="52" fill="none" stroke={INK} strokeWidth="10" />
        <path d="M218 196 q2 -8 4 0" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M114 192 L82 178 M326 192 L358 178" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        {/* paruh kecil di titik bawah hati */}
        <path d="M206 258 L234 258 L220 282 Z" fill={AMBER} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      </g>
      {/* sayap pikir ke dagu */}
      {pose === 'pikir' && (
        <path d="M282 288 q30 4 32 32 q-21 15 -40 -1 q-9 -23 8 -31 Z" fill={BODY_DARK} />
      )}
      {/* lencana W sebagai liontin di leher */}
      <circle cx="220" cy="330" r="24" fill={AMBER} stroke={INK} strokeWidth="5" />
      <text x="220" y="345" textAnchor="middle" fontFamily="Baloo, sans-serif" fontWeight={800} fontSize="28" fill={INK}>W</text>
    </svg>
  );
};
