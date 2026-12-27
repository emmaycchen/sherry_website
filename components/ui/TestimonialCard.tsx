import Image from "next/image";

export type Testimonial = {
  name: string;
  location: string;
  category: "Tour" | "Healing";
  quote: string;
  photo: string;
};

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, location, quote, photo } = testimonial;

  return (
    <figure className="relative flex h-full flex-col gap-6 rounded-[20px] bg-surface p-6 lg:min-h-[259px] lg:pt-[31px] lg:pr-[164px] lg:pb-[63px] lg:pl-[57px]">
      <Image
        src="/icon/quote-right.svg"
        alt=""
        width={34}
        height={34}
        className="lg:absolute lg:top-6 lg:right-[102px]"
      />
      <blockquote className="leading-6">{quote}</blockquote>
      <figcaption className="mt-auto flex items-center justify-end gap-4 text-right font-sans text-base lg:absolute lg:right-[22px] lg:bottom-[25px] lg:items-end lg:gap-[25px]">
        {name}, {location}
        <Image
          src={photo}
          alt={name}
          width={80}
          height={80}
          className="size-20 shrink-0 rounded-full object-cover"
        />
      </figcaption>
    </figure>
  );
}
