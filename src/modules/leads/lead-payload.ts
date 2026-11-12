import { CLICK_ID_PARAMS, UTM_PARAMS, isLeadRef } from "../../analytics/attribution.ts";

export type LeadChannel = "whatsapp" | "form";

export interface LeadContact {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  message: string;
}

export interface LeadPayload extends Partial<LeadContact> {
  ref: string;
  channel: LeadChannel;
  consent: "granted" | "denied" | "unknown";
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_path?: string;
  click_path?: string;
  captured_at?: string;
}

const MAX_LENGTH = 255;
const SAFE_VALUE = /^[\w.~%:/+=-]+$/;
const PATH = /^\/[\w\-./]*$/;
const CONSENT_VALUES = new Set(["granted", "denied", "unknown"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[\d\s()+.-]{8,30}$/;
// Remove caracteres de controle; mantém quebras de linha só na mensagem.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function optional(value: unknown, pattern: RegExp): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_LENGTH || !pattern.test(trimmed)) return undefined;
  return trimmed;
}

function text(value: unknown, max: number, multiline = false): string | undefined {
  if (typeof value !== "string") return undefined;
  let cleaned = value.replace(CONTROL, "");
  cleaned = multiline ? cleaned.replace(/\r\n?/g, "\n") : cleaned.replace(/\s+/g, " ");
  cleaned = cleaned.trim();
  if (!cleaned || cleaned.length > max) return undefined;
  return cleaned;
}

/**
 * Dados digitados no formulário. Exige nome, mensagem e pelo menos um meio de
 * contato válido; retorna null se faltar algo (o navegador já valida antes).
 */
export function parseLeadContact(body: Record<string, unknown>): LeadContact | null {
  const name = text(body.name, 120);
  const message = text(body.message, 2000, true);
  const email = text(body.email, 160);
  const phone = text(body.phone, 30);
  if (!name || !message) return null;
  if (email && !EMAIL.test(email)) return null;
  if (phone && !PHONE.test(phone)) return null;
  if (!email && !phone) return null;

  const contact: LeadContact = { name, message };
  if (email) contact.email = email;
  if (phone) contact.phone = phone;
  const company = text(body.company, 120);
  if (company) contact.company = company;
  return contact;
}

/**
 * Normaliza o corpo vindo do navegador. Campos desconhecidos são descartados.
 * WhatsApp: sem click ID do Google o lead não é registrado (só interessa o
 * clique pago). Formulário: aceito de qualquer visitante; o click ID entra
 * quando houver.
 */
export function parseLeadPayload(input: unknown): LeadPayload | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const body = input as Record<string, unknown>;
  if (!isLeadRef(body.ref) || (body.channel !== "whatsapp" && body.channel !== "form")) return null;

  const payload: LeadPayload = {
    ref: body.ref,
    channel: body.channel,
    consent: CONSENT_VALUES.has(body.consent as string)
      ? (body.consent as LeadPayload["consent"])
      : "unknown",
  };
  for (const key of [...CLICK_ID_PARAMS, ...UTM_PARAMS]) {
    const value = optional(body[key], SAFE_VALUE);
    if (value) payload[key] = value;
  }

  if (payload.channel === "whatsapp") {
    if (!CLICK_ID_PARAMS.some((key) => payload[key])) return null;
  } else {
    const contact = parseLeadContact(body);
    if (!contact) return null;
    Object.assign(payload, contact);
  }

  const landing = optional(body.landing_path, PATH);
  if (landing) payload.landing_path = landing;
  const click = optional(body.click_path, PATH);
  if (click) payload.click_path = click;
  if (typeof body.captured_at === "string" && !Number.isNaN(Date.parse(body.captured_at))) {
    payload.captured_at = new Date(body.captured_at).toISOString();
  }
  return payload;
}

/** Campo invisível do formulário: só robôs preenchem. */
export const HONEYPOT_FIELD = "website";

export function isHoneypotFilled(input: unknown): boolean {
  if (!input || typeof input !== "object") return false;
  const value = (input as Record<string, unknown>)[HONEYPOT_FIELD];
  return typeof value === "string" && value.trim() !== "";
}
