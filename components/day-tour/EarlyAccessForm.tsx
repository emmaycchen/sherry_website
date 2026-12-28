"use client";

import type { SubmitEvent } from "react";

export function EarlyAccessForm() {
  // TODO: Save the email. For now the browser only checks the field.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="mt-10 max-w-[1221px] lg:mt-[63px]"
    >
      <label
        htmlFor="early-access-email"
        className="block font-subtitle text-lg leading-[1.2] font-medium lg:text-2xl lg:leading-[29px]"
      >
        GET EARLY ACCESS
      </label>
      <input
        id="early-access-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Your@email.com"
        required
        className="mt-5 block h-[60px] w-full bg-background px-7 placeholder:text-foreground/50 focus-visible:outline-2 focus-visible:outline-primary lg:mt-7"
      />
      <button
        type="submit"
        className="mt-5 h-[52px] w-full cursor-pointer rounded-[10px] border-2 border-accent bg-background-warm font-sans text-[15px] text-accent shadow-[0_4px_4px] shadow-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:mt-7 lg:h-[68px] lg:text-lg"
      >
        Notify me when Day Tours launch
      </button>
    </form>
  );
}
