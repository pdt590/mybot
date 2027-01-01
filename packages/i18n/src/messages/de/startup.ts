import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot konnte nicht starten",
  "startup.failedBody":
    "{message}\n\nDeine lokalen Daten wurden weder zurückgesetzt noch überschrieben. Schritte zur Wiederherstellung findest du in der Anleitung zur Fehlerbehebung.",
  "startup.damagedDataBody":
    "Die MyBot-Daten auf diesem Computer sind beschädigt, und MyBot kann sie nicht öffnen. Deine lokalen Daten wurden weder zurückgesetzt noch überschrieben.\n\nLösche den MyBot-Datenordner nicht. Erstelle eine Kopie davon, bevor du es erneut versuchst. Wenn MyBot nach mehreren Versuchen nicht öffnet, zeigt es ein Wiederherstellungsfenster. Dort kannst du die Diagnosedaten exportieren und die Datei mit deinem Bericht senden.",
  "startup.archiveChangedTitle": "MyBot-Dateien wurden geändert",
  "startup.archiveChangedBody":
    "Ein anderes Programm hat die MyBot-Datei app.asar geändert. MyBot läuft jetzt, startet aber nicht mehr, wenn du es beendest.\n\nInstalliere MyBot erneut, um es zu reparieren. Deine lokalen Daten bleiben erhalten.",
  "startup.filesDamagedBody":
    "Einige MyBot-Dateien sind beschädigt oder fehlen.\n\nInstalliere MyBot erneut, um es zu reparieren. Deine lokalen Daten bleiben erhalten.",
  "startup.newerDataUpdatingTitle": "MyBot wird aktualisiert",
  "startup.newerDataUpdatingBody":
    "Eine neuere Version von MyBot hat deine Daten gespeichert. MyBot installiert die neueste Version und startet dann neu.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.newerDataTitle": "Neueste MyBot-Version installieren",
  "startup.newerDataBody":
    "Eine neuere Version von MyBot hat deine Daten gespeichert, und diese Version ({version}) kann sie nicht öffnen. Installiere die neueste Version, um deine Daten zu öffnen.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.newerDataQuit": "Beenden",
  "startup.newerDataLoopTitle": "Das neueste MyBot hat sich nicht geöffnet",
  "startup.newerDataLoopBody":
    "Eine neuere Version von MyBot hat deine Daten gespeichert, und diese Version ({version}) kann sie nicht öffnen. MyBot {loopVersion} wurde mehrmals hintereinander vor dem Öffnen beendet und wird daher nicht erneut installiert.\n\nInstalliere eine Version neuer als {loopVersion}, sobald eine verfügbar ist. Für Hilfe öffne die Anleitung.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.missingDataTitle": "MyBot findet deine Agenten und Chats nicht",
  "startup.missingDataBody":
    "Auf diesem Computer gibt es Agentenordner aus einer früheren Nutzung von MyBot, aber die Datendatei von MyBot fehlt. Wenn du fortfährst, startet MyBot ohne Agenten und ohne Chats. Die Agentenordner bleiben erhalten.\n\nWenn du ein Backup hast, beende MyBot und stelle zuerst den Datenordner von MyBot wieder her.",
  "startup.missingDataStart": "Leer starten",
  "startup.windowBlockedTitle": "MyBot konnte sein Fenster nicht öffnen",
  "startup.windowBlockedBody":
    "Sicherheitssoftware auf diesem Computer hat wahrscheinlich das MyBot-Fenster gestoppt. Installiere die neueste Version von MyBot und starte sie dann erneut. Wenn MyBot danach nicht öffnet, füge MyBot.exe in deiner Sicherheitssoftware als vertrauenswürdige Anwendung hinzu. Die intelligente App-Steuerung in der Windows-Sicherheit hat dafür keine Einstellung.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.windowBlockedUpdatingBody":
    "Sicherheitssoftware auf diesem Computer hat wahrscheinlich das MyBot-Fenster gestoppt. MyBot installiert die neueste Version und startet dann neu.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.recoveryWindowTitle": "MyBot-Wiederherstellung",
  "startup.recoveryTitle": "MyBot wurde nicht geöffnet",
  "startup.recoveryBody": {
    one: "MyBot {version} wurde {count} Mal in Folge vor dem Öffnen beendet. Deine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
    other:
      "MyBot {version} wurde {count} Mal in Folge vor dem Öffnen beendet. Deine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  },
  "startup.recoveryHint":
    "Versuche es erneut oder installiere die letzte Version, die sich geöffnet hat. Für Hilfe exportiere die Diagnosedaten und sende die Datei mit deinem Bericht.",
  "startup.recoveryHintLatest":
    "MyBot hat keine frühere Version gefunden, die deine Daten öffnen kann. Versuche es erneut oder installiere die neueste Version. Für Hilfe exportiere die Diagnosedaten und sende die Datei mit deinem Bericht.",
  "startup.recoveryHintDamagedData":
    "Die MyBot-Daten auf diesem Computer sind beschädigt. Eine andere MyBot-Version kann sie auch nicht öffnen. Lösche den Datenordner nicht: Öffne ihn und erstelle eine Kopie. Exportiere dann die Diagnosedaten und sende die Datei mit deinem Bericht.",
  "startup.recoveryRetry": "Wiederholen",
  "startup.recoveryExportDiagnostics": "Diagnose exportieren",
  "startup.recoveryOpenDataFolder": "Datenordner öffnen",
  "startup.recoveryQuit": "Beenden",
  "startup.recoveryDiagnosticsSaved": "Die Diagnosedatei ist gespeichert.",
  "startup.recoveryActionFailed": "MyBot konnte diese Aktion nicht ausführen.",
  "startup.databaseTitle": "Deine Daten werden vorbereitet",
  "startup.databaseBody": "MyBot öffnet sich danach von selbst.",
  "startup.databaseReading": "Daten werden gelesen",
  "startup.databaseReadAmount": "{read} von {total}",
  "startup.databaseUpdating": "Daten werden für diese Version aktualisiert",
  "startup.databaseChecking": "Daten werden auf Schäden geprüft",
} as const satisfies PartialTranslation<typeof source>;
