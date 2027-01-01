import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "MyBot ne peut pas lire la session enregistrée. Le trousseau de clés d’origine est peut-être verrouillé ou manquant. Rétablissez son accès et redémarrez le serveur avant de vous reconnecter ou de réinitialiser le coffre-fort.",
  "status.host.registered": "Cet MyBot est enregistré pour l’accès WebRTC.",
  "status.host.keyRotated": "Clé du serveur changée. Les appareils associés restent associés.",
  "status.host.identityUpdated": "Identité du serveur mise à jour.",
  "status.host.starting": "Démarrage de l’hôte WebRTC…",
  "status.host.ready": "Cet MyBot est prêt pour les connexions WebRTC.",
  "status.host.readyEmailSubject": "Votre serveur MyBot est prêt",
  "status.host.readyEmailTitle": "Votre serveur est prêt",
  "status.host.readyEmailInstructions":
    "Connectez-vous à MyBot avec cette adresse e-mail. Sélectionnez ensuite {name} dans votre liste de serveurs.",
  "status.host.readyEmailOpen": "Accéder à MyBot",
  "status.host.readyEmailHelp": "Besoin d’aide ? Répondez à cet e-mail.",
  "status.host.readyEmailFooter": "Vous avez reçu cet e-mail car vous avez commandé un serveur personnalisé.",
  "status.host.computerLinkEmailSubject": "Installez MyBot sur votre ordinateur",
  "status.host.computerLinkEmailIntro": "Ouvrez cet e-mail sur votre ordinateur. Votre téléphone l'attend.",
  "status.host.computerLinkEmailStepInstall": "Téléchargez et installez MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Connectez-vous avec cette adresse e-mail.",
  "status.host.computerLinkEmailStepPhone": "Revenez à votre téléphone. Il se connecte tout seul.",
  "status.host.computerLinkEmailDownload": "Télécharger MyBot",
  "status.host.computerLinkEmailFooter":
    "Vous recevez cet e-mail parce que vous l'avez demandé dans l'app MyBot sur votre téléphone.",
  "status.host.signalLost": "Les autres appareils ne peuvent pas joindre cet MyBot pour le moment. Il se reconnecte.",
  "status.host.stopping": "Passage de cet MyBot en mode privé…",
  "status.host.private": "Cet MyBot est privé.",
  "status.host.removed": "Cet MyBot a été retiré de votre compte. Publiez-le à nouveau pour le partager.",
} as const satisfies PartialTranslation<typeof source>;
