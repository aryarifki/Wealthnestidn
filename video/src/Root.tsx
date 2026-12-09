import React from "react";
import { Composition } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { staticFile } from "remotion";
import { Short, ShortProps } from "./Short";
import {
  CapA,
  CapB,
  CapC,
  ElemenAngka,
  ElemenGrafik,
  ElemenKaca,
  HookA,
  HookB,
  HookC,
  TransisiGeser,
} from "./BrandLab";
import {
  VisualJatuh,
  VisualJual,
  VisualKalender,
  VisualKawanan,
  VisualOtak,
} from "./BrandLab2";
import { CoverA, CoverB, CoverC } from "./CoverLab";
import { GayaKantor916, GayaPapan916, GayaData916, GayaData169, PenutupCTA916, PenutupCTA169 } from "./StyleLab";
import { ContohData916 } from "./DataViz";
import { TransisiSapuanAmber, TransisiUsapanBulu, TransisiGeserPapan, TransisiDorongMaskot } from "./Transisi";
import { CoverProfA916, CoverVideo2, CoverVideo3, CoverVideo4 } from "./CoverV2";
import { CoverPonzi } from "./CoverPonzi";
import { CoverFutr } from "./CoverFutr";
import { CoverOpini } from "./CoverOpini";
import { CoverKiyosaki } from "./CoverKiyosaki";
import { CoverHargaSaham } from "./CoverHargaSaham";
import { CoverPortofolio } from "./CoverPortofolio";
import { CoverRans } from "./CoverRans";
import { Short2, SHORT2_FRAMES } from "./Short2";
import { Short3, SHORT3_FRAMES } from "./Short3";
import { Short4, SHORT4_FRAMES } from "./Short4";
import { Short6, SHORT6_FRAMES } from "./Short6";
import { ShortUjiF1, UJI_FRAMES } from "./ShortUjiF1";
import { KitBuktiFutr, KIT_UJI_FRAMES } from "./KitBuktiFutr";
import { KitBuktiVarian, KIT_VARIAN_FRAMES } from "./KitBuktiVarian";
import { SampleBren, SampleBrenVeo, SampleBrenCaption, SAMPLE_FRAMES } from "./SampleBren";
import { ContohKinetik, KINETIK_FRAMES } from "./ContohKinetik";
import { PembukaPonzi } from "./PembukaPonzi";
import { VideoPonzi, PONZI_FRAMES } from "./VideoPonzi";
import { VideoPonzi2, PONZI2_FRAMES } from "./VideoPonzi2";
import { VideoPonzi3, PONZI3_FRAMES } from "./VideoPonzi3";
import { VideoPonzi4, PONZI4_FRAMES } from "./VideoPonzi4";
import { VideoOpini, OPINI_FRAMES } from "./VideoOpini";
import { VideoOpiniPilot, PILOT_FRAMES } from "./VideoOpiniPilot";
import { VideoOpiniPilot2, PILOT2_FRAMES } from "./VideoOpiniPilot2";
import { VideoOpiniPilot3, PILOT3_FRAMES } from "./VideoOpiniPilot3";
import { VideoOpiniPilot4, PILOT4_FRAMES } from "./VideoOpiniPilot4";
import { VideoKiyosaki, KIYOSAKI_FRAMES } from "./VideoKiyosaki";
import { VideoHargaSaham, HARGA_FRAMES } from "./VideoHargaSaham";
import { VideoPortofolio, PORTOFOLIO_FRAMES } from "./VideoPortofolio";
import { VideoPortofolioV2, PORTOFOLIO_V2_FRAMES } from "./VideoPortofolioV2";
import { VideoMenabung, MENABUNG_FRAMES } from "./VideoMenabung";
import { VideoJudi, JUDI_FRAMES } from "./VideoJudi";
import { CoverJudi } from "./CoverJudi";
import { VideoUtangNegara, UTANG_FRAMES } from "./VideoUtangNegara";
import { CoverUtangNegara } from "./CoverUtangNegara";
import { VideoBBCA, BBCA_FRAMES } from "./VideoBBCA";
import { CoverMenabung } from "./CoverMenabung";
import { CoverMenabungFusi } from "./CoverMenabungFusi";
import { CoverBBCA } from "./CoverBBCA";
import { ContohF1, CONTOH_FRAMES } from "./ContohF1";
import { VideoRans, RANS_FRAMES } from "./VideoRans";

