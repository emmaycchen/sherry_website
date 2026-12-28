import type { Metadata } from "next";
import { DayTourHero } from "@/components/day-tour/DayTourHero";
import { EarlyAccess } from "@/components/day-tour/EarlyAccess";
import { MoreAboutTaiwan } from "@/components/day-tour/MoreAboutTaiwan";

export const metadata: Metadata = {
  title: "Day Tour | Sherry Chang",
};

export default function DayTourPage() {
  return (
    <main className="flex-1">
      <DayTourHero />
      <EarlyAccess />
      <MoreAboutTaiwan />
    </main>
  );
}
