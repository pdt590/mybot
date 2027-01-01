import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Der Treiber für die Computersteuerung wurde nicht gestartet. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer":
    "Der Treiber für die Computersteuerung wurde gestoppt, bevor er antworten konnte.",
  "status.computerUse.driverNoAnswer": "Der Treiber für die Computersteuerung hat nicht geantwortet. {reason}",
  "status.computerUse.driverStopped": "Der Treiber für die Computersteuerung wurde gestoppt.",
  "status.computerUse.unsupported": "Die Computersteuerung ist unter macOS, Windows und Linux verfügbar.",
  "status.computerUse.driverMissing": "Diese Version von MyBot enthält keinen Treiber für die Computersteuerung.",
  "status.computerUse.restartServer":
    "macOS blockiert Klicks und Eingaben, obwohl beide Berechtigungen erteilt sind. Klicke in MyBot auf diesem Mac mit der rechten Maustaste auf diesen Server und wähle „Server neu starten“. Wenn das wieder passiert, entferne MyBot aus „Bedienungshilfen“ (in macOS 27 „Umgehen von Schutzfunktionen für System und Apps“), füge es erneut hinzu und starte den Server neu.",
  "status.computerUse.restartApp":
    "macOS blockiert Klicks und Eingaben, obwohl beide Berechtigungen erteilt sind. Öffne in MyBot auf diesem Mac Einstellungen > PC-Steuerung und wähle „MyBot neu starten“. Wenn das wieder passiert, entferne MyBot aus „Bedienungshilfen“ (in macOS 27 „Umgehen von Schutzfunktionen für System und Apps“), füge es erneut hinzu und starte MyBot neu.",
  "status.computerUse.inputRefused":
    "Auf diesem Desktop kann MyBot in anderen Apps nicht tippen oder klicken. Bitte den Agenten bei Aufgaben auf Websites, den MyBot-Browser zu verwenden.",
  "status.computerUse.progressActing": "Eine App auf diesem Computer wird verwendet…",
  "status.computerUse.progressDeciding": "Der nächste Schritt in der App wird bestimmt…",
} as const satisfies PartialTranslation<typeof source>;
