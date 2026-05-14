import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SlideShell } from "../deck/SlideShell";
import { SLIDE_TRANSITION_FRAMES } from "../deck/constants";
import { easeOutQuint } from "../deck/easing";

/**
 * Slide 3 — Video container.
 *
 * To swap the video: drop a new file in /public and update VIDEO_SRC below.
 * Set to null to fall back to the play-badge placeholder.
 */
export const VIDEO_SRC: string | null = "/2026-05-14 11-59-52.mov";

const T0 = SLIDE_TRANSITION_FRAMES;
const videoFrameStart = T0;

export const slide3Checkpoints = [
  videoFrameStart + 24, // 1: video frame fully revealed
];

const LAST_CP = slide3Checkpoints[slide3Checkpoints.length - 1];
export const slide3Duration = LAST_CP + 20 + SLIDE_TRANSITION_FRAMES;

export const Slide3Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = frame - videoFrameStart;
  const scale = spring({
    frame: local,
    fps,
    config: { damping: 200, mass: 0.6, stiffness: 100 },
    durationInFrames: 24,
  });
  const startScale = 0.96;
  const s = startScale + (1 - startScale) * scale;
  const opacity = interpolate(local, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  return (
    <SlideShell duration={slide3Duration}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "#18181B",
            borderRadius: 64,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity,
            transform: `scale(${s})`,
            willChange: "transform, opacity",
          }}
        >
          {VIDEO_SRC ? (
            <video
              src={VIDEO_SRC}
              controls
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                background: "#18181B",
              }}
            />
          ) : (
            <PlayBadge />
          )}
        </div>
      </div>
    </SlideShell>
  );
};

const PlayBadge: React.FC = () => (
  <div
    style={{
      width: 128,
      height: 128,
      borderRadius: 999,
      background: "rgba(244, 244, 245, 0.1)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      height="64"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F4F4F5"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
    </svg>
  </div>
);
