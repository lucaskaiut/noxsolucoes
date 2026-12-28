"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { analytics, AnalyticsEvent } from "@/analytics";
import { generateLeadRef, loadAttribution } from "@/analytics/attribution";
import { getConsent } from "@/analytics/consent";
import { buttonClassName } from "@/components/ui/button-styles";
import { WhatsAppIcon } from "@/components/ui/icons";
import { links } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const inputClassName =
  "mt-1.5 block w-full rounded-xl border border-field bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-brand-600 focus:outline-2 focus:outline-offset-0 focus:outline-brand-600/30";
const labelClassName = "block text-sm font-medium text-ink";

const SEGMENTS = [
  "Clínica odontológica, estética ou de saúde",
  "Serviços técnicos locais (ar-condicionado, solar, manutenção, etc.)",
  "Outro segmento",
] as const;

const VOLUMES = [
  "Até 20 contatos por dia",
  "20 a 50 contatos por dia",
  "50 a 150 contatos por dia",
  "Mais de 150 contatos por dia",
] as const;

interface WhatsAppAiLeadFormProps {
  /** Página de um setor só: fixa o segmento e esconde a pergunta. */
  segment?: string;
}

export function WhatsAppAiLeadForm({ segment }: WhatsAppAiLeadFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");

    const path = window.location.pathname;
    const attribution: Record<string, unknown> = { ...loadAttribution() };
    delete attribution.lead_ref;
    const ref = generateLeadRef();

    const message = [
      "Solicitação de diagnóstico gratuito — Oferta WhatsApp + IA",
      `Segmento: ${segment || data.segment || "Não informado"}`,
      `Volume aproximado: ${data.volume || "Não informado"}`,
    ].join("\n");

    const body = {
      landing_path: path,
      ...attribution,
      name: data.name,
      company: data.company,
      phone: data.phone,
      message,
      website: data.website,
      ref,
      channel: "form",
      click_path: path,
      consent: getConsent() ?? "unknown",
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
      analytics.track(AnalyticsEvent.SUBMIT_FORM, {
        channel: "form",
        path,
        lead_ref: ref,
      });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-3xl bg-tint p-6 sm:p-8"
      >
        <h3 className="text-lg font-medium text-ink">
          Pedido recebido
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Vamos responder no WhatsApp que você informou, com o diagnóstico do seu
          atendimento.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-tint p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="wa-lead-name" className={labelClassName}>
            Nome
          </label>
          <input
            id="wa-lead-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Seu nome"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="wa-lead-company" className={labelClassName}>
            Empresa
          </label>
          <input
            id="wa-lead-company"
            name="company"
            required
            maxLength={120}
            autoComplete="organization"
            placeholder="Nome da empresa"
            className={inputClassName}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="wa-lead-phone" className={labelClassName}>
            WhatsApp
          </label>
          <input
            id="wa-lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            maxLength={30}
            pattern="[\d\s()+.\-]{8,30}"
            autoComplete="tel"
            placeholder="(41) 99999-0000"
            className={inputClassName}
          />
        </div>
        {segment ? null : (
          <div>
            <label htmlFor="wa-lead-segment" className={labelClassName}>
              Segmento
            </label>
            <select
              id="wa-lead-segment"
              name="segment"
              required
              defaultValue=""
              className={inputClassName}
            >
              <option value="" disabled>
                Selecione…
              </option>
              {SEGMENTS.map((segment) => (
                <option key={segment} value={segment}>
                  {segment}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className={segment ? "sm:col-span-2" : undefined}>
          <label htmlFor="wa-lead-volume" className={labelClassName}>
            Volume aproximado de contatos/dia
          </label>
          <select
            id="wa-lead-volume"
            name="volume"
            required
            defaultValue=""
            className={inputClassName}
          >
            <option value="" disabled>
              Selecione…
            </option>
            {VOLUMES.map((volume) => (
              <option key={volume} value={volume}>
                {volume}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Armadilha para robôs: invisível para pessoas e leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="wa-lead-website">Site</label>
        <input id="wa-lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Usamos seus dados só para enviar este diagnóstico. Veja a{" "}
          <Link href="/politica-de-privacidade" className="underline hover:text-ink">
            política de privacidade
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClassName("primary", "w-full shrink-0 disabled:opacity-60 sm:w-auto")}
        >
          {status === "sending" ? "Enviando…" : "Pedir diagnóstico"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          Não conseguimos enviar agora. Tente de novo em instantes ou{" "}
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            fale pelo WhatsApp
          </a>
          .
        </p>
      )}
    </form>
  );
}
