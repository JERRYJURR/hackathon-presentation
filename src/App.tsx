import React, { useCallback, useEffect, useRef } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { Composition, totalDurationInFrames } from "./deck/composition";
import {
  FPS,
  SLIDE_HEIGHT,
  SLIDE_WIDTH,
} from "./deck/constants";
import { useStepController } from "./deck/useStepController";
import styles from "./App.module.css";

export const App: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const { advance, retreat, jumpToFirst, jumpToLast, status } =
    useStepController({ playerRef });

  const toggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          advance();
          break;
        case " ":
          e.preventDefault();
          if (e.shiftKey) retreat();
          else advance();
          break;
        case "ArrowLeft":
          e.preventDefault();
          retreat();
          break;
        case "Home":
          e.preventDefault();
          jumpToFirst();
          break;
        case "End":
          e.preventDefault();
          jumpToLast();
          break;
        case "f":
        case "F":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "Escape":
          if (document.fullscreenElement) {
            e.preventDefault();
            document.exitFullscreen().catch(() => {});
          }
          break;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, retreat, jumpToFirst, jumpToLast, toggleFullscreen]);

  return (
    <div className={styles.root}>
      <div className={styles.stage} ref={stageRef}>
        <Player
          ref={playerRef}
          component={Composition}
          durationInFrames={totalDurationInFrames}
          fps={FPS}
          compositionWidth={SLIDE_WIDTH}
          compositionHeight={SLIDE_HEIGHT}
          controls={false}
          loop={false}
          clickToPlay={false}
          doubleClickToFullscreen={false}
          showVolumeControls={false}
          style={{
            width: "100%",
            height: "100%",
          }}
        />

        <div className={styles.hud}>
          <span className={styles.hudCount}>
            {String(status.slideIndex + 1).padStart(2, "0")}
            <span className={styles.hudDivider}>/</span>
            {String(status.slideCount).padStart(2, "0")}
          </span>
          <span className={styles.hudStep}>
            step {status.stepIndex + 1} of {status.stepCount}
          </span>
        </div>

        <div className={styles.hint}>
          <kbd>→</kbd> next
          <span className={styles.hintSep}>·</span>
          <kbd>←</kbd> back
          <span className={styles.hintSep}>·</span>
          <kbd>F</kbd> fullscreen
        </div>
      </div>
    </div>
  );
};
