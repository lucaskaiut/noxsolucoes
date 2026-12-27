export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  coverImage: string;
  /** Fundo do painel onde a tela aparece, na cor do produto. */
  color: string;
  gallery?: Array<{ src: string; caption: string }>;
  keywords: string[];
  publishedAt: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "vigia",
    title: "Vigia",
    tagline: "Plataforma para empresas de rastreamento veicular",
    category: "SaaS · Rastreamento Veicular",
    shortDescription:
      "Plataforma multiempresa para empresas de rastreamento: monitoramento da frota em tempo real no mapa, geocercas, ordens de serviço, financeiro recorrente e CRM com atendimento por WhatsApp e IA.",
    description:
      "O Vigia é usado por empresas de rastreamento veicular. Nele, a rastreadora acompanha a frota dos clientes em tempo real no mapa, recebe os sinais dos equipamentos GPS, define geocercas e pontos de interesse, dispara alertas e controla todo o ciclo operacional: cadastro de clientes, veículos, motoristas, equipamentos e chips, contratos, estoque, ordens de serviço de instalação e manutenção, checklists e comissões. O módulo financeiro acompanha receita recorrente, cobranças e inadimplência, e o CRM organiza o funil comercial com atendimento pelo WhatsApp apoiado por inteligência artificial. Cada rastreadora opera com sua marca, seus usuários e perfis de acesso.",
    challenge:
      "Empresas de rastreamento costumam operar com várias ferramentas separadas: um software de rastreamento para o mapa, planilhas para estoque de equipamentos e chips, outro sistema para cobrança e conversas soltas no WhatsApp para vendas e suporte. O mesmo dado é digitado várias vezes, e fica difícil saber quais veículos estão sem sinal, quais equipamentos estão parados e quais clientes estão inadimplentes.",
    solution:
      "Integramos o servidor de rastreamento (Traccar) a um painel web em tempo real com mapa da frota, status de sinal de cada veículo, geocercas com histórico de entradas e saídas e alertas. Sobre essa base vieram os módulos de gestão: cadastros, contratos, estoque, ordens de serviço com Kanban e agenda, checklists, comissões, relatórios e auditoria. O financeiro integra cobrança recorrente e indicadores como MRR, ARR e inadimplência, e o CRM centraliza leads e conversas de WhatsApp com um assistente de IA.",
    results: [
      "Frota de todos os clientes monitorada em tempo real em um único painel",
      "Lista de veículos online, offline e sem sinal, com o estoque de equipamentos e chips",
      "Ordens de serviço de instalação e manutenção organizadas em lista, Kanban e agenda",
      "Receita recorrente e inadimplência acompanhadas no próprio sistema",
      "Vendas e atendimento pelo WhatsApp reunidos no CRM, com apoio de IA",
      "Novas rastreadoras entram na plataforma sem desenvolvimento adicional",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Laravel",
      "Laravel Reverb",
      "MySQL",
      "Redis",
      "Traccar",
      "Google Maps",
      "Evolution API",
      "OpenAI",
    ],
    coverImage: "/images/vigia.png",
    color: "#dfe3fb",
    gallery: [
      { src: "/images/vigia-crm-kanban.png", caption: "CRM com funil de leads em Kanban e atendimento com IA" },
    ],
    keywords: [
      "software para empresa de rastreamento",
      "sistema de rastreamento veicular",
      "plataforma de monitoramento de frota",
      "SaaS de rastreamento",
      "gestão de rastreadora",
      "rastreamento em tempo real",
      "geocercas",
    ],
    publishedAt: "2026-10-29",
  },
  {
    slug: "eywa",
    title: "EYWA Terapias",
    tagline: "Marketplace de atendimento online com terapeutas holísticos",
    category: "Marketplace · Plataforma Web",
    shortDescription:
      "Plataforma que conecta pessoas a terapeutas holísticos verificados, com atendimento imediato ou agendado por chat e vídeo, pagamento online e loja de produtos integrada.",
    description:
      "A EYWA Terapias conecta pessoas a terapeutas holísticos, como especialistas em tarot terapêutico, reiki, astrologia e constelação familiar. O cliente encontra o profissional por especialidade, vê quem está online naquele momento e escolhe entre iniciar uma sessão imediata ou agendar um horário na agenda do terapeuta. Os atendimentos acontecem dentro da própria plataforma, por chat ou videochamada, com pagamento online antes da sessão. Cada terapeuta tem um perfil completo com especialidades, preços, disponibilidade e avaliações de quem já foi atendido, e há também uma loja de produtos com controle de estoque e carrinho.",
    challenge:
      "Terapeutas holísticos costumam depender de redes sociais e conversas no WhatsApp para divulgar o trabalho, combinar horários e receber pagamentos. Para quem procura atendimento, é difícil saber em quem confiar, comparar profissionais e conseguir uma sessão no momento em que precisa. A EYWA queria reunir profissionais selecionados em um lugar onde o cliente pudesse encontrar, pagar e ser atendido sem sair do site.",
    solution:
      "Construímos um marketplace com vitrine pública, busca por especialidade e filtros de disponibilidade, perfis detalhados dos terapeutas e dois modelos de atendimento: imediato, com profissionais online em tempo real, e agendado, com agenda de horários livres por dia. As sessões acontecem em salas privadas de chat e videochamada dentro da plataforma, sem gravação, e o pagamento é processado online antes do atendimento. O painel administrativo gerencia profissionais, agendas, atendimentos, avaliações, pagamentos e a loja de produtos.",
    results: [
      "O cliente encontra o terapeuta, paga e é atendido no mesmo lugar",
      "Atendimento imediato com status de profissionais online em tempo real",
      "Agenda online com horários livres por dia para sessões marcadas",
      "Sessões por chat e videochamada em salas privadas, sem gravação",
      "Perfis com especialidades, preços e avaliações verificadas de clientes",
      "Loja de produtos integrada, com estoque e carrinho de compras",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Laravel",
      "Laravel Reverb",
      "WebRTC",
      "Asaas",
    ],
    coverImage: "/images/eywa.png",
    color: "#dbe9e0",
    gallery: [
      { src: "/images/eywa-profissionais.png", caption: "Busca de terapeutas com filtros por especialidade e disponibilidade" },
      { src: "/images/eywa-perfil.png", caption: "Perfil do terapeuta com preços, especialidades e atendimento imediato" },
      { src: "/images/eywa-agenda.png", caption: "Agenda com horários livres e modelos de atendimento por chat ou vídeo" },
      { src: "/images/eywa-loja.png", caption: "Loja de produtos com controle de estoque e carrinho" },
    ],
    keywords: [
      "marketplace de terapeutas",
      "plataforma de atendimento online",
      "terapias holísticas online",
      "agendamento de sessões online",
      "plataforma de videochamada",
      "desenvolvimento de marketplace",
      "sistema para terapeutas",
    ],
    publishedAt: "2026-10-29",
  },
  {
    slug: "nox-agenda",
    title: "Nox Agenda",
    tagline: "Agendamento online com atendimento por IA no WhatsApp",
    category: "SaaS · Inteligência Artificial",
    shortDescription:
      "Plataforma SaaS multiempresa de agendamento online para salões, barbearias e clínicas, com automação de atendimento via WhatsApp e pagamentos integrados.",
    description:
      "O Nox Agenda atende salões de beleza, barbearias e clínicas. Cada estabelecimento configura seus profissionais, serviços, horários e regras de agenda em um painel próprio. Os clientes finais agendam pela página pública do estabelecimento ou conversando diretamente com um assistente de inteligência artificial no WhatsApp, que consulta horários disponíveis, confirma reservas e envia lembretes automáticos. A plataforma também cobra pagamentos e sinais de reserva.",
    challenge:
      "Estabelecimentos de serviços perdiam horários e clientes por depender de agendamento manual por telefone e mensagens. A agenda ficava espalhada entre cadernos, planilhas e conversas de WhatsApp, gerando conflitos de horário, esquecimentos e faltas frequentes. O sistema precisava servir a negócios de tamanhos diferentes e ser simples para quem não é da área técnica.",
    solution:
      "Desenvolvemos uma agenda com página de agendamento personalizada por estabelecimento e um agente de IA integrado ao WhatsApp que atende clientes em linguagem natural, consulta disponibilidade em tempo real e confirma agendamentos sozinho. O sistema envia lembretes e pode cobrar um sinal na reserva. O painel administrativo reúne agenda, clientes, serviços e relatórios de desempenho.",
    results: [
      "Agendamento pelo WhatsApp a qualquer hora, sem depender de um atendente",
      "Lembretes automáticos e cobrança de sinal para evitar faltas",
      "Uma agenda só para todos os profissionais, sem conflito de horário",
      "Novos estabelecimentos entram na plataforma sem desenvolvimento adicional",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Laravel",
      "MySQL",
      "Redis",
      "Evolution API",
      "OpenAI",
    ],
    coverImage: "/images/nox-agenda.png",
    color: "#eadcf8",
    keywords: [
      "sistema de agendamento online",
      "SaaS de agendamentos",
      "agendamento pelo WhatsApp",
      "software para salão de beleza",
      "software para barbearia",
      "software para clínica",
      "agendamento com inteligência artificial",
    ],
    publishedAt: "2026-03-10",
  },
  {
    slug: "toth-crm",
    title: "Toth CRM",
    tagline: "CRM com IA integrada ao WhatsApp",
    category: "CRM · Inteligência Artificial",
    shortDescription:
      "CRM de gestão de leads com funil Kanban, automações comerciais e agentes de inteligência artificial que atendem clientes diretamente no WhatsApp.",
    description:
      "O Toth CRM é para equipes comerciais que vendem pelo WhatsApp. Ele organiza os leads em funis Kanban, registra todo o histórico de conversas e permite criar automações de follow-up e distribuição de leads entre vendedores. Um agente de inteligência artificial responde os novos contatos em segundos, faz as perguntas de qualificação, registra as respostas no CRM e passa a conversa para um vendedor. As conversas acontecem em tempo real dentro do próprio sistema, via WebSocket, sem alternar entre ferramentas.",
    challenge:
      "Equipes comerciais perdiam vendas por demora no primeiro atendimento e por falta de organização dos leads que chegavam pelo WhatsApp. As conversas ficavam no celular de cada vendedor, sem histórico comum nem critério de distribuição, e o gestor não enxergava o funil. Leads esfriavam antes de receber resposta e o follow-up dependia da memória de cada um.",
    solution:
      "Construímos um CRM com atendimento em tempo real integrado ao WhatsApp via Evolution API, funil Kanban configurável e agentes de IA treinados no contexto do negócio. A IA faz o primeiro atendimento em segundos, qualifica e categoriza o lead e aciona o vendedor certo. Follow-ups, mudanças de etapa e alertas são automáticos, e o gestor acompanha a conversão em painéis.",
    results: [
      "Primeiro atendimento em segundos, a qualquer hora, com agente de IA",
      "Histórico de todas as conversas em um só lugar",
      "Toda a equipe trabalha no mesmo funil de vendas",
      "Follow-up automático para nenhum lead depender da memória de alguém",
      "Gestores acompanham conversão por etapa em tempo real",
    ],
    technologies: [
      "Laravel",
      "React",
      "WebSocket",
      "Evolution API",
      "OpenAI",
      "MySQL",
      "Redis",
    ],
    coverImage: "/images/toth-crm.png",
    color: "#cfd4f6",
    keywords: [
      "CRM com inteligência artificial",
      "CRM integrado ao WhatsApp",
      "agente de IA para vendas",
      "gestão de leads",
      "funil de vendas Kanban",
      "automação comercial",
    ],
    publishedAt: "2026-01-20",
  },
  {
    slug: "vulcano",
    title: "Vulcano",
    tagline: "Gestão de RH e aprovações para empresas com colaboradores PJ",
    category: "Sistema Web · RH",
    shortDescription:
      "Sistema de RH para gestão de colaboradores PJ com controle de férias, comissões, custos e workflows de aprovação configuráveis.",
    description:
      "O Vulcano é um sistema de RH para empresas que trabalham com colaboradores PJ. Ele reúne o cadastro dos colaboradores, controla férias e ausências, calcula comissões e consolida custos por área e por projeto. Pedidos de férias, reembolsos e ajustes de remuneração, que antes iam por e-mail, seguem fluxos de aprovação com etapas, responsáveis e alçadas definidos pela própria empresa. Fica registrado quem pediu, quem aprovou e quando.",
    challenge:
      "A gestão de colaboradores PJ acontecia em planilhas paralelas e threads de e-mail: solicitações de férias sem registro formal, comissões calculadas manualmente com risco de erro e aprovações que se perdiam entre departamentos. Faltava rastreabilidade para auditoria e o RH gastava horas consolidando informações espalhadas.",
    solution:
      "Desenvolvemos um sistema com fluxos de aprovação configuráveis: cada tipo de solicitação tem seu fluxo de aprovação com etapas e alçadas próprias, notificações automáticas e histórico completo. Férias, comissões e custos são calculados pelo sistema a partir de regras cadastradas. Perfis de acesso garantem que cada gestor veja apenas o que lhe cabe aprovar.",
    results: [
      "Aprovações que levavam dias passaram a ser resolvidas em horas",
      "Dados de RH em um só lugar, sem planilhas paralelas",
      "Comissões e custos calculados pelo sistema",
      "Registro de todas as solicitações e aprovações para auditoria",
      "A própria empresa cria novos fluxos, sem desenvolvimento",
    ],
    technologies: ["React", "TypeScript", "Laravel", "MySQL", "Docker"],
    coverImage: "/images/vulcano.png",
    color: "#ecd3fa",
    keywords: [
      "sistema de RH",
      "gestão de colaboradores PJ",
      "workflow de aprovação",
      "controle de férias",
      "gestão de comissões",
      "processos corporativos",
    ],
    publishedAt: "2025-10-15",
  },
  {
    slug: "atena",
    title: "Atena",
    tagline: "Gestão de projetos, tarefas e horas para empresas",
    category: "SaaS · Gestão Empresarial",
    shortDescription:
      "Plataforma SaaS multi-tenant de gestão empresarial com projetos, tarefas, Kanban, Gantt, time tracking e dashboards de produtividade.",
    description:
      "O Atena organiza projetos, tarefas e equipes. Atende várias empresas na mesma infraestrutura, com os dados de cada uma isolados. As equipes planejam o trabalho em quadros Kanban e cronogramas Gantt, registram horas com time tracking integrado e acompanham a produtividade em dashboards em tempo real. Permissões por papel controlam o que cada pessoa vê e edita, e o histórico de atividades guarda o que foi decidido. Ele substitui a combinação de planilhas, aplicativo de tarefas e controle manual de horas.",
    challenge:
      "As equipes gerenciavam projetos em ferramentas desconexas: tarefas em um aplicativo, cronogramas em planilhas e horas trabalhadas em controles manuais. Sem integração, os gestores não conseguiam dizer o que estava atrasado, quem estava sobrecarregado ou quanto custou cada projeto sem gastar horas juntando dados.",
    solution:
      "Construímos uma plataforma multi-tenant com Kanban para o fluxo diário, Gantt para cronogramas e dependências, time tracking acoplado às tarefas e dashboards que consolidam tudo em tempo real. O cache em Redis mantém o sistema rápido com várias empresas e muitas tarefas.",
    results: [
      "Projetos, tarefas e horas em uma única plataforma",
      "Atrasos e gargalos por equipe visíveis em tempo real",
      "Custo real por projeto calculado a partir do time tracking",
      "Novas empresas entram em minutos, sem nova infraestrutura",
      "Situação dos projetos consultada nos painéis, sem reunião de status",
    ],
    technologies: ["Next.js", "TypeScript", "Laravel", "MySQL", "Redis"],
    coverImage: "/images/atena.png",
    color: "#d5e4f7",
    keywords: [
      "gestão de projetos",
      "plataforma SaaS multi-tenant",
      "Kanban e Gantt",
      "time tracking",
      "dashboard de produtividade",
      "sistema de gestão empresarial",
    ],
    publishedAt: "2025-08-05",
  },
  {
    slug: "ematricula",
    title: "eMatrícula",
    tagline: "Matrícula escolar pela internet",
    category: "Sistema Web · Educação",
    shortDescription:
      "Sistema de gestão escolar que leva a matrícula para a internet: inscrição online, documentos, filas de vaga e confirmação sem papel.",
    description:
      "O eMatrícula leva a matrícula de instituições de ensino para a internet. Pais e responsáveis fazem a inscrição, enviam documentos digitalizados e acompanham o status da solicitação sem precisar comparecer à secretaria. A instituição gerencia turmas, vagas e filas de espera em um painel central, valida documentos online e confirma as matrículas. As regras de prioridade e a disponibilidade de vagas são aplicadas pelo sistema.",
    challenge:
      "O período de matrículas gerava filas na secretaria, pilhas de formulários em papel e retrabalho para digitar dados manualmente. Documentos se perdiam, pais precisavam comparecer presencialmente mais de uma vez e a gestão de vagas por turma era feita em planilhas sujeitas a erro e sem transparência na fila de espera.",
    solution:
      "Desenvolvemos um portal de matrícula online com formulários digitais, upload e validação de documentos, gestão de vagas por turma e fila de espera automática com regras de prioridade. A secretaria acompanha tudo em um painel único, com comunicação de status automática aos responsáveis em cada etapa do processo.",
    results: [
      "Matrícula feita pela internet, sem fila na secretaria",
      "Sem formulário em papel e sem redigitação",
      "Fila de vagas com regras de prioridade aplicadas pelo sistema",
      "Documentos enviados e validados online",
      "Secretaria com mais tempo para quem precisa de atendimento presencial",
    ],
    technologies: ["Next.js", "React", "Laravel", "MySQL"],
    coverImage: "/images/ematricula.png",
    color: "#c5d3f0",
    keywords: [
      "sistema de matrícula online",
      "gestão escolar",
      "matrícula digital",
      "software para escolas",
      "gestão de vagas escolares",
    ],
    publishedAt: "2025-06-12",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
