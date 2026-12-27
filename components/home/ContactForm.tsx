"use client";

import Image from "next/image";
import type { SubmitEvent } from "react";
import { FormField } from "@/components/ui/FormField";
import { TextInput } from "@/components/ui/TextInput";

const services = ["Food Tour", "Day Tour", "Healing"];

export function ContactForm() {
  // TODO: Send the message. For now the browser only checks the fields.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-[39px]">
      <FormField id="service" label="What Services">
        <div className="relative">
          <select
            id="service"
            name="service"
            className="h-[45px] w-full cursor-pointer appearance-none rounded-[10px] border border-foreground bg-background px-[22px] font-sans text-base focus-visible:outline-2 focus-visible:outline-primary"
          >
            {services.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
          <Image
            src="/icon/dropdown.svg"
            alt=""
            width={24}
            height={24}
            className="pointer-events-none absolute top-1/2 right-[17px] -translate-y-1/2"
          />
        </div>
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
      <FormField id="message" label="Message (Optional)">
        <textarea
          id="message"
          name="message"
          className="block h-[197px] w-full resize-y rounded-[10px] border border-foreground px-[22px] py-3 font-sans text-base focus-visible:outline-2 focus-visible:outline-primary"
        />
      </FormField>
      <button
        type="submit"
        className="h-[33px] w-full cursor-pointer rounded-full bg-accent font-sans text-[15px] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:text-lg"
      >
        Submit
      </button>
    </form>
  );
}
