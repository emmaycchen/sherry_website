import { FadeIn } from "@/components/ui/FadeIn";
import {
  PhotoCarousel,
  type CarouselPhoto,
} from "@/components/ui/PhotoCarousel";

const photos: CarouselPhoto[] = [
  {
    src: "/img/healing.jpeg",
    alt: "Two monks in orange robes seated by candlelight at dusk",
    caption: "Release Limiting Patterns",
  },
  {
    src: "/img/healing_1.jpeg",
    alt: "Crocheted blue mandala, clay pots and crystals on a round wooden table",
    caption: "Embrace Your Authentic Self",
  },
  {
    src: "/img/healing_2.jpeg",
    alt: "Sun setting over a calm sea",
    caption: "Live with Greater Balance",
  },
];

export function HealingIntro() {
  return (
    <section className="overflow-x-clip bg-background-warm">
      <div className="mx-auto max-w-[1440px] px-6 py-16 leading-7 lg:px-[71px] lg:pt-[129px] lg:pb-[104px]">
        <FadeIn>
          <p>
            Embark on a deeply holistic life coaching journey that integrates the
            mindfulness-based, somatic wisdom of the Hakomi Method with the
            grounding, restorative practice of yoga. This transformative approach
            weaves together personalized life coaching—guiding you toward
            clarity, purpose, and actionable steps—with Hakomi’s gentle
            exploration of core beliefs and emotions, and yoga’s nurturing
            connection to breath, body, and spirit. Together, they form a
            comprehensive path to wholeness, empowering you to release limiting
            patterns, embrace your authentic self, and live with greater balance,
            resilience, and joy. This is coaching for your entire being—mind,
            body, and soul.
          </p>
        </FadeIn>
        {/* The bottom margin includes the captions below the photos. */}
        <div className="mt-12 mb-[101px] lg:mt-[97px] lg:mb-[140px]">
          <PhotoCarousel
            photos={photos}
            initialIndex={1}
            layout="landscape"
            showDots={false}
          />
        </div>
        <FadeIn>
          <h2 className="text-2xl leading-[38px]">What is Hakomi</h2>
        </FadeIn>
        <div className="mt-4 space-y-7 lg:mt-[33px]">
          <FadeIn delay={0.15}>
            <p>
              The Hakomi method is a type of therapy that uses mindfulness and
              focuses on the body to address emotional and psychological issues.
              It is designed to help people heal from attachment wounds and
              developmental trauma by exploring deep-seated memories, beliefs,
              and emotions, often from childhood, that shape how they behave
              today. Therapists use gentle, compassionate techniques to create a
              safe space, encouraging clients to become aware of these
              unconscious patterns and transform them through new experiences.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p>
              It was created in the 1970s by Ron Kurtz, drawing from various
              fields like General Systems Theory, Buddhism, and body-centered
              therapies like Gestalt and Feldenkrais. This mix makes it a
              holistic approach, and it continues to evolve with insights from
              neuroscience and attachment theory.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}