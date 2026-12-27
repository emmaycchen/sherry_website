import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

const stats = [
  { value: "250+", label: "Visitors" },
  { value: "100+", label: "Food Vendors" },
  { value: "50+", label: "Tours" },
];

export function FoodTourHero() {
  return (
    <section className="relative isolate">
      <Image
        src="/img/food.jpeg"
        alt="Toasted sandwich with a bowl of chili sauce, pickled jalapeños and grilled corn"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-overlay" />
      <div className="mx-auto grid min-h-[640px] max-w-[1440px] grid-rows-[minmax(48px,264fr)_auto_minmax(32px,162fr)_auto_minmax(48px,108fr)_auto_minmax(48px,175fr)] justify-items-center px-6 text-background lg:min-h-[calc(100svh-75px)] lg:px-[71px]">
        <h1 className="row-start-2 text-center text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
          Taste The Heart of Taipei
        </h1>
        <div className="row-start-4">
          <ButtonLink href="#hot-tours">More Food Tours</ButtonLink>
        </div>
        <ul className="row-start-6 flex gap-2 font-bold sm:gap-3">
          {stats.map(({ value, label }) => (
            <li
              key={label}
              className="flex h-[66px] flex-col justify-center border-l-[3px] border-background/40 pl-1.5 whitespace-nowrap sm:h-[90px] sm:border-l-[5px] sm:pl-2"
            >
              <p className="text-2xl leading-[1.333] sm:text-[30px]">{value}</p>
              <p className="text-base leading-[1.333] sm:text-2xl sm:leading-[1.333]">
                {label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
