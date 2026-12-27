import type { AnchorHTMLAttributes, ReactNode } from "react";
import {
  buttonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/button-styles";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size,
  children,
  className = "",
  ...rest
}: ButtonLinkProps) {
  return (
    <a href={href} className={buttonClassName(variant, className, size)} {...rest}>
      {children}
    </a>
  );
}
