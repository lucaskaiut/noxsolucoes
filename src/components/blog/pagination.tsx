import { ButtonLink } from "@/components/ui/button-link";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  lastPage: number;
}

export function Pagination({ basePath, currentPage, lastPage }: PaginationProps) {
  if (lastPage <= 1) return null;

  return (
    <nav aria-label="Paginação" className="mt-10 flex items-center gap-4">
      {currentPage > 1 ? (
        <ButtonLink
          href={`${basePath}?page=${currentPage - 1}`}
          variant="secondary"
        >
          Anterior
        </ButtonLink>
      ) : null}
      <span className="text-sm text-muted">
        Página {currentPage} de {lastPage}
      </span>
      {currentPage < lastPage ? (
        <ButtonLink
          href={`${basePath}?page=${currentPage + 1}`}
          variant="secondary"
        >
          Próxima
        </ButtonLink>
      ) : null}
    </nav>
  );
}
