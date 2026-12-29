type HealingStepProps = {
  number: string;
  title: string;
  description: string;
};

export function HealingStep({ number, title, description }: HealingStepProps) {
  return (
    <li className="group relative border-t border-foreground pt-4 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-full before:origin-left before:scale-x-0 before:bg-primary before:transition-[scale] before:duration-500 before:ease-out hover:before:scale-x-100 motion-reduce:before:transition-none lg:pl-8">
      <div className="transition-[translate] duration-300 ease-out motion-safe:group-hover:-translate-y-1.5">
        {/* The list already gives screen readers the number. */}
        <p
          aria-hidden
          className="text-[40px] leading-[1.2] transition-colors duration-300 group-hover:text-primary lg:text-[64px] lg:leading-[38px]"
        >
          {number}
        </p>
        <h3 className="mt-2 text-xl leading-[1.333] lg:mt-[34px] lg:text-2xl lg:leading-[38px]">
          {title}
        </h3>
        <p className="mt-3 leading-6 lg:mt-3.5">{description}</p>
      </div>
    </li>
  );
}