"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

type ParallaxBackgroundProps = {
  children: ReactNode;
};

/** Place inside a hero with `relative isolate overflow-hidden`, at the top of the page. */
export function ParallaxBackground({ children }: ParallaxBackgroundProps) {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  // Moves down 0.3px for every 1px scrolled, so the photo scrolls at 70% speed.
  const y = useTransform(scrollY, [0, 1500], [0, 450]);

  return (
    <motion.div
      style={{ y: reduceMotion ? 0 : y }}
      className="absolute inset-0 -z-10"
    >
      {children}
    </motion.div>
  );
}