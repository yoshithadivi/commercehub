
import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Input({
  id,
  label,
  hint,
  error,
  className = "",
  required,
  disabled,
"aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const message = error || hint;
  const messageId = message ? `${inputId}-message` : undefined;
  const describedBy = [ariaDescribedBy, messageId]
  .filter(Boolean)
  .join(" ") || undefined;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-brand-text"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-600" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <input
        id={inputId}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`
          block w-full rounded-md border bg-white px-4 py-2.5
          text-sm text-brand-text outline-none
          placeholder:text-neutral-400
          transition-colors duration-200
          focus:border-brand-black focus:ring-1 focus:ring-brand-black
          disabled:cursor-not-allowed disabled:bg-neutral-100
          disabled:text-neutral-400
          ${error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
            : "border-brand-border"
          }
          ${className}
        `}
        {...props}
      />

      {message && (
        <p
          id={messageId}
          className={`mt-1.5 text-xs ${
            error ? "text-red-600" : "text-brand-muted"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
