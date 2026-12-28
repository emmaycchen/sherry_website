type HealingStepProps = {
  number: string;
  title: string;
  description: string;
};

export function HealingStep({ number, title, description }: HealingStepProps) {
  return (
    <li className="border-t border-foreground pt-4 lg:pl-8">
      {/* The list already gives screen readers the number. */}
      <p
        aria-hidden
        className="text-[40px] leading-[1.2] lg:text-[64px] lg:leading-[38px]"
      >
        {number}
      </p>
      <h3 className="mt-2 text-xl leading-[1.333] lg:mt-[34px] lg:text-2xl lg:leading-[38px]">
        {title}
      </h3>
      <p className="mt-3 leading-6 lg:mt-3.5">{description}</p>
    </li>
  );
}
