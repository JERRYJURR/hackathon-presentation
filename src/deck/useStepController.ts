import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PlayerRef } from "@remotion/player";
import { globalCheckpoints, placedSlides } from "./composition";

interface StepControllerOptions {
  playerRef: React.RefObject<PlayerRef>;
}

export const useStepController = ({ playerRef }: StepControllerOptions) => {
  // Absolute checkpoint index in the global checkpoint list.
  const [checkpointIndex, setCheckpointIndex] = useState(0);

  // The frame the player should stop at on its current play-through.
  const targetFrameRef = useRef<number | null>(null);

  // Set the initial frame on mount.
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    player.pause();
    player.seekTo(globalCheckpoints[0].frame);
  }, [playerRef]);

  /** Play forward from current frame to the target checkpoint frame. */
  const playTo = useCallback(
    (target: number) => {
      const player = playerRef.current;
      if (!player) return;
      targetFrameRef.current = target;
      player.play();
    },
    [playerRef],
  );

  /** Snap directly to a frame (used for backwards navigation). */
  const snapTo = useCallback(
    (frame: number) => {
      const player = playerRef.current;
      if (!player) return;
      targetFrameRef.current = null;
      player.pause();
      player.seekTo(frame);
    },
    [playerRef],
  );

  /** Listen for frame updates and pause when target is reached. */
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrame = (e: { detail: { frame: number } }) => {
      const target = targetFrameRef.current;
      if (target == null) return;
      if (e.detail.frame >= target) {
        targetFrameRef.current = null;
        player.pause();
        player.seekTo(target);
      }
    };

    player.addEventListener("frameupdate", onFrame);
    return () => {
      player.removeEventListener("frameupdate", onFrame);
    };
  }, [playerRef]);

  const advance = useCallback(() => {
    setCheckpointIndex((i) => {
      if (i >= globalCheckpoints.length - 1) return i;
      const next = i + 1;
      playTo(globalCheckpoints[next].frame);
      return next;
    });
  }, [playTo]);

  const retreat = useCallback(() => {
    setCheckpointIndex((i) => {
      if (i <= 0) return i;
      const prev = i - 1;
      snapTo(globalCheckpoints[prev].frame);
      return prev;
    });
  }, [snapTo]);

  const jumpToSlide = useCallback(
    (slideIndex: number) => {
      const clamped = Math.max(
        0,
        Math.min(placedSlides.length - 1, slideIndex),
      );
      // First checkpoint of the target slide.
      const target = globalCheckpoints.findIndex(
        (c) => c.slideIndex === clamped,
      );
      if (target === -1) return;
      setCheckpointIndex(target);
      snapTo(globalCheckpoints[target].frame);
    },
    [snapTo],
  );

  const jumpToFirst = useCallback(() => jumpToSlide(0), [jumpToSlide]);
  const jumpToLast = useCallback(
    () => jumpToSlide(placedSlides.length - 1),
    [jumpToSlide],
  );

  const current = globalCheckpoints[checkpointIndex];

  const status = useMemo(
    () => ({
      slideIndex: current.slideIndex,
      stepIndex: current.stepIndex,
      slideCount: placedSlides.length,
      stepCount: placedSlides[current.slideIndex].meta.checkpoints.length,
    }),
    [current],
  );

  return { advance, retreat, jumpToFirst, jumpToLast, status };
};
