import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DetailList } from "@/components/ui/detail-list";
import { Eclipse } from "@/components/ui/eclipse";
import { FaqList } from "@/components/ui/faq-list";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { buildServicePageJsonLd } from "@/lib/schema";
import { getServicePage, servicePages } from "@/lib/service-pages";
import { links, site } from "@/lib/site";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: `${site.url}/${page.slug}`,
      siteName: site.name,
      title: page.metaTitle,
      description: page.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    notFound();
  }

  return (
    <PageShell>
      <JsonLd data={buildServicePageJsonLd(page)} />
      <section
        aria-labelledby="service-heading"
        className="relative mx-2 mt-20 overflow-hidden rounded-[2rem] bg-tint pt-8 pb-14 sm:mx-4 sm:rounded-[2.5rem] sm:pt-10 sm:pb-20"
      >
        <Eclipse className="-right-52 -bottom-24 hidden w-[40rem] text-brand-600 lg:block" />
        <Container className="relative">
          <Breadcrumb current={page.navLabel} />
          <h1
            id="service-heading"
            className="mt-10 max-w-2xl text-4xl leading-[1.08] font-medium tracking-[-0.035em] text-balance text-ink sm:text-5xl"
          >
            {page.headline}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed">
            {page.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink href={links.email} variant="light">
              Pedir orçamento
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section
        headingId="entregas-heading"
        title="O que entregamos"
        description={
          <p>
            Costumamos usar{" "}
            {new Intl.ListFormat("pt-BR").format(page.technologies)}.
          </p>
        }
      >
        <ul className="grid gap-3 text-lg text-ink">
          {page.deliverables.map((item) => (
            <li key={item} className="rounded-2xl bg-wash px-6 py-5">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section headingId="abordagem-heading" title="Como a Nox faz" layout="top" tone="wash">
        <DetailList
          items={page.approach}
          columns={page.approach.length === 3 ? 3 : 4}
        />
      </Section>

      <Section headingId="faq-servico-heading" title="Perguntas frequentes">
        <FaqList items={page.faqs} />
      </Section>

      <Contact />
    </PageShell>
  );
}
