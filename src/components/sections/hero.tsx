import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eclipse } from "@/components/ui/eclipse";
import { WhatsAppIcon } from "@/components/ui/icons";
import { textLinkClassName } from "@/components/ui/link-styles";
import { links, site } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-heading" className="px-2 pt-20 sm:px-4">
      <div className="relative overflow-hidden rounded-[2rem] bg-night sm:rounded-[2.5rem]">
        <Eclipse className="-top-36 -right-44 w-80 text-brand-600 sm:-top-64 sm:-right-64 sm:w-[44rem] lg:-top-52 lg:-right-56 lg:w-[50rem]" />
        <Container className="relative pt-16 sm:pt-24">
          <h1
            id="hero-heading"
            className="max-w-3xl text-[2.75rem] leading-[1.03] font-medium tracking-[-0.04em] text-balance text-white sm:text-7xl"
          >
            Software sob medida para a rotina da sua empresa
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
            A Nox é uma software house de {site.locality}. Desde{" "}
            {site.foundingYear}, desenvolvemos sistemas web, aplicativos,
            integrações e agentes de IA para empresas de todo o Brasil.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={links.whatsapp}
              variant="light"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </ButtonLink>
            <ButtonLink href={links.email} variant="outline">
              Pedir orçamento
            </ButtonLink>
          </div>

          <Link
            href="/cases/vigia"
            aria-label="Ver o case do Vigia"
            className="group mt-14 block overflow-hidden rounded-t-2xl shadow-2xl shadow-black/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-20 sm:rounded-t-3xl"
          >
            <Image
              src="/images/vigia.png"
              alt="Painel de monitoramento do Vigia: mapa de Curitiba com os veículos rastreados e a lista de placas ao lado"
              width={1920}
              height={912}
              preload
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover object-left-top sm:aspect-[21/9]"
              sizes="(max-width: 640px) 160vw, 1088px"
            />
          </Link>
        </Container>
      </div>
      <p className="mt-4 px-4 text-center text-sm text-muted">
        Na tela, o{" "}
        <Link href="/cases/vigia" className={textLinkClassName}>
          Vigia
        </Link>
        , sistema para empresas de rastreamento veicular desenvolvido pela Nox.
      </p>
    </section>
  );
}
