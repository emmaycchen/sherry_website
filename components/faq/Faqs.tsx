import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaqItem } from "@/components/faq/FaqItem";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contactEmail } from "@/lib/links";

const emailLink = (
  <a
    href={`mailto:${contactEmail}`}
    className="underline transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
  >
    {contactEmail}
  </a>
);

const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "Do I have to pay for the food and drinks?",
    answer:
      "No, all food and drinks are included as part of the tour so you just pay once. Some tours include alcoholic drink and will only be served to those who are over 18.",
  },
  {
    question: "Are all your tours in English?",
    answer:
      "All our tours are currently run in English, although of course our guides speak the local language (and will be happy to teach you a bit of the basics if you wish.)",
  },
  {
    question: "Where does my tour start from?",
    answer:
      "To ensure that guests have the maximum time eating and exploring, we include an easy-to-find meeting point for each tour. The meeting point will be sent to you via email or text message along with the written Chinese to show a taxi driver if you need. If you have any concerns about finding the meeting point, feel free to get in touch. On the day you can also contact your guide via telephone, WhatsApp or email.",
  },
  {
    question: "After sending out the information, do I need to confirm?",
    answer:
      "Your guide’s contact information will be sent to you, but otherwise no re-confirmation is necessary and all you need to do is be at the meeting point at the correct time to begin the tour.",
  },
  {
    question: "Can I change the date of my bookings?",
    answer: (
      <>
        Should you wish to change the date of your tour please email us at{" "}
        {emailLink} and we will be happy to help make these changes for you,
        provided that we can fit you in. Date changes must be outside the
        cancellation period for your particular tour.
      </>
    ),
  },
  {
    question: "What happens if it’s raining?",
    answer: (
      <>
        Under most circumstances tours will continue to be run even if the
        weather isn’t quite as perfect as we’d all like it to be on holiday.
        Most tours feature indoor and undercover dining along the way and your
        guide may change the tour’s itinerary slightly to suit such occasions.
        Please bring an umbrella during rainy season. However, if tours are
        cancelled due to unforeseen circumstances, your guide will contact you.
        If you have any concerns about the weather, you can contact us at{" "}
        {emailLink}.
      </>
    ),
  },
  {
    question: "How do I book and pay for a healing session?",
    answer: (
      <>
        <p>
          Once you inquire, I will reach out within 48 hours to schedule a time
          for your session, either in person or via Zoom.
        </p>
        <p className="font-bold">Pricing</p>
        <ul className="list-disc pl-[27px]">
          <li>
            <strong>1st Session:</strong> Free of charge
          </li>
          <li>
            <strong>2nd Session:</strong> Pay-what-you-can donation
          </li>
          <li>
            <strong>Ongoing Sessions:</strong> NT$1,800 per hour
          </li>
        </ul>
        <p className="mt-6">
          <strong>Payment Options</strong> I currently accept bank transfers,
          LINE Pay, and cash. Full payment details will be included in your
          confirmation email.
        </p>
      </>
    ),
  },
  {
    question: "What is the cancellation policy for healing sessions?",
    answer: (
      <div className="space-y-6">
        <p>
          <strong>24+ Hours’ Notice:</strong> Cancellations or rescheduling
          requests made at least 24 hours before your appointment are free of
          charge. Any prepaid fees will be refunded or credited toward a future
          session.
        </p>
        <p>
          <strong>Less Than 24 Hours’ Notice:</strong> Cancellations or
          rescheduling requests made within 24 hours of your appointment will be
          charged 50% of the session fee.
        </p>
        <p>
          <strong>No-Shows:</strong> Missing an appointment without prior notice
          will result in a charge for the full session fee.
        </p>
        <p>
          <strong>Emergencies:</strong> Life happens. If an emergency comes up,
          please reach out as soon as possible and we can work something out.
        </p>
      </div>
    ),
  },
];

export function Faqs() {
  return (
    <section id="faqs" className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[104px] lg:pb-[161px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,361px)_minmax(0,821px)] lg:justify-between lg:gap-x-16">
          <div>
            <h2 className="text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[1.333]">
              FAQs
            </h2>
            <p className="mt-4 leading-6">
              Hungry for answers? Here’s everything you need to know before we
              eat our way through the neighborhood—from dietary restrictions to
              meeting points and what to bring
            </p>
          </div>
          <div className="border-b border-border lg:mt-[41px]">
            {faqs.map(({ question, answer }, index) => (
              <FaqItem
                key={question}
                question={question}
                defaultOpen={index === 0}
              >
                {answer}
              </FaqItem>
            ))}
          </div>
        </div>
        <div className="mt-16 lg:mt-[100px] lg:pr-[87px] lg:text-right">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2.5 font-sans text-xl transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Something else? contact me
            <Image
              src="/icon/chevron-right-accent.svg"
              alt=""
              width={30}
              height={30}
            />
          </Link>
        </div>
        <div className="mt-11 text-center">
          <ButtonLink href="/">Home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
