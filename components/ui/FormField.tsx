import type { ReactNode } from "react";

export const fieldLabelStyles =
  "mb-[5px] block text-base leading-[21px] font-semibold";

type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
};

export function FormField({ id, label, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={fieldLabelStyles}>
        {label}
      </label>
      {children}
    </div>
  );
}
