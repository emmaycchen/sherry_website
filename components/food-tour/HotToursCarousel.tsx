"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  HotTourCard,
  type HotTourPosition,
} from "@/components/food-tour/HotTourCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { FoodTour } from "@/lib/foodTours";
import { getSwipeStep } from "@/lib/swipe";

type HotToursCarouselProps = {
  tours: FoodTour[];
};

const arrowClass =
  "-m-[7px] cursor-pointer p-[7px] focus-visible:outline-2 focus-visible:outline-primary";

export function HotToursCarousel({ tours }: HotToursCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const move = (step: number) =>
    setActiveIndex((index) => (index + step + tours.length) % tours.length);

  const getPosition = (index: number): HotTourPosition => {
    if (index === activeIndex) return "active";
    return index === (activeIndex + 1) % tours.length ? "next" : "previous";
  };

  return (
    <div className="mx-auto mt-8 max-w-[1220px] lg:mt-[33px]">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous tour"
          onClick={() => move(-1)}
          className={arrowClass}
        >
          <Image src="/icon/carousel-prev.svg" alt="" width={30} height={30} />
        </button>
        <div className="flex gap-[17px]">
          {tours.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              aria-label={`Show ${name}`}
              aria-current={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className="size-[18px] cursor-pointer rounded-full bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current=true]:bg-primary"
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next tour"
          onClick={() => move(1)}
          className={arrowClass}
        >
          <Image src="/icon/carousel-next.svg" alt="" width={30} height={30} />
        </button>
      </div>
      <motion.ul
        onPanEnd={(event, info) => {
          const step = getSwipeStep(event, info);
          if (step !== 0) move(step);
        }}
        className="mt-8 grid touch-pan-y lg:mt-[82px]"
      >
        {tours.map((tour, index) => (
          <HotTourCard
            key={tour.name}
            tour={tour}
            position={getPosition(index)}
            onSelect={() => setActiveIndex(index)}
          />
        ))}
      </motion.ul>
      <div
        aria-live="polite"
        className="mx-auto mt-4 grid max-w-[426px] lg:mt-[34px]"
      >
        {tours.map(({ name, description, href }, index) => (
          <p
            key={name}
            className={`col-start-1 row-start-1 leading-6 transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${index === activeIndex ? "" : "invisible opacity-0"}`}
          >
            {href ? (
              <Link
                href={href}
                className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {description}
              </Link>
            ) : (
              description
            )}
          </p>
        ))}
      </div>
      <div className="mt-10 text-center lg:mt-[72px]">
        <ButtonLink href="/#contact" variant="outlineDark">
          Book Now
        </ButtonLink>
      </div>
    </div>
  );
}
