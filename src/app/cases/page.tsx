import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { quietLinkClassName } from "@/components/ui/link-styles";
import { caseStudies } from "@/lib/case-studies";
import { buildCasesListJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const pageTitle = "Cases | Sistemas Desenvolvidos pela Nox";
const pageDescription =
  "Sistemas desenvolvidos pela Nox: plataformas SaaS, CRM com IA, RH, marketplace e gestão escolar. Veja o problema, o que foi construído e o que mudou em cada um.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "cases de sucesso",
    "projetos de software",
    "portfólio software house",
    "desenvolvimento de sistemas",
    "cases de tecnologia",
    site.name,
  ],
  alternates: {
    canonical: "/cases",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}/cases`,
    siteName: site.name,
    title: pageTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function CasesPage() {
  return (
    <PageShell>
      <JsonLd data={buildCasesListJsonLd(caseStudies)} />
      <div className="pt-24 pb-16 sm:pt-28 sm:pb-20">
        <Container>
          <Breadcrumb current="Cases" />
          <h1 className="mt-10 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-ink sm:text-5xl">
            Sistemas que a Nox desenvolveu
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Em cada um contamos qual era o problema, o que construímos e o que
            mudou na operação.
          </p>

          <ul className="mt-14 divide-y divide-line border-t border-line">
            {caseStudies.map((caseStudy) => (
              <li
                key={caseStudy.slug}
                className="grid gap-x-12 gap-y-5 py-10 lg:grid-cols-[3fr_2fr] lg:items-center"
              >
                <Image
                  src={caseStudy.coverImage}
                  alt={`Tela do ${caseStudy.title}`}
                  width={1920}
                  height={912}
                  className="w-full rounded border border-line"
                  sizes="(max-width: 1024px) 100vw, 624px"
                />
                <article>
                  <h2 className="text-2xl font-medium text-ink">
                    <Link
                      href={`/cases/${caseStudy.slug}`}
                      className={quietLinkClassName}
                    >
                      {caseStudy.title}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed">
                    {caseStudy.shortDescription}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </div>
      <Contact analyticsPayload={{ source: "cases_list" }} />
    </PageShell>
  );
}
