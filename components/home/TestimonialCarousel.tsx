"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  TestimonialCard,
  type Testimonial,
} from "@/components/home/TestimonialCard";

type TestimonialCarouselProps = {
  testimonials: Testimonial[];
};

const filters = ["All", "Tour", "Healing"] as const;
type Filter = (typeof filters)[number];

const arrowClass =
  "-m-[7px] cursor-pointer p-[7px] focus-visible:outline-2 focus-visible:outline-primary";

export function TestimonialCarousel({
  testimonials,
}: TestimonialCarouselProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);

  const getMatches = (option: Filter) =>
    testimonials.filter(
      ({ category }) => option === "All" || category === option,
    );
  const visible = getMatches(filter);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = (index + visible.length) % visible.length;
    track.scrollTo({ left: slide * track.clientWidth });
  };

  const handleFilter = (option: Filter) => {
    setFilter(option);
    setActiveIndex(0);
    trackRef.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <>
      <div
        role="group"
        aria-label="Filter testimonials"
        className="flex gap-9 font-sans text-base leading-[22px]"
      >
        {filters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === filter}
            disabled={getMatches(option).length === 0}
            onClick={() => handleFilter(option)}
            className="relative cursor-pointer after:absolute after:-inset-x-[5px] after:top-[23px] after:h-[3px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:after:bg-border"
          >
            {option}
          </button>
        ))}
      </div>
      <ul
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="mt-8 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto lg:mt-[51px]"
      >
        {visible.map((testimonial) => (
          <li
            key={testimonial.name}
            className="w-full shrink-0 snap-start snap-always"
          >
            <TestimonialCard testimonial={testimonial} />
          </li>
        ))}
      </ul>
      {visible.length > 1 && (
        <div className="mt-[17px] flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => goTo(activeIndex - 1)}
            className={arrowClass}
          >
            <Image
              src="/icon/carousel-prev.svg"
              alt=""
              width={30}
              height={30}
            />
          </button>
          <div className="flex gap-3">
            {visible.map(({ name }, index) => (
              <button
                key={name}
                type="button"
                aria-label={`Show testimonial from ${name}`}
                aria-current={index === activeIndex}
                onClick={() => goTo(index)}
                className="size-[15px] cursor-pointer rounded-full border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-[current=true]:bg-border"
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => goTo(activeIndex + 1)}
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
      )}
    </>
  );
}
