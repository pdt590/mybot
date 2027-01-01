import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot kan niet starten",
  "startup.failedBody":
    "{message}\n\nJe lokale gegevens zijn niet gereset of overschreven. Bekijk de handleiding voor probleemoplossing voor herstelstappen.",
  "startup.damagedDataBody":
    "De MyBot-gegevens op deze computer zijn beschadigd, en MyBot kan ze niet openen. Je lokale gegevens zijn niet teruggezet of overschreven.\n\nVerwijder de MyBot-gegevensmap niet. Maak er een kopie van voordat je het opnieuw probeert. Als MyBot na een paar pogingen niet opent, toont het een herstelvenster. Daar kun je de diagnose exporteren en het bestand meesturen met je melding.",
  "startup.archiveChangedTitle": "MyBot-bestanden zijn gewijzigd",
  "startup.archiveChangedBody":
    "Een ander programma heeft het MyBot-bestand app.asar gewijzigd. MyBot werkt nu, maar opent niet meer nadat je het afsluit.\n\nInstalleer MyBot opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.filesDamagedBody":
    "Sommige MyBot-bestanden zijn beschadigd of ontbreken.\n\nInstalleer MyBot opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.newerDataUpdatingTitle": "MyBot wordt bijgewerkt",
  "startup.newerDataUpdatingBody":
    "Een nieuwere versie van MyBot heeft je gegevens opgeslagen. MyBot installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataTitle": "Installeer de nieuwste MyBot",
  "startup.newerDataBody":
    "Een nieuwere versie van MyBot heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. Installeer de nieuwste versie om je gegevens te openen.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataQuit": "Stoppen",
  "startup.newerDataLoopTitle": "De nieuwste MyBot opende niet",
  "startup.newerDataLoopBody":
    "Een nieuwere versie van MyBot heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. MyBot {loopVersion} stopte meerdere keren achter elkaar voordat het opende, dus het wordt niet opnieuw geïnstalleerd.\n\nInstalleer een versie nieuwer dan {loopVersion} zodra er een beschikbaar is. Open de gids voor hulp.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.missingDataTitle": "MyBot kan je agents en chats niet vinden",
  "startup.missingDataBody":
    "Deze computer heeft agentmappen van een eerder gebruik van MyBot, maar het gegevensbestand van MyBot ontbreekt. Als je doorgaat, start MyBot zonder agents en zonder chats. De agentmappen blijven staan.\n\nHeb je een back-up, stop MyBot dan en zet eerst de gegevensmap van MyBot terug.",
  "startup.missingDataStart": "Leeg starten",
  "startup.windowBlockedTitle": "MyBot kon zijn venster niet openen",
  "startup.windowBlockedBody":
    "Beveiligingssoftware op deze computer heeft het MyBot-venster waarschijnlijk gestopt. Installeer de nieuwste versie van MyBot en start het daarna opnieuw. Opent MyBot dan nog steeds niet, voeg MyBot.exe dan in je beveiligingssoftware toe als vertrouwde toepassing. Slim app-beheer in Windows-beveiliging heeft hier geen instelling voor.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.windowBlockedUpdatingBody":
    "Beveiligingssoftware op deze computer heeft het MyBot-venster waarschijnlijk gestopt. MyBot installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.recoveryWindowTitle": "MyBot-herstel",
  "startup.recoveryTitle": "MyBot is niet geopend",
  "startup.recoveryBody": {
    one: "MyBot {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
    other:
      "MyBot {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
  },
  "startup.recoveryHint":
    "Probeer het opnieuw, of installeer de laatste versie die wel opende. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintLatest":
    "MyBot vond geen eerdere versie die je gegevens kan openen. Probeer het opnieuw, of installeer de nieuwste versie. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintDamagedData":
    "De MyBot-gegevens op deze computer zijn beschadigd. Een andere versie van MyBot kan ze ook niet openen. Verwijder de gegevensmap niet: open hem en maak een kopie. Exporteer daarna de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryRetry": "Opnieuw",
  "startup.recoveryExportDiagnostics": "Diagnose exporteren",
  "startup.recoveryOpenDataFolder": "Gegevensmap openen",
  "startup.recoveryQuit": "Stoppen",
  "startup.recoveryDiagnosticsSaved": "Het diagnosebestand is opgeslagen.",
  "startup.recoveryActionFailed": "MyBot kon deze actie niet uitvoeren.",
  "startup.databaseTitle": "Je gegevens worden voorbereid",
  "startup.databaseBody": "MyBot opent vanzelf als dit klaar is.",
  "startup.databaseReading": "Je gegevens worden gelezen",
  "startup.databaseReadAmount": "{read} van {total}",
  "startup.databaseUpdating": "Je gegevens worden bijgewerkt voor deze versie",
  "startup.databaseChecking": "Je gegevens worden op schade gecontroleerd",
} as const satisfies PartialTranslation<typeof source>;
