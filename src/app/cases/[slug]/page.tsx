import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AnalyticsEvent } from "@/analytics";
import { TrackEvent } from "@/components/analytics/track-event";
import { PageShell } from "@/components/layout/page-shell";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { buildCaseStudyJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    return {};
  }

  const title = `Case ${caseStudy.title} | ${caseStudy.tagline}`;

  return {
    title,
    description: caseStudy.shortDescription,
    keywords: caseStudy.keywords,
    alternates: {
      canonical: `/cases/${caseStudy.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: `${site.url}/cases/${caseStudy.slug}`,
      siteName: site.name,
      title,
      description: caseStudy.shortDescription,
      publishedTime: caseStudy.publishedAt,
      images: [
        {
          url: caseStudy.coverImage,
          width: 1918,
          height: 912,
          alt: `Tela do sistema ${caseStudy.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: caseStudy.shortDescription,
      images: [caseStudy.coverImage],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  const { gallery = [] } = caseStudy;

  return (
    <PageShell>
      <JsonLd data={buildCaseStudyJsonLd(caseStudy)} />
      <TrackEvent
        event={AnalyticsEvent.VIEW_CASE}
        payload={{ slug: caseStudy.slug, title: caseStudy.title }}
      />
      <section
        aria-labelledby="case-heading"
        className="pt-24 pb-16 sm:pt-28 sm:pb-20"
      >
        <Container>
          <Breadcrumb
            items={[{ label: "Cases", href: "/cases" }]}
            current={caseStudy.title}
          />
          <h1
            id="case-heading"
            className="mt-10 max-w-3xl text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-balance text-ink sm:text-5xl"
          >
            {caseStudy.title}
          </h1>
          <p className="mt-3 max-w-2xl text-xl leading-snug text-ink">
            {caseStudy.tagline}
          </p>
          <div
            className="mt-10 rounded-3xl p-3 sm:rounded-[2.5rem] sm:p-12"
            style={{ backgroundColor: caseStudy.color }}
          >
            <Image
              src={caseStudy.coverImage}
              alt={`Tela do ${caseStudy.title}`}
              width={1918}
              height={912}
              preload
              fetchPriority="high"
              className="w-full rounded-xl shadow-2xl shadow-ink/20 sm:rounded-2xl"
              sizes="(max-width: 1152px) 100vw, 992px"
            />
          </div>
          <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-[2fr_1fr]">
            <p className="max-w-prose text-lg leading-relaxed">
              {caseStudy.description}
            </p>
            <div>
              <h2 className="font-medium text-ink">Tecnologias</h2>
              <p className="mt-1 leading-relaxed">
                {caseStudy.technologies.join(", ")}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section headingId="desafio-heading" title="O problema" tone="wash">
        <p className="max-w-prose text-lg leading-relaxed">
          {caseStudy.challenge}
        </p>
      </Section>

      <Section headingId="solucao-heading" title="O que construímos">
        <p className="max-w-prose text-lg leading-relaxed">
          {caseStudy.solution}
        </p>
      </Section>

      {gallery.length > 0 ? (
        <Section headingId="telas-heading" title="Telas do sistema" layout="top">
          <ul
            className={`grid gap-x-8 gap-y-10 ${gallery.length > 1 ? "sm:grid-cols-2" : ""}`}
          >
            {gallery.map((item) => (
              <li key={item.src}>
                <figure>
                  <Image
                    src={item.src}
                    alt={`${caseStudy.title}: ${item.caption}`}
                    width={1920}
                    height={1200}
                    className="w-full rounded-2xl shadow-xl shadow-ink/10"
                    sizes={
                      gallery.length > 1
                        ? "(max-width: 640px) 100vw, 528px"
                        : "(max-width: 1152px) 100vw, 1088px"
                    }
                  />
                  <figcaption className="mt-3 text-sm text-muted">
                    {item.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section headingId="resultados-heading" title="O que mudou" tone="wash">
        <ul className="grid gap-3 text-lg text-ink">
          {caseStudy.results.map((result) => (
            <li key={result} className="rounded-2xl bg-white px-6 py-5">
              {result}
            </li>
          ))}
        </ul>
      </Section>

      <Contact
        title="Tem um problema parecido?"
        analyticsPayload={{ source: "case", caseSlug: caseStudy.slug }}
      />
    </PageShell>
  );
}
