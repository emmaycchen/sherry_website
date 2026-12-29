"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

export type DifferenceReason = {
  title: string;
  description: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
};

type DifferenceItemProps = {
  reason: DifferenceReason;
};

export function DifferenceItem({ reason }: DifferenceItemProps) {
  const { title, description, photo, photoAlt, photoPosition = "" } = reason;

  return (
    <li className="border-t border-foreground py-6 xl:pr-[82px]">
      <MotionConfig reducedMotion="user">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid gap-4 md:grid-cols-[220px_1fr_150px] md:gap-x-8 lg:grid-cols-[280px_1fr_150px] lg:gap-x-0 xl:grid-cols-[437px_1fr_150px]"
        >
          <h3 className="font-subtitle text-lg leading-[25px] font-bold">
            {title}
          </h3>
          <p className="max-w-[411px] text-[15px] leading-[25px]">
            {description}
          </p>
          <Image
            src={photo}
            alt={photoAlt}
            width={150}
            height={200}
            className={`h-[140px] w-[150px] rounded-[50px] object-cover ${photoPosition}`}
          />
        </motion.div>
      </MotionConfig>
    </li>
  );
}