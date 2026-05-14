import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  Slide1Problem,
  slide1Checkpoints,
  slide1Duration,
} from "../slides/Slide1Problem";
import {
  Slide2Intro,
  slide2Checkpoints,
  slide2Duration,
} from "../slides/Slide2Intro";
import {
  Slide3Video,
  slide3Checkpoints,
  slide3Duration,
} from "../slides/Slide3Video";
import {
  Slide4Market,
  slide4Checkpoints,
  slide4Duration,
} from "../slides/Slide4Market";
import { SLIDE_TRANSITION_FRAMES } from "./constants";

export interface SlideMeta {
  /** Frame inside the slide where each step lives. */
  checkpoints: number[];
  /** Slide's total duration. */
  duration: number;
}

/**
 * Slides are laid out on a single timeline. Each slide overlaps the next
 * by SLIDE_TRANSITION_FRAMES so the cross-fade is part of the played frames.
 */
export interface PlacedSlide {
  start: number; // absolute frame where the slide's first frame renders
  meta: SlideMeta;
}

const slideMetas: SlideMeta[] = [
  { duration: slide1Duration, checkpoints: slide1Checkpoints },
  { duration: slide2Duration, checkpoints: slide2Checkpoints },
  { duration: slide3Duration, checkpoints: slide3Checkpoints },
  { duration: slide4Duration, checkpoints: slide4Checkpoints },
];

export const placedSlides: PlacedSlide[] = (() => {
  const out: PlacedSlide[] = [];
  let cursor = 0;
  for (const meta of slideMetas) {
    out.push({ start: cursor, meta });
    cursor += meta.duration - SLIDE_TRANSITION_FRAMES;
  }
  return out;
})();

export const totalDurationInFrames =
  placedSlides[placedSlides.length - 1].start +
  placedSlides[placedSlides.length - 1].meta.duration;

/**
 * Build absolute global checkpoints. Layout:
 *   [slide0.cp0, slide0.cp1, ..., slide0.cpN,
 *    slide1.cp0, ..., slide1.cpN, ...]
 *
 * The last checkpoint of every slide except the final one is the start of
 * the next slide's transition — so pressing → from there plays the slide
 * transition and lands on the first checkpoint of the next slide.
 */
export interface GlobalCheckpoint {
  frame: number;
  slideIndex: number;
  /** Step index within the slide. */
  stepIndex: number;
}

export const globalCheckpoints: GlobalCheckpoint[] = (() => {
  const out: GlobalCheckpoint[] = [];
  placedSlides.forEach((slide, i) => {
    slide.meta.checkpoints.forEach((local, stepIndex) => {
      out.push({
        frame: slide.start + local,
        slideIndex: i,
        stepIndex,
      });
    });
  });
  return out;
})();

export const Composition: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#F4F4F5" }}>
      <Sequence from={placedSlides[0].start} durationInFrames={slide1Duration}>
        <Slide1Problem />
      </Sequence>
      <Sequence from={placedSlides[1].start} durationInFrames={slide2Duration}>
        <Slide2Intro />
      </Sequence>
      <Sequence from={placedSlides[2].start} durationInFrames={slide3Duration}>
        <Slide3Video />
      </Sequence>
      <Sequence from={placedSlides[3].start} durationInFrames={slide4Duration}>
        <Slide4Market />
      </Sequence>
    </AbsoluteFill>
  );
};
