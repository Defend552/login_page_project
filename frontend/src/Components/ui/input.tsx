import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { Label } from "./label";
import { Eye, EyeOff } from "lucide-react";
import { FormControl, FormField, FormItem } from "./form";
import { useFormContext } from "react-hook-form";

const inputVariants = cva(
  "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "",
        error: "border-red-500 ring-red-500 focus-visible:ring-red-500",
        success: "border-green-500 ring-green-500 focus-visible:ring-green-500",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof inputVariants> {
  error?: boolean;
  label?: string;
  errorMessage?: string | string[];
  name?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type, variant, label, error, errorMessage, id, name, ...props },
  ref,
) {
  const inputId = id || name || "input";

  const [isVisible, setIsVisible] = React.useState(false);

  const isPasswordType = type === "password";
  const computedType = isPasswordType && isVisible ? "text" : type;

  const computedVariant = error ? "error" : variant;
  return (
    <div className="flex flex-col">
      <div className="grid gap-2 relative">
        {label && (
          <Label htmlFor={inputId}>
            <span className="flex">
              {label} {props.required && <Label className="text-red-500 ml-[1px]">*</Label>}
            </span>
          </Label>
        )}
        <input
          type={computedType}
          id={inputId}
          ref={ref}
          data-slot="input"
          className={cn(inputVariants({ variant: computedVariant }), className, isPasswordType && "pr-10")}
          {...props}
        />
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setIsVisible((v) => !v)}
            className="absolute right-3 top-[2.2rem] text-muted-foreground hover:text-foreground"
            tabIndex={-1}
          >
            {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && errorMessage && (
        <>
          {Array.isArray(errorMessage) ? (
            <div className="grid gap-[2px]">
              {errorMessage.map((message, i) => (
                <Label key={i} className="text-xs text-red-500 font-light ml-1 mt-1">
                  {message}
                </Label>
              ))}
            </div>
          ) : (
            <Label className="text-xs text-red-500 font-light ml-1 mt-1">{errorMessage}</Label>
          )}
        </>
      )}
    </div>
  );
});

function InputForm({ name, label, type, errorMessage, required, placeholder, className }: InputProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  if (!name) {
    return;
  }
  const fieldError = errors?.[name]?.message as string | undefined;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormControl>
            <Input
              label={label}
              type={type}
              className={className}
              required={required}
              placeholder={placeholder}
              error={!!fieldError}
              errorMessage={errorMessage}
              {...field}
            />
          </FormControl>
        </FormItem>
      )}
    />
  );
}

export { Input, InputForm, inputVariants };
