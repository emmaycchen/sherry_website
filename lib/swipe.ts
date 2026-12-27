import type { PanInfo } from "motion/react";

const minSwipe = 40;

// 1 for a swipe to the next item, -1 for the previous one, 0 for no swipe.
export function getSwipeStep(event: PointerEvent, { offset }: PanInfo) {
  if (event.pointerType !== "touch" || Math.abs(offset.x) < minSwipe) return 0;
  return offset.x < 0 ? 1 : -1;
}
