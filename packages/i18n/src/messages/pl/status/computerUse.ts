import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Sterownik Sterowania komputerem się nie uruchomił. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer":
    "Sterownik Sterowania komputerem zatrzymał się, zanim zdążył odpowiedzieć.",
  "status.computerUse.driverNoAnswer": "Sterownik Sterowania komputerem nie odpowiedział. {reason}",
  "status.computerUse.driverStopped": "Sterownik Sterowania komputerem się zatrzymał.",
  "status.computerUse.unsupported": "Sterowanie komputerem jest dostępne w systemach macOS, Windows i Linux.",
  "status.computerUse.driverMissing": "Ta wersja MyBot nie zawiera sterownika Sterowania komputerem.",
  "status.computerUse.restartServer":
    "macOS blokuje klikanie i pisanie, chociaż oba uprawnienia są włączone. W MyBot na tym Macu kliknij ten serwer prawym przyciskiem myszy i wybierz „Uruchom ponownie serwer”. Jeśli to się powtórzy, usuń MyBot z „Dostępności” („Obejście ochrony systemowej i aplikacji” w macOS 27), dodaj go ponownie i uruchom ponownie serwer.",
  "status.computerUse.restartApp":
    "macOS blokuje klikanie i pisanie, chociaż oba uprawnienia są włączone. W MyBot na tym Macu otwórz Ustawienia > Sterowanie PC i wybierz „Uruchom ponownie MyBot”. Jeśli to się powtórzy, usuń MyBot z „Dostępności” („Obejście ochrony systemowej i aplikacji” w macOS 27), dodaj go ponownie i uruchom ponownie MyBot.",
  "status.computerUse.inputRefused":
    "Na tym pulpicie MyBot nie może pisać ani klikać w innych aplikacjach. Przy zadaniach na stronach internetowych poproś agenta, aby użył przeglądarki MyBot.",
  "status.computerUse.progressActing": "Korzysta z aplikacji na tym komputerze…",
  "status.computerUse.progressDeciding": "Wybiera następny krok w aplikacji…",
} as const satisfies PartialTranslation<typeof source>;
