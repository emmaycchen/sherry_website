"use client";

import { useSyncExternalStore } from "react";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";
import { getBookableDates, getToday, toDateValue } from "@/lib/taipeiDates";

const weekday = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  weekday: "long",
});
const dayMonthYear = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function getDateOptions(today: number): SelectOption[] {
  return getBookableDates(today).map((date) => ({
    value: toDateValue(date),
    label: `${weekday.format(date)}, ${dayMonthYear.format(date)}`,
  }));
}

const subscribe = () => () => {};

type PreferredDateSelectProps = {
  id: string;
  required?: boolean;
};

export function PreferredDateSelect({
  id,
  required,
}: PreferredDateSelectProps) {
  // The page is prerendered, so the dates are only worked out in the browser.
  const today = useSyncExternalStore(subscribe, getToday, () => null);

  return (
    <SelectInput
      id={id}
      placeholder="Select a date"
      required={required}
      options={today === null ? [] : getDateOptions(today)}
    />
  );
}
