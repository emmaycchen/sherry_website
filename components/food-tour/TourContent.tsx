import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

type TourHighlight = {
  name: string;
  chineseName: string;
  description: string;
};

type TourContentProps = {
  heading: string;
  intro: string;
  highlightsIntro: string;
  highlights: TourHighlight[];
  proTip: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
};

export function TourContent({
  heading,
  intro,
  highlightsIntro,
  highlights,
  proTip,
  photo,
  photoAlt,
  photoPosition = "",
}: TourContentProps) {
  return (
    <section id="tour-content" className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[92px] lg:pb-[100px]">
        <SectionHeading>{heading}</SectionHeading>
        <div className="mt-6 flex flex-col gap-10 lg:mt-11 lg:flex-row lg:justify-between lg:gap-12">
          <div className="max-w-[775px] space-y-6 leading-6">
            <p>{intro}</p>
            <p>{highlightsIntro}</p>
            <ul className="list-disc space-y-6 pl-[27px]">
              {highlights.map(({ name, chineseName, description }) => (
                <li key={name}>
                  {name} (<span lang="zh-Hant">{chineseName}</span>):{" "}
                  {description}
                </li>
              ))}
            </ul>
            <p>
              <strong>Pro Tip:</strong> {proTip}
            </p>
          </div>
          <div className="relative aspect-[440/526] w-full shrink-0 self-start sm:max-w-[440px] lg:mt-1.5 lg:w-[34%]">
            <Image
              src={photo}
              alt={photoAlt}
              fill
              sizes="(min-width: 640px) 440px, 100vw"
              className={`object-cover ${photoPosition}`}
            />
          </div>
        </div>
        <div className="mt-12 text-center lg:mt-[103px]">
          <ButtonLink href="/#contact">Book Now</ButtonLink>
        </div>
      </div>
    </section>
  );
}
