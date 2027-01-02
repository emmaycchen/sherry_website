import type { Metadata } from "next";
import { TourCardCarousel } from "@/components/food-tour/TourCardCarousel";
import {
  TourContent,
  type TourHighlight,
} from "@/components/food-tour/TourContent";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Ximen Urban Indulgence | Sherry Chang",
};

const highlights: TourHighlight[] = [
  {
    name: "Ay-Chung Flour-Rice Noodles",
    chineseName: "阿宗麵線",
    description:
      "The ultimate rite of passage. Join the energetic crowd standing right on the street to slurp down silky thin noodles swimming in a smoky, bonito-infused gravy topped with chewy, soy-braised pig intestines.",
  },
  {
    name: "Tian Tian Li",
    chineseName: "天天利",
    description:
      "A legendary local diner famed for its comforting Lu Rou Fan (braised pork rice). Get it topped with an oozy, fried running egg.",
  },
  {
    name: "Crispy Large Fried Chicken",
    chineseName: "炸雞排",
    description:
      "Follow the aroma to massive, golden-fried chicken cutlets that are crispy on the outside and remarkably juicy inside.",
  },
  {
    name: "Xing Fu Tang",
    chineseName: "幸福堂",
    description:
      "Wash it all down with their iconic brown sugar boba milk, featuring pearls stir-fried in caramelized brown sugar right before your eyes.",
  },
];

export default function XimenPage() {
  return (
    <main className="flex-1">
      <PageHero
        title="Ximen Urban Indulgence"
        photo="/img/foodstand.jpg"
        photoAlt="Vendors at a street food stall selling fried taro and sweet potato balls"
        photoPosition="object-[50%_33%]"
        arrowHref="#tour-content"
        arrowLabel="Read about this tour"
      />
      <TourContent
        tourSlug="ximen"
        heading="Taipei’s Culinary Heart: Ximen Urban Indulgence"
        intro={[
          `Ximending is famously dubbed the "Harajuku of Taipei," but as the sun sets, this historic, neon-soaked pedestrian district transforms into one of the city's most electric evening food hubs. Melding a high-energy youth culture with decades-old culinary heritage, Ximen Night Market offers a compact, thrilling street-food safari right outside the MRT station.`,
          "Instead of a traditional single-street layout, iconic stalls and mobile carts are woven seamlessly into bustling shopping alleys, making every turn a delicious discovery.",
        ]}
        highlightsIntro="The Ultimate Ximen Checklist:"
        highlights={highlights}
        closing="Ximen is the perfect, vibrant introduction to Taiwan's legendary night market culture."
        photo="/img/food_ximen.jpg"
        photoAlt="Sesame-crusted bun filled with meat and spring onion"
        photoPosition="object-[50%_80%]"
      />
      <TourCardCarousel />
    </main>
  );
}
