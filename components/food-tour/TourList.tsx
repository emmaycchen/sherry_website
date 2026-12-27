import { TourCard } from "@/components/food-tour/TourCard";
import { foodTours } from "@/lib/foodTours";

export function TourList() {
  return (
    <section id="tour-list" className="bg-background-warm">
      <ul className="mx-auto grid max-w-[1440px] justify-center gap-x-[23px] gap-y-16 px-6 py-16 lg:grid-cols-3 lg:px-[71px] lg:pt-[191px] lg:pb-[135px]">
        {foodTours.map((tour) => (
          <li key={tour.name} className="max-w-[417px]">
            <TourCard tour={tour} />
          </li>
        ))}
      </ul>
    </section>
  );
}
