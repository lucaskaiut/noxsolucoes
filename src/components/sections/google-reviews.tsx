import Image from "next/image";
import { quietLinkClassName, textLinkClassName } from "@/components/ui/link-styles";
import { Section } from "@/components/ui/section";
import { getGoogleReviews } from "@/modules/google-reviews/google-reviews";

const ratingFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function Stars({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) {
  const filled = Math.round(rating);
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          className={`${className} ${index < filled ? "text-amber-500" : "text-line"}`}
          fill="currentColor"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

/** Não renderiza nada se a API não estiver configurada ou falhar. */
export async function GoogleReviews() {
  const summary = await getGoogleReviews();
  if (!summary || summary.reviews.length === 0) return null;

  const rating = ratingFormatter.format(summary.rating);
  const totalLabel = `${summary.total} ${summary.total === 1 ? "avaliação" : "avaliações"} no Google`;

  return (
    <Section
      id="avaliacoes"
      headingId="avaliacoes-heading"
      title="O que os clientes dizem"
      tone="wash"
      description={
        <>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-ink">{rating}</span>
            <Stars rating={summary.rating} />
            <span className="sr-only">Nota {rating} de 5, </span>
            {totalLabel}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {summary.mapsUrl ? (
              <a
                href={summary.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={textLinkClassName}
              >
                Ver no Google
              </a>
            ) : null}
            <a
              href={summary.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={textLinkClassName}
            >
              Avaliar a Nox
            </a>
          </p>
        </>
      }
    >
      <ul className="space-y-10">
        {summary.reviews.map((review) => (
          <li key={`${review.author}-${review.publishedAt ?? review.relativeTime}`}>
            <figure>
              <blockquote className="max-w-prose text-lg leading-relaxed whitespace-pre-line text-ink">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 text-sm">
                {review.authorPhoto ? (
                  <Image
                    src={review.authorPhoto}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full"
                  />
                ) : null}
                <div>
                  {review.authorUrl ? (
                    <a
                      href={review.authorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-medium text-ink ${quietLinkClassName}`}
                    >
                      {review.author}
                    </a>
                  ) : (
                    <span className="font-medium text-ink">{review.author}</span>
                  )}
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-muted">
                    <Stars rating={review.rating} className="h-3.5 w-3.5" />
                    <span className="sr-only">Nota {review.rating} de 5</span>
                    {review.relativeTime ? <span>{review.relativeTime}</span> : null}
                    {review.reviewUrl ? (
                      <a
                        href={review.reviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-ink"
                      >
                        Ver avaliação
                      </a>
                    ) : null}
                  </div>
                </div>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-muted">Fonte: Google Maps</p>
    </Section>
  );
}
