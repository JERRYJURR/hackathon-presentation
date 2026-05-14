import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SLIDE_TRANSITION_FRAMES } from "./constants";
import { easeInOutQuint } from "./easing";

interface SlideShellProps {
  /** Total duration of this slide in frames. */
  duration: number;
  /** Background color (defaults to #F4F4F5 — matches the Paper design). */
  background?: string;
  children: React.ReactNode;
}

/**
 * Wraps a slide with a combined slide + fade enter/exit transition.
 * The first/last SLIDE_TRANSITION_FRAMES of the slide handle the entry/exit.
 */
export const SlideShell: React.FC<SlideShellProps> = ({
  duration,
  background = "#F4F4F5",
  children,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Enter: frames 0 → SLIDE_TRANSITION_FRAMES
  // Exit: frames (duration - SLIDE_TRANSITION_FRAMES) → duration
  const enterProgress = interpolate(
    frame,
    [0, SLIDE_TRANSITION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeInOutQuint,
    },
  );

  const exitProgress = interpolate(
    frame,
    [duration - SLIDE_TRANSITION_FRAMES, duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easeInOutQuint,
    },
  );

  const opacity = enterProgress * (1 - exitProgress);
  const tx = (1 - enterProgress) * 60 + exitProgress * -60;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width,
        height,
        background,
        opacity,
        transform: `translate3d(${tx}px, 0, 0)`,
        willChange: "transform, opacity",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
};
