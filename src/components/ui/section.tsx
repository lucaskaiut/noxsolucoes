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
        className="text-3xl font-semibold tracking-tight text-balance text-ink"
      >
        {title}
      </h2>
      {description ? (
        <div className="mt-4 max-w-prose text-base leading-relaxed">
          {description}
        </div>
      ) : null}
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-16 py-16 sm:py-20 ${tone === "wash" ? "bg-wash" : ""}`}
    >
      <Container>
        {layout === "side" ? (
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_2fr]">
            {heading}
            <div className="min-w-0">{children}</div>
          </div>
        ) : (
          <>
            {heading}
            <div className="mt-10">{children}</div>
          </>
        )}
      </Container>
    </section>
  );
}
