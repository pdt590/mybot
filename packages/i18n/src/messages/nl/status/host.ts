import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "Deze MyBot is geregistreerd voor WebRTC-toegang.",
  "status.host.keyRotated": "Serversleutel gewijzigd. Gekoppelde apparaten blijven gekoppeld.",
  "status.host.identityUpdated": "Serveridentiteit bijgewerkt.",
  "status.host.starting": "WebRTC-host starten…",
  "status.host.ready": "Deze MyBot is klaar voor WebRTC-verbindingen.",
  "status.host.readyEmailSubject": "Je MyBot-server is klaar",
  "status.host.readyEmailTitle": "Je server is klaar",
  "status.host.readyEmailInstructions":
    "Meld je met dit e-mailadres aan bij MyBot. Selecteer daarna {name} in je serverlijst.",
  "status.host.readyEmailOpen": "Naar MyBot",
  "status.host.readyEmailHelp": "Hulp nodig? Beantwoord deze e-mail.",
  "status.host.readyEmailFooter": "Je ontvangt deze e-mail omdat je een server op maat hebt besteld.",
  "status.host.signalLost": "Andere apparaten kunnen deze MyBot nu niet bereiken. Hij maakt opnieuw verbinding.",
  "status.host.stopping": "Deze MyBot privé maken…",
  "status.host.private": "Deze MyBot is privé.",
  "status.host.removed": "Deze MyBot is uit je account verwijderd. Publiceer hem opnieuw om hem te delen.",
} as const satisfies PartialTranslation<typeof source>;
