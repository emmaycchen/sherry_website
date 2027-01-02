import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { healingBookingHref } from "@/lib/links";

export function HealingHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <ParallaxBackground>
        <Image
          src="/img/healing_hero.jpeg"
          alt="Full moon in a pink and blue sky above a lotus pond"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[50%_25%]"
        />
      </ParallaxBackground>
      <div className="mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-end px-6 pt-12 pb-16 text-background lg:min-h-[calc(100svh-75px)] lg:px-[70px] lg:pb-[97px]">
        <h1 className="max-w-[809px] font-subtitle text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[68px]">
          Welcome to Mindful Healing with Sherry Chang
        </h1>
        <p className="mt-3 font-subtitle text-xl leading-[1.2] lg:mt-0 lg:text-[32px] lg:leading-[38px]">
          From Disconnected to Balanced
        </p>
        <div className="mt-12 text-center lg:mt-[102px]">
          <ButtonLink href={healingBookingHref}>Book an Appointment</ButtonLink>
        </div>
      </div>
    </section>
  );
}