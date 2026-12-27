import Link from "next/link";
import { HotToursCarousel } from "@/components/food-tour/HotToursCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { foodTours } from "@/lib/foodTours";

// Starts with Ximen, as in the design, with Ningxia on its left.
const [ningxia, ...otherTours] = foodTours;
const hotTours = [...otherTours, ningxia];

export function HotTours() {
  return (
    <section id="hot-tours" className="overflow-x-clip bg-background-warm">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:py-[124px]">
        <div className="text-center">
          <SectionHeading>
            <Link
              href="/food-tour/intro"
              className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Hot Tours
            </Link>
          </SectionHeading>
        </div>
        <HotToursCarousel tours={hotTours} />
      </div>
    </section>
  );
}
