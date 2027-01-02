import { FieldGroup } from "@/components/ui/FieldGroup";
import {
  formatPrice,
  getFoodTourTotal,
  unsurePriceNote,
  unsureTour,
} from "@/lib/contactSchema";
import type { FoodTour } from "@/lib/foodTours";

type BookingSummaryProps = {
  // Left out when the visitor is not sure yet, so there is no price.
  tour?: FoodTour;
  adults: number;
  childCount: number;
};

export function BookingSummary({
  tour,
  adults,
  childCount,
}: BookingSummaryProps) {
  return (
    <FieldGroup label="Booking Summary">
      <div
        aria-live="polite"
        className="rounded-[20px] border border-foreground px-6 py-[30px] text-base leading-[21px] shadow-[0_4px_4px] shadow-foreground/50 sm:px-10"
      >
        <p className="font-subtitle text-lg leading-[29px] font-medium text-primary lg:text-2xl lg:leading-[29px]">
          {tour?.name ?? unsureTour.name}
        </p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-4">
            <dt>Under 5 (free):</dt>
            <dd>{childCount}</dd>
            <dt>Age 5 and over:</dt>
            <dd>{tour ? `${adults} x ${formatPrice(tour.price)}` : adults}</dd>
          </dl>
          {tour ? (
            <p className="ml-auto text-xl leading-[27px] font-semibold">
              Total: {formatPrice(getFoodTourTotal(tour, adults))}
            </p>
          ) : (
            <p>{unsurePriceNote}</p>
          )}
        </div>
      </div>
    </FieldGroup>
  );
}
