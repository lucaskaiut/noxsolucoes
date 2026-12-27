import Link from "next/link";
import { quietLinkClassName } from "@/components/ui/link-styles";

interface BreadcrumbProps {
  items?: { label: string; href: string }[];
  current: string;
}

export function Breadcrumb({ items = [], current }: BreadcrumbProps) {
  return (
    <nav aria-label="Trilha de navegação" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {[{ label: "Início", href: "/" }, ...items].map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <Link href={item.href} className={quietLinkClassName}>
              {item.label}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
