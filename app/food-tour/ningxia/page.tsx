import type { Metadata } from "next";
import { TourCardCarousel } from "@/components/food-tour/TourCardCarousel";
import {
  TourContent,
  type TourHighlight,
} from "@/components/food-tour/TourContent";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Ningxia Night Market | Sherry Chang",
};

const highlights: TourHighlight[] = [
  {
    name: "Fang Chia Chicken Rice",
    chineseName: "方家雞肉飯",
    description:
      "This legendary stall serves incredibly tender shredded chicken over steaming rice, drizzled with a savory, aromatic sweet-soy glaze. It is simple, comforting, and packed with flavor.",
  },
  {
    name: "Yuan Huan Pien Oyster Omelet",
    chineseName: "圓環邊蚵仔煎",
    description:
      "A Taiwanese classic since 1965. Expect fresh, plump oysters pan-fried with eggs and a chewy potato starch batter, all topped with a signature sweet-and-savory red sauce.",
  },
  {
    name: "Liu Yu Zi Taro Balls",
    chineseName: "劉芋仔",
    description:
      "Watch these hand-formed taro pastry balls get deep-fried to a perfect golden crisp. The crowd favorite is stuffed with savory salted egg yolk and pork floss, creating an addictive sweet-and-savory contrast.",
  },
];

export default function NingxiaPage() {
  return (
    <main className="flex-1">
      <PageHero
        title="Ningxia Night Market"
        photo="/img/elise.jpg"
        photoAlt="Girl making a peace sign behind steamers of dumplings"
        photoPosition="object-[50%_33%]"
        arrowHref="#tour-content"
        arrowLabel="Read about this tour"
      />
      <TourContent
        tourSlug="ningxia"
        heading="Taipei’s Culinary Heart: Ningxia Night Market"
        intro={[
          `Nicknamed "Taipei's Stomach," Ningxia Night Market is a dream come true for first-time travelers seeking an authentic taste of Taiwan. Unlike sprawling, chaotic markets, Ningxia packs over 140 stalls into one straight, easy-to-navigate street. It is highly favored by locals for its historic charm and an impressive density of Michelin Bib Gourmand-recognized street food.`,
        ]}
        highlightsIntro="Here are the must-eat highlights you cannot miss:"
        highlights={highlights}
        proTip="Space is tight and lines form fast! Arrive around 5:30 PM on a weekday to beat the heaviest crowds, and remember to bring cash."
        photo="/img/food_ningxia.jpeg"
        photoAlt="Plate of crispy fried chive snacks beside a jar of chili sauce"
        photoPosition="object-[50%_80%]"
      />
      <TourCardCarousel />
    </main>
  );
}
