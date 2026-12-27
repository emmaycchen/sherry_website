"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { TourCard } from "@/components/food-tour/TourCard";
import { foodTours } from "@/lib/foodTours";
import { getSwipeStep } from "@/lib/swipe";

const arrowClass =
  "-m-[7px] cursor-pointer p-[7px] focus-visible:outline-2 focus-visible:outline-primary";

export function TourCardCarousel() {
  const [firstIndex, setFirstIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const tours = [
    ...foodTours.slice(firstIndex),
    ...foodTours.slice(0, firstIndex),
  ];

  const move = (step: number) =>
    setFirstIndex(
      (index) => (index + step + foodTours.length) % foodTours.length,
    );

  return (
    <section
      aria-label="Food tours"
      className="overflow-x-clip bg-background-warm"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[120px] lg:pb-[86px]">
        <div className="mx-auto flex max-w-[417px] justify-between lg:max-w-none">
          <button
            type="button"
            aria-label="Previous tour"
            onClick={() => move(-1)}
            className={arrowClass}
          >
            <Image
              src="/icon/carousel-prev.svg"
              alt=""
              width={30}
              height={30}
            />
          </button>
          <button
            type="button"
            aria-label="Next tour"
            onClick={() => move(1)}
            className={arrowClass}
          >
            <Image
              src="/icon/carousel-next.svg"
              alt=""
              width={30}
              height={30}
            />
          </button>
        </div>
        {/* Below lg only the first card shows, and the arrows switch it. */}
        <motion.ul
          onPanEnd={(event, info) => {
            const step = getSwipeStep(event, info);
            if (step !== 0) move(step);
          }}
          className="mt-8 grid touch-pan-y justify-center gap-x-[23px] lg:mt-[41px] lg:grid-cols-3"
        >
          {tours.map((tour) => (
            <motion.li
              key={tour.name}
              layout={reduceMotion ? false : "position"}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[417px] max-lg:not-first:hidden"
            >
              <TourCard tour={tour} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
