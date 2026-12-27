import { HotToursCarousel } from "@/components/food-tour/HotToursCarousel";
import type { HotTour } from "@/components/food-tour/HotTourCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tours: HotTour[] = [
  {
    name: "Ximen Urban Indulgence",
    description:
      "Also known as the “Harajuku of Taipei”, Ximen offers Taiwanese street food, comfort classics and trendy treats. The area comes alive especially at night so it’s the perfect place for grazing and people watching.",
    photo: "/img/foodstand.jpg",
    photoAlt: "Vendors at a street food stall selling fried taro and sweet potato balls",
  },
  {
    name: "Flavors of Dadaocheng",
    description:
      "Discover Taipei’s oldest district centered around historic Dihua street as it is the perfect blend of 19th century architecture and a very vibrant food scene.",
    photo: "/img/eat.jpg",
    photoAlt: "Group of guests smiling around a table with drinks and snacks",
  },
  {
    name: "Neon Nights: Ningxia",
    description:
      "Often called the “stomach of Taipei”, Ningxia is a compact, food-focused gem of Taipei’s Datong district.",
    photo: "/img/elise.jpg",
    photoAlt: "Girl making a peace sign behind steamers of dumplings",
  },
];

export function HotTours() {
  return (
    <section id="hot-tours" className="overflow-x-clip bg-background-warm">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:py-[124px]">
        <div className="text-center">
          <SectionHeading>Hot Tours</SectionHeading>
        </div>
        <HotToursCarousel tours={tours} />
      </div>
    </section>
  );
}