const FPS = 30;

const defaultProps: ShortProps = {
  narration: "narasi.wav",
  hookText: "Jarimu lebih cepat dari otakmu",
  title: "Panic selling: 3 menit yang menghapus 3 bulan cuan",
  captions: [],
  words: [],
};

const labComps: { id: string; component: React.FC }[] = [
  { id: "HookA", component: HookA },
  { id: "HookB", component: HookB },
  { id: "HookC", component: HookC },
  { id: "CapA", component: CapA },
  { id: "CapB", component: CapB },
  { id: "CapC", component: CapC },
  { id: "ElemenAngka", component: ElemenAngka },
  { id: "ElemenGrafik", component: ElemenGrafik },
  { id: "ElemenKaca", component: ElemenKaca },
  { id: "TransisiGeser", component: TransisiGeser },
  { id: "VisualJatuh", component: VisualJatuh },
  { id: "VisualJual", component: VisualJual },
  { id: "VisualOtak", component: VisualOtak },
  { id: "VisualKawanan", component: VisualKawanan },
  { id: "VisualKalender", component: VisualKalender },
  { id: "CoverA", component: CoverA },
  { id: "CoverB", component: CoverB },
  { id: "CoverC", component: CoverC },
  { id: "GayaKantor916", component: GayaKantor916 },
  { id: "GayaPapan916", component: GayaPapan916 },
  { id: "GayaData916", component: GayaData916 },
  { id: "PenutupCTA916", component: PenutupCTA916 },
  { id: "ContohData916", component: ContohData916 },
  { id: "TransisiSapuanAmber", component: TransisiSapuanAmber },
  { id: "TransisiUsapanBulu", component: TransisiUsapanBulu },
  { id: "TransisiGeserPapan", component: TransisiGeserPapan },
  { id: "TransisiDorongMaskot", component: TransisiDorongMaskot },
  { id: "CoverProfA916", component: CoverProfA916 },
  { id: "CoverVideo2", component: CoverVideo2 },
  { id: "CoverVideo3", component: CoverVideo3 },
  { id: "CoverVideo4", component: CoverVideo4 },
  { id: "CoverPonzi", component: CoverPonzi },
  { id: "CoverFutr", component: CoverFutr },
  { id: "CoverOpini", component: CoverOpini },
  { id: "CoverKiyosaki", component: CoverKiyosaki },
  { id: "CoverHargaSaham", component: CoverHargaSaham },
  { id: "CoverPortofolio", component: CoverPortofolio },
  { id: "CoverMenabung", component: CoverMenabung },
  { id: "CoverMenabungFusi", component: CoverMenabungFusi },
  { id: "CoverJudi", component: CoverJudi },
  { id: "CoverUtangNegara", component: CoverUtangNegara },
  { id: "CoverBBCA", component: CoverBBCA },
  { id: "CoverRans", component: CoverRans },
];

