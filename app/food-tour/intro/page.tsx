import type { Metadata } from "next";
import { FoodTourIntroHero } from "@/components/food-tour/FoodTourIntroHero";
import { TourList } from "@/components/food-tour/TourList";

export const metadata: Metadata = {
  title: "Food Tours | Sherry Chang",
};

export default function FoodTourIntroPage() {
  return (
    <main className="flex-1">
      <FoodTourIntroHero />
      <TourList />
    </main>
  );
}
