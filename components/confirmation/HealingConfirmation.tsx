import Image from "next/image";
import Link from "next/link";
import { ConfirmationTitle } from "@/components/confirmation/ConfirmationTitle";
import { ButtonLink } from "@/components/ui/ButtonLink";

const cancellationPolicy = [
  {
    term: "4 Hour Noice",
    details:
      "Cancellations or rescheduling requests made at least 24 hours before your scheduled appointment incur no charge, and any prepaid fees will be refunded or credited toward a future session.",
  },
  {
    term: "Less Than 24 Hours",
    details:
      "Cancellations or rescheduling requests within 24 hours of the appointment will result in a charge of 50% of the session fee.",
  },
  {
    term: "No Show",
    details:
      "Missing an appointment without prior notice will result in a full session fee charge.",
  },
  {
    term: "Emergencies",
    details:
      "We understand life happens. In cases of emergencies, please contact me as soon as possible and we can work it out.",
  },
];

const subheadingStyles =
  "font-subtitle text-lg leading-[40px] font-medium lg:text-2xl lg:leading-[40px]";

export function HealingConfirmation() {
  return (
    <>
      <div className="relative h-[240px] lg:h-[408px]">
        <Image
          src="/img/confirmation_healing.jpeg"
          alt="Lotus leaves covering a pond under a soft sunset sky"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <section className="bg-background-warm">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[139px] lg:pb-[88px]">
          <ConfirmationTitle />
          <div className="mx-auto mt-10 max-w-[953px] leading-[25px] lg:mt-11">
            <p>
              I will reach out and set up a time, either in person or via zoom
              within 48hrs.
              <br />I would like to offer the first session free of charge, the
              2nd session a donation and sessions after that will be $1800
              NTD/hour.
            </p>
            <h2 className={`mt-3 ${subheadingStyles}`}>Payment Options</h2>
            <p>
              I currently accept bank transfers, LINE Pay, and cash. Full
              payment details will be included in your confirmation email.
            </p>
            <h2 className={`mt-10 lg:mt-[72px] ${subheadingStyles}`}>
              Cancellation Policy
            </h2>
            <dl className="mt-3 grid gap-[27px]">
              {cancellationPolicy.map(({ term, details }) => (
                <div key={term}>
                  <dt className="font-bold">{term}</dt>
                  <dd>{details}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-16 text-right lg:mt-[100px]">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-1 font-sans text-lg transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                More questions? contact me
                <Image
                  src="/icon/chevron-right-accent-warm.svg"
                  alt=""
                  width={30}
                  height={30}
                />
              </Link>
            </div>
          </div>
          <div className="mt-11 text-center">
            <ButtonLink href="/">Home</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
