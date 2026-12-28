"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getSwipeStep } from "@/lib/swipe";

export type CarouselPhoto = {
  src: string;
  alt: string;
};

type PhotoCarouselProps = {
  photos: CarouselPhoto[];
  initialIndex: number;
};

// Photos on each side of the active one, enough to fill wide screens.
const sideOffsets = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

const slideDuration = 5000;

export function PhotoCarousel({ photos, initialIndex }: PhotoCarouselProps) {
  // Keeps counting past the last photo, so the row loops without a jump.
  const [position, setPosition] = useState(initialIndex);
  const [isHovered, setIsHovered] = useState(false);
  // Choosing a photo stops the automatic change, so it stays on that photo.
  const [isStopped, setIsStopped] = useState(false);
  const reduceMotion = useReducedMotion();
  const isPlaying = !isHovered && !isStopped && !reduceMotion;
  const count = photos.length;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(
      () => setPosition((value) => value + 1),
      slideDuration,
    );
    return () => clearInterval(timer);
  }, [isPlaying]);

  const getIndex = (value: number) => ((value % count) + count) % count;
  const activeIndex = getIndex(position);

  const move = (step: number) => {
    setIsStopped(true);
    setPosition((value) => value + step);
  };

  // Moves in the direction with fewer photos in between.
  const select = (index: number) => {
    const forward = getIndex(index - activeIndex);
    move(forward > count / 2 ? forward - count : forward);
  };

  return (
    <div className="mt-8 [--photo:min(400px,78vw)] [--step:calc(var(--photo)+16px)] lg:mt-[68px]">
      {/* At xl the photos line up with the heading, as in the design. */}
      <motion.div
        onPanEnd={(event, info) => {
          const step = getSwipeStep(event, info);
          if (step !== 0) move(step);
        }}
        onPointerEnter={(event) => setIsHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setIsHovered(false)}
        className="relative left-1/2 aspect-[400/420] w-(--photo) -translate-x-1/2 touch-pan-y xl:-ml-[23px]"
      >
        <ul
          className="absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(calc(var(--step) * ${-position}))` }}
        >
          {sideOffsets.map((offset) => {
            const slot = position + offset;
            const { src, alt } = photos[getIndex(slot)];

            return (
              <li
                key={slot}
                // The outer photos repeat ones that are already in the row.
                aria-hidden={Math.abs(offset) > count / 2}
                className="absolute inset-y-0 w-(--photo)"
                style={{ left: `calc(var(--step) * ${slot})` }}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 513px) 400px, 78vw"
                  className="object-cover"
                />
              </li>
            );
          })}
        </ul>
      </motion.div>
      <div className="mt-8 flex justify-center gap-3 lg:mt-[75px]">
        {photos.map(({ src }, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === activeIndex}
            onClick={() => select(index)}
            className="size-[15px] cursor-pointer rounded-full bg-background-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current=true]:bg-primary"
          />
        ))}
      </div>
    </div>
  );
}
