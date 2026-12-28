import { HealingStep } from "@/components/healing/HealingStep";

const steps = [
  {
    title: "Book an Appointment",
    description:
      "Select a convenient date and time on the book an appointment section or send an email request directly. Choose between in-person or virtual appointments, depending on your preference.",
  },
  {
    title: "Attend Your Session",
    description:
      "Meet me at the scheduled time, either online or in person, sessions typically last an hour.",
  },
  {
    title: "Follow up & Plan",
    description:
      "After your initial session, we'll come up with a plan for ongoing care. Schedule follow up appointments and/or provide recommendations and resources.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[71px] lg:pt-[132px] lg:pb-[154px]">
        <h2 className="text-[40px] leading-[1.2] lg:text-right lg:text-[64px] lg:leading-[38px]">
          How it works
        </h2>
        <p className="mt-6 text-xl leading-[1.333] lg:mt-[55px] lg:text-4xl lg:leading-[1.333]">
          The process involves three main steps: first, building a safe, trusting
          relationship; second, using mindfulness to discover core material (like
          hidden beliefs and emotions); and third, providing “missing
          experiences” to help rewire neural pathways and create lasting change.
        </p>
        <ol className="mt-12 grid gap-12 lg:mt-[105px] lg:max-w-[1260px] lg:grid-cols-3 lg:gap-x-[59px]">
          {steps.map(({ title, description }, index) => (
            <HealingStep
              key={title}
              number={`0${index + 1}.`}
              title={title}
              description={description}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
