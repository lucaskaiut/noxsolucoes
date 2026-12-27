import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { CaseCard } from "@/components/sections/case-card";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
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
          <h1 className="mt-10 max-w-3xl text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-balance text-ink sm:text-5xl">
            Sistemas que a Nox desenvolveu
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">
            Em cada um contamos qual era o problema, o que construímos e o que
            mudou na operação.
          </p>

          <ul className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-2">
            {caseStudies.map((caseStudy, index) => (
              <li
                key={caseStudy.slug}
                className={index === 0 ? "md:col-span-2" : undefined}
              >
                <CaseCard
                  caseStudy={caseStudy}
                  headingLevel="h2"
                  sizes={
                    index === 0
                      ? "(max-width: 1152px) 90vw, 960px"
                      : "(max-width: 768px) 90vw, 500px"
                  }
                />
              </li>
            ))}
          </ul>
        </Container>
      </div>
      <Contact analyticsPayload={{ source: "cases_list" }} />
    </PageShell>
  );
}
