import Image from "next/image";
import Link from "next/link";
import type { FoodTour } from "@/lib/foodTours";

export type HotTourPosition = "previous" | "active" | "next";

type HotTourCardProps = {
  tour: FoodTour;
  position: HotTourPosition;
};

const sideClass =
  "invisible opacity-0 lg:visible lg:w-[24.6%] lg:opacity-100";

const positions: Record<HotTourPosition, string> = {
  previous: `${sideClass} lg:ml-0`,
  active: "z-10 lg:ml-[28.6%] lg:w-[42.8%]",
  next: `${sideClass} lg:ml-[75.4%]`,
};

const transitionClass = "duration-700 ease-out motion-reduce:transition-none";

export function HotTourCard({ tour, position }: HotTourCardProps) {
  const { name, photo, photoAlt, href } = tour;
  const isActive = position === "active";

  return (
    <li
      className={`group relative col-start-1 row-start-1 w-full transition-[width,margin,opacity,visibility] ${transitionClass} ${positions[position]}`}
    >
      <div
        className={`relative aspect-[522/577] transition-[aspect-ratio] ${transitionClass} ${isActive ? "" : "lg:aspect-[300/420]"}`}
      >
        {/* Hover effects live on this inner layer so they keep their own speed. */}
        <div className="absolute inset-0 overflow-hidden transition-[translate,box-shadow] duration-300 ease-out group-hover:shadow-xl motion-safe:group-hover:-translate-y-1.5">
          <Image
            src={photo}
            alt={photoAlt}
            fill
            draggable={false}
            sizes="(min-width: 1024px) 522px, 100vw"
            className="object-cover transition-[scale] duration-500 ease-out motion-safe:group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </div>
      <h3
        className={`mt-7 text-center font-subtitle font-semibold ${isActive ? "text-2xl" : "text-xl xl:text-2xl"}`}
      >
        {/* The pseudo-element makes the photo part of the link. */}
        <Link
          href={href}
          draggable={false}
          className="transition-colors after:absolute after:inset-0 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {name}
        </Link>
      </h3>
    </li>
  );
}