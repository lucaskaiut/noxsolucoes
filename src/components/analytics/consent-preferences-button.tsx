"use client";

import { resetConsent } from "@/analytics/consent";
import { buttonClassName } from "@/components/ui/button-styles";

/** Reabre o banner de cookies para o visitante mudar a escolha feita antes. */
export function ConsentPreferencesButton() {
  return (
    <button
      type="button"
      onClick={resetConsent}
      className={buttonClassName("secondary")}
    >
      Alterar preferências de cookies
    </button>
  );
}
