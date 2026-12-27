import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/icons";
import { textLinkClassName } from "@/components/ui/link-styles";
import { links, site } from "@/lib/site";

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
      className="scroll-mt-16 bg-wash py-16 sm:py-20"
    >
      <Container>
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="contato-heading"
              className="text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl"
            >
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={links.whatsappQuote}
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
                variant="secondary"
                data-analytics-event={payload ? "generate_lead" : undefined}
                data-analytics-payload={payload}
              >
                Pedir orçamento por e-mail
              </ButtonLink>
            </div>
          </div>
          <address className="not-italic leading-loose">
            <a href={`mailto:${site.email}`} className={textLinkClassName}>
              {site.email}
            </a>
            <br />
            <a href={links.phone} className={textLinkClassName}>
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
