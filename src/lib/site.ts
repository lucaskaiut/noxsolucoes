export const site = {
  name: "Nox Soluções em Tecnologia",
  shortName: "Nox",
  url: "https://www.noxtecnologias.com.br",
  email: "contato@noxtecnologias.com.br",
  phoneDisplay: "(41) 98829-7008",
  phoneE164: "+5541988297008",
  locality: "Curitiba",
  region: "PR",
  country: "BR",
  description:
    "A Nox Soluções em Tecnologia é uma software house de Curitiba. Desenvolve sistemas web sob medida, aplicativos mobile, integrações entre sistemas e agentes de inteligência artificial para empresas de todo o Brasil.",
  foundingYear: 2020,
} as const;

export const links = {
  whatsapp: `https://wa.me/5541988297008?text=${encodeURIComponent(
    "Olá! Vim pelo site da Nox e gostaria de conversar sobre um projeto."
  )}`,
  whatsappQuote: `https://wa.me/5541988297008?text=${encodeURIComponent(
    "Olá! Gostaria de solicitar um orçamento para um projeto."
  )}`,
  email: `mailto:${site.email}?subject=${encodeURIComponent(
    "Solicitação de orçamento: Nox Soluções em Tecnologia"
  )}`,
  phone: `tel:${site.phoneE164}`,
} as const;

export const nav = [
  { label: "Serviços", href: "/#servicos" },
  { label: "Cases", href: "/cases" },
  { label: "Como trabalhamos", href: "/#processo" },
  { label: "Blog", href: "/blog" },
  { label: "Dúvidas", href: "/#faq" },
] as const;
