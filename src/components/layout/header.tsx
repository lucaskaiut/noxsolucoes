"use client";

import { useState } from "react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";
import { links, nav } from "@/lib/site";

interface HeaderProps {
  variant?: "default" | "campaign";
}

const whatsappPayload = JSON.stringify({
  source: "landing_sistemas_sob_medida",
  channel: "whatsapp",
});

export function Header({ variant = "default" }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const isCampaign = variant === "campaign";

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/90 backdrop-blur-lg">
      <Container className="flex h-16 items-center justify-between">
        <Logo
          priority
          href={isCampaign ? "#inicio" : "/"}
          className={isCampaign ? "h-7 w-auto sm:h-8" : undefined}
        />

        {isCampaign ? (
          <ButtonLink
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar no WhatsApp sobre um projeto"
            data-analytics-event="generate_lead"
            data-analytics-payload={whatsappPayload}
            size="sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Falar no WhatsApp</span>
          </ButtonLink>
        ) : (
          <>
            <nav aria-label="Navegação principal" className="hidden lg:block">
              <ul className="flex items-center gap-8">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-base text-body transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden lg:block">
              <ButtonLink href={links.email} size="sm">
                Pedir orçamento
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="-mr-2 rounded-full p-2 text-ink focus-visible:outline-2 focus-visible:outline-brand-600 lg:hidden"
            >
              {open ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </>
        )}
      </Container>

      {!isCampaign && open ? (
        <nav
          id="mobile-menu"
          aria-label="Navegação móvel"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-b-3xl bg-white shadow-xl shadow-ink/10 lg:hidden"
        >
          <Container className="flex flex-col py-4">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg text-ink focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                {item.label}
              </a>
            ))}
            <ButtonLink
              href={links.email}
              className="mt-3 w-full"
              onClick={() => setOpen(false)}
            >
              Pedir orçamento
            </ButtonLink>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
