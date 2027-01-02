import Image from "next/image";

type QuantityInputProps = {
  name: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

// The padding makes the touch area 44px without moving the 24px icon.
const buttonClass =
  "-m-2.5 flex size-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40";

// A row of the two-column grid in Participants.
export function QuantityInput({
  name,
  label,
  value,
  min,
  max,
  onChange,
}: QuantityInputProps) {
  return (
    <div className="col-span-2 grid grid-cols-subgrid items-center text-base">
      <span>{label}</span>
      <div className="flex items-center">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={buttonClass}
        >
          <Image src="/icon/quantity-minus.svg" alt="" width={21} height={21} />
        </button>
        <output className="w-[62px] text-center text-xl leading-6">
          {value}
        </output>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={buttonClass}
        >
          <Image src="/icon/quantity-plus.svg" alt="" width={23} height={23} />
        </button>
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
