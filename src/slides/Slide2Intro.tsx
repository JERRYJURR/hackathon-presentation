import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SlideShell } from "../deck/SlideShell";
import { Reveal } from "../deck/Reveal";
import { SLIDE_TRANSITION_FRAMES } from "../deck/constants";
import { easeOutQuint } from "../deck/easing";

const T0 = SLIDE_TRANSITION_FRAMES;

const introStart = T0; // "Introducing" reveal begins
const passbyStart = T0 + 28; // "Passby" word mark
const subtitleStart = T0 + 78; // subtitle

const REVEAL_TAIL = 28;

export const slide2Checkpoints = [
  introStart + REVEAL_TAIL, // "Introducing" shown
  passbyStart + 40, // Passby grown in (spring takes longer)
  subtitleStart + REVEAL_TAIL, // subtitle shown
];

const LAST_CP = slide2Checkpoints[slide2Checkpoints.length - 1];
export const slide2Duration = LAST_CP + 30 + SLIDE_TRANSITION_FRAMES;

const PassbyMark: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = frame - at;

  const scale = spring({
    frame: local,
    fps,
    config: { damping: 18, mass: 0.9, stiffness: 100 },
    durationInFrames: 40,
  });
  const startScale = 0.92;
  const s = startScale + (1 - startScale) * scale;

  const opacity = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div
      style={{
        color: "#18181B",
        fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
        fontSize: 350,
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1,
        textAlign: "center",
        opacity,
        transform: `scale(${s})`,
        transformOrigin: "center",
        willChange: "transform, opacity",
      }}
    >
      Passby
    </div>
  );
};

export const Slide2Intro: React.FC = () => {
  return (
    <SlideShell duration={slide2Duration}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "96px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
        }}
      >
        <Reveal at={introStart} yOffset={12}>
          <div
            style={{
              color: "#18181B",
              fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
              fontSize: 64,
              lineHeight: "78px",
              textAlign: "center",
            }}
          >
            Introducing
          </div>
        </Reveal>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <PassbyMark at={passbyStart} />

          <Reveal at={subtitleStart} yOffset={14}>
            <div
              style={{
                color: "#18181B",
                fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
                fontSize: 80,
                lineHeight: "96px",
                textAlign: "center",
              }}
            >
              Stop guessing your booth ROI.
            </div>
          </Reveal>
        </div>
      </div>
    </SlideShell>
  );
};
