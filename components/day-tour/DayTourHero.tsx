import Image from "next/image";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";

export function DayTourHero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* The photo from the design is already darkened, so it has no overlay. */}
      <ParallaxBackground>
        <Image
          src="/img/day_tour.jpeg"
          alt="Wooden pavilions with grass-covered roofs among trees"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </ParallaxBackground>
      <div className="mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-end gap-6 px-6 pt-12 pb-16 text-background lg:min-h-[calc(100svh-75px)] lg:items-end lg:gap-[22px] lg:pr-[59px] lg:pb-[99px]">
        <h1 className="text-[40px] leading-[1.2] lg:text-right lg:text-[64px] lg:leading-[1.333]">
          Experience Taiwan Beyond the Guidebook
        </h1>
        <p className="font-subtitle text-lg font-medium lg:w-[759px] lg:text-2xl">
          Flexible private itineraries designed around what you love—from misty
          mountains to bustling night markets.
        </p>
      </div>
    </section>
  );
}