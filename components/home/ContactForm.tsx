"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import { DateTimeFields } from "@/components/home/DateTimeFields";
import { DayTourFields } from "@/components/home/DayTourFields";
import { FoodTourFields } from "@/components/home/FoodTourFields";
import { FormField } from "@/components/ui/FormField";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";
import { TextInput } from "@/components/ui/TextInput";
import {
  contactSchema,
  defaultService,
  findFoodTour,
  findService,
  services,
  type ServiceName,
} from "@/lib/contactSchema";
import { sendContact } from "@/lib/sendContact";

const serviceOptions: SelectOption[] = services.map(({ name }) => ({
  value: name,
  label: name,
}));

const confirmationPages: Record<ServiceName, string> = {
  "Day Tour": "/confirmation/tour",
  "Food Tour": "/confirmation/tour",
  Healing: "/confirmation/healing",
  Questions: "/confirmation/questions",
};

export function ContactForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedService = findService(searchParams.get("service"))?.name;
  const requestedTour = findFoodTour(searchParams.get("tour"))?.slug ?? "";

  const [service, setService] = useState<ServiceName>(
    requestedService ?? defaultService,
  );
  const [initialTour, setInitialTour] = useState<string>(requestedTour);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // Next.js keeps this form alive while other pages are open, so a booking
  // link can bring the visitor back to it. Each such visit applies the link's
  // choices again and leaves the contact details as they were.
  const visit = `${router.bfcacheId}?${searchParams}`;
  const [lastVisit, setLastVisit] = useState(visit);
  const [fieldsKey, setFieldsKey] = useState(visit);
  if (visit !== lastVisit) {
    setLastVisit(visit);
    if (requestedService) {
      setService(requestedService);
      setInitialTour(requestedTour);
      setFieldsKey(visit);
      setError("");
    }
  }

  // For the same reason, a sent form is emptied once the visitor leaves.
  const isSent = useRef(false);
  const [formKey, setFormKey] = useState(0);
  useLayoutEffect(
    () => () => {
      if (!isSent.current) return;
      isSent.current = false;
      setService(defaultService);
      setInitialTour("");
      setPending(false);
      setFormKey((key) => key + 1);
    },
    [],
  );

  const handleServiceChange = (value: string) => {
    const next = services.find(({ name }) => name === value);
    if (!next) return;
    setService(next.name);
    setInitialTour("");
    setError("");
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setPending(true);
    setError("");

    try {
      const result = await sendContact(formData);
      if (result.ok) {
        isSent.current = true;
        router.push(confirmationPages[parsed.data.service]);
        return;
      }
      setError(result.message);
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setPending(false);
  };

  const isQuestion = service === "Questions";

  return (
    <form
      key={formKey}
      method="post"
      onSubmit={handleSubmit}
      className="grid grid-cols-[minmax(0,1fr)] content-start gap-[29px]"
    >
      <FormField id="service" label="I want to take">
        <SelectInput
          id="service"
          options={serviceOptions}
          value={service}
          onChange={handleServiceChange}
        />
      </FormField>
      {service === "Food Tour" && (
        <FoodTourFields key={fieldsKey} initialTour={initialTour} />
      )}
      {service === "Day Tour" && <DayTourFields key={fieldsKey} />}
      {service === "Healing" && <DateTimeFields key={fieldsKey} />}
      <FormField id="name" label="Your Name">
        <TextInput id="name" autoComplete="name" placeholder="Johnny Depp" />
      </FormField>
      <FormField id="phone" label="Phone (Optional)">
        <TextInput
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+886 911222334"
          required={false}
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
      <FormField
        id="message"
        label={isQuestion ? "Message" : "Message (Optional)"}
      >
        <textarea
          id="message"
          name="message"
          required={isQuestion}
          className="block h-[120px] w-full resize-y rounded-[10px] border border-foreground px-[19px] py-3 font-sans text-base focus-visible:outline-2 focus-visible:outline-primary"
        />
      </FormField>
      <div>
        <button
          type="submit"
          disabled={pending}
          className="mt-3 h-[33px] w-full cursor-pointer rounded-full bg-accent font-sans text-[15px] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60 lg:text-lg"
        >
          {pending ? "Sending..." : "Submit"}
        </button>
        {error && (
          <p role="alert" className="mt-2 text-center text-red-600">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
