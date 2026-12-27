export type ButtonVariant = "primary" | "secondary" | "ghost";

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded text-base font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-field bg-white text-ink hover:border-ink",
  ghost: "text-body hover:text-ink",
};

export type ButtonSize = "sm" | "md";

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2",
  md: "px-5 py-3",
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  className = "",
  size: ButtonSize = "md",
): string {
  return `${buttonBase} ${buttonSizes[size]} ${buttonVariants[variant]} ${className}`;
}
