import type { Metadata } from "next";
import { TourCardCarousel } from "@/components/food-tour/TourCardCarousel";
import {
  TourContent,
  type TourHighlight,
} from "@/components/food-tour/TourContent";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Flavors of Dadaocheng | Sherry Chang",
};

const highlights: TourHighlight[] = [
  {
    name: "Cisheng Temple Food Street",
    chineseName: "大稻埕慈聖宮",
    description:
      "The ultimate local experience. Pull up a plastic stool under the massive banyan trees in front of the temple courtyard. Order a bowl of Yejia Meat Congee (葉家肉粥)—a delicately flavored rice broth—and pair it with crispy red-braised pork belly (紅燒肉) or golden-fried oysters.",
  },
  {
    name: "Yongle Market",
    chineseName: "永樂市場",
    description:
      "Head inside this historic textile hub to track down incredibly comforting, old-school savory oil rice (油飯), packed with fragrant shiitake mushrooms and pork, or grab a box of plump, handmade herbal mochi.",
  },
  {
    name: "Lin Ji Sheng Hao",
    chineseName: "林記生號",
    description:
      "Sample deeply soothing bowls of traditional Four Gods Soup (四神湯), a clear, medicinal broth slow-simmered with pork intestines, barley, and traditional herbs.",
  },
];

export default function DadaochengPage() {
  return (
    <main className="flex-1">
      <PageHero
        title="Flavors of Dadaocheng"
        photo="/img/eat.jpg"
        photoAlt="Group of guests smiling around a table with drinks and snacks"
        photoPosition="object-[50%_56%]"
        arrowHref="#tour-content"
        arrowLabel="Read about this tour"
      />
      <TourContent
        tourSlug="dadaocheng"
        heading="Step Back in Time: Old Taipei’s Culinary Soul “Dadaocheng”"
        intro={[
          "If Ximen is Taipei’s neon-drenched future, Dadaocheng is its beautifully preserved heart. Nestled along the Tamsui River, this historic merchant district perfectly fuses century-old heritage with a thriving modern creative scene. Walking down Dihua Street, the air is thick with the nostalgic aromas of roasted tea leaves, Chinese medicinal herbs, and dried seafood. For a food tour, Dadaocheng offers a completely unique experience: the chance to taste authentic, slow-cooked Taiwanese comfort food exactly as it tasted generations ago.",
          "While the historic shophouses now host trendy espresso bars, the area’s legendary culinary anchors remain untouched, drawing local foodies every morning and afternoon.",
        ]}
        highlightsIntro="The Ultimate Dadaocheng Checklist:"
        highlights={highlights}
        more={{
          heading: "Where Century-Old Tea Traditions Meet Modern Cafés",
          paragraphs: [
            "Beyond its savory street food, Dadaocheng is the historic cradle of Taiwan’s global tea trade. In the late 19th century, this bustling port district sent premium oolong and jasmine teas down the Tamsui River to the rest of the world. Today, that rich history is fueling a breathtaking renaissance. Walking down Dihua Street, you’ll find third-generation heritage tea merchants operating right next door to sleek, third-wave espresso bars.",
            "What makes exploring Dadaocheng’s beverage scene so special is the architecture. Many cafes and tea houses are hidden inside beautifully restored minnan shophouses—characterized by narrow storefronts that open up into stunning, sun-drenched central courtyards hidden far from the street.",
          ],
        }}
        photo="/img/stinky-tofu.jpg"
        photoAlt="Plate of stinky tofu with pickled cabbage"
        photoPosition="object-[50%_80%]"
      />
      <TourCardCarousel />
    </main>
  );
}
