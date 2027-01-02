"use client";

import { useState } from "react";
import { Participants } from "@/components/home/Participants";
import { PreferredDateSelect } from "@/components/home/PreferredDateSelect";
import { FormField } from "@/components/ui/FormField";
import { QuantityInput } from "@/components/ui/QuantityInput";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";
import { dayTours, guestLimits } from "@/lib/contactSchema";

const tourOptions: SelectOption[] = dayTours.map((name) => ({
  value: name,
  label: name,
}));

const limits = guestLimits.dayTour;

export function DayTourFields() {
  const [adults, setAdults] = useState(limits.adults.min);
  const [childCount, setChildCount] = useState(limits.children.min);

  return (
    <>
      <FormField id="tour" label="Which Tour">
        <SelectInput
          id="tour"
          placeholder="Select a tour"
          options={tourOptions}
        />
      </FormField>
      <Participants>
        <QuantityInput
          name="adults"
          label="Adult"
          value={adults}
          onChange={setAdults}
          {...limits.adults}
        />
        <QuantityInput
          name="children"
          label="Child"
          value={childCount}
          onChange={setChildCount}
          {...limits.children}
        />
      </Participants>
      <FormField id="preferred-date" label="Preferred Date (Optional)">
        <PreferredDateSelect id="preferred-date" required={false} />
      </FormField>
    </>
  );
}
