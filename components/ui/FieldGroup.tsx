import { useId, type ReactNode } from "react";
import { fieldLabelStyles } from "@/components/ui/FormField";

type FieldGroupProps = {
  label: string;
  children: ReactNode;
};

// Looks like FormField, for content that is not a single input.
export function FieldGroup({ label, children }: FieldGroupProps) {
  const labelId = useId();

  return (
    <div role="group" aria-labelledby={labelId}>
      <p id={labelId} className={fieldLabelStyles}>
        {label}
      </p>
      {children}
    </div>
  );
}
