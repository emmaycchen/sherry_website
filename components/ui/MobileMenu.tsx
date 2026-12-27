"use client";

import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NavLink } from "@/components/ui/NavLink";

type MobileMenuProps = {
  links: { label: string; href: string }[];
  contactHref: string;
};

export function MobileMenu({ links, contactHref }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((open) => !open)}
        className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center text-background focus-visible:outline-2 focus-visible:outline-background"
      >
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d={isOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>
      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full z-10 bg-primary px-6 pt-4 pb-8"
      >
        <ul className="flex flex-col items-start gap-6">
          {links.map(({ label, href }) => (
            <li key={href}>
              <NavLink href={href} onClick={close}>
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <ButtonLink size="sm" href={contactHref} onClick={close}>
              Contact
            </ButtonLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
