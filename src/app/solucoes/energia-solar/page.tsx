import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { SolarDemo } from "@/components/sections/solar-demo";
import { WhatsAppAiLeadForm } from "@/components/sections/whatsapp-ai-lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DetailList } from "@/components/ui/detail-list";
import { Eclipse } from "@/components/ui/eclipse";
import { FaqList } from "@/components/ui/faq-list";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { buildServiceLandingJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const PAGE_PATH = "/solucoes/energia-solar";
const META_TITLE = "Atendimento com IA no WhatsApp para Energia Solar";
const META_DESCRIPTION =
  "Agente de IA que responde os contatos do anúncio no WhatsApp, qualifica pela conta de luz, retoma quem parou de responder e marca a visita técnica. Veja a simulação.";

const whatsappHref = `https://wa.me/${site.phoneE164.slice(1)}?text=${encodeURIComponent(
  "Olá! Vi a demonstração para energia solar no site da Nox e quero ver com a minha empresa.",
)}`;
const whatsappPayload = JSON.stringify({ source: "landing_energia_solar", channel: "whatsapp" });

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "atendimento com ia para energia solar",
    "crm para energia solar",
    "whatsapp para empresa de energia solar",
    "qualificação de leads energia solar",
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}${PAGE_PATH}`,
    siteName: site.name,
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [{ url: "/images/og-nox.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: ["/images/og-nox.png"],
  },
};

const TASKS = [
  {
    title: "Responde na hora",
    description:
      "O contato que chega à noite ou no domingo recebe resposta e já começa a contar o que precisa.",
  },
  {
    title: "Pergunta o que o consultor precisa saber",
    description:
      "Cidade, imóvel próprio ou alugado, tipo de telhado, valor da conta de luz e prazo. Tudo fica registrado na ficha do cliente.",
  },
  {
    title: "Retoma quem sumiu",
    description:
      "Se a pessoa para de responder, a conversa é retomada com o que ela já contou. Se ela pedir para parar, o contato é encerrado.",
  },
  {
    title: "Passa para o vendedor",
    description:
      "Quem está pronto para a visita chega à equipe com o resumo da conversa. O vendedor pode assumir a qualquer momento.",
  },
] as const;

const FAQS = [
  {
    question: "A IA passa preço ou promete economia?",
    answer:
      "Ela é configurada para não fazer isso. Quando perguntam, explica que o cálculo depende do telhado e do consumo e oferece a visita do consultor. As respostas são testadas com a sua equipe antes de entrar no ar.",
  },
  {
    question: "O que na demonstração é simulado?",
    answer:
      "A conversa é gravada, e a empresa, o cliente e a conta de luz são fictícios. A leitura da foto da conta e a marcação na agenda são definidas no projeto de cada empresa, conforme a agenda e os sistemas que ela já usa.",
  },
  {
    question: "Preciso trocar de número de WhatsApp?",
    answer:
      "Não necessariamente. Dá para migrar o número atual para a API oficial da Meta ou ativar um número só para o comercial. Indicamos o melhor caminho depois de entender como a empresa atende hoje.",
  },
  {
    question: "E se o cliente quiser falar com uma pessoa?",
    answer:
      "A conversa passa para a sua equipe com o histórico e os dados já coletados, sem repetir perguntas.",
  },
] as const;

const jsonLd = buildServiceLandingJsonLd({
  path: PAGE_PATH,
  name: META_TITLE,
  description: META_DESCRIPTION,
  breadcrumbLabel: "Energia solar",
});

export default function SolarLandingPage() {
  return (
    <PageShell headerVariant="campaign">
      <JsonLd data={jsonLd} />

      <section
        id="inicio"
        aria-labelledby="hero-heading"
        className="relative mx-2 mt-20 mb-2 overflow-hidden rounded-[2rem] bg-night py-14 sm:mx-4 sm:mb-4 sm:rounded-[2.5rem] sm:py-20"
      >
        <Eclipse className="-top-36 -right-44 w-80 text-brand-600 sm:-top-64 sm:-right-64 sm:w-[44rem] lg:-top-52 lg:-right-56 lg:w-[46rem]" />
        <Container className="relative">
          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-balance text-white sm:text-6xl"
          >
            Do anúncio de energia solar à visita marcada, pelo WhatsApp
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Um agente de IA responde cada contato, faz as perguntas do consultor
            e retoma quem parou de responder. Sua equipe entra quando a pessoa
            está pronta para a visita.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#simulacao" variant="light">
              Ver a demonstração
            </ButtonLink>
            <ButtonLink
              href={whatsappHref}
              variant="outline"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="generate_lead"
              data-analytics-payload={whatsappPayload}
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section
        id="demonstracao"
        headingId="demonstracao-heading"
        title="Acompanhe um contato do começo ao fim"
        layout="top"
        description={
          <p>
            De um lado, o celular do cliente. Do outro, o que a sua equipe vê.
            Simulação com dados fictícios.
          </p>
        }
      >
        <SolarDemo />
      </Section>

      <Section headingId="tarefas-heading" title="O que o agente faz" tone="wash">
        <DetailList items={TASKS} />
      </Section>

      <Section headingId="faq-heading" title="Perguntas frequentes">
        <FaqList items={FAQS} />
      </Section>

      <Section
        id="diagnostico"
        headingId="diagnostico-heading"
        title="Veja como ficaria na sua empresa"
        description={
          <p>
            Conte como os contatos chegam hoje. Respondemos pelo WhatsApp com o
            que dá para automatizar e o que continua com a equipe. É gratuito.
          </p>
        }
      >
        <WhatsAppAiLeadForm segment="Energia solar" />
      </Section>
    </PageShell>
  );
}
