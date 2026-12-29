import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <ParallaxBackground>
        <Image
          src="/img/hero.jpeg"
          alt="People riding a pink wooden boat through a lotus pond at dusk"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-top"
        />
      </ParallaxBackground>
      <div className="absolute inset-0 -z-10 bg-overlay" />
      <div className="mx-auto flex min-h-[760px] max-w-[1440px] flex-col justify-between gap-16 px-6 pt-10 pb-16 text-background lg:min-h-[calc(100svh-75px)] lg:px-[71px] lg:pt-[104px] lg:pb-[157px]">
        <div>
          <h1 className="max-w-[893px] text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
            Taste, Wander, Heal: Mindful Experiences with Sherry
          </h1>
          <p className="mt-3 font-subtitle text-lg font-medium lg:mt-3.5 lg:text-2xl">
            Food tasting and Healing in Taipei, with a day tour on the way
          </p>
        </div>
        <div className="flex flex-wrap gap-x-12 gap-y-4">
          <ButtonLink href="/#services">Explore My Offerings</ButtonLink>
          <ButtonLink href="/#about" variant="outline">
            About Sherry
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}