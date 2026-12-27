import { FoodToursGallery } from "@/components/food-tour/FoodToursGallery";
import { TourDetail } from "@/components/food-tour/TourDetail";
import { SectionHeading } from "@/components/ui/SectionHeading";

const photos = [
  {
    src: "/img/foodtour.jpg",
    alt: "Sherry taking a selfie with four guests around a table of food",
  },
  {
    src: "/img/foodtour_2.jpeg",
    alt: "Two guests sharing a dish with chopsticks",
  },
  {
    src: "/img/foodtour_3.jpg",
    alt: "Guest biting into a deep-fried snack on a stick",
  },
];

const details = [
  {
    title: "Price",
    lines: ["US$80–100 / NT$2,500–3,000 per person, depending on the tour"],
  },
  {
    title: "Child policy",
    lines: ["Children welcome. Under 5 are free"],
  },
  {
    title: "Payment methods",
    lines: ["Cash, PayPal or Wise accepted"],
  },
  {
    title: "Small group tour",
    lines: ["Max. of 8 guests & Min. of 2 guests", "Private tours available"],
  },
  {
    title: "Special dietary",
    lines: [
      "Any specific dietary needs, such as vegetarian/ vegan/ Gluten-free are welcome",
    ],
  },
  {
    title: "Food & Drinks",
    lines: ["6-7 tasting stops, drinks included"],
  },
  {
    title: "Meeting points",
    lines: ["Easy to find for all guests"],
  },
  {
    title: "Itinerary",
    lines: ["Custom itinerary & add-ons available"],
  },
  {
    title: "Transport format",
    lines: ["Walking tour"],
  },
  {
    title: "Duration",
    lines: ["Average 2 to 3 hours, depending on the pace of the group"],
  },
];

export function FoodTours() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[134px] lg:pb-[110px]">
        <div className="lg:text-right xl:pr-[77px]">
          <SectionHeading>Food Tours</SectionHeading>
        </div>
        <div className="mt-8 grid gap-12 lg:mt-[95px] lg:grid-cols-[minmax(0,552fr)_minmax(0,638fr)] xl:gap-x-[108px]">
          <FoodToursGallery photos={photos} />
          <div>
            <h3 className="text-[28px] leading-[1.333]">The Deets</h3>
            <dl className="mt-7 grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:gap-y-[54px]">
              {details.map(({ title, lines }) => (
                <TourDetail key={title} title={title} lines={lines} />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
