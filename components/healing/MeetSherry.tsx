import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { healingBookingHref } from "@/lib/links";

export function MeetSherry() {
  return (
    <section className="bg-background-warm">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[130px] lg:pb-[117px] xl:pr-[87px] xl:pl-[105px]">
        <FadeIn direction="left" distance={80}>
          <h2 className="text-2xl leading-[38px] lg:text-[30px] lg:leading-[38px]">
            Meet Sherry
          </h2>
        </FadeIn>
        <div className="mt-6 grid gap-12 lg:mt-[51px] lg:grid-cols-[minmax(0,720px)_minmax(0,408px)] lg:justify-between lg:gap-x-16">
          <div className="space-y-7 leading-7 lg:space-y-[38px] lg:leading-[38px]">
            <FadeIn direction="left" distance={80} delay={0.15}>
              <p>
                I&apos;m a passionate health and wellness practitioner with over
                15 years of experience in nutrition, wellness, mental health and
                yoga. I&apos;m also a certified yoga teacher and I&apos;ve been
                working with the Hakomi Method for 5 years.
              </p>
            </FadeIn>
            <FadeIn direction="left" distance={80} delay={0.15}>
              <p>
                I completed the Hakomi level 2 training last year and am now
                ready to offer my expertise and knowhow to my community. My goal
                is to provide my clients with insights and tools to help them
                navigate their own processes and journeys. I believe in a
                holistic approach so our sessions will be based on the Hakomi
                Method, but it may also include some personalized coaching and
                yoga.
              </p>
            </FadeIn>
            <FadeIn direction="left" distance={80} delay={0.15}>
              <p>
                I want to empower people so they can become more aware of
                themselves and thus are able to cultivate a balanced life. Please
                connect with me and let me help you on this journey towards your
                best self!
              </p>
            </FadeIn>
          </div>
          <div className="relative mx-auto aspect-[408/428] w-full max-w-[408px] self-start rounded-[50px] shadow-[0_4px_5.8px_12px] shadow-foreground/25 lg:mt-4">
            <Image
              src="/img/healing_sherry.jpeg"
              alt="Sherry in a white dress sitting in a boat among lotus leaves at sunset"
              fill
              sizes="(min-width: 456px) 408px, 100vw"
              className="rounded-[50px] object-cover"
            />
          </div>
        </div>
        <div className="mt-16 text-center lg:mt-[79px] xl:pr-[18px]">
          <ButtonLink href={healingBookingHref} size="lg">
            Book an Appointment
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}