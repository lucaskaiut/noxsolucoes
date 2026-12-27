import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { CaseCard } from "@/components/sections/case-card";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { LeadForm } from "@/components/sections/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DetailList } from "@/components/ui/detail-list";
import { WhatsAppIcon } from "@/components/ui/icons";
import { textLinkClassName } from "@/components/ui/link-styles";
import { Section } from "@/components/ui/section";
import { getCaseStudy } from "@/lib/case-studies";
import { technologies } from "@/lib/data";
import { buildServiceLandingJsonLd } from "@/lib/schema";
import { links, site } from "@/lib/site";
import { systemDevelopmentLanding } from "@/lib/system-development-landing";

const content = systemDevelopmentLanding;

const whatsappPayload = JSON.stringify({
  source: "landing_sistemas_sob_medida",
  channel: "whatsapp",
});

export const metadata: Metadata = {
  title: content.metaTitle,
  description: content.metaDescription,
  keywords: [...content.keywords],
  alternates: {
    canonical: content.path,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}${content.path}`,
    siteName: site.name,
    title: content.metaTitle,
    description: content.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: content.metaTitle,
    description: content.metaDescription,
  },
};

const jsonLd = buildServiceLandingJsonLd({
  path: content.path,
  name: content.metaTitle,
  description: content.metaDescription,
  breadcrumbLabel: "Desenvolvimento de Sistemas",
});

export default function SystemDevelopmentPage() {
  const cases = content.caseSlugs.flatMap((slug) => getCaseStudy(slug) ?? []);

  return (
    <PageShell headerVariant="campaign">
      <JsonLd data={jsonLd} />
      <section
        id="inicio"
        aria-labelledby="hero-heading"
        className="pt-28 pb-16 sm:pb-20"
      >
        <Container>
          {/* Formulário no topo: no computador (quase todo o tráfego pago) ele
              fica ao lado do título, sem precisar rolar a página. */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="lg:pt-10">
              <h1
                id="hero-heading"
                className="text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-balance text-ink sm:text-5xl"
              >
                {content.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">
                {content.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="generate_lead"
                  data-analytics-payload={whatsappPayload}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {content.hero.ctaLabel}
                </ButtonLink>
                <ButtonLink
                  href="#contato"
                  variant="secondary"
                  className="lg:hidden"
                >
                  {content.contactForm.linkLabel}
                </ButtonLink>
              </div>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
                {content.hero.note}
              </p>
            </div>

            <div
              id="contato"
              role="region"
              aria-labelledby="contato-heading"
              className="scroll-mt-24"
            >
              <h2 id="contato-heading" className="text-xl font-medium text-ink">
                {content.contactForm.title}
              </h2>
              <p className="mt-1 mb-4 leading-relaxed">
                {content.contactForm.description}
              </p>
              <LeadForm />
            </div>
          </div>
        </Container>
      </section>

      <Section
        headingId="problemas-heading"
        title="Quando vale ter um sistema próprio"
        tone="wash"
        layout="top"
      >
        <DetailList items={content.problems} columns={3} />
      </Section>

      <Section headingId="experiencia-heading" title="Sistemas que já desenvolvemos" layout="top">
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-3">
          {cases.map((item) => (
            <li key={item.slug}>
              <CaseCard
                caseStudy={item}
                sizes="(max-width: 768px) 90vw, 330px"
              />
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/cases" className={textLinkClassName}>
            Ver todos os cases
          </Link>
        </p>
      </Section>

      <Section
        headingId="solucoes-heading"
        title="O que desenvolvemos"
        layout="top"
        description={
          <p>
            Trabalhamos com {new Intl.ListFormat("pt-BR").format(technologies)}.
          </p>
        }
      >
        <DetailList items={content.solutions} columns={3} />
      </Section>

      <Section headingId="processo-heading" title="Como funciona" layout="top">
        <DetailList as="ol" items={content.steps} columns={4} />
      </Section>

      <GoogleReviews />

      <section aria-labelledby="cta-heading" className="py-16 sm:py-20">
        <Container>
          <h2
            id="cta-heading"
            className="max-w-2xl text-3xl font-medium tracking-[-0.03em] text-balance text-ink sm:text-5xl"
          >
            {content.finalCta.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            {content.finalCta.description}
          </p>
          <div className="mt-8 flex flex-col gap-x-6 gap-y-4 sm:flex-row sm:items-center">
            <ButtonLink
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="generate_lead"
              data-analytics-payload={whatsappPayload}
            >
              <WhatsAppIcon className="h-4 w-4" />
              {content.finalCta.buttonLabel}
            </ButtonLink>
            <a href="#contato" className={textLinkClassName}>
              {content.contactForm.linkLabel}
            </a>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
