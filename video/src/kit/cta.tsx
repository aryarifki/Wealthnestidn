import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FPS, Mode, S, palet } from './theme';
import { BannerAksen, Maskot, Muncul, PoseMaskot } from './primitives';

/**
 * Penutup CTA baku (BRAND Penutup): maskot pose senang, banner "SUPPORT
 * KANAL INI", kalimat ajakan, tombol FOLLOW (aksen, ikon lonceng) dan
 * BAGIKAN (putih berbingkai) yang beranimasi seolah ditekan tepat pada kata
 * "follow"/"bagikan" kalimat VO penutup — pasokan waktunya lewat
 * `tekanFollowPada`/`tekanBagikanPada` (detik lokal adegan, dari ASR).
 */
export const PenutupCTA: React.FC<{
  mode?: Mode;
  poseMaskot?: PoseMaskot;
  teksBanner?: string;
  kalimat?: string;
  tekanFollowPada?: number;
  tekanBagikanPada?: number;
}> = ({
  mode = 'terang',
  poseMaskot = 'senang',
  teksBanner = 'SUPPORT KANAL INI',
  kalimat = 'Satu follow dan satu share darimu membuat kanal edukasi ini tetap hidup dan gratis.',
  tekanFollowPada = 1.02,
  tekanBagikanPada = 1.88,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = palet(mode);
  const tekan = (pusat: number) => interpolate(t, [pusat - 0.11, pusat, pusat + 0.14], [1, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <Maskot pose={poseMaskot} width={320} style={{ left: 380, top: 505 }} delay={S(0.15)} />
      <div style={{ position: 'absolute', top: 905, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <Muncul delay={S(0.45)}>
          <BannerAksen text={teksBanner} size={56} rotate={-1.5} mode={mode} />
        </Muncul>
      </div>
      <Muncul delay={S(0.75)} style={{ position: 'absolute', top: 1045, left: 120, width: 840 }}>
        <div style={{ fontFamily: 'Jakarta, sans-serif', fontWeight: 700, fontSize: 37, color: p.teks, textAlign: 'center', lineHeight: 1.35 }}>
          {kalimat}
        </div>
      </Muncul>
      <div style={{ position: 'absolute', top: 1215, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24 }}>
        <Muncul delay={S(0.95)}>
          <div style={{ transform: `scale(${tekan(tekanFollowPada)})`, backgroundColor: p.aksen, borderRadius: 999, padding: '17px 38px', display: 'flex', alignItems: 'center', gap: 13, boxShadow: '0 12px 28px rgba(30,26,23,0.28)' }}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d="M12 22 a2.4 2.4 0 0 0 2.4 -2.4 H9.6 A2.4 2.4 0 0 0 12 22 Z M18.6 15.6 c-1.1 -1.2 -1.7 -2.4 -1.7 -4.6 c0 -3 -2.1 -5.4 -4.9 -5.4 S7.1 8 7.1 11 c0 2.2 -0.6 3.4 -1.7 4.6 c-0.5 0.5 -0.1 1.4 0.6 1.4 h12.4 c0.7 0 1.1 -0.9 0.6 -1.4 Z" fill={p.aksenTeks} /></svg>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: p.aksenTeks }}>FOLLOW</span>
          </div>
        </Muncul>
        <Muncul delay={S(1.1)}>
          <div style={{ transform: `scale(${tekan(tekanBagikanPada)})`, backgroundColor: p.kartu, border: `4px solid ${p.teks}`, borderRadius: 999, padding: '15px 36px', display: 'flex', alignItems: 'center', gap: 13, boxShadow: '0 12px 28px rgba(30,26,23,0.22)' }}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d="M13 5.5 V3.8 L21.2 12 L13 20.2 V18.5 C7 18.5 3.8 20 2 22 C2.6 15.5 5.6 9.6 13 5.5 Z" fill={p.teks} /></svg>
            <span style={{ fontFamily: 'Baloo, sans-serif', fontWeight: 800, fontSize: 44, color: p.teks }}>BAGIKAN</span>
          </div>
        </Muncul>
      </div>
    </>
  );
};