const labWide: { id: string; component: React.FC }[] = [
  { id: "GayaData169", component: GayaData169 },
  { id: "PenutupCTA169", component: PenutupCTA169 },
];

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Short"
        component={Short}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={FPS * 60}
        defaultProps={defaultProps}
        calculateMetadata={async ({ props }) => {
          const seconds = await getAudioDurationInSeconds(
            staticFile(props.narration),
          );
          return {
            durationInFrames: Math.ceil((seconds + 0.4) * FPS),
            props,
          };
        }}
      />
      <Composition
        id="Short2"
        component={Short2}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SHORT2_FRAMES}
      />
      <Composition
        id="Short3"
        component={Short3}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SHORT3_FRAMES}
      />
      <Composition
        id="Short4"
        component={Short4}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SHORT4_FRAMES}
      />
      <Composition
        id="Short6"
        component={Short6}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SHORT6_FRAMES}
      />
      <Composition
        id="ShortUjiF1"
        component={ShortUjiF1}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={UJI_FRAMES}
      />
      <Composition
        id="KitBuktiFutr"
        component={KitBuktiFutr}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={KIT_UJI_FRAMES}
      />
      <Composition
        id="KitBuktiVarian"
        component={KitBuktiVarian}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={KIT_VARIAN_FRAMES}
      />
      <Composition
        id="SampleBren"
        component={SampleBren}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SAMPLE_FRAMES}
      />
      <Composition
        id="SampleBrenVeo"
        component={SampleBrenVeo}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SAMPLE_FRAMES}
      />
      <Composition
        id="ContohKinetik"
        component={ContohKinetik}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={KINETIK_FRAMES}
      />
      <Composition
        id="VideoPonzi"
        component={VideoPonzi}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PONZI_FRAMES}
      />
      <Composition
        id="VideoPonzi2"
        component={VideoPonzi2}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PONZI2_FRAMES}
      />
      <Composition
        id="VideoPonzi3"
        component={VideoPonzi3}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PONZI3_FRAMES}
      />
      <Composition
        id="VideoPonzi4"
        component={VideoPonzi4}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PONZI4_FRAMES}
      />
      <Composition
        id="VideoOpini"
        component={VideoOpini}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={OPINI_FRAMES}
      />
      <Composition
        id="VideoOpiniPilot"
        component={VideoOpiniPilot}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PILOT_FRAMES}
      />
      <Composition
        id="VideoOpiniPilot2"
        component={VideoOpiniPilot2}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PILOT2_FRAMES}
      />
      <Composition
        id="VideoOpiniPilot3"
        component={VideoOpiniPilot3}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PILOT3_FRAMES}
      />
      <Composition
        id="VideoOpiniPilot4"
        component={VideoOpiniPilot4}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PILOT4_FRAMES}
      />
      <Composition
        id="VideoKiyosaki"
        component={VideoKiyosaki}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={KIYOSAKI_FRAMES}
      />
      <Composition
        id="VideoHargaSaham"
        component={VideoHargaSaham}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={HARGA_FRAMES}
      />
      <Composition
        id="VideoPortofolio"
        component={VideoPortofolio}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PORTOFOLIO_FRAMES}
      />
      <Composition
        id="VideoMenabung"
        component={VideoMenabung}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={MENABUNG_FRAMES}
      />
      <Composition
        id="VideoUtangNegara"
        component={VideoUtangNegara}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={UTANG_FRAMES}
      />
      <Composition
        id="VideoJudi"
        component={VideoJudi}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={JUDI_FRAMES}
      />
      <Composition
        id="VideoBBCA"
        component={VideoBBCA}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={BBCA_FRAMES}
      />
      <Composition
        id="VideoPortofolioV2"
        component={VideoPortofolioV2}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={PORTOFOLIO_V2_FRAMES}
      />
      <Composition
        id="VideoRans"
        component={VideoRans}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={RANS_FRAMES}
      />
      <Composition
        id="ContohF1"
        component={ContohF1}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={CONTOH_FRAMES}
      />
      <Composition
        id="PembukaPonzi"
        component={PembukaPonzi}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={FPS * 3}
      />
      <Composition
        id="SampleBrenCaption"
        component={SampleBrenCaption}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={SAMPLE_FRAMES}
      />
      {labComps.map(({ id, component }) => (
        <Composition
          key={id}
          id={id}
          component={component}
          width={1080}
          height={1920}
          fps={FPS}
          durationInFrames={FPS * 8}
        />
      ))}
      {labWide.map(({ id, component }) => (
        <Composition
          key={id}
          id={id}
          component={component}
          width={1920}
          height={1080}
          fps={FPS}
          durationInFrames={FPS * 8}
        />
      ))}
    </>
  );
};
