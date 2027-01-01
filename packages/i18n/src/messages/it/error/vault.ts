import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/vault";

export const messages = {
  "error.vault.closed": "MyBot non riesce a leggere il Vault. Impostazioni server > Vault indica cosa fare.",
} as const satisfies PartialTranslation<typeof source>;
