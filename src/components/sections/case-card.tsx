import Link from "next/link";
import { ProductShot } from "@/components/ui/product-shot";
import type { CaseStudy } from "@/lib/case-studies";

interface CaseCardProps {
  caseStudy: CaseStudy;
  headingLevel?: "h2" | "h3";
  sizes: string;
}

export function CaseCard({
  caseStudy,
  headingLevel: Heading = "h3",
  sizes,
}: CaseCardProps) {
  return (
    <article className="group relative">
      <ProductShot
        src={caseStudy.coverImage}
        alt={`Tela do ${caseStudy.title}`}
        color={caseStudy.color}
        sizes={sizes}
      />
      <Heading className="mt-5 text-xl font-medium tracking-tight text-ink sm:text-2xl">
        <Link
          href={`/cases/${caseStudy.slug}`}
          className="transition-colors group-hover:text-brand-600 after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-600"
        >
          {caseStudy.title}
        </Link>
      </Heading>
      <p className="mt-2 max-w-prose leading-relaxed">
        {caseStudy.shortDescription}
      </p>
    </article>
  );
}
