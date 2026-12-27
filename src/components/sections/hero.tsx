import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/icons";
import { textLinkClassName } from "@/components/ui/link-styles";
import { links, site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      <Container>
        <h1
          id="hero-heading"
          className="max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-ink sm:text-6xl"
        >
          Software sob medida para a rotina da sua empresa
        </h1>
        <div className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-[3fr_2fr] lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">
            A Nox é uma software house de {site.locality}. Desde{" "}
            {site.foundingYear}, desenvolvemos sistemas web, aplicativos,
            integrações e agentes de IA para empresas de todo o Brasil.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink href={links.email} variant="secondary">
              Pedir orçamento
            </ButtonLink>
          </div>
        </div>

        <figure className="mt-12 sm:mt-16">
          <Image
            src="/images/vigia.png"
            alt="Painel de monitoramento do Vigia: mapa de Curitiba com os veículos rastreados e a lista de placas ao lado"
            width={1920}
            height={912}
            preload
            fetchPriority="high"
            className="w-full rounded border border-line"
            sizes="(max-width: 1152px) 100vw, 1088px"
          />
          <figcaption className="mt-3 text-sm text-muted">
            Vigia, sistema para empresas de rastreamento veicular desenvolvido
            pela Nox.{" "}
            <Link href="/cases/vigia" className={textLinkClassName}>
              Ver o case
            </Link>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
