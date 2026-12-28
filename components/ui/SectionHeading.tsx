import type { ReactNode } from "react";

const sizes = {
  sm: "text-2xl leading-[1.333] lg:text-4xl lg:leading-[1.333]",
  md: "text-[32px] leading-[1.333] lg:text-[40px]",
};

type SectionHeadingProps = {
  children: ReactNode;
  size?: keyof typeof sizes;
};

export function SectionHeading({ children, size = "md" }: SectionHeadingProps) {
  return <h2 className={sizes[size]}>{children}</h2>;
}
