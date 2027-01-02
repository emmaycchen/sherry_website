import type { FoodTourSlug } from "@/lib/foodTours";

export const contactEmail = "sherrychang318@gmail.com";
export const contactPhone = "+886 975 724 127";
export const whatsappHref = "https://wa.me/886975724127";

export const serviceLinks = [
  { label: "Food Tour", href: "/food-tour" },
  { label: "Day Tour", href: "/day-tour" },
  { label: "Healing", href: "/healing" },
];

// These open the contact form with the service already chosen.
export const healingBookingHref = "/?service=healing#contact";

export function getFoodTourBookingHref(slug: FoodTourSlug) {
  return `/?service=food-tour&tour=${slug}#contact`;
}
