import type { ReactNode } from "react";
import { FieldGroup } from "@/components/ui/FieldGroup";

type ParticipantsProps = {
  // QuantityInput rows.
  children: ReactNode;
};

export function Participants({ children }: ParticipantsProps) {
  return (
    <FieldGroup label="Participants">
      <div className="mt-[18px] grid w-fit grid-cols-[auto_auto] gap-x-[38px] gap-y-5 pl-[27px]">
        {children}
      </div>
    </FieldGroup>
  );
}
