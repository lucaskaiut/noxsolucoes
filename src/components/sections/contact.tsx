import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eclipse } from "@/components/ui/eclipse";
import { WhatsAppIcon } from "@/components/ui/icons";
import { links, site } from "@/lib/site";

const contactLinkClassName =
  "text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

interface ContactProps {
  title?: string;
  description?: string;
  /** Identifica a origem do contato nos eventos de analytics. */
  analyticsPayload?: Record<string, string>;
}

export function Contact({
  title = "Conte o que você precisa",
  description = "Descreva o problema em poucas linhas, do jeito que ele acontece hoje. A primeira conversa é gratuita e a proposta sai com escopo, prazo e valor.",
  analyticsPayload,
}: ContactProps) {
  const payload = analyticsPayload ? JSON.stringify(analyticsPayload) : undefined;

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="relative mx-2 scroll-mt-20 overflow-hidden rounded-[2rem] bg-brand-600 py-16 sm:mx-4 sm:rounded-[2.5rem] sm:py-24"
    >
      <Eclipse className="-right-24 -bottom-52 w-[36rem] text-white/[0.07]" />
      <Container className="relative">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="contato-heading"
              className="text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-balance text-white sm:text-6xl"
            >
              {title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={links.whatsappQuote}
                variant="light"
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event={payload ? "contact" : undefined}
                data-analytics-payload={payload}
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar no WhatsApp
              </ButtonLink>
              <ButtonLink
                href={links.email}
                variant="outline"
                data-analytics-event={payload ? "generate_lead" : undefined}
                data-analytics-payload={payload}
              >
                Pedir orçamento por e-mail
              </ButtonLink>
            </div>
          </div>
          <address className="text-lg leading-loose text-white/85 not-italic lg:text-right">
            <a href={`mailto:${site.email}`} className={contactLinkClassName}>
              {site.email}
            </a>
            <br />
            <a href={links.phone} className={contactLinkClassName}>
              {site.phoneDisplay}
            </a>
            <br />
            {site.locality}, {site.region}
          </address>
        </div>
      </Container>
    </section>
  );
}
