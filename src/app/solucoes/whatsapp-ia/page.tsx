import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppAiLeadForm } from "@/components/sections/whatsapp-ai-lead-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { buildServiceLandingJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const PAGE_PATH = "/solucoes/whatsapp-ia";
const META_TITLE = "Atendimento WhatsApp com IA + CRM Pronto em 7 Dias | Nox Tecnologias";
const META_DESCRIPTION =
  "Implantamos seu atendimento oficial no WhatsApp com Inteligência Artificial e Toth CRM em até 7 dias. Responda leads em menos de 1 minuto, 24h por dia, com transcrição de áudio e follow-up automático.";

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
    label: "dos leads chegam fora do horário comercial",
    source: "Levantamento com 257 empresas e 364 mil mensagens (cnpj.biz, 2026)",
  },
  {
    value: "23x",
    label: "mais conversão respondendo em até 1 minuto vs. no dia seguinte",
    source: "Estudo com ~18 milhões de conversas no Brasil (OmniChat)",
  },
  {
    value: "20% a 40%",
    label: "das oportunidades se perdem por falta de gestão e follow-up",
    source: "Levantamentos de funil comercial em PMEs (DataCrazy / Nexxou, 2026)",
  },
] as const;

const STEPS = [
  {
    step: "Dia 1–2",
    title: "Mapeamento",
    description:
      "Entendemos seus serviços, perguntas frequentes, regras de qualificação e como sua equipe conduz o fechamento.",
  },
  {
    step: "Dia 3–5",
    title: "Implantação oficial",
    description:
      "Conectamos a API oficial da Meta, configuramos o Toth CRM e treinamos seu agente de IA para texto e áudio.",
  },
  {
    step: "Dia 6–7",
    title: "Go-live + Follow-up",
    description:
      "Sua equipe assume só os leads qualificados no Kanban, com régua automática de recuperação de orçamentos parados.",
  },
] as const;

const PLANS = [
  {
    name: "Essencial",
    badge: "Ideal para começar",
    setup: "R$ 1.990",
    setupNote: "ou R$ 1.790 à vista na implantação",
    monthly: "R$ 497",
    description: "Operação completa para clínicas e empresas de serviços com equipe enxuta.",
    features: [
      "Até 5 atendentes simultâneos no Toth CRM",
      "1 número oficial na API do WhatsApp Business (Meta)",
      "1 agente de IA treinado no seu negócio + transcrição de áudio",
      "Funil Kanban de atendimento e vendas",
      "2 réguas automáticas de follow-up (D+1 e D+3)",
      "Atendente extra por R$ 69/mês",
    ],
    highlighted: false,
  },
  {
    name: "Crescimento",
    badge: "Mais completo",
    setup: "R$ 3.490",
    setupNote: "implantação consultiva completa",
    monthly: "R$ 897",
    description: "Para operações com múltiplos funis, unidades ou maior volume de atendimento.",
    features: [
      "Até 12 atendentes simultâneos no Toth CRM",
      "Conexão oficial na API do WhatsApp Business (Meta)",
      "Até 3 funis e agentes de IA especializados",
      "Transcrição de áudio + passagem limpa IA → humano",
      "Réguas de follow-up configuradas por etapa",
      "Ajustes mensais contínuos inclusos",
    ],
    highlighted: true,
  },
] as const;

const FAQS = [
  {
    question: "Preciso trocar de número de WhatsApp?",
    answer:
      "Não necessariamente. Você pode migrar o número atual da empresa para a API oficial da Meta ou ativar um número dedicado para o atendimento comercial. Nós orientamos o melhor caminho no diagnóstico.",
  },
  {
    question: "A IA entende áudio enviado pelos clientes?",
    answer:
      "Sim. Os áudios recebidos no WhatsApp são transcritos automaticamente e o agente de IA responde considerando o conteúdo completo da mensagem, sem pedir para o cliente digitar.",
  },
  {
    question: "E quando o cliente quer falar com um humano?",
    answer:
      "A passagem da IA para a sua equipe acontece de forma limpa dentro do Toth CRM, preservando todo o histórico da conversa e os dados já qualificados para o atendente continuar sem repetir perguntas.",
  },
  {
    question: "Existe multa de fidelidade?",
    answer:
      "Após os primeiros 90 dias de operação, não há multa de fidelidade. Você permanece porque o atendimento está gerando resultado.",
  },
  {
    question: "Quanto custa a API oficial da Meta?",
    answer:
      "A conta da Meta e da IA ficam diretamente no nome da sua empresa, sem margem oculta da Nox. Na tabela vigente da Meta no Brasil, as primeiras 1.000 mensagens de atendimento (serviço) por mês por número são gratuitas; o excedente custa R$ 0,035 por mensagem.",
  },
] as const;

