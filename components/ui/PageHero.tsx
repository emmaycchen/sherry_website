import Image from "next/image";

type PageHeroProps = {
  title: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  arrowHref: string;
  arrowLabel: string;
};

export function PageHero({
  title,
  photo,
  photoAlt,
  photoPosition = "",
  arrowHref,
  arrowLabel,
}: PageHeroProps) {
  return (
    <section className="relative isolate">
      <Image
        src={photo}
        alt={photoAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className={`-z-10 object-cover ${photoPosition}`}
      />
      <div className="absolute inset-0 -z-10 bg-overlay-dark" />
      <div className="mx-auto flex min-h-[640px] max-w-[1440px] flex-col items-center justify-end gap-12 px-6 pt-12 pb-6 text-background lg:min-h-[calc(100svh-75px)] lg:gap-[61px] lg:px-[71px] lg:pb-[50px]">
        <h1 className="text-center text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
          {title}
        </h1>
        <a
          href={arrowHref}
          aria-label={arrowLabel}
          className="focus-visible:outline-2 focus-visible:outline-background"
        >
          <Image
            src="/icon/double-arrow-down-white.svg"
            alt=""
            width={50}
            height={50}
          />
        </a>
      </div>
    </section>
  );
}
