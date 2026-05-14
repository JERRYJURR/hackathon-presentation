import React from "react";
import {
  Img,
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

const mapStart = T0;
const numberStart = T0 + 32;
const labelStart = T0 + 78;

const REVEAL_TAIL = 28;

export const slide4Checkpoints = [
  mapStart + REVEAL_TAIL, // 1: map faded in
  numberStart + 40, // 2: $621B grown in (spring takes a bit longer)
  labelStart + REVEAL_TAIL + 6, // 3: subtitle + source
];

const LAST_CP = slide4Checkpoints[slide4Checkpoints.length - 1];
export const slide4Duration = LAST_CP + 30 + SLIDE_TRANSITION_FRAMES;

const BigNumber: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - at;

  const scale = spring({
    frame: local,
    fps,
    config: { damping: 20, mass: 1, stiffness: 90 },
    durationInFrames: 40,
  });
  const startScale = 0.86;
  const s = startScale + (1 - startScale) * scale;

  const opacity = interpolate(local, [0, 18], [0, 1], {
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
      $621B
    </div>
  );
};

const MapBackground: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const local = frame - at;

  const opacity = interpolate(local, [0, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        willChange: "opacity",
      }}
    >
      <Img
        src="/world-map.svg"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
};

export const Slide4Market: React.FC = () => {
  return (
    <SlideShell duration={slide4Duration}>
      <MapBackground at={mapStart} />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "96px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
        }}
      >
        <BigNumber at={numberStart} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <Reveal at={labelStart} yOffset={14}>
            <div
              style={{
                color: "#18181B",
                fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
                fontSize: 64,
                lineHeight: "78px",
                textAlign: "center",
              }}
            >
              Size of worldwide B2B exhibitions market
            </div>
          </Reveal>
          <Reveal at={labelStart + 6} yOffset={10}>
            <div
              style={{
                color: "#71717A",
                fontFamily: '"IBM Plex Mono", system-ui, monospace',
                fontSize: 32,
                lineHeight: "40px",
                textAlign: "center",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              CustomMarketInsights, 2026
            </div>
          </Reveal>
        </div>
      </div>
    </SlideShell>
  );
};
