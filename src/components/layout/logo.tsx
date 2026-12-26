import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  className?: string;
  priority?: boolean;
  href?: string;
};

export function Logo({
  className = "h-8 w-auto",
  priority = false,
  href = "/",
}: LogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
      aria-label={`${site.name} — voltar ao início`}
    >
      <Image
        src="/images/logo-nox.svg"
        alt={site.name}
        width={506}
        height={150}
        className={className}
        priority={priority}
      />
    </Link>
  );
}
