import Image from "next/image";
import Link from "next/link";
import type { FoodTour } from "@/lib/foodTours";

type TourCardProps = {
  tour: FoodTour;
};

export function TourCard({ tour }: TourCardProps) {
  const { name, description, photo, photoAlt, href } = tour;

  return (
    <div className="group flex h-full flex-col">
      <div className="relative aspect-[417/482] overflow-hidden rounded-[30px] transition-[translate,box-shadow] duration-300 ease-out group-hover:shadow-xl motion-safe:group-hover:-translate-y-1.5">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          sizes="(min-width: 480px) 417px, 100vw"
          className="object-cover transition-[scale] duration-500 ease-out motion-safe:group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <h2 className="mt-6 text-center font-subtitle text-2xl leading-[29px] font-semibold lg:mt-[39px]">
        {name}
      </h2>
      <p className="mt-4 mb-6 text-center leading-6 lg:mt-[39px] lg:mb-9">
        {description}
      </p>
      <Link
        href={href}
        aria-label={`Read more about ${name}`}
        className="mt-auto ml-[23px] flex items-center gap-1 self-start font-subtitle leading-[25px] font-semibold text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        Read More
        <Image
          src="/icon/arrow-right-accent.svg"
          alt=""
          width={20}
          height={20}
        />
      </Link>
    </div>
  );
}