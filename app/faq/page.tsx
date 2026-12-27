import type { Metadata } from "next";
import { Faqs } from "@/components/faq/Faqs";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "FAQs | Sherry Chang",
};

export default function FaqPage() {
  return (
    <main className="flex-1">
      <PageHero
        title="Frequently Asked Questions"
        photo="/img/food_faq.jpeg"
        photoAlt="Plate of shredded salad topped with herbs, peanuts and an edible flower"
        photoPosition="object-[50%_30%]"
        arrowHref="#faqs"
        arrowLabel="Go to the questions"
      />
      <Faqs />
    </main>
  );
}
