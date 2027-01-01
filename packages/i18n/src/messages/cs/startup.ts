import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot se nepodařilo spustit",
  "startup.failedBody":
    "{message}\n\nVaše místní data nebyla resetována ani přepsána. Postup obnovení najdete v průvodci řešením potíží.",
  "startup.damagedDataBody":
    "Data aplikace MyBot v tomto počítači jsou poškozena a MyBot je nemůže otevřít. Vaše místní data nebyla resetována ani přepsána.\n\nNemažte datovou složku MyBot. Než to zkusíte znovu, udělejte si její kopii. Pokud se MyBot po několika pokusech neotevře, zobrazí okno pro obnovení. V něm můžete exportovat diagnostiku a poslat soubor spolu s hlášením.",
  "startup.archiveChangedTitle": "Soubory aplikace MyBot byly změněny",
  "startup.archiveChangedBody":
    "Jiný program změnil soubor app.asar aplikace MyBot. MyBot teď běží, ale po ukončení se už neotevře.\n\nChcete-li MyBot opravit, nainstalujte ho znovu. Vaše místní data zůstanou zachována.",
  "startup.filesDamagedBody":
    "Některé soubory aplikace MyBot jsou poškozené nebo chybí.\n\nChcete-li MyBot opravit, nainstalujte ho znovu. Vaše místní data zůstanou zachována.",
  "startup.newerDataUpdatingTitle": "Aktualizace aplikace MyBot",
  "startup.newerDataUpdatingBody":
    "Vaše data uložila novější verze aplikace MyBot. MyBot nainstaluje nejnovější verzi a pak se znovu otevře.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.newerDataTitle": "Nainstalujte nejnovější MyBot",
  "startup.newerDataBody":
    "Vaše data uložila novější verze aplikace MyBot a tato verze ({version}) je nedokáže otevřít. Chcete-li svá data otevřít, nainstalujte nejnovější verzi.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.newerDataQuit": "Ukončit",
  "startup.newerDataLoopTitle": "Nejnovější MyBot se neotevřel",
  "startup.newerDataLoopBody":
    "Vaše data uložila novější verze aplikace MyBot a tato verze ({version}) je nedokáže otevřít. MyBot {loopVersion} se několikrát za sebou zastavil před otevřením, proto se znovu neinstaluje.\n\nAž bude dostupná verze novější než {loopVersion}, nainstalujte ji. Nápovědu najdete v průvodci.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.missingDataTitle": "MyBot nemůže najít vaše agenty a chaty",
  "startup.missingDataBody":
    "Tento počítač obsahuje složky agentů z dřívějšího používání aplikace MyBot, ale datový soubor MyBot chybí. Pokud budete pokračovat, MyBot se spustí bez agentů a bez chatů. Složky agentů zůstanou zachovány.\n\nPokud máte zálohu, nejprve ukončete MyBot a obnovte datovou složku MyBot.",
  "startup.missingDataStart": "Spustit prázdné",
  "startup.windowBlockedTitle": "MyBot nemohl otevřít své okno",
  "startup.windowBlockedBody":
    "Bezpečnostní software v tomto počítači pravděpodobně zablokoval okno aplikace MyBot. Nainstalujte nejnovější verzi aplikace MyBot a pak ji spusťte znovu. Pokud se MyBot stále neotevře, přidejte ve svém bezpečnostním softwaru MyBot.exe jako důvěryhodnou aplikaci. Funkce Smart App Control v Zabezpečení Windows pro toto nemá nastavení.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.windowBlockedUpdatingBody":
    "Bezpečnostní software v tomto počítači pravděpodobně zablokoval okno aplikace MyBot. MyBot nainstaluje nejnovější verzi a pak se znovu otevře.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.recoveryWindowTitle": "Obnovení aplikace MyBot",
  "startup.recoveryTitle": "MyBot se neotevřel",
  "startup.recoveryBody": {
    one: "MyBot {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
    few: "MyBot {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
    many: "MyBot {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
    other:
      "MyBot {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
  },
  "startup.recoveryHint":
    "Zkuste to znovu nebo nainstalujte poslední verzi, která se otevřela. Chcete-li pomoc, exportujte diagnostiku a pošlete soubor spolu s hlášením.",
  "startup.recoveryHintLatest":
    "MyBot nenašel žádnou starší verzi, která by dokázala otevřít vaše data. Zkuste to znovu nebo nainstalujte nejnovější verzi. Chcete-li pomoc, exportujte diagnostiku a pošlete soubor spolu s hlášením.",
  "startup.recoveryHintDamagedData":
    "Data aplikace MyBot v tomto počítači jsou poškozena. Jiná verze aplikace MyBot je nemůže otevřít. Datovou složku nemažte: otevřete ji a udělejte si kopii. Pak exportujte diagnostiku a pošlete soubor spolu s hlášením.",
  "startup.recoveryRetry": "Zkusit znovu",
  "startup.recoveryExportDiagnostics": "Exportovat diagnostiku",
  "startup.recoveryOpenDataFolder": "Otevřít datovou složku",
  "startup.recoveryQuit": "Ukončit",
  "startup.recoveryDiagnosticsSaved": "Soubor diagnostiky byl uložen.",
  "startup.recoveryActionFailed": "MyBot nemohl tuto akci provést.",
  "startup.databaseTitle": "Příprava vašich dat",
  "startup.databaseBody": "Jakmile bude vše hotovo, MyBot se sám otevře.",
  "startup.databaseReading": "Čtení vašich dat",
  "startup.databaseReadAmount": "{read} z {total}",
  "startup.databaseUpdating": "Aktualizace vašich dat pro tuto verzi",
  "startup.databaseChecking": "Kontrola vašich dat na poškození",
} as const satisfies PartialTranslation<typeof source>;
