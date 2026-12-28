/** Conversa gravada da demonstração em /solucoes/energia-solar. Dados fictícios. */

export type LeadField = "cidade" | "imovel" | "telhado" | "conta" | "prazo" | "visita";
export type LeadStage = "novo" | "qualificado" | "visita";

export interface DemoStep {
  from: "cliente" | "assistente" | "tempo";
  text: string;
  bill?: boolean;
  name?: string;
  lead?: Partial<Record<LeadField, string>>;
  stage?: LeadStage;
  notice?: string;
}

export const leadFields: { key: LeadField; label: string }[] = [
  { key: "cidade", label: "Cidade" },
  { key: "imovel", label: "Imóvel" },
  { key: "telhado", label: "Telhado" },
  { key: "conta", label: "Conta de luz" },
  { key: "prazo", label: "Prazo" },
  { key: "visita", label: "Visita" },
];

export const leadStages: { key: LeadStage; label: string }[] = [
  { key: "novo", label: "Novo" },
  { key: "qualificado", label: "Qualificado" },
  { key: "visita", label: "Visita marcada" },
];

const WEEKDAYS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const HOLIDAYS = new Set(["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"]);
const pad = (value: number) => String(value).padStart(2, "0");

/** Dois horários em dias úteis, a partir de depois de amanhã. */
export function demoSlots(today: Date): [string, string] {
  const slots: string[] = [];
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  while (slots.length < 2) {
    day.setDate(day.getDate() + 1);
    const date = `${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
    if (day.getDay() === 0 || day.getDay() === 6 || HOLIDAYS.has(date)) continue;
    slots.push(
      `${WEEKDAYS[day.getDay()]}, ${pad(day.getDate())}/${pad(day.getMonth() + 1)} às ${slots.length === 0 ? "10h" : "14h"}`,
    );
  }
  return [slots[0], slots[1]];
}

export function buildDemoScript(company: string, [first, second]: [string, string]): DemoStep[] {
  return [
    { from: "cliente", text: "Oi, vi o anúncio de vocês sobre energia solar", stage: "novo", notice: "Novo contato vindo do anúncio" },
    { from: "assistente", text: `Oi! Sou a assistente virtual da ${company}. Como você se chama? E seria para casa ou empresa?` },
    { from: "cliente", text: "Marcos. É pra minha casa mesmo", name: "Marcos", lead: { imovel: "Casa" } },
    { from: "assistente", text: "Prazer, Marcos! A casa é própria? E fica em qual cidade?" },
    { from: "cliente", text: "É própria sim, aqui em Londrina", lead: { cidade: "Londrina", imovel: "Casa própria" } },
    { from: "assistente", text: "Pode me mandar uma foto da última conta de luz? Assim o consultor já chega preparado." },
    { from: "cliente", text: "Foto da conta de luz", bill: true, lead: { conta: "R$\u00a0480, 520 kWh" }, stage: "qualificado", notice: "Lead qualificado: Marcos, conta de R$\u00a0480" },
    { from: "assistente", text: "Recebi! Vi aqui R$\u00a0480,00 e 520 kWh em novembro. Confere?" },
    { from: "cliente", text: "isso. quanto eu economizaria?" },
    { from: "assistente", text: "Prefiro não chutar um número: depende do telhado e do consumo no ano. O consultor calcula isso na visita, que é gratuita. Seu telhado é de cerâmica, metal ou laje?" },
    { from: "cliente", text: "cerâmica. quero instalar até março, mas tô vendo com outra empresa também", lead: { telhado: "Cerâmica", prazo: "Até março" } },
    { from: "assistente", text: `Entendi! Tenho ${first} ou ${second}. Qual fica melhor para a visita?` },
    { from: "tempo", text: "24 horas depois, sem resposta", notice: "Marcos parou de responder. Retomada enviada" },
    { from: "assistente", text: `Oi, Marcos! Como você quer instalar até março, vale ver o telhado logo. Ainda consigo ${first} ou ${second}. Algum serve?` },
    { from: "cliente", text: `opa, esqueci de responder! pode ser ${first}`, lead: { visita: first }, stage: "visita", notice: `Visita marcada: ${first}` },
    { from: "assistente", text: `Combinado: ${first}. O consultor já vai com os dados da sua conta. Até lá!` },
  ];
}

/** Tempo na tela antes do próximo passo, proporcional ao texto. */
export function stepDelay(previous: DemoStep | undefined, next: DemoStep): number {
  const reading = previous ? 700 + previous.text.length * 17 : 700;
  const typing = next.from === "assistente" ? 700 : 300;
  return Math.min(reading, 3200) + typing;
}
