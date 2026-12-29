import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="overflow-x-clip bg-background">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:gap-16 lg:px-[71px] xl:items-start xl:gap-[114px] xl:pt-[110px] xl:pb-[73px]">
        <div className="relative aspect-[545/598] w-full shrink-0 overflow-hidden rounded-[30px] sm:max-w-[545px] lg:w-[42%]">
          <Image
            src="/img/sherry.jpeg"
            alt="Sherry smiling at a restaurant table with a waffle dessert in front of her"
            fill
            sizes="(min-width: 640px) 545px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="max-w-[550px] xl:pt-[94px]">
          <FadeIn direction="right" distance={80}>
            <SectionHeading>Meet Sherry</SectionHeading>
          </FadeIn>
          <div className="mt-6 space-y-7 lg:mt-[51px]">
            <FadeIn direction="right" distance={80} delay={0.15}>
              <p>
                Sherry Chang is a Taipei-based guide and therapist. She believes
                that the way we eat, walk and pay attention to the world can ease
                us too. Her work brings together local food culture, unhurried
                exploration and a gentle, mindful approach to healing.
              </p>
            </FadeIn>
            <FadeIn direction="right" distance={80} delay={0.3}>
              <p>
                Whether you join a tour or sit down for a session, you can expect
                care, curiosity and room to slow down.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}