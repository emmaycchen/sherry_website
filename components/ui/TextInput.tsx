type TextInputProps = {
  id: string;
  type?: "text" | "tel" | "email";
  autoComplete: string;
  placeholder: string;
  required?: boolean;
};

export function TextInput({
  id,
  type = "text",
  autoComplete,
  placeholder,
  required = true,
}: TextInputProps) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      autoComplete={autoComplete}
      placeholder={placeholder}
      required={required}
      className="h-10 w-full rounded-[10px] border border-foreground px-[19px] font-sans text-base placeholder:text-foreground/40 focus-visible:outline-2 focus-visible:outline-primary"
    />
  );
}
