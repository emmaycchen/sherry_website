import { ServiceAccordion } from "@/components/home/ServiceAccordion";
import type { Service } from "@/components/home/ServiceItem";
import { SectionHeading } from "@/components/ui/SectionHeading";

const services: Service[] = [
  {
    name: "Food Tour",
    href: "/food-tour",
    tagline: "Taste the Stories Behind Local Flavors",
    description:
      "Experience Taiwan’s vibrant food culture like a local—from bustling night markets and historic neighborhood eateries to traditional tea houses. We go beyond simply tasting great dishes to explore the history, craft, and people behind every bite.",
    bestFor:
      "Food lovers, curious travelers, and anyone wanting to navigate local dining with confidence.",
    includes:
      "Guided tastings, cultural context, and curated recommendations tailored to your dietary preferences.",
    image: {
      src: "/img/lucus.jpeg",
      alt: "Smiling guest holding up a piece of fried tofu with chopsticks",
      position: "top",
    },
  },
  {
    name: "Day Tour",
    href: "/day-tour",
    tagline: "Curated Journeys Beyond the Guidebook",
    description:
      "Discover Taiwan through a personalized itinerary designed around your specific interests, pace, and travel style. From scenic coastal drives and mountain trails to cultural heritage sites, every detail is thoughtfully arranged so you can stay present and immersed in the experience.",
    bestFor:
      "Solo travelers, couples, and small private groups seeking flexible, authentic exploration.",
    includes:
      "Custom route planning, local insights, and seamless on-the-ground logistics.",
    image: {
      src: "/img/service-2.jpg",
      alt: "Hillside teahouse hung with red lanterns below a green mountain",
    },
  },
  {
    name: "Healing",
    href: "/healing",
    tagline: "Mindful, Body-Centered Self-Discovery",
    description:
      "Hakomi is a gentle, experiential approach to psychotherapy that integrates mindfulness, somatic awareness, and compassion. In a safe, non-judgmental space, we slow down to notice how your body holds core beliefs and life experiences—helping you uncover patterns, release tension, and foster lasting emotional growth.",
    bestFor:
      "Individuals navigating life transitions, stress, relationship patterns, or seeking deeper self-understanding.",
    includes:
      "1-on-1 somatic mindfulness sessions (available online or in person).",
    image: {
      src: "/img/healing.jpeg",
      alt: "Two monks in orange robes seated by candlelight at dusk",
    },
  },
];

export function Services() {
  return (
    <section id="services" className="rounded-t-[20px] bg-background-warm">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-6 lg:px-[71px] lg:pt-[102px] lg:pb-[54px]">
        <div className="mx-auto max-w-[928px] text-center">
          <SectionHeading>Offerings</SectionHeading>
          <p className="mt-5 leading-6">
            Whether you are looking to explore the hidden corners of Taiwan or
            embark on a deeper journey inward, I offer curated experiences
            tailored to your pace and curiosity.
          </p>
        </div>
        <div className="mt-12 lg:mt-[99px]">
          <ServiceAccordion services={services} />
        </div>
      </div>
    </section>
  );
}
