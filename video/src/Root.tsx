import React from "react";
import { Composition } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { staticFile } from "remotion";
import { Short, ShortProps } from "./Short";

const FPS = 30;

const defaultProps: ShortProps = {
  narration: "narration.wav",
  hookText: "Jarimu lebih cepat dari otakmu",
  title: "Panic selling: 3 menit yang menghapus 3 bulan cuan",
  captions: [],
  fxClip: "",
};

export const Root: React.FC = () => {
  return (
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
  );
};
