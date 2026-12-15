
import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";

export type IconButtonVariant =
  | "default"
  | "ghost"
  | "outline"
  | "danger";

export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
}

const variants: Record<IconButtonVariant, string> = {
  default: "bg-black text-white hover:bg-neutral-800",
  ghost: "bg-transparent text-brand-text hover:bg-neutral-100",
  outline:
    "border border-brand-border bg-white text-brand-text hover:bg-neutral-100",
  danger: "bg-red-50 text-red-600 hover:bg-red-100",
};

const sizes: Record<IconButtonSize, string> = {
  sm: "size-8",
  md: "size-10",
  lg: "size-12",
};

const iconSizes: Record<IconButtonSize, number> = {
  sm: 16,
  md: 18,
  lg: 20,
};

export function IconButton({
  icon: Icon,
  label,
  variant = "ghost",
  size = "md",
  className = "",
  type = "button",
  disabled,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      disabled={disabled}
      className={`
        inline-flex shrink-0 items-center justify-center
        rounded-md transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-brand-black focus-visible:ring-offset-2
        disabled:pointer-events-none disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      <Icon
        size={iconSizes[size]}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </button>
  );
}
