import Image from "next/image";

export type SelectOption = {
  value: string;
  label: string;
};

type SelectInputProps = {
  id: string;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  // Pass both to control the choice from outside.
  value?: string;
  onChange?: (value: string) => void;
};

export function SelectInput({
  id,
  options,
  placeholder,
  required = true,
  value: selected,
  onChange,
}: SelectInputProps) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        required={required}
        value={selected}
        defaultValue={
          selected === undefined && placeholder ? "" : undefined
        }
        onChange={onChange && ((event) => onChange(event.target.value))}
        className="h-10 w-full cursor-pointer appearance-none truncate rounded-[10px] border border-foreground bg-background pr-12 pl-[19px] font-sans text-base invalid:text-foreground/40 has-[option[value='']:checked]:text-foreground/40 focus-visible:outline-2 focus-visible:outline-primary"
      >
        {placeholder && (
          <option value="" disabled={required}>
            {placeholder}
          </option>
        )}
        {options.map(({ value, label }) => (
          <option key={value} value={value} className="text-foreground">
            {label}
          </option>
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
  );
}
