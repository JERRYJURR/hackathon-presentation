import { Easing } from "remotion";

// Reveals — content arriving on screen
export const easeOutQuint = Easing.bezier(0.22, 1, 0.36, 1);

// Slide transitions — moving the whole slide in or out
export const easeInOutQuint = Easing.bezier(0.83, 0, 0.17, 1);
