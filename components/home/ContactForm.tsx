"use client";

import { useRouter } from "next/navigation";
import type { SubmitEvent } from "react";
import { PreferredDateSelect } from "@/components/home/PreferredDateSelect";
import { FormField } from "@/components/ui/FormField";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";
import { TextInput } from "@/components/ui/TextInput";

const services: SelectOption[] = [
  { value: "Food Tour", label: "Food Tour" },
  { value: "Day Tour", label: "Day Tour" },
  { value: "Healing", label: "Healing" },
];

const timeSlots: SelectOption[] = [
  { value: "morning", label: "Morning 11:00-14:00" },
  { value: "afternoon", label: "Afternoon 14:00-17:00" },
  { value: "evening", label: "Evening 17:00-20:00" },
];

export function ContactForm() {
  const router = useRouter();

  // TODO: Send the message before showing the confirmation page. For now
  // nothing is sent or saved.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const service = new FormData(event.currentTarget).get("service");
    router.push(
      service === "Healing" ? "/confirmation/healing" : "/confirmation/tour",
    );
  };

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="grid content-start gap-[29px]"
    >
      <FormField id="service" label="What Services">
        <SelectInput id="service" options={services} />
      </FormField>
      <FormField id="name" label="Your Name">
        <TextInput id="name" autoComplete="name" placeholder="Johnny Depp" />
      </FormField>
      <FormField id="phone" label="Phone">
        <TextInput
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+886 911222334"
        />
      </FormField>
      <FormField id="email" label="Email">
        <TextInput
          id="email"
          type="email"
          autoComplete="email"
          placeholder="johnny@gmail.com"
        />
      </FormField>
      <div className="grid gap-x-[21px] gap-y-[29px] sm:grid-cols-[minmax(305px,1fr)_minmax(0,1fr)] lg:mt-3 lg:grid-cols-1 xl:grid-cols-[minmax(305px,1fr)_minmax(0,1fr)]">
        <FormField id="preferred-date" label="Preferred Date">
          <PreferredDateSelect id="preferred-date" />
        </FormField>
        <FormField id="preferred-time" label="Preferred Time">
          <SelectInput
            id="preferred-time"
            placeholder="Select a time"
            options={timeSlots}
          />
        </FormField>
      </div>
      <div className="lg:mt-[27px]">
        <FormField id="message" label="Message (Optional)">
          <textarea
            id="message"
            name="message"
            className="block h-[120px] w-full resize-y rounded-[10px] border border-foreground px-[19px] py-3 font-sans text-base focus-visible:outline-2 focus-visible:outline-primary"
          />
        </FormField>
      </div>
      <button
        type="submit"
        className="mt-3 h-[33px] w-full cursor-pointer rounded-full bg-accent font-sans text-[15px] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:mt-[49px] lg:text-lg"
      >
        Submit
      </button>
    </form>
  );
}
