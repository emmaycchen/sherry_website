"use client";

import { useSyncExternalStore } from "react";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";

const daysAhead = 90;

const taipeiDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});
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

// Today in Taiwan, where the services take place, as midnight UTC.
function getToday(): number {
  const [month, day, year] = taipeiDate
    .format(new Date())
    .split("/")
    .map(Number);
  return Date.UTC(year, month - 1, day);
}

function getDateOptions(today: number): SelectOption[] {
  return Array.from({ length: daysAhead }, (_, index) => {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() + index + 1);
    return {
      value: date.toISOString().slice(0, 10),
      label: `${weekday.format(date)}, ${dayMonthYear.format(date)}`,
    };
  });
}

const subscribe = () => () => {};

type PreferredDateSelectProps = {
  id: string;
};

export function PreferredDateSelect({ id }: PreferredDateSelectProps) {
  // The page is prerendered, so the dates are only worked out in the browser.
  const today = useSyncExternalStore(subscribe, getToday, () => null);

  return (
    <SelectInput
      id={id}
      placeholder="Select a date"
      options={today === null ? [] : getDateOptions(today)}
    />
  );
}
