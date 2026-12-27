import type { Metadata } from "next";
import { Difference } from "@/components/food-tour/Difference";
import { FoodTourHero } from "@/components/food-tour/FoodTourHero";
import { FoodTours } from "@/components/food-tour/FoodTours";
import { HotTours } from "@/components/food-tour/HotTours";
import { Testimonials } from "@/components/ui/Testimonials";

export const metadata: Metadata = {
  title: "Food Tour | Sherry Chang",
};

export default function FoodTourPage() {
  return (
    <main className="flex-1">
      <FoodTourHero />
      <Difference />
      <HotTours />
      <FoodTours />
      <Testimonials />
    </main>
  );
}
