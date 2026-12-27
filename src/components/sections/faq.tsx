import { FaqList } from "@/components/ui/faq-list";
import { Section } from "@/components/ui/section";
import { faqs } from "@/lib/data";

export function Faq() {
  return (
    <Section id="faq" headingId="faq-heading" title="Perguntas frequentes">
      <FaqList items={faqs} />
    </Section>
  );
}
