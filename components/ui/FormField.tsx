import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
};

export function FormField({ id, label, children }: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-[11px] block text-base leading-[21px] font-semibold"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
