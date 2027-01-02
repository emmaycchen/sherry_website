const daysAhead = 90;

const taipeiDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Taipei",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

// Today in Taiwan, where the services take place, as midnight UTC.
export function getToday(): number {
  const [month, day, year] = taipeiDate
    .format(new Date())
    .split("/")
    .map(Number);
  return Date.UTC(year, month - 1, day);
}

// The dates a visitor can pick: tomorrow until 90 days from today.
export function getBookableDates(today: number): Date[] {
  return Array.from({ length: daysAhead }, (_, index) => {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() + index + 1);
    return date;
  });
}

// For example 2027-01-20.
export function toDateValue(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function isBookableDate(value: string): boolean {
  return getBookableDates(getToday()).some(
    (date) => toDateValue(date) === value,
  );
}
