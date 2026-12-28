"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { buttonClassName } from "@/components/ui/button-styles";
import {
  buildDemoScript,
  demoSlots,
  leadFields,
  leadStages,
  stepDelay,
  type LeadStage,
} from "@/lib/solar-demo";

const DEFAULT_COMPANY = "Sol Exemplo";

export function SolarDemo() {
  const [company, setCompany] = useState("");
  const [slots, setSlots] = useState<[string, string]>(["quarta às 10h", "quinta às 14h"]);
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const name = company.trim() || DEFAULT_COMPANY;
  const script = useMemo(() => buildDemoScript(name, slots), [name, slots]);
  const finished = shown >= script.length;

  // Começa quando aparece na tela. Com movimento reduzido, mostra o resultado pronto.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        setSlots(demoSlots(new Date()));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setShown(Number.MAX_SAFE_INTEGER);
        } else {
          setPlaying(true);
        }
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || finished) return;
    const timer = window.setTimeout(
      () => setShown((value) => value + 1),
      stepDelay(script[shown - 1], script[shown]),
    );
    return () => window.clearTimeout(timer);
  }, [playing, finished, shown, script]);

  // Rola só a conversa, nunca a página.
  useEffect(() => {
    const chat = chatRef.current;
    if (chat) chat.scrollTop = chat.scrollHeight;
  }, [shown]);

  const visible = script.slice(0, shown);
  const lead = Object.assign({}, ...visible.map((step) => step.lead ?? {})) as Record<string, string>;
  const leadName = visible.findLast((step) => step.name)?.name ?? "Novo contato";
  const stage: LeadStage | undefined = visible.findLast((step) => step.stage)?.stage;
  const notices = visible.flatMap((step) => step.notice ?? []).slice(-2).reverse();
  const typing = playing && !finished && shown > 0 && script[shown].from === "assistente";

  function restart() {
    startedRef.current = true;
    setSlots(demoSlots(new Date()));
    setShown(0);
    setPlaying(true);
  }

  return (
    <div ref={rootRef} id="simulacao" className="scroll-mt-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="sm:w-80">
          <label htmlFor="demo-company" className="block text-sm font-medium text-ink">
            Veja com o nome da sua empresa
          </label>
          <input
            id="demo-company"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            maxLength={40}
            autoComplete="organization"
            placeholder={DEFAULT_COMPANY}
            className="mt-1.5 block w-full rounded-xl border border-field bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-brand-600 focus:outline-2 focus:outline-offset-0 focus:outline-brand-600/30"
          />
        </div>
        <div className="flex gap-3">
          {finished ? null : (
            <button
              type="button"
              onClick={() => {
                startedRef.current = true;
                setPlaying((value) => !value);
              }}
              className={buttonClassName("secondary", "flex-1", "sm")}
            >
              {playing ? "Pausar" : "Continuar"}
            </button>
          )}
          <button type="button" onClick={restart} className={buttonClassName("secondary", "flex-1", "sm")}>
            {finished ? "Ver de novo" : "Recomeçar"}
          </button>
        </div>
      </div>

      <div className="relative mt-6 grid gap-4 rounded-3xl bg-night p-3 sm:p-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-6">
        <div className="flex h-[27rem] flex-col overflow-hidden rounded-3xl bg-[#efe8f4] lg:h-[35rem]">
          <div className="flex items-center gap-3 bg-brand-700 px-5 py-4 text-white">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white font-semibold text-brand-700"
            >
              {name[0].toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium">{name}</p>
              <p className="text-sm text-white/85">assistente virtual</p>
            </div>
          </div>
          <div
            ref={chatRef}
            tabIndex={0}
            role="region"
            aria-label="Conversa simulada no WhatsApp do cliente"
            className="flex flex-1 flex-col gap-2 overflow-y-auto p-4 text-[0.9375rem] leading-snug text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-600"
          >
            <div className="mt-auto" />
            {visible.map((step, index) =>
              step.from === "tempo" ? (
                <p key={index} className="my-2 shrink-0 self-center rounded-full bg-white px-4 py-1.5 text-sm font-medium">
                  {step.text}
                </p>
              ) : (
                <div
                  key={index}
                  className={`max-w-[85%] shrink-0 rounded-2xl break-words ${step.bill ? "p-1.5" : "px-3.5 py-2.5"} ${step.from === "cliente" ? "self-end bg-lilac" : "self-start bg-white"}`}
                >
                  <span className="sr-only">
                    {step.from === "cliente" ? "Cliente: " : "Assistente: "}
                  </span>
                  {step.bill ? (
                    <Image
                      src="/images/conta-luz-exemplo.png"
                      alt="Conta de luz fictícia de R$ 480,00 e 520 kWh"
                      width={760}
                      height={800}
                      sizes="200px"
                      className="h-36 w-48 rounded-xl object-cover object-top"
                    />
                  ) : (
                    step.text
                  )}
                </div>
              ),
            )}
            {typing ? (
              <div aria-hidden="true" className="flex shrink-0 gap-1 self-start rounded-2xl bg-white px-4 py-3.5">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    style={{ animationDelay: `${delay}ms` }}
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted"
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div role="region" aria-label="O que a equipe de vendas vê" className="min-w-0 rounded-3xl bg-white p-4 sm:p-7">
          <ol className="grid grid-cols-3 gap-2">
            {leadStages.map((item) => {
              const active = item.key === stage;
              return (
                <li
                  key={item.key}
                  aria-current={active ? "step" : undefined}
                  className={`min-h-28 rounded-2xl p-2.5 sm:p-4 ${active ? "bg-tint" : "bg-wash"}`}
                >
                  <p className="text-sm font-medium text-ink">{item.label}</p>
                  {active ? (
                    <p className="mt-2 rounded-xl bg-brand-600 px-2.5 py-2 text-sm font-medium break-words text-white">
                      {leadName}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <div>
              <h3 className="text-xl font-medium tracking-tight text-ink">
                {shown > 0 ? leadName : "Aguardando contato"}
              </h3>
              <dl className="mt-3 space-y-2">
                {leadFields.map((field) => (
                  <div key={field.key} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-2">
                    <dt className="text-muted">{field.label}</dt>
                    <dd className={lead[field.key] ? "font-medium text-ink" : "text-muted"}>
                      {lead[field.key] ?? "não informado"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-xl font-medium tracking-tight text-ink">Avisos à equipe</h3>
              <ul className="mt-3 min-h-32 space-y-2">
                {notices.map((notice, index) => (
                  <li
                    key={notice}
                    className={`rounded-2xl px-4 py-3 ${index === 0 ? "bg-night text-white" : "bg-wash text-ink"}`}
                  >
                    {notice}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
