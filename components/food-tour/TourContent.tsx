import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FoodTourSlug } from "@/lib/foodTours";
import { getFoodTourBookingHref } from "@/lib/links";

export type TourHighlight = {
  name: string;
  chineseName: string;
  description: string;
};

type TourContentProps = {
  tourSlug: FoodTourSlug;
  heading: string;
  intro: string[];
  highlightsIntro: string;
  highlights: TourHighlight[];
  closing?: string;
  proTip?: string;
  // Full-width text below the main text and the photo.
  more?: { heading: string; paragraphs: string[] };
  photo: string;
  photoAlt: string;
  photoPosition?: string;
};

export function TourContent({
  tourSlug,
  heading,
  intro,
  highlightsIntro,
  highlights,
  closing,
  proTip,
  more,
  photo,
  photoAlt,
  photoPosition = "",
}: TourContentProps) {
  return (
    <section id="tour-content" className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[92px] lg:pb-[100px]">
        <SectionHeading>{heading}</SectionHeading>
        <div className="mt-6 grid gap-x-12 leading-6 lg:mt-11 lg:grid-cols-[minmax(0,1fr)_34%]">
          <div className="max-w-[775px] space-y-6">
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{highlightsIntro}</p>
            <ul className="list-disc space-y-6 pl-[27px]">
              {highlights.map(({ name, chineseName, description }) => (
                <li key={name}>
                  {name} (<span lang="zh-Hant">{chineseName}</span>):{" "}
                  {description}
                </li>
              ))}
            </ul>
            {closing && <p>{closing}</p>}
            {proTip && (
              <p>
                <strong>Pro Tip:</strong> {proTip}
              </p>
            )}
          </div>
          {more && (
            <div className="mt-6 space-y-6 lg:col-span-2 lg:row-start-2">
              <h3 className="font-bold">{more.heading}</h3>
              {more.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}
          <div className="relative mt-10 aspect-[440/526] w-full self-start sm:max-w-[440px] lg:col-start-2 lg:row-start-1 lg:mt-1.5 lg:mb-[55px]">
            <Image
              src={photo}
              alt={photoAlt}
              fill
              sizes="(min-width: 640px) 440px, 100vw"
              className={`object-cover ${photoPosition}`}
            />
          </div>
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href={getFoodTourBookingHref(tourSlug)}>
            Book Now
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
