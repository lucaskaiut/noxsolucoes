import Image from "next/image";
import Link from "next/link";
import { Eclipse } from "@/components/ui/eclipse";
import { textLinkClassName } from "@/components/ui/link-styles";
import { Section } from "@/components/ui/section";
import { services } from "@/lib/data";

const linkClassName =
  "after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-600";

export function Services() {
  const [systems, ai, ...others] = services;

  return (
    <Section
      id="servicos"
      headingId="servicos-heading"
      title="O que fazemos"
      layout="top"
      description={
        <p>
          Muitos projetos misturam mais de um item. Se você não sabe em qual o
          seu se encaixa,{" "}
          <a href="#contato" className={textLinkClassName}>
            conte o problema
          </a>{" "}
          e a gente indica o caminho.
        </p>
      }
    >
      <div className="grid gap-4 lg:grid-cols-6">
        <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-tint pt-8 sm:pt-10 lg:col-span-4">
          <div className="px-7 sm:px-10">
            <h3 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              <Link href={systems.href} className={linkClassName}>
                {systems.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed">
              {systems.description}
            </p>
          </div>
          <div className="relative mt-8 ml-7 h-52 overflow-hidden rounded-tl-2xl shadow-2xl shadow-brand-700/20 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none sm:ml-10 sm:h-72">
            <Image
              src="/images/vulcano.png"
              alt="Tela de custos do Vulcano, sistema de RH"
              fill
              className="object-cover object-left-top"
              sizes="(max-width: 1024px) 100vw, 720px"
            />
          </div>
        </article>

        <article className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-night p-7 sm:p-10 lg:col-span-2">
          <Eclipse className="-top-20 -right-20 w-64 lg:-top-16 lg:w-72 text-brand-600 transition-transform duration-700 ease-out group-hover:-translate-x-3 group-hover:translate-y-3 motion-reduce:transition-none" />
          <h3 className="relative text-2xl font-medium tracking-tight text-white sm:text-3xl">
            <Link href={ai.href} className={linkClassName}>
              {ai.title}
            </Link>
          </h3>
          <p className="relative mt-3 text-lg leading-relaxed text-lilac">
            {ai.description}
          </p>
        </article>

        {others.map((service) => (
          <article
            key={service.href}
            className="relative rounded-3xl bg-wash p-7 transition-colors hover:bg-tint sm:p-8 lg:col-span-2"
          >
            <h3 className="text-xl font-medium tracking-tight text-ink">
              <Link href={service.href} className={linkClassName}>
                {service.title}
              </Link>
            </h3>
            <p className="mt-2 leading-relaxed">{service.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
