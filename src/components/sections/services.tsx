import Link from "next/link";
import { quietLinkClassName } from "@/components/ui/link-styles";
import { Section } from "@/components/ui/section";
import { services } from "@/lib/data";

export function Services() {
  return (
    <Section
      id="servicos"
      headingId="servicos-heading"
      title="O que fazemos"
      description={
        <p>
          Muitos projetos misturam mais de um item desta lista. Se você não sabe
          em qual o seu se encaixa,{" "}
          <a
            href="#contato"
            className="font-medium text-brand-600 underline underline-offset-4 hover:text-brand-700"
          >
            conte o problema
          </a>{" "}
          e a gente indica o caminho.
        </p>
      }
    >
      <ul className="divide-y divide-line border-y border-line">
        {services.map((service) => (
          <li
            key={service.href}
            className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[2fr_3fr]"
          >
            <h3 className="text-xl font-medium text-ink">
              <Link href={service.href} className={quietLinkClassName}>
                {service.title}
              </Link>
            </h3>
            <p className="leading-relaxed">{service.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
