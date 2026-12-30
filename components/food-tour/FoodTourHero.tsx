import Image from "next/image";
import { TourStats } from "@/components/food-tour/TourStats";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";

export function FoodTourHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <ParallaxBackground>
        <Image
          src="/img/food.jpeg"
          alt="Toasted sandwich with a bowl of chili sauce, pickled jalapeños and grilled corn"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </ParallaxBackground>
      <div className="absolute inset-0 -z-10 bg-overlay" />
      <div className="mx-auto grid min-h-[640px] max-w-[1440px] grid-rows-[minmax(48px,264fr)_auto_minmax(32px,162fr)_auto_minmax(48px,108fr)_auto_minmax(48px,175fr)] justify-items-center px-6 text-background lg:min-h-[calc(100svh-75px)] lg:px-[71px]">
        <h1 className="row-start-2 text-center text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
          Taste The Heart of Taipei
        </h1>
        <div className="row-start-4">
          <ButtonLink href="/food-tour/intro">More Food Tours</ButtonLink>
        </div>
        <div className="row-start-6">
          <TourStats />
        </div>
      </div>
    </section>
  );
}