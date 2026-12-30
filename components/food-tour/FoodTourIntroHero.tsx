import Image from "next/image";
import { TourStats } from "@/components/food-tour/TourStats";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";

export function FoodTourIntroHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <ParallaxBackground>
        <Image
          src="/img/food_tour_intro.jpeg"
          alt="Bowl of glazed meat topped with a fried egg, herbs and sliced radish"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </ParallaxBackground>
      <div className="absolute inset-0 -z-10 bg-overlay-dark" />
      <div className="mx-auto grid min-h-[640px] max-w-[1440px] grid-rows-[minmax(48px,362fr)_auto_minmax(48px,172fr)_auto_minmax(48px,125fr)_auto_minmax(24px,50fr)] justify-items-center px-6 text-background lg:min-h-[calc(100svh-75px)] lg:px-[71px]">
        <h1 className="row-start-2 text-center text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
          Food Tours
        </h1>
        <div className="row-start-4">
          <TourStats />
        </div>
        <a
          href="#tour-list"
          aria-label="Go to the tours"
          className="row-start-6 focus-visible:outline-2 focus-visible:outline-background"
        >
          <Image
            src="/icon/double-arrow-down-white.svg"
            alt=""
            width={50}
            height={50}
          />
        </a>
      </div>
    </section>
  );
}