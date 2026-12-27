/** Símbolo da logo em escala grande, usado como fundo recortado dos painéis. */
export function Eclipse({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="22 53 153 151"
      fill="currentColor"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <path d="M129.27,104.2 A52.64,52.64 0 1 0 75.2,158.27 A54.09,54.09 0 0 1 129.27,104.2 Z M84.58,158.29 A44.71,44.71 0 1 1 174,158.29 A44.71,44.71 0 1 1 84.58,158.29 Z" />
    </svg>
  );
}
