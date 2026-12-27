import Link from "next/link";
import { CaseCard } from "@/components/sections/case-card";
import { buttonClassName } from "@/components/ui/button-styles";
import { Section } from "@/components/ui/section";
import { getCaseStudy } from "@/lib/case-studies";
import { featuredCaseSlugs } from "@/lib/data";

export function Cases() {
  const featured = featuredCaseSlugs.flatMap((slug) => getCaseStudy(slug) ?? []);

  return (
    <Section
      id="projetos"
      headingId="projetos-heading"
      title="Sistemas que já desenvolvemos"
      layout="top"
    >
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {featured.map((item) => (
          <CaseCard
            key={item.slug}
            caseStudy={item}
            sizes="(max-width: 768px) 90vw, 500px"
          />
        ))}
      </div>
      <p className="mt-12">
        <Link href="/cases" className={buttonClassName("secondary")}>
          Ver todos os cases
        </Link>
      </p>
    </Section>
  );
}
