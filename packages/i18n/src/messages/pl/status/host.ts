import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "MyBot nie może odczytać zapisanej sesji. Pierwotny zbiór kluczy może być zablokowany lub niedostępny. Przywróć do niego dostęp i uruchom serwer ponownie przed ponownym logowaniem lub zresetowaniem sejfu.",
  "status.host.registered": "Zarejestrowano ten MyBot do dostępu przez WebRTC.",
  "status.host.keyRotated": "Zmieniono klucz serwera. Sparowane urządzenia pozostają sparowane.",
  "status.host.identityUpdated": "Zaktualizowano tożsamość serwera.",
  "status.host.starting": "Uruchamianie hosta WebRTC…",
  "status.host.ready": "Ten MyBot jest gotowy na połączenia WebRTC.",
  "status.host.readyEmailSubject": "Twój serwer MyBot jest gotowy",
  "status.host.readyEmailTitle": "Twój serwer jest gotowy",
  "status.host.readyEmailInstructions":
    "Zaloguj się do MyBot za pomocą tego adresu e-mail. Następnie wybierz {name} z listy serwerów.",
  "status.host.readyEmailOpen": "Przejdź do MyBot",
  "status.host.readyEmailHelp": "Potrzebujesz pomocy? Odpowiedz na tę wiadomość.",
  "status.host.readyEmailFooter": "Otrzymujesz tę wiadomość w związku z zamówieniem serwera o własnej konfiguracji.",
  "status.host.computerLinkEmailSubject": "Skonfiguruj MyBot na komputerze",
  "status.host.computerLinkEmailIntro": "Otwórz tę wiadomość na komputerze. Twój telefon na niego czeka.",
  "status.host.computerLinkEmailStepInstall": "Pobierz i zainstaluj MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Zaloguj się tym adresem e-mail.",
  "status.host.computerLinkEmailStepPhone": "Wróć do telefonu. Połączy się sam.",
  "status.host.computerLinkEmailDownload": "Pobierz MyBot",
  "status.host.computerLinkEmailFooter":
    "Otrzymujesz tę wiadomość, bo poproszono o nią w aplikacji MyBot na twoim telefonie.",
  "status.host.signalLost": "Inne urządzenia nie mogą teraz połączyć się z tym MyBotem. Łączy się ponownie.",
  "status.host.stopping": "Ustawianie tego serwera MyBot jako prywatnego…",
  "status.host.private": "Ten MyBot jest prywatny.",
  "status.host.removed": "Ten MyBot został usunięty z Twojego konta. Opublikuj go ponownie, aby go udostępnić.",
} as const satisfies PartialTranslation<typeof source>;
