import React from "react";
import { Composition } from "remotion";
import { HackerTerminal } from "./HackerTerminal";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HackerTerminal"
        component={HackerTerminal}
        durationInFrames={400}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
