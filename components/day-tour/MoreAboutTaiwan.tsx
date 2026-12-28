import {
  PhotoCarousel,
  type CarouselPhoto,
} from "@/components/ui/PhotoCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const photos: CarouselPhoto[] = [
  {
    src: "/img/tw_4.jpeg",
    alt: "Crowd on a lawn watching an outdoor concert by the sea",
  },
  {
    src: "/img/tw_3.jpeg",
    alt: "Green mountain ridge above a sea of clouds",
  },
  {
    src: "/img/tw_5.jpeg",
    alt: "Woman raising her arm on a red suspension bridge over a river",
  },
  {
    src: "/img/tw.jpeg",
    alt: "Group pounding rice with wooden pestles in a large mortar",
  },
  {
    src: "/img/tw_2.jpeg",
    alt: "Person weaving striped cloth on the floor of a stone-walled room",
  },
];

export function MoreAboutTaiwan() {
  return (
    <section className="overflow-x-clip bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[75px] lg:py-[77px]">
        <SectionHeading size="sm">More About Taiwan</SectionHeading>
        <div className="mt-8 lg:mt-[68px]">
          <PhotoCarousel photos={photos} initialIndex={2} />
        </div>
      </div>
    </section>
  );
}
