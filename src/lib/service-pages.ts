import type { Faq } from "@/lib/data";

export interface ServicePage {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headline: string;
  intro: string[];
  deliverables: string[];
  approach: { title: string; description: string }[];
  technologies: string[];
  faqs: Faq[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "aplicativos-mobile",
    navLabel: "Aplicativos Mobile",
    metaTitle: "Desenvolvimento de Aplicativos Mobile | Android e iOS",
    metaDescription:
      "Desenvolvimento de aplicativos Android e iOS sob medida em Curitiba. Apps com publicação nas lojas, painel administrativo e integrações. Solicite um orçamento.",
    keywords: [
      "desenvolvimento de aplicativos",
      "empresa de desenvolvimento de aplicativos",
      "criar aplicativo android",
      "criar aplicativo ios",
      "desenvolvimento de app sob medida",
      "app para empresas",
      "react native",
    ],
    headline: "Desenvolvimento de aplicativos para Android e iOS",
    intro: [
      "Desenvolvemos o aplicativo que seus clientes ou sua equipe vão usar, o painel para administrar tudo e a ligação com os sistemas que você já tem.",
      "Também cuidamos da publicação no Google Play e na App Store. Atendemos todo o Brasil a partir de Curitiba.",
    ],
    deliverables: [
      "Aplicativo para Android e iOS com uma única base de código",
      "Publicação e manutenção no Google Play e na App Store",
      "Painel web para administrar o app",
      "Notificações push, pagamentos e login social",
      "Integração com sistemas e APIs existentes",
    ],
    approach: [
      {
        title: "Um código para as duas lojas",
        description:
          "Com React Native, o mesmo projeto atende Android e iOS. Isso reduz custo e prazo na primeira versão e em todas as atualizações.",
      },
      {
        title: "Publicação nas lojas",
        description:
          "Cada loja tem exigências técnicas e de conteúdo, e a revisão pode devolver o app. Cuidamos dessa etapa até a aprovação.",
      },
      {
        title: "Dados sincronizados",
        description:
          "O app lê e grava no seu ERP, CRM ou e-commerce, sem cadastro paralelo.",
      },
      {
        title: "Próximas versões",
        description:
          "Decidimos o que fazer a seguir olhando o uso real e o que os usuários relatam.",
      },
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "React",
      "Node.js",
      "Laravel",
      "PostgreSQL",
      "AWS",
    ],
    faqs: [
      {
        question: "Quanto custa desenvolver um aplicativo?",
        answer:
          "Depende das funcionalidades e das integrações. Depois de entender o objetivo, enviamos uma proposta com valor e prazo. Uma versão enxuta (MVP) permite testar a ideia gastando menos.",
      },
      {
        question: "O app funciona em Android e iOS?",
        answer:
          "Sim. Usamos uma base de código única que roda nas duas plataformas.",
      },
      {
        question: "Vocês publicam o app nas lojas?",
        answer:
          "Sim. Cuidamos da publicação no Google Play e na App Store, incluindo os requisitos técnicos e de conteúdo de cada uma.",
      },
      {
        question: "E depois do lançamento?",
        answer:
          "Temos planos de suporte que cobrem correções, adaptação a novas versões do Android e do iOS, funcionalidades novas e acompanhamento de métricas.",
      },
    ],
  },
  {
    slug: "integracoes",
    navLabel: "Integrações",
    metaTitle: "Integração de Sistemas e APIs | WhatsApp e Pagamentos",
    metaDescription:
      "Integração de sistemas, APIs, WhatsApp e gateways de pagamento. Conecte seu ERP, CRM e e-commerce e acabe com a digitação repetida. Solicite um orçamento.",
    keywords: [
      "integração de sistemas",
      "integração de APIs",
      "integração whatsapp",
      "api oficial whatsapp",
      "integração gateway de pagamento",
      "integração de e-commerce",
      "webhooks",
    ],
    headline: "Integração de sistemas, APIs, WhatsApp e pagamentos",
    intro: [
      "Quando os sistemas não conversam, alguém da equipe copia dados de uma tela para outra. Ligamos o seu ERP, CRM, e-commerce, WhatsApp e meio de pagamento para que isso aconteça sozinho.",
      "Usamos APIs REST, webhooks e filas. Toda integração tem registro do que passou por ela e aviso quando algo falha.",
    ],
    deliverables: [
      "Integração entre ERP, CRM, e-commerce e marketplaces",
      "Atendimento e automação pela API oficial do WhatsApp",
      "Pagamentos por Pix, cartão e boleto",
      "APIs para expor seus dados a parceiros com controle de acesso",
      "Sincronização em tempo real com filas e webhooks",
    ],
    approach: [
      {
        title: "Nada se perde quando um lado cai",
        description:
          "As mensagens ficam em fila e são reprocessadas quando o sistema volta.",
      },
      {
        title: "Registro de tudo",
        description:
          "Cada troca de dados fica gravada. Se um pedido não chegou, dá para saber onde parou.",
      },
      {
        title: "Avisos",
        description:
          "O monitoramento alerta quando algo foge do normal, antes de o cliente reclamar.",
      },
      {
        title: "Acesso controlado",
        description:
          "Autenticação e criptografia em todas as conexões.",
      },
    ],
    technologies: [
      "Node.js",
      "Laravel",
      "Redis",
      "AWS",
      "Evolution API",
    ],
    faqs: [
      {
        question: "Quais sistemas vocês conseguem integrar?",
        answer:
          "Praticamente qualquer um que tenha API, banco de dados acessível ou exportação de dados: ERPs, CRMs, e-commerces, marketplaces, gateways de pagamento e serviços como o WhatsApp.",
      },
      {
        question: "Vocês trabalham com a API oficial do WhatsApp?",
        answer:
          "Sim. Usamos a API oficial do WhatsApp Business e, quando é adequado ao caso, a Evolution API.",
      },
      {
        question: "A integração funciona em tempo real?",
        answer:
          "Quando o caso pede, sim, com webhooks e filas. Se o volume ou o custo não justificam, usamos rotinas agendadas.",
      },
      {
        question: "E se um dos sistemas ficar fora do ar?",
        answer:
          "As mensagens ficam em fila e são reprocessadas automaticamente quando ele volta.",
      },
    ],
  },
  {
    slug: "inteligencia-artificial",
    navLabel: "Inteligência Artificial",
    metaTitle:
      "Inteligência Artificial para Empresas | Agentes de IA e Automação",
    metaDescription:
      "Inteligência artificial para empresas: agentes de IA, automação de processos e atendimento automatizado via WhatsApp, ligados aos seus sistemas. Solicite um orçamento.",
    keywords: [
      "inteligência artificial para empresas",
      "agentes de IA",
      "automação com IA",
      "atendimento automatizado",
      "chatbot com IA",
      "chatbot whatsapp",
      "openai para empresas",
    ],
    headline: "Agentes de IA para atendimento e processos internos",
    intro: [
      "Desenvolvemos agentes que atendem clientes no WhatsApp, qualificam contatos, marcam horários e respondem dúvidas com base nas informações da sua empresa.",
      "Também usamos IA nos bastidores, para ler documentos, classificar solicitações e preencher sistemas. Quando a situação pede uma pessoa, o agente passa a conversa adiante.",
    ],
    deliverables: [
      "Agentes de atendimento e vendas no WhatsApp",
      "Assistentes internos que consultam os dados da empresa",
      "Leitura, triagem e classificação de documentos",
      "Automação de tarefas repetitivas",
      "Modelos da OpenAI e de outros provedores ligados aos seus sistemas",
    ],
    approach: [
      {
        title: "Limites definidos",
        description:
          "O agente responde a partir de uma base de conhecimento controlada. Fora dela, chama um atendente.",
      },
      {
        title: "Ligado aos sistemas",
        description:
          "Consulta agenda, estoque ou cadastro e grava o resultado no CRM. Sem isso, seria só um chat.",
      },
      {
        title: "Acompanhamento depois de publicado",
        description:
          "Lemos as conversas, medimos o resultado e ajustamos o que saiu errado.",
      },
      {
        title: "Cuidado com os dados",
        description:
          "Definimos com você quais informações os modelos podem usar, de acordo com a LGPD.",
      },
    ],
    technologies: [
      "OpenAI",
      "Node.js",
      "Laravel",
      "Redis",
      "PostgreSQL",
      "AWS",
      "API do WhatsApp",
    ],
    faqs: [
      {
        question: "O que um agente de IA pode fazer pela minha empresa?",
        answer:
          "Atender no WhatsApp, qualificar leads, agendar serviços, responder dúvidas com base nos seus dados e triar solicitações.",
      },
      {
        question: "A IA pode responder errado?",
        answer:
          "Pode. Por isso limitamos os assuntos, controlamos a base de conhecimento e deixamos um caminho para o atendimento humano. Depois da publicação, acompanhamos as conversas e corrigimos o comportamento.",
      },
      {
        question: "Meus dados ficam seguros?",
        answer:
          "Seguimos a LGPD, controlamos quais dados chegam aos modelos e assinamos acordo de confidencialidade.",
      },
      {
        question: "Quanto tempo leva para colocar um agente no ar?",
        answer:
          "Projetos de atendimento costumam entrar em operação em 2 a 6 semanas, dependendo das integrações e da base de conhecimento.",
      },
    ],
  },
  {
    slug: "consultoria-tecnologica",
    navLabel: "Consultoria Tecnológica",
    metaTitle:
      "Consultoria Tecnológica | Arquitetura de Software e Modernização",
    metaDescription:
      "Consultoria em tecnologia: diagnóstico de sistemas, arquitetura de software, modernização de sistemas legados e escalabilidade. Fale conosco.",
    keywords: [
      "consultoria tecnológica",
      "consultoria em tecnologia",
      "arquitetura de software",
      "modernização de sistemas legados",
      "escalabilidade de sistemas",
      "consultoria de TI para empresas",
      "revisão de código",
    ],
    headline: "Consultoria em arquitetura e modernização de sistemas",
    intro: [
      "Para quem tem um sistema antigo que ninguém quer mexer, um produto que ficou lento ou uma decisão técnica cara pela frente.",
      "Olhamos o código, a infraestrutura e a forma de trabalhar da equipe. Você recebe um plano com o que fazer primeiro, quanto deve custar e o que pode esperar.",
    ],
    deliverables: [
      "Diagnóstico técnico de sistemas e infraestrutura",
      "Desenho de arquitetura para produtos novos",
      "Plano de modernização de sistemas legados",
      "Plano de desempenho, segurança e crescimento",
      "Apoio na contratação e na organização do time técnico",
    ],
    approach: [
      {
        title: "Plano em ordem de prioridade",
        description:
          "Cada recomendação vem com motivo, estimativa e o risco de não fazer.",
      },
      {
        title: "Reescrever é o último recurso",
        description:
          "Primeiro avaliamos o que dá para manter e trocar por partes, com o sistema funcionando.",
      },
      {
        title: "Podemos executar",
        description:
          "Se fizer sentido, a Nox desenvolve o que recomendou ou apoia o seu time nisso.",
      },
    ],
    technologies: [
      "Laravel",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    faqs: [
      {
        question: "Como funciona a consultoria?",
        answer:
          "Começa por um diagnóstico de sistemas, infraestrutura, time e processos. Depois entregamos um plano com prioridades e, se você quiser, acompanhamos a execução.",
      },
      {
        question: "Tenho um sistema legado. Vale a pena modernizar?",
        answer:
          "Depende do custo, do risco e de quanto a empresa depende dele. O caminho pode ser modernizar aos poucos, reescrever partes ou substituir.",
      },
      {
        question: "Vocês também executam o que recomendam?",
        answer:
          "Sim. Podemos fazer a modernização e o desenvolvimento ou apoiar o seu time interno.",
      },
      {
        question: "Serve para empresas sem equipe técnica?",
        answer:
          "Sim. Ajudamos empresas sem TI interna em decisões, contratações e na relação com fornecedores de tecnologia.",
      },
    ],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export const serviceLinks = [
  {
    label: "Desenvolvimento de Sistemas",
    href: "/desenvolvimento-de-sistemas",
  },
  ...servicePages.map((page) => ({
    label: page.navLabel,
    href: `/${page.slug}`,
  })),
];
