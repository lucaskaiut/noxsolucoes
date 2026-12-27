import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { WhatsAppAiLeadForm } from "@/components/sections/whatsapp-ai-lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DetailList } from "@/components/ui/detail-list";
import { Eclipse } from "@/components/ui/eclipse";
import { FaqList } from "@/components/ui/faq-list";
import { Section } from "@/components/ui/section";
import { buildServiceLandingJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const PAGE_PATH = "/solucoes/whatsapp-ia";
const META_TITLE = "Atendimento WhatsApp com IA + CRM em até 7 Dias";
const META_DESCRIPTION =
  "Implantamos seu atendimento oficial no WhatsApp com inteligência artificial e Toth CRM em até 7 dias. Responda leads em menos de 1 minuto, 24h por dia, com transcrição de áudio e follow-up automático.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "atendimento whatsapp com ia",
    "crm para whatsapp",
    "api oficial whatsapp business",
    "automação whatsapp empresas",
    "toth crm",
    "follow-up automático whatsapp",
  ],
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}${PAGE_PATH}`,
    siteName: site.name,
    title: META_TITLE,
    description: META_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
  },
};

const DELAY_STATS = [
  {
    value: "25,6%",
    label: "dos leads chegam fora do horário comercial.",
    source: "Levantamento com 257 empresas e 364 mil mensagens (cnpj.biz, 2026)",
  },
  {
    value: "23x",
    label: "mais conversão para quem responde em até 1 minuto, em comparação com o dia seguinte.",
    source: "Estudo com cerca de 18 milhões de conversas no Brasil (OmniChat)",
  },
  {
    value: "20% a 40%",
    label: "das oportunidades se perdem por falta de gestão e de follow-up.",
    source: "Levantamentos de funil comercial em PMEs (DataCrazy / Nexxou, 2026)",
  },
] as const;

const STEPS = [
  {
    label: "Dias 1 e 2",
    title: "Mapeamento",
    description:
      "Levantamos seus serviços, as perguntas que mais aparecem, as regras de qualificação e como a equipe fecha uma venda.",
  },
  {
    label: "Dias 3 a 5",
    title: "Implantação",
    description:
      "Conectamos a API oficial da Meta, configuramos o Toth CRM e treinamos o agente de IA para texto e áudio.",
  },
  {
    label: "Dias 6 e 7",
    title: "Entrada em operação",
    description:
      "Sua equipe passa a receber os leads já qualificados no Kanban, e os orçamentos parados recebem follow-up automático.",
  },
] as const;

const PLANS = [
  {
    name: "Essencial",
    setup: "R$ 1.990",
    setupNote: "ou R$ 1.790 à vista",
    monthly: "R$ 497",
    description: "Para clínicas e empresas de serviços com equipe enxuta.",
    features: [
      "Até 5 atendentes simultâneos no Toth CRM",
      "1 número oficial na API do WhatsApp Business (Meta)",
      "1 agente de IA treinado no seu negócio, com transcrição de áudio",
      "Funil Kanban de atendimento e vendas",
      "2 réguas automáticas de follow-up (D+1 e D+3)",
      "Atendente extra por R$ 69/mês",
    ],
  },
  {
    name: "Crescimento",
    setup: "R$ 3.490",
    setupNote: "com implantação consultiva",
    monthly: "R$ 897",
    description: "Para quem tem vários funis, unidades ou mais volume de atendimento.",
    features: [
      "Até 12 atendentes simultâneos no Toth CRM",
      "Conexão oficial na API do WhatsApp Business (Meta)",
      "Até 3 funis e agentes de IA especializados",
      "Transcrição de áudio e passagem da IA para um atendente",
      "Réguas de follow-up configuradas por etapa",
      "Ajustes mensais inclusos",
    ],
  },
] as const;

const FAQS = [
  {
    question: "Preciso trocar de número de WhatsApp?",
    answer:
      "Não necessariamente. Dá para migrar o número atual da empresa para a API oficial da Meta ou ativar um número só para o comercial. No diagnóstico indicamos o que faz mais sentido.",
  },
  {
    question: "A IA entende áudio enviado pelos clientes?",
    answer:
      "Sim. Os áudios são transcritos automaticamente e o agente responde com base no que foi dito, sem pedir para o cliente digitar.",
  },
  {
    question: "E quando o cliente quer falar com uma pessoa?",
    answer:
      "A conversa passa para a sua equipe dentro do Toth CRM, com o histórico e os dados já coletados. O atendente continua de onde a IA parou, sem repetir perguntas.",
  },
  {
    question: "Existe multa de fidelidade?",
    answer: "Depois dos primeiros 90 dias de operação, não.",
  },
  {
    question: "Quanto custa a API oficial da Meta?",
    answer:
      "As contas da Meta e da IA ficam no nome da sua empresa e a Nox não cobra margem sobre elas. Na tabela vigente da Meta no Brasil, as primeiras 1.000 mensagens de atendimento (serviço) por mês, por número, são gratuitas. O excedente custa R$ 0,035 por mensagem.",
  },
] as const;

const jsonLd = buildServiceLandingJsonLd({
  path: PAGE_PATH,
  name: META_TITLE,
  description: META_DESCRIPTION,
  breadcrumbLabel: "WhatsApp + IA",
});

export default function WhatsAppAiLandingPage() {
  return (
    <PageShell headerVariant="campaign">
      <JsonLd data={jsonLd} />

      <section
        id="inicio"
        aria-labelledby="hero-heading"
        className="relative mx-2 mt-20 mb-2 overflow-hidden rounded-[2rem] bg-night py-16 sm:mx-4 sm:mb-4 sm:rounded-[2.5rem] sm:py-24"
      >
        <Eclipse className="-top-36 -right-44 w-80 text-brand-600 sm:-top-64 sm:-right-64 sm:w-[44rem] lg:-top-52 lg:-right-56 lg:w-[46rem]" />
        <Container className="relative">
          <h1
            id="hero-heading"
            className="max-w-3xl text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-balance text-white sm:text-6xl"
          >
            Responda cada lead no WhatsApp em menos de 1 minuto, 24 horas por dia
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Em até 7 dias, colocamos no ar o atendimento da sua empresa na API
            oficial do WhatsApp, com um agente de IA e o Toth CRM. Nós fazemos
            toda a configuração.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#diagnostico" variant="light">
              Pedir diagnóstico gratuito
            </ButtonLink>
            <ButtonLink href="#planos" variant="outline">
              Ver planos e preços
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section
        headingId="demora-heading"
        title="Quanto custa demorar para responder"
        tone="wash"
      >
        <dl className="space-y-10">
          {DELAY_STATS.map((stat) => (
            <div key={stat.value} className="grid gap-x-8 gap-y-2 sm:grid-cols-[13rem_1fr]">
              <dt className="text-4xl font-medium tracking-[-0.03em] text-brand-600">
                {stat.value}
              </dt>
              <dd>
                <p className="text-lg leading-snug text-ink">{stat.label}</p>
                <p className="mt-1.5 text-sm text-muted">{stat.source}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        headingId="passos-heading"
        title="Como é a implantação"
        layout="top"
        description={
          <p>Configuramos o fluxo, a IA e o CRM junto com você.</p>
        }
      >
        <DetailList as="ol" items={STEPS} columns={3} />
      </Section>

      <Section
        id="planos"
        headingId="planos-heading"
        title="Planos e preços"
        layout="top"
        tone="wash"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {PLANS.map((plan) => (
            <div key={plan.name} className="flex flex-col rounded-3xl bg-white p-7 sm:p-10">
              <h3 className="text-2xl font-medium text-ink">{plan.name}</h3>
              <p className="mt-2 leading-relaxed">{plan.description}</p>
              <p className="mt-6 text-ink">
                <span className="text-5xl font-medium tracking-[-0.03em]">
                  {plan.monthly}
                </span>{" "}
                por mês
              </p>
              <p className="mt-2">
                Implantação: {plan.setup}, {plan.setupNote}
              </p>
              <ul className="mt-6 mb-8 flex-1 list-disc space-y-2 pl-5 marker:text-brand-600">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <ButtonLink href="#diagnostico" className="self-start max-sm:w-full">
                Quero o {plan.name}
              </ButtonLink>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-prose text-sm leading-relaxed">
          Sem multa de fidelidade depois dos primeiros 90 dias. O consumo da API
          da Meta (1.000 mensagens de serviço gratuitas por mês por número,
          excedente a R$ 0,035 por mensagem) e o da API de IA são pagos direto na
          conta da sua empresa, sem acréscimo da Nox.
        </p>
      </Section>

      <Section headingId="faq-heading" title="Perguntas frequentes">
        <FaqList items={FAQS} />
      </Section>

      <Section
        id="diagnostico"
        headingId="diagnostico-heading"
        title="Peça um diagnóstico do seu atendimento"
        description={
          <p>
            É gratuito. Analisamos como sua empresa atende hoje e mostramos como
            ficaria a implantação em até 7 dias.
          </p>
        }
      >
        <WhatsAppAiLeadForm />
      </Section>
    </PageShell>
  );
}
