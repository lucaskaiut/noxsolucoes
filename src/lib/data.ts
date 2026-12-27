export interface Service {
  title: string;
  description: string;
  href: string;
}

export const services: Service[] = [
  {
    title: "Sistemas web",
    description:
      "ERP, CRM, SaaS, portais e painéis administrativos feitos em torno das regras da sua operação.",
    href: "/desenvolvimento-de-sistemas",
  },
  {
    title: "Aplicativos mobile",
    description:
      "Apps para Android e iOS em React Native, com painel administrativo e publicação nas lojas.",
    href: "/aplicativos-mobile",
  },
  {
    title: "Integrações",
    description:
      "Seu ERP, e-commerce, WhatsApp e meio de pagamento trocando dados sem ninguém digitar duas vezes.",
    href: "/integracoes",
  },
  {
    title: "Inteligência artificial",
    description:
      "Agentes que atendem no WhatsApp, qualificam contatos e agendam horários, com passagem para uma pessoa quando precisa.",
    href: "/inteligencia-artificial",
  },
  {
    title: "Consultoria",
    description:
      "Diagnóstico de sistemas antigos, desenho de arquitetura e plano de modernização.",
    href: "/consultoria-tecnologica",
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Conversa inicial",
    description:
      "Você mostra como o processo funciona hoje e onde ele trava. É gratuita.",
  },
  {
    title: "Proposta",
    description:
      "Documento com escopo, arquitetura, cronograma e valor. Nada começa antes da sua aprovação.",
  },
  {
    title: "Desenvolvimento",
    description:
      "Entregas curtas e frequentes. Você testa cada parte e corrige o rumo cedo.",
  },
  {
    title: "Testes",
    description:
      "Conferimos funcionamento, segurança e desempenho antes de publicar.",
  },
  {
    title: "Implantação",
    description:
      "Colocamos no ar, migramos os dados do sistema antigo e treinamos a sua equipe.",
  },
  {
    title: "Suporte",
    description:
      "Correções, melhorias e funcionalidades novas depois que o sistema entra em uso.",
  },
];

export const technologies: string[] = [
  "Laravel",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Docker",
  "MySQL",
  "PostgreSQL",
  "AWS",
  "OpenAI",
];

/** Cases com imagem na home. O texto vem de `case-studies.ts`. */
export const featuredCaseSlugs = ["eywa", "vulcano"] as const;

export interface Project {
  title: string;
  description: string;
  slug?: string;
}

export const otherProjects: Project[] = [
  {
    title: "Toth CRM",
    description: "CRM com funil Kanban e agente de IA que atende pelo WhatsApp.",
    slug: "toth-crm",
  },
  {
    title: "Nox Agenda",
    description:
      "Agendamento online para salões, barbearias e clínicas, com atendimento por IA no WhatsApp.",
    slug: "nox-agenda",
  },
  {
    title: "Atena",
    description:
      "Gestão de projetos com Kanban, Gantt e registro de horas para várias empresas.",
    slug: "atena",
  },
  {
    title: "eMatrícula",
    description: "Matrícula online para instituições de ensino.",
    slug: "ematricula",
  },
  {
    title: "Horus",
    description: "Registro e busca de logs de aplicações, com OpenSearch.",
  },
  {
    title: "Tasks Automation",
    description: "Automação de tarefas com acompanhamento em tempo real.",
  },
  {
    title: "Monensure",
    description: "Controle financeiro pessoal de receitas e despesas.",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Quanto custa um sistema sob medida?",
    answer:
      "Depende do escopo, das integrações e da complexidade. Depois de uma conversa inicial gratuita, enviamos uma proposta com valor e prazo. Dá para começar por uma versão enxuta (MVP) e ampliar por etapas.",
  },
  {
    question: "Quanto tempo leva para desenvolver um projeto?",
    answer:
      "Uma versão enxuta costuma levar de 4 a 8 semanas. Sistemas mais completos, como ERPs e plataformas SaaS, levam de 3 a 6 meses. Como entregamos em partes, você começa a usar antes do fim do projeto.",
  },
  {
    question: "Vocês desenvolvem aplicativos para Android e iOS?",
    answer:
      "Sim. Desenvolvemos para as duas plataformas e cuidamos da publicação no Google Play e na App Store, do painel administrativo e da integração com os sistemas que você já usa.",
  },
  {
    question: "Vocês trabalham com inteligência artificial?",
    answer:
      "Sim. Criamos agentes de IA, automações e atendimento pelo WhatsApp e por outros canais, usando modelos como os da OpenAI ligados aos seus sistemas.",
  },
  {
    question: "Vocês dão suporte depois da entrega?",
    answer:
      "Sim. Temos planos de suporte com monitoramento, correções, melhorias e desenvolvimento de novas funcionalidades.",
  },
  {
    question: "Como funciona a contratação?",
    answer:
      "Fale com a gente pelo WhatsApp (41) 98829-7008 ou pelo e-mail contato@noxtecnologias.com.br. Fazemos uma reunião sem custo, enviamos a proposta e, depois da aprovação, o projeto começa com cronograma definido.",
  },
];
