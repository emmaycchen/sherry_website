"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type CollapsiblePanelProps = {
  id?: string;
  isOpen: boolean;
  onSettled?: () => void;
  children: ReactNode;
};

export function CollapsiblePanel({
  id,
  isOpen,
  onSettled,
  children,
}: CollapsiblePanelProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      id={id}
      inert={!isOpen}
      initial={false}
      animate={{ height: isOpen ? "auto" : 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={onSettled}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  );
}
