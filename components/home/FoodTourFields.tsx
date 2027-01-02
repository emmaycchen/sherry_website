"use client";

import { useState } from "react";
import { BookingSummary } from "@/components/home/BookingSummary";
import { DateTimeFields } from "@/components/home/DateTimeFields";
import { Participants } from "@/components/home/Participants";
import { FormField } from "@/components/ui/FormField";
import { QuantityInput } from "@/components/ui/QuantityInput";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";
import { findFoodTour, guestLimits, unsureTour } from "@/lib/contactSchema";
import { foodTours } from "@/lib/foodTours";

const tourOptions: SelectOption[] = [...foodTours, unsureTour].map(
  ({ slug, name }) => ({ value: slug, label: name }),
);

const limits = guestLimits.foodTour;

type FoodTourFieldsProps = {
  // Empty when no tour has been chosen yet.
  initialTour: string;
};

export function FoodTourFields({ initialTour }: FoodTourFieldsProps) {
  const [tour, setTour] = useState(initialTour);
  const [adults, setAdults] = useState(limits.adults.min);
  const [childCount, setChildCount] = useState(limits.children.min);

  return (
    <>
      <FormField id="tour" label="Which Tour">
        <SelectInput
          id="tour"
          placeholder="Select a tour"
          options={tourOptions}
          value={tour}
          onChange={setTour}
        />
      </FormField>
      <Participants>
        <QuantityInput
          name="adults"
          label="Age 5 and over"
          value={adults}
          onChange={setAdults}
          {...limits.adults}
        />
        <QuantityInput
          name="children"
          label="Under 5 (free)"
          value={childCount}
          onChange={setChildCount}
          {...limits.children}
        />
      </Participants>
      <DateTimeFields />
      {tour !== "" && (
        <BookingSummary
          tour={findFoodTour(tour)}
          adults={adults}
          childCount={childCount}
        />
      )}
    </>
  );
}
