import Image from "next/image";
import Link from "next/link";
import type { FoodTour } from "@/lib/foodTours";

type TourCardProps = {
  tour: FoodTour;
};

const readMoreClass =
  "mt-auto ml-[23px] flex items-center gap-1 self-start font-subtitle leading-[25px] font-semibold text-accent";

const readMore = (
  <>
    Read More
    <Image src="/icon/arrow-right-accent.svg" alt="" width={20} height={20} />
  </>
);

export function TourCard({ tour }: TourCardProps) {
  const { name, description, photo, photoAlt, href } = tour;

  return (
    <div className="flex h-full flex-col">
      <div className="relative aspect-[417/482] overflow-hidden rounded-[30px]">
        <Image
          src={photo}
          alt={photoAlt}
          fill
          sizes="(min-width: 480px) 417px, 100vw"
          className="object-cover"
        />
      </div>
      <h2 className="mt-6 text-center font-subtitle text-2xl leading-[29px] font-semibold lg:mt-[39px]">
        {name}
      </h2>
      <p className="mt-4 mb-6 text-center leading-6 lg:mt-[39px] lg:mb-9">
        {description}
      </p>
      {href ? (
        <Link
          href={href}
          aria-label={`Read more about ${name}`}
          className={`${readMoreClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
        >
          {readMore}
        </Link>
      ) : (
        <p className={readMoreClass}>{readMore}</p>
      )}
    </div>
  );
}
