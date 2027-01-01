import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Le pilote Computer Use n’a pas démarré. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "Le pilote Computer Use s’est arrêté avant de pouvoir répondre.",
  "status.computerUse.driverNoAnswer": "Le pilote Computer Use n’a pas répondu. {reason}",
  "status.computerUse.driverStopped": "Le pilote Computer Use s’est arrêté.",
  "status.computerUse.unsupported": "Computer Use est disponible sur macOS, Windows et Linux.",
  "status.computerUse.driverMissing": "Cette version d’MyBot ne contient pas de pilote Computer Use.",
  "status.computerUse.restartServer":
    "macOS bloque les clics et la saisie alors que les deux autorisations sont activées. Dans MyBot sur ce Mac, faites un clic droit sur ce serveur et sélectionnez « Redémarrer le serveur ». Si cela revient, retirez MyBot d’« Accessibilité » (« Ignorer les protections du système et des apps » sous macOS 27), ajoutez-le de nouveau et redémarrez le serveur.",
  "status.computerUse.restartApp":
    "macOS bloque les clics et la saisie alors que les deux autorisations sont activées. Dans MyBot sur ce Mac, ouvrez Réglages > Computer Use et sélectionnez « Redémarrer MyBot ». Si cela revient, retirez MyBot d’« Accessibilité » (« Ignorer les protections du système et des apps » sous macOS 27), ajoutez-le de nouveau et redémarrez MyBot.",
  "status.computerUse.inputRefused":
    "Sur ce bureau, MyBot ne peut pas taper ni cliquer dans d’autres apps. Pour les tâches sur des sites web, demandez à l’agent d’utiliser le navigateur MyBot.",
  "status.computerUse.progressActing": "Utilisation d’une application sur cet ordinateur…",
  "status.computerUse.progressDeciding": "Choix de la prochaine étape dans l’application…",
} as const satisfies PartialTranslation<typeof source>;
