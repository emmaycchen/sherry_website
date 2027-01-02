import { PreferredDateSelect } from "@/components/home/PreferredDateSelect";
import { FormField } from "@/components/ui/FormField";
import { SelectInput, type SelectOption } from "@/components/ui/SelectInput";
import { timeSlots } from "@/lib/contactSchema";

const timeOptions: SelectOption[] = Object.entries(timeSlots).map(
  ([value, { name, hours }]) => ({ value, label: `${name} ${hours}` }),
);

export function DateTimeFields() {
  return (
    <div className="grid gap-x-[21px] gap-y-[29px] sm:grid-cols-[minmax(305px,1fr)_minmax(0,1fr)] lg:grid-cols-1 xl:grid-cols-[minmax(305px,1fr)_minmax(0,1fr)]">
      <FormField id="preferred-date" label="Preferred Date">
        <PreferredDateSelect id="preferred-date" />
      </FormField>
      <FormField id="preferred-time" label="Preferred Time">
        <SelectInput
          id="preferred-time"
          placeholder="Select a time"
          options={timeOptions}
        />
      </FormField>
    </div>
  );
}
