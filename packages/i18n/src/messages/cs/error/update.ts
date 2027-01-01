import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Aktualizace jsou dostupné v nainstalovaných desktopových verzích.",
  "error.update.notReady": "Aktualizace není připravena k instalaci.",
  "error.update.restartFailed": "MyBot se nemohl restartovat kvůli instalaci aktualizace.",
  "error.update.downloadStalled": "Stahování aktualizace přestalo reagovat. Zkuste to znovu.",
  "error.update.downloadStopped":
    "Stahování aktualizace se zastavilo. Zkontrolujte připojení k internetu a zkuste to znovu.",
  "error.update.downloadNotChecked": "MyBot aktualizaci stáhl, ale nemohl dokončit její ověření. Zkuste to znovu.",
  "error.update.installFailed":
    "Aktualizaci se nepodařilo nainstalovat. Ukončete a znovu otevřete MyBot a zkuste to znovu.",
  "error.update.notInstalled": "Poslední restart aktualizaci nenainstaloval. Restartujte aplikaci a zkuste to znovu.",
  "error.update.notInstalledAgain":
    "Aktualizace se opět nenainstalovala. Stáhněte si MyBot z openbot.run/download a nainstalujte jej ručně.",
  "error.update.needsAdministrator":
    "MyBot nemohl aktualizaci nainstalovat sám, protože macOS vyžaduje k nahrazení aplikace MyBot heslo správce. Klikněte v tomto počítači na Restartovat a zadejte heslo.",
  "error.update.downloadFailed": "Aktualizaci se nepodařilo stáhnout. Zkuste to znovu.",
  "error.update.signatureNotConfirmed":
    "MyBot nemohl aktualizaci ověřit. Zkuste to znovu. Pokud chyba přetrvá, stáhněte si MyBot z openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS nemohl ověřit podpis aktualizace. Stáhněte si MyBot z openbot.run/download a nainstalujte jej ručně.",
  "error.update.checkFailed": "Nepodařilo se zkontrolovat aktualizace. Zkuste to znovu.",
  "error.update.checkStalled": "Kontrola aktualizací přestala reagovat. Zkuste to znovu.",
  "error.update.checkOffline":
    "Nepodařilo se spojit se službou aktualizací. Zkontrolujte připojení k internetu a zkuste to znovu.",
  "error.update.checkUnavailable": "Služba aktualizací neodpověděla. MyBot to za několik minut zkusí sám znovu.",
  "error.update.checkUnavailableLater":
    "Služba aktualizací neodpověděla. MyBot to přibližně za hodinu zkusí sám znovu.",
  "error.update.checkNoRelease":
    "Pro tuto platformu nebyla nalezena žádná vydaná aktualizace. MyBot to za několik minut zkusí sám znovu.",
  "error.update.checkNoReleaseLater":
    "Pro tuto platformu nebyla nalezena žádná vydaná aktualizace. MyBot to přibližně za hodinu zkusí sám znovu.",
  "error.update.managedByNix": "Aktualizace této kopie aplikace MyBot instaluje Nix. Aktualizujte ji pomocí Nix.",
  "error.update.managedByHost":
    "Aktualizace na tomto Macu instaluje hostitel. Aktualizace zůstává připravená do další údržby hostitele.",
  "error.update.siblingSession":
    "Z této aplikace stále běží jiná relace MyBot. Nejprve ukončete MyBot ve všech ostatních uživatelských účtech macOS a poté aktualizaci nainstalujte znovu.",
  "error.update.siblingSessionSameAccount":
    "V tomto uživatelském účtu stále běží jiný proces MyBot. Ukončete jej a poté aktualizaci nainstalujte znovu.",
  "error.update.siblingCheckFailed": "Nepodařilo se ověřit ostatní relace MyBot. Před instalací to zkuste znovu.",
  "error.update.readOnlyLocation":
    "MyBot nemůže z tohoto umístění instalovat aktualizace. Ukončete MyBot. Ve Finderu přetáhněte MyBot do složky Aplikace (pokud už tam je, přetáhněte jej ven a zpět dovnitř). Poté MyBot otevřete a nainstalujte aktualizaci znovu.",
  "error.update.appImageMissing":
    "MyBot nemůže aktualizaci nainstalovat, protože jeho soubor AppImage byl přesunut, přejmenován nebo nahrazen. Ukončete MyBot a otevřete soubor AppImage znovu.",
  "error.update.appImageReadOnly":
    "MyBot nemůže instalovat aktualizace ve složce svého souboru AppImage. Ukončete MyBot, přesuňte soubor AppImage do složky ve své domovské složce, pak jej otevřete a aktualizaci nainstalujte znovu.",
  "error.update.remoteDisabled": "Aktualizace od správců serveru jsou na tomto počítači vypnuté.",
  "error.update.restartStarted": "MyBot se již restartuje kvůli instalaci aktualizace.",
  "error.update.alreadyRestarting": "MyBot se již restartuje.",
} as const satisfies PartialTranslation<typeof source>;
