"use client";

import { motion, useReducedMotion, type PanInfo } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

type FoodToursGalleryProps = {
  photos: { src: string; alt: string }[];
};

const slideDuration = 5000;
const minSwipe = 40;

export function FoodToursGallery({ photos }: FoodToursGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  // Choosing a photo stops the automatic change, so it stays on that photo.
  const [isStopped, setIsStopped] = useState(false);
  const reduceMotion = useReducedMotion();
  const isPlaying = !isHovered && !isStopped && !reduceMotion;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(
      () => setActiveIndex((index) => (index + 1) % photos.length),
      slideDuration,
    );
    return () => clearInterval(timer);
  }, [isPlaying, photos.length]);

  const select = (index: number) => {
    setIsStopped(true);
    setActiveIndex((index + photos.length) % photos.length);
  };

  const handlePanEnd = (event: PointerEvent, { offset }: PanInfo) => {
    if (event.pointerType !== "touch" || Math.abs(offset.x) < minSwipe) return;
    select(activeIndex + (offset.x < 0 ? 1 : -1));
  };

  return (
    <div className="w-full sm:max-w-[552px]">
      <motion.ul
        onPanEnd={handlePanEnd}
        onPointerEnter={(event) =>
          setIsHovered(event.pointerType === "mouse")
        }
        onPointerLeave={() => setIsHovered(false)}
        className="relative aspect-[552/690] touch-pan-y overflow-hidden rounded-[30px]"
      >
        {photos.map(({ src, alt }, index) => (
          <li
            key={src}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${index === activeIndex ? "" : "opacity-0"}`}
          >
            <Image
              src={src}
              alt={alt}
              fill
              draggable={false}
              sizes="(min-width: 640px) 552px, 100vw"
              className="object-cover"
            />
          </li>
        ))}
      </motion.ul>
      <div className="mt-6 flex justify-center gap-[17px] lg:mt-10">
        {photos.map(({ src }, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === activeIndex}
            onClick={() => select(index)}
            className="size-[18px] cursor-pointer rounded-full border border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current=true]:border-primary aria-[current=true]:bg-primary"
          />
        ))}
      </div>
    </div>
  );
}
