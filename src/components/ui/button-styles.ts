export type ButtonVariant = 
  | "primary"
  | "secondary"
  | "ghost"
  | "light"
  | "outline";

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full text-base font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "bg-tint text-brand-700 hover:bg-[#e8d7f4]",
  ghost: "text-body hover:text-ink",
  /** Para usar sobre fundo escuro. */
  light: "bg-white text-brand-700 hover:bg-tint focus-visible:outline-white",
  outline:
    "text-white ring-1 ring-white/50 ring-inset hover:bg-white/10 focus-visible:outline-white",
};

export type ButtonSize = "sm" | "md";

const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5",
  md: "px-6 py-3.5",
};

export function buttonClassName(
  variant: ButtonVariant = "primary",
  className = "",
  size: ButtonSize = "md",
): string {
  return `${buttonBase} ${buttonSizes[size]} ${buttonVariants[variant]} ${className}`;
}
