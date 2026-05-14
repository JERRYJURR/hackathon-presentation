import React from "react";
import { SlideShell } from "../deck/SlideShell";
import { Reveal, RevealWords } from "../deck/Reveal";
import { SLIDE_TRANSITION_FRAMES } from "../deck/constants";

/**
 * Slide 1 — "Companies are spending blind at trade shows."
 *
 * Steps:
 *   1: title fully revealed (initial state on slide load)
 *   2: $1.4M stat revealed
 *   3: 55% stat revealed
 *   4: ~20% stat revealed
 *
 * Convention: each `revealAt` value is when an animation BEGINS. Checkpoints
 * land ~25 frames later, after the reveal has finished, so the player pauses
 * on the rest state with the content fully visible.
 */
const T0 = SLIDE_TRANSITION_FRAMES; // 30 — content can start after entry

const titleStart = T0; // 30
const stat1Start = T0 + 40; // 70
const stat2Start = T0 + 80; // 110
const stat3Start = T0 + 120; // 150

const REVEAL_TAIL = 28; // reveal animation finishes by this many frames after start

export const slide1Checkpoints = [
  titleStart + REVEAL_TAIL, // 1: title shown
  stat1Start + REVEAL_TAIL, // 2: stat 1
  stat2Start + REVEAL_TAIL, // 3: stat 2
  stat3Start + REVEAL_TAIL, // 4: stat 3
];

const LAST_CP = slide1Checkpoints[slide1Checkpoints.length - 1];
export const slide1Duration = LAST_CP + 20 + SLIDE_TRANSITION_FRAMES;

const sourceLabelStyle: React.CSSProperties = {
  color: "#71717A",
  fontFamily: '"IBM Plex Mono", system-ui, monospace',
  fontSize: 32,
  lineHeight: "40px",
  textAlign: "center",
  textTransform: "uppercase",
  letterSpacing: "0.1em",
};

const headlineRow: React.CSSProperties = {
  color: "#18181B",
  fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
  fontSize: 96,
  lineHeight: "116px",
  textAlign: "center",
};

const statNumber: React.CSSProperties = {
  color: "#18181B",
  fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
  fontSize: 200,
  fontWeight: 700,
  letterSpacing: "-0.025em",
  lineHeight: 1,
  textAlign: "center",
};

const statLabel: React.CSSProperties = {
  color: "#18181B",
  fontFamily: '"Bricolage Grotesque", system-ui, sans-serif',
  fontSize: 56,
  lineHeight: "70px",
  textAlign: "center",
};

export const Slide1Problem: React.FC = () => {
  return (
    <SlideShell duration={slide1Duration}>
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: "96px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 64,
        }}
      >
        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <RevealWords
            text="Companies are spending blind"
            at={titleStart}
            staggerFrames={3}
            style={{ ...headlineRow, fontWeight: 600 }}
          />
          <RevealWords
            text="at trade shows."
            at={titleStart + 6}
            staggerFrames={3}
            style={headlineRow}
          />
        </div>

        {/* Three stats */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "space-between",
            alignSelf: "stretch",
            alignItems: "flex-start",
          }}
        >
          <StatColumn
            value="$1.4M"
            label="Avg budget of a trade show"
            source="Cvent, 2023"
            startAt={stat1Start}
          />
          <StatColumn
            value="55%"
            label="of event marketers don't measure ROI"
            source="Quadrant2Design, 2026"
            startAt={stat2Start}
          />
          <StatColumn
            value="~ 20%"
            label="of badge scans are good leads"
            source="PurExhibits, 2026"
            startAt={stat3Start}
          />
        </div>
      </div>
    </SlideShell>
  );
};

const StatColumn: React.FC<{
  value: string;
  label: string;
  source: string;
  startAt: number;
}> = ({ value, label, source, startAt }) => (
  <div
    style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 28,
    }}
  >
    <Reveal at={startAt} yOffset={16}>
      <div style={statNumber}>{value}</div>
    </Reveal>
    <Reveal at={startAt + 4} yOffset={14}>
      <div style={statLabel}>{label}</div>
    </Reveal>
    <Reveal at={startAt + 8} yOffset={12}>
      <div style={sourceLabelStyle}>{source}</div>
    </Reveal>
  </div>
);
