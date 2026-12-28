import { EarlyAccessForm } from "@/components/day-tour/EarlyAccessForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EarlyAccess() {
  return (
    <section className="bg-background-warm">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[78px] lg:pt-[73px] lg:pb-[131px]">
        <div className="text-primary">
          <SectionHeading size="sm">Something special is on the way.</SectionHeading>
        </div>
        <p className="mt-6 max-w-[1268px] leading-6 lg:mt-9">
          Our new day tour itineraries are currently in the works! Sign up below
          to get notified as soon as we launch and stay in the loop on upcoming
          dates and exclusive early-bird spots.
        </p>
        <EarlyAccessForm />
      </div>
    </section>
  );
}
