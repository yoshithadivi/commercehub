
import type { ButtonHTMLAttributes } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "white"
  | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-black text-white hover:bg-neutral-800",
  secondary:
    "bg-neutral-100 text-black hover:bg-neutral-200",
  outline:
    "border border-black bg-white text-black hover:bg-black hover:text-white",
  white:
    "border border-white bg-white text-black hover:border-white hover:bg-neutral-100",
  danger:
    "bg-red-700 text-white hover:bg-red-800",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
