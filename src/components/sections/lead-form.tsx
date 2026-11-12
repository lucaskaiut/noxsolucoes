"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { analytics, AnalyticsEvent } from "@/analytics";
import { generateLeadRef, loadAttribution } from "@/analytics/attribution";
import { getConsent } from "@/analytics/consent";
import { buttonClassName } from "@/components/ui/button-styles";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { links } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const inputClassName =
  "mt-1.5 block w-full rounded-xl border border-ice-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm shadow-slate-900/5 placeholder:text-slate-400 focus:border-brand-500 focus:outline-2 focus:outline-offset-0 focus:outline-brand-500/30";
const labelClassName = "block text-sm font-medium text-slate-700";

/**
 * Formulário curto da landing de anúncios. Existe porque no computador o link
 * do WhatsApp passa por uma página intermediária (WhatsApp Web/Desktop) onde
 * muita gente desiste. O envio grava o lead no CMS com o click ID da sessão,
 * quando houver, e dispara a conversão "formulário" do Google Ads.
 */
export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [contactError, setContactError] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.email?.trim() && !data.phone?.trim()) {
      setContactError(true);
      form.querySelector<HTMLInputElement>("#lead-phone")?.focus();
      return;
    }
    setContactError(false);
    setStatus("sending");

    const path = window.location.pathname;
    // Código novo a cada envio: o da sessão pertence ao lead do WhatsApp.
    const attribution: Record<string, unknown> = { ...loadAttribution() };
    delete attribution.lead_ref;
    const ref = generateLeadRef();
    const body = {
      landing_path: path,
      ...attribution,
      ...data,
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
      analytics.track(AnalyticsEvent.SUBMIT_FORM, { channel: "form", path, lead_ref: ref });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl bg-white p-8 text-center shadow-sm shadow-slate-900/5"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/10 text-brand-600">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">Mensagem recebida!</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Obrigado pelo contato. Vamos responder em breve pelo WhatsApp/telefone ou e-mail que você informou.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-6 shadow-sm shadow-slate-900/5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className={labelClassName}>
            Nome
          </label>
          <input
            id="lead-name"
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="lead-company" className={labelClassName}>
            Empresa <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <input
            id="lead-company"
            name="company"
            maxLength={120}
            autoComplete="organization"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="lead-phone" className={labelClassName}>
            WhatsApp ou telefone
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={30}
            pattern="[\d\s()+.\-]{8,30}"
            autoComplete="tel"
            placeholder="(41) 99999-0000"
            aria-describedby="lead-contact-hint"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="lead-email" className={labelClassName}>
            E-mail
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            maxLength={160}
            autoComplete="email"
            placeholder="voce@empresa.com.br"
            aria-describedby="lead-contact-hint"
            className={inputClassName}
          />
        </div>
      </div>
      <p
        id="lead-contact-hint"
        className={`mt-2 text-xs ${contactError ? "font-medium text-red-600" : "text-slate-500"}`}
        aria-live="polite"
      >
        {contactError
          ? "Informe um WhatsApp/telefone ou um e-mail para retornarmos."
          : "Preencha pelo menos um: WhatsApp/telefone ou e-mail."}
      </p>

      <div className="mt-5">
        <label htmlFor="lead-message" className={labelClassName}>
          O que você precisa?
        </label>
        <textarea
          id="lead-message"
          name="message"
          required
          rows={4}
          maxLength={2000}
          placeholder="Ex.: hoje controlamos pedidos em planilhas e queremos um sistema integrado ao nosso ERP."
          className={inputClassName}
        />
      </div>

      {/* Armadilha para robôs: invisível para pessoas e leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="lead-website">Site</label>
        <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-500">
          Usamos seus dados só para responder a este contato. Veja a{" "}
          <Link href="/politica-de-privacidade" className="underline hover:text-slate-700">
            política de privacidade
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClassName("primary", "w-full shrink-0 disabled:opacity-60 sm:w-auto")}
        >
          {status === "sending" ? "Enviando…" : "Enviar mensagem"}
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
