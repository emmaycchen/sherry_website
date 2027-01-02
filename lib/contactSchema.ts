import { z } from "zod";
import { foodTours, type FoodTour } from "@/lib/foodTours";
import { isBookableDate } from "@/lib/taipeiDates";

// Shared by the form and the server action, so it must not be "use server".

export const services = [
  { slug: "day-tour", name: "Day Tour" },
  { slug: "food-tour", name: "Food Tour" },
  { slug: "healing", name: "Healing" },
  { slug: "questions", name: "Questions" },
] as const;

export type ServiceName = (typeof services)[number]["name"];

export const defaultService: ServiceName = "Questions";

export const unsureTour = { slug: "not-sure", name: "Not sure yet" } as const;
export const unsurePriceNote =
  "Price to be confirmed once we’ve chosen your tour.";

export const dayTours = [
  "Mountains",
  "Beach",
  "Culture",
  "City",
  "Mixed",
] as const;

export const timeSlots = {
  morning: { name: "Morning", hours: "11:00-14:00" },
  afternoon: { name: "Afternoon", hours: "14:00-17:00" },
  evening: { name: "Evening", hours: "17:00-20:00" },
} as const;

// Food Tour: adults are guests of 5 and over, children are under 5 and free.
export const guestLimits = {
  foodTour: { adults: { min: 2, max: 8 }, children: { min: 0, max: 6 } },
  dayTour: { adults: { min: 1, max: 8 }, children: { min: 0, max: 6 } },
};

export function findService(slug: string | null) {
  return services.find((service) => service.slug === slug);
}

export function findFoodTour(slug: string | null): FoodTour | undefined {
  return foodTours.find((tour) => tour.slug === slug);
}

export function getFoodTourTotal(tour: FoodTour, adults: number): number {
  return tour.price * adults;
}

export function formatPrice(price: number): string {
  return `NT$${price.toLocaleString("en-US")}`;
}

// Names are repeated in the confirmation email, so links are kept out of them.
const linkPattern =
  /:\/\/|www\.|\.[a-z]{2,}\/|[a-z0-9-]\.(com|net|org|info|biz|io|co|me|ly|gg|tw|cn|ru|uk|xyz|top|shop|site|online|store|link|click|club|live|vip|app|dev)(?![a-z])/i;

const contactDetails = {
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Please enter a shorter name.")
    .refine((name) => !linkPattern.test(name) && !/[\r\n]/.test(name), {
      message: "Please enter your name without any links.",
    }),
  phone: z
    .string()
    .trim()
    .max(30, "Please enter a valid phone number.")
    .refine((phone) => phone === "" || phone.length >= 6, {
      message: "Please enter a valid phone number.",
    })
    .default(""),
  email: z.string().trim().email("Please enter a valid email."),
};

const message = z
  .string()
  .trim()
  .max(2000, "Please keep your message under 2,000 characters.");

const date = z
  .string({ message: "Please select a date." })
  .refine(isBookableDate, { message: "Please select a date." });

const time = z.enum(["morning", "afternoon", "evening"], {
  message: "Please select a time.",
});

function guests({ min, max }: { min: number; max: number }) {
  const error = `Please choose between ${min} and ${max} participants.`;
  return z.coerce
    .number({ message: error })
    .int(error)
    .min(min, error)
    .max(max, error);
}

// Fields that do not belong to the chosen service are dropped.
export const contactSchema = z.discriminatedUnion(
  "service",
  [
    z.object({
      service: z.literal("Food Tour"),
      ...contactDetails,
      tour: z
        .string({ message: "Please select a tour." })
        .refine(
          (slug) => slug === unsureTour.slug || findFoodTour(slug) !== undefined,
          { message: "Please select a tour." },
        ),
      adults: guests(guestLimits.foodTour.adults),
      children: guests(guestLimits.foodTour.children),
      "preferred-date": date,
      "preferred-time": time,
      message: message.default(""),
    }),
    z.object({
      service: z.literal("Day Tour"),
      ...contactDetails,
      tour: z.enum(dayTours, { message: "Please select a tour." }),
      adults: guests(guestLimits.dayTour.adults),
      children: guests(guestLimits.dayTour.children),
      "preferred-date": z.literal("").or(date).default(""),
      message: message.default(""),
    }),
    z.object({
      service: z.literal("Healing"),
      ...contactDetails,
      "preferred-date": date,
      "preferred-time": time,
      message: message.default(""),
    }),
    z.object({
      service: z.literal("Questions"),
      ...contactDetails,
      message: message.min(1, "Please enter a message."),
    }),
  ],
  { message: "Please select a service." },
);

export type ContactData = z.infer<typeof contactSchema>;