export default function WhatsAppAiLandingPage() {
  const jsonLd = buildServiceLandingJsonLd({
    path: PAGE_PATH,
    name: META_TITLE,
    description: META_DESCRIPTION,
    breadcrumbLabel: "WhatsApp + IA",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <Header variant="campaign" />

      <main id="conteudo" className="flex-1">
        {/* Seção 1 — Hero */}
        <section
          id="inicio"
          aria-labelledby="hero-heading"
          className="pt-32 pb-16 sm:pt-36 sm:pb-20"
        >
          <Container>
            <div className="mx-auto max-w-4xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-700 shadow-sm shadow-slate-900/5">
                API oficial do WhatsApp + Toth CRM · Pronto em até 7 dias
              </p>
              <h1
                id="hero-heading"
                className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
              >
                Responda cada lead no WhatsApp em menos de 1 minuto — 24 horas por dia.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                Implantamos seu atendimento oficial no WhatsApp com Inteligência Artificial e CRM
                completo (Toth) em até 7 dias. Sem equipe técnica, sem ferramenta complicada.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <ButtonLink href="#diagnostico" variant="primary">
                  Quero um diagnóstico gratuito do meu WhatsApp
                  <ArrowRightIcon className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="#planos" variant="secondary">
                  Ver planos transparentes
                </ButtonLink>
              </div>
            </div>
          </Container>
        </section>

        {/* Seção 2 — A conta da demora */}
        <section aria-labelledby="demora-heading" className="py-16 sm:py-20">
          <Container>
            <SectionHeading
              id="demora-heading"
              eyebrow="A conta da demora"
              title="Cada minuto sem resposta custa vendas reais"
              description="Dados públicos verificados sobre atendimento comercial pelo WhatsApp no Brasil."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {DELAY_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="rounded-2xl bg-white p-7 shadow-sm shadow-slate-900/5"
                >
                  <p className="text-4xl font-bold tracking-tight text-brand-600">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-base font-semibold text-slate-900">{stat.label}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{stat.source}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Seção 3 — Como funciona em 3 passos */}
        <section aria-labelledby="passos-heading" className="py-16 sm:py-20">
          <Container>
            <SectionHeading
              id="passos-heading"
              eyebrow="Como funciona"
              title="Implantação pronta para operar em 3 passos"
              description="Diferente de ferramentas faça-você-mesmo, nós configuramos o fluxo, a IA e o CRM junto com você."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {STEPS.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-7 shadow-sm shadow-slate-900/5"
                >
                  <span className="inline-flex items-center rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                    Passo {index + 1} · {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Seção 4 — Planos transparentes */}
        <section id="planos" aria-labelledby="planos-heading" className="py-16 sm:py-20">
          <Container>
            <SectionHeading
              id="planos-heading"
              eyebrow="Planos transparentes"
              title="Investimento claro, sem surpresas"
              description="Serviço produtizado sobre o Toth CRM. Sem multa de fidelidade após os primeiros 90 dias."
            />
            <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col rounded-2xl bg-white p-8 shadow-sm ${
                    plan.highlighted
                      ? "ring-2 ring-brand-600 shadow-brand-600/10"
                      : "shadow-slate-900/5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-900">Plano {plan.name}</h3>
                    <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">
                      {plan.badge}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {plan.description}
                  </p>
                  <div className="mt-6 border-y border-slate-100 py-5">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      Implantação única
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{plan.setup}</p>
                    <p className="text-xs text-slate-500">{plan.setupNote}</p>
                    <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-500">
                      Mensalidade
                    </p>
                    <p className="mt-1 text-3xl font-bold text-brand-600">
                      {plan.monthly}
                      <span className="text-sm font-normal text-slate-500">/mês</span>
                    </p>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ButtonLink
                      href="#diagnostico"
                      variant={plan.highlighted ? "primary" : "secondary"}
                      className="w-full"
                    >
                      Solicitar diagnóstico para o {plan.name}
                    </ButtonLink>
                  </div>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
              Transparência total: o consumo da API oficial da Meta (1.000 mensagens de serviço
              gratuitas por mês por número; excedente R$ 0,035/msg) e da API de IA é pago
              diretamente na conta da sua empresa, sem sobrepreço da Nox.
            </p>
          </Container>
        </section>

        {/* Seção 5 — FAQ */}
        <section aria-labelledby="faq-heading" className="py-16 sm:py-20">
          <Container>
            <SectionHeading
              id="faq-heading"
              eyebrow="Dúvidas frequentes"
              title="Perguntas comuns antes de começar"
            />
            <div className="mx-auto mt-10 max-w-3xl space-y-3">
              {FAQS.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl bg-white shadow-sm shadow-slate-900/5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-base font-semibold text-slate-900">
                    <span>{item.question}</span>
                    <ChevronDownIcon className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        {/* Seção 6 — Formulário de captação */}
        <section id="diagnostico" aria-labelledby="diagnostico-heading" className="py-16 sm:py-24">
          <Container>
            <div className="mx-auto max-w-3xl">
              <SectionHeading
                id="diagnostico-heading"
                eyebrow="Diagnóstico gratuito"
                title="Veja como ficaria o atendimento da sua empresa no WhatsApp"
                description="Preencha os dados abaixo. Enviamos um diagnóstico objetivo do seu fluxo atual e da implantação em até 7 dias."
              />
              <div className="mt-10">
                <WhatsAppAiLeadForm />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
