import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

interface SectionProps {
  id?: string;
  headingId: string;
  title: string;
  description?: ReactNode;
  /** "side": título na coluna da esquerda. "top": título acima, conteúdo na largura toda. */
  layout?: "side" | "top";
  tone?: "plain" | "wash";
  children: ReactNode;
}

export function Section({
  id,
  headingId,
  title,
  description,
  layout = "side",
  tone = "plain",
  children,
}: SectionProps) {
  const heading = (
    <div className={layout === "top" ? "max-w-2xl" : undefined}>
      <h2
        id={headingId}
        className="text-3xl font-medium tracking-[-0.03em] text-balance text-ink sm:text-[2.75rem] sm:leading-[1.1]"
      >
        {title}
      </h2>
      {description ? (
        <div className="mt-5 max-w-prose text-lg leading-relaxed">
          {description}
        </div>
      ) : null}
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-16 py-16 sm:py-24 ${tone === "wash" ? "mx-2 rounded-[2rem] bg-wash sm:mx-4 sm:rounded-[2.5rem]" : ""}`}
    >
      <Container>
        {layout === "side" ? (
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[2fr_3fr]">
            {heading}
            <div className="min-w-0">{children}</div>
          </div>
        ) : (
          <>
            {heading}
            <div className="mt-12">{children}</div>
          </>
        )}
      </Container>
    </section>
  );
}
