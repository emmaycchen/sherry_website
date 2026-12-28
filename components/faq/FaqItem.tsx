"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { CollapsiblePanel } from "@/components/ui/CollapsiblePanel";

type FaqItemProps = {
  question: string;
  defaultOpen: boolean;
  children: ReactNode;
};

export function FaqItem({ question, defaultOpen, children }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="border-t border-border">
      <h3 className="text-xl leading-[27px] font-medium">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
          className="flex w-full cursor-pointer items-start justify-between gap-6 pt-[30px] pb-[30px] text-left transition-[padding] duration-500 focus-visible:outline-2 focus-visible:outline-primary aria-expanded:pb-[13px] motion-reduce:transition-none"
        >
          {question}
          <Image
            src={isOpen ? "/icon/faq-close.svg" : "/icon/faq-open.svg"}
            alt=""
            width={25}
            height={25}
            className="mt-px shrink-0"
          />
        </button>
      </h3>
      <CollapsiblePanel id={panelId} isOpen={isOpen}>
        <div className="pb-6 leading-6">{children}</div>
      </CollapsiblePanel>
    </div>
  );
}
