"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function ServiceDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} aria-hidden="true" className="h-[3px] lg:col-span-2">
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isInView ? 1 : 0 }}
        transition={{
          duration: reduceMotion ? 0 : 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full origin-left bg-border"
      />
    </div>
  );
}
