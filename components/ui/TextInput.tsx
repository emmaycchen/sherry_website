type TextInputProps = {
  id: string;
  type?: "text" | "tel" | "email";
  autoComplete: string;
  placeholder: string;
};

export function TextInput({
  id,
  type = "text",
  autoComplete,
  placeholder,
}: TextInputProps) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      autoComplete={autoComplete}
      placeholder={placeholder}
      required
      className="h-[45px] w-full rounded-[10px] border border-foreground px-[22px] font-sans text-base placeholder:text-foreground/40 focus-visible:outline-2 focus-visible:outline-primary"
    />
  );
}
