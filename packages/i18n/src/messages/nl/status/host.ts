import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "MyBot kan de opgeslagen sessie niet lezen. De oorspronkelijke sleutelbos is mogelijk vergrendeld of ontbreekt. Herstel de toegang en start de server opnieuw voordat je je opnieuw aanmeldt of de Kluis opnieuw instelt.",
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
  "status.host.computerLinkEmailSubject": "Stel MyBot in op je computer",
  "status.host.computerLinkEmailIntro": "Open deze e-mail op je computer. Je telefoon wacht erop.",
  "status.host.computerLinkEmailStepInstall": "Download en installeer MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Log in met dit e-mailadres.",
  "status.host.computerLinkEmailStepPhone": "Ga terug naar je telefoon. Die verbindt vanzelf.",
  "status.host.computerLinkEmailDownload": "Download MyBot",
  "status.host.computerLinkEmailFooter": "Je krijgt deze e-mail omdat je erom vroeg in de MyBot-app op je telefoon.",
  "status.host.signalLost": "Andere apparaten kunnen deze MyBot nu niet bereiken. Hij maakt opnieuw verbinding.",
  "status.host.stopping": "Deze MyBot privé maken…",
  "status.host.private": "Deze MyBot is privé.",
  "status.host.removed": "Deze MyBot is uit je account verwijderd. Publiceer hem opnieuw om hem te delen.",
} as const satisfies PartialTranslation<typeof source>;
