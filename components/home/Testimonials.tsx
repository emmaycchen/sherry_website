import type { Testimonial } from "@/components/home/TestimonialCard";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const testimonials: Testimonial[] = [
  {
    name: "Chris Hubbard",
    location: "New York, USA",
    category: "Tour",
    quote:
      "Sherry's food tours are an absolute blast, and full of surprises. As someone who has lived in Taiwan for over 16 years, I thought I'd seen it all, but Sherry is a pro at uncovering Taipei's hidden gems. Her infectious energy and deep expertise elevate the experience far beyond a typical food tour; it truly feels like a food experience. I loved getting to meet fellow travelers and share in the fun together as a group. Sherry has a real gift for bringing people and flavors together in the best way. If you're visiting Taiwan, her tours are one of Taipei's best-kept secrets and an absolute must.",
    photo: "/img/chris.jpg",
  },
  {
    name: "Kelley Lee",
    location: "Madrid, Spain",
    category: "Tour",
    quote:
      "Sherry was incredibly knowledgeable and passionate, leading us to hidden gems with the most delicious local bites! The portions were generous, the history fascinating and the group vibe so fun! Left stuffed and smiling - highly recommend, a perfect highlight of our trip to Taiwan.",
    photo: "/img/kelley.jpg",
  },
  {
    name: "J.W. Cheng",
    location: "San Francisco, USA",
    category: "Tour",
    quote:
      "Sherry's tour was a uniquely crafted experience that nails all Taiwanese classic must eats from my childhood, as well as the best kept secrets that even Taipei locals don't know. Her knowledge of Taipei goes beyond food, and into the history of the city that makes it a delicious and educational experience for all. If you're thinking about the best food tour in Taipei don't hesitate and come hungry!",
    photo: "/img/cheng.png",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[70px] lg:pb-[66px]">
        <SectionHeading>Testimonials</SectionHeading>
        <div className="mt-6 lg:mt-9 xl:mr-[92px] xl:ml-[89px]">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}
