import Image from "next/image";
import {
  DifferenceItem,
  type DifferenceReason,
} from "@/components/food-tour/DifferenceItem";

const reasons: DifferenceReason[] = [
  {
    title: "Hidden gems, not tourist traps",
    description:
      "We skip the busy night market main drags and take you to the hole-in-the-wall stalls, family kitchens, and neighbourhood favourites that locals actually eat at every day.",
    photo: "/img/food_1.jpg",
    photoAlt: "Hand holding a paper cup of Taiwanese shaved ice",
    photoPosition: "object-[50%_90%]",
  },
  {
    title: "Born-and-raised Taipei guides",
    description:
      "Every guide grew up in Taipei. We know the back stories, the family histories, and the food debates — because this city is our home, not just our job.",
    photo: "/img/food_2.jpg",
    photoAlt: "Sesame-crusted bun filled with meat and spring onion",
    photoPosition: "object-top",
  },
  {
    title: "Language is never a barrier",
    description:
      "We order for you, translate the menus, and chat with the vendors so you get the full story behind every dish — not just the food, but the culture on the plate.",
    photo: "/img/food_3.jpg",
    photoAlt: "Bowl of tapioca pearls, taro balls and tofu pudding in syrup",
  },
  {
    title: "More bites, more variety",
    description:
      "Small group sizes mean we can squeeze into spots bigger tours can't. You'll sample 10+ dishes across different neighbourhoods — from Hakka comfort food to modern Taiwanese fusion.",
    photo: "/img/food_4.jpg",
    photoAlt: "Steamed bun topped with peanut powder and coriander",
  },
];

export function Difference() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[79px] lg:pb-[55px]">
        <p className="font-subtitle text-xl leading-6">WHAT’S THE DIFFERENCE</p>
        <h2 className="mt-3 text-[32px] leading-10">
          Eat like a local, not a tourist
        </h2>
        <p className="mt-2.5 text-base leading-[25px] font-semibold">
          The reasons our guests keep coming back, and bring their friends.
        </p>
        <ul className="mt-12 lg:mt-[124px]">
          {reasons.map((reason) => (
            <DifferenceItem key={reason.title} reason={reason} />
          ))}
        </ul>
        <a
          href="#hot-tours"
          aria-label="Go to Hot Tours"
          className="mx-auto mt-8 block w-fit focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Image
            src="/icon/double-arrow-down.svg"
            alt=""
            width={50}
            height={50}
          />
        </a>
      </div>
    </section>
  );
}
