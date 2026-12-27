import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return <h2 className="text-[32px] leading-[1.333] lg:text-[40px]">{children}</h2>;
}
