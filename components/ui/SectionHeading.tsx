import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
};

export function SectionHeading({ children }: SectionHeadingProps) {
  return <h2 className="text-[40px] leading-[1.333]">{children}</h2>;
}
