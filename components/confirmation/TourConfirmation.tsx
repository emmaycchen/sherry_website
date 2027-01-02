import Image from "next/image";
import { ConfirmationTitle } from "@/components/confirmation/ConfirmationTitle";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { contactEmail, contactPhone, whatsappHref } from "@/lib/links";

const contactLinkStyles =
  "flex w-fit items-center gap-3 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background";

type TourConfirmationProps = {
  // Off for questions, which have no date or time to confirm.
  showBookingNotes?: boolean;
};

export function TourConfirmation({
  showBookingNotes = true,
}: TourConfirmationProps) {
  return (
    <section className="relative isolate">
      <Image
        src="/img/confirmation_tour.jpeg"
        alt="Sherry smiling and holding a white lotus flower"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-overlay-dark" />
      <div className="mx-auto flex min-h-[calc(100svh-75px)] max-w-[1440px] flex-col items-center justify-end px-6 pt-24 pb-16 text-background lg:min-h-[1068px] lg:px-[71px] lg:pb-[85px]">
        <ConfirmationTitle />
        <div className="mt-9 max-w-[863px] text-center leading-6">
          {showBookingNotes && (
            <div className="mb-6">
              <p>
                Our team is currently reviewing the schedule to ensure we can
                give you the best experience possible.
              </p>
              <p className="font-semibold">
                Please note: Your booking date and time slot will be further
                confirmed via email. We will reach out to you within 48 hours to
                lock in your spot and share the exact meeting logistics.
              </p>
            </div>
          )}
          <p>
            Got questions in the meantime? Feel free to contact me at
          </p>
        </div>
        <ul className="mt-10 grid gap-[18px] font-sans text-lg lg:mt-[63px]">
          <li>
            <a href={`mailto:${contactEmail}`} className={contactLinkStyles}>
              <Image src="/icon/footer-email.svg" alt="" width={28} height={22} />
              {contactEmail}
            </a>
          </li>
          <li>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${contactPhone}`}
              className={contactLinkStyles}
            >
              <Image
                src="/icon/whatsapp-white.svg"
                alt=""
                width={28}
                height={28}
              />
              {contactPhone}
            </a>
          </li>
        </ul>
        <div className="mt-10 lg:mt-[63px]">
          <ButtonLink href="/">Home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
