import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/messaging";

export const messages = {
  "messaging.help.invalid_token":
    "Slack už v tomto pracovním prostoru nepřijímá MyBot. Možná byl odinstalován. Připojte pracovní prostor znovu.",
  "messaging.help.secret_storage_unavailable":
    "MyBot nemůže přečíst uložené tokeny na tomto počítači. Odpojte pracovní prostor a poté jej znovu připojte.",
  "messaging.help.relay_unavailable":
    "MyBot nemůže na tomto počítači přijímat události Slack. Přihlaste se, pojmenujte tento počítač v Nastavení serveru a nechte MyBot otevřený.",
  "messaging.help.not_linked":
    "Tento pracovní prostor není propojen s tímto serverem. Propojte jej volbou Znovu připojit.",
  "messaging.discordHelp.invalid_token":
    "Discord už na tomto serveru Discord nepřijímá MyBot. Možná byl odebrán. Připojte server Discord znovu.",
  "messaging.discordHelp.secret_storage_unavailable":
    "MyBot nemůže přečíst uložené tokeny na tomto počítači. Odpojte server Discord a poté jej znovu připojte.",
  "messaging.discordHelp.relay_unavailable":
    "MyBot nemůže na tomto počítači přijímat události Discord. Přihlaste se, pojmenujte tento počítač v Nastavení serveru a nechte MyBot otevřený.",
  "messaging.discordHelp.not_linked":
    "Tento server Discord není propojen s tímto serverem MyBot. Propojte jej volbou Znovu připojit.",
} as const satisfies PartialTranslation<typeof source>;
