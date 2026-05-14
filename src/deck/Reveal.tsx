import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { easeOutQuint } from "./easing";

interface RevealProps {
  /** Frame (within slide) at which the reveal begins. */
  at: number;
  /** Pixel offset the element rises from. Default 14. */
  yOffset?: number;
  /** Element to wrap. */
  children: React.ReactNode;
  /** Optional inline style passthrough. */
  style?: React.CSSProperties;
  /** Optional className passthrough. */
  className?: string;
  /** Spring damping. Default 200. */
  damping?: number;
  /** Spring mass. Default 0.6. */
  mass?: number;
}

/**
 * A spring-driven y-offset + opacity reveal. Plays smoothly when the player
 * scrubs the frames between checkpoints.
 */
export const Reveal: React.FC<RevealProps> = ({
  at,
  yOffset = 14,
  children,
  style,
  className,
  damping = 200,
  mass = 0.6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - at,
    fps,
    config: { damping, mass, stiffness: 120 },
    durationInFrames: 22,
  });

  const opacity = interpolate(frame - at, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easeOutQuint,
  });

  const ty = (1 - progress) * yOffset;

  return (
    <span
      className={className}
      style={{
        display: "inline-block",
        ...style,
        opacity,
        transform: `translate3d(0, ${ty}px, 0)`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </span>
  );
};

interface RevealWordsProps {
  text: string;
  at: number;
  staggerFrames?: number;
  yOffset?: number;
  style?: React.CSSProperties;
  className?: string;
}

/** Word-by-word staggered reveal. Each word gets a 2–3 frame offset. */
export const RevealWords: React.FC<RevealWordsProps> = ({
  text,
  at,
  staggerFrames = 3,
  yOffset = 14,
  style,
  className,
}) => {
  const words = text.split(" ");
  return (
    <div className={className} style={{ ...style, display: "block" }}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <Reveal at={at + i * staggerFrames} yOffset={yOffset}>
            {word}
          </Reveal>
          {i < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </div>
  );
};
