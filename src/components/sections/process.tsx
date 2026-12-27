import { DetailList } from "@/components/ui/detail-list";
import { Section } from "@/components/ui/section";
import { processSteps, technologies } from "@/lib/data";

const techList = new Intl.ListFormat("pt-BR").format(technologies);

export function Process() {
  return (
    <Section
      id="processo"
      headingId="processo-heading"
      title="Como trabalhamos"
      description={
        <>
          <p>
            Você fala direto com quem desenvolve. O sistema chega em partes, e
            dá para usar as primeiras antes de o projeto terminar.
          </p>
          <p id="tecnologias" className="mt-4 scroll-mt-24">
            No dia a dia usamos {techList}.
          </p>
        </>
      }
    >
      <DetailList as="ol" items={processSteps} />
    </Section>
  );
}
