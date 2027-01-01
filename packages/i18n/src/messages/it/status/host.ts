import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "MyBot non riesce a leggere la sessione salvata. Il portachiavi originale potrebbe essere bloccato o mancante. Ripristina l’accesso e riavvia il server prima di accedere di nuovo o reimpostare la cassaforte.",
  "status.host.registered": "Questo MyBot è stato registrato per l’accesso WebRTC.",
  "status.host.keyRotated": "Chiave del server cambiata. I dispositivi associati restano associati.",
  "status.host.identityUpdated": "L’identità del server è stata aggiornata.",
  "status.host.starting": "Avvio dell’host WebRTC…",
  "status.host.ready": "Questo MyBot è pronto ad accettare connessioni WebRTC.",
  "status.host.readyEmailSubject": "Il tuo server MyBot è pronto",
  "status.host.readyEmailTitle": "Il tuo server è pronto",
  "status.host.readyEmailInstructions":
    "Accedi a MyBot con questo indirizzo email. Poi seleziona {name} dall’elenco dei tuoi server.",
  "status.host.readyEmailOpen": "Vai a MyBot",
  "status.host.readyEmailHelp": "Ti serve aiuto? Rispondi a questa email.",
  "status.host.readyEmailFooter": "Hai ricevuto questa email perché hai ordinato un server personalizzato.",
  "status.host.computerLinkEmailSubject": "Configura MyBot sul tuo computer",
  "status.host.computerLinkEmailIntro": "Apri questa email sul computer. Il tuo telefono lo sta aspettando.",
  "status.host.computerLinkEmailStepInstall": "Scarica e installa MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Accedi con questo indirizzo email.",
  "status.host.computerLinkEmailStepPhone": "Torna al telefono. Si collega da solo.",
  "status.host.computerLinkEmailDownload": "Scarica MyBot",
  "status.host.computerLinkEmailFooter": "Ricevi questa email perché l'hai richiesta nell'app MyBot sul telefono.",
  "status.host.signalLost": "Gli altri dispositivi non possono raggiungere questo MyBot ora. Si ricollega.",
  "status.host.stopping": "Rendo privato questo MyBot…",
  "status.host.private": "Questo MyBot è riservato.",
  "status.host.removed": "Questo MyBot è stato rimosso dal tuo account. Pubblicalo di nuovo per condividerlo.",
} as const satisfies PartialTranslation<typeof source>;
