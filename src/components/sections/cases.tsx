import Image from "next/image";
import Link from "next/link";
import { quietLinkClassName, textLinkClassName } from "@/components/ui/link-styles";
import { Section } from "@/components/ui/section";
import { getCaseStudy } from "@/lib/case-studies";
import { featuredCaseSlugs, otherProjects } from "@/lib/data";

export function Cases() {
  const featured = featuredCaseSlugs.flatMap((slug) => getCaseStudy(slug) ?? []);

  return (
    <Section
      id="projetos"
      headingId="projetos-heading"
      title="Sistemas que já desenvolvemos"
      layout="top"
      tone="wash"
    >
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
        {featured.map((item) => (
          <article key={item.slug}>
            <Image
              src={item.coverImage}
              alt={`Tela do ${item.title}`}
              width={1920}
              height={912}
              className="w-full rounded border border-line"
              sizes="(max-width: 1024px) 100vw, 528px"
            />
            <h3 className="mt-5 text-xl font-medium text-ink">
              <Link href={`/cases/${item.slug}`} className={quietLinkClassName}>
                {item.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-prose leading-relaxed">
              {item.shortDescription}
            </p>
          </article>
        ))}
      </div>

      <ul className="mt-14 divide-y divide-line border-y border-line">
        {otherProjects.map((project) => (
          <li
            key={project.title}
            className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[1fr_3fr]"
          >
            <h3 className="font-medium text-ink">
              {project.slug ? (
                <Link
                  href={`/cases/${project.slug}`}
                  className={quietLinkClassName}
                >
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h3>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>

      <p className="mt-8">
        <Link href="/cases" className={textLinkClassName}>
          Ver todos os cases
        </Link>
      </p>
    </Section>
  );
}
