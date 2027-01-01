import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Nie udało się uruchomić MyBot",
  "startup.failedBody":
    "{message}\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane. Kroki przywracania znajdziesz w przewodniku rozwiązywania problemów.",
  "startup.damagedDataBody":
    "Dane MyBot na tym komputerze są uszkodzone i MyBot nie może ich otworzyć. Twoje lokalne dane nie zostały zresetowane ani nadpisane.\n\nNie usuwaj folderu danych MyBot. Zrób jego kopię, zanim spróbujesz ponownie. Jeśli MyBot nie otworzy się po kilku próbach, pokaże okno odzyskiwania. Tam możesz wyeksportować diagnostykę i wysłać plik ze zgłoszeniem.",
  "startup.archiveChangedTitle": "Pliki MyBot zostały zmienione",
  "startup.archiveChangedBody":
    "Inny program zmienił plik app.asar MyBot. MyBot działa teraz, ale nie uruchomi się po zamknięciu.\n\nAby naprawić MyBot, zainstaluj go ponownie. Twoje lokalne dane zostaną zachowane.",
  "startup.filesDamagedBody":
    "Niektóre pliki MyBot są uszkodzone lub ich brakuje.\n\nAby naprawić MyBot, zainstaluj go ponownie. Twoje lokalne dane zostaną zachowane.",
  "startup.newerDataUpdatingTitle": "Aktualizowanie MyBot",
  "startup.newerDataUpdatingBody":
    "Nowsza wersja MyBot zapisała Twoje dane. MyBot instaluje najnowszą wersję, a potem uruchomi się ponownie.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.newerDataTitle": "Zainstaluj najnowszy MyBot",
  "startup.newerDataBody":
    "Nowsza wersja MyBot zapisała Twoje dane, a ta wersja ({version}) nie może ich otworzyć. Zainstaluj najnowszą wersję, aby otworzyć swoje dane.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.newerDataQuit": "Zakończ",
  "startup.newerDataLoopTitle": "Najnowszy MyBot się nie otworzył",
  "startup.newerDataLoopBody":
    "Nowsza wersja MyBot zapisała Twoje dane, a ta wersja ({version}) nie może ich otworzyć. MyBot {loopVersion} kilka razy z rzędu zatrzymał się przed otwarciem, więc nie zostanie zainstalowany ponownie.\n\nZainstaluj wersję nowszą niż {loopVersion}, gdy będzie dostępna. Aby uzyskać pomoc, otwórz przewodnik.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.missingDataTitle": "MyBot nie może znaleźć Twoich agentów i czatów",
  "startup.missingDataBody":
    "Na tym komputerze są foldery agentów z wcześniejszego używania MyBot, ale brakuje pliku danych MyBot. Jeśli będziesz kontynuować, MyBot uruchomi się bez agentów i bez czatów. Foldery agentów pozostaną.\n\nJeśli masz kopię zapasową, zakończ MyBot i najpierw przywróć folder danych MyBot.",
  "startup.missingDataStart": "Uruchom pusty",
  "startup.windowBlockedTitle": "MyBot nie mógł otworzyć okna",
  "startup.windowBlockedBody":
    "Oprogramowanie zabezpieczające na tym komputerze prawdopodobnie zatrzymało okno MyBot. Zainstaluj najnowszą wersję MyBot, a następnie uruchom go ponownie. Jeśli MyBot nadal się nie otwiera, dodaj MyBot.exe jako zaufaną aplikację w oprogramowaniu zabezpieczającym. Inteligentna kontrola aplikacji w Zabezpieczeniach Windows nie ma takiego ustawienia.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.windowBlockedUpdatingBody":
    "Oprogramowanie zabezpieczające na tym komputerze prawdopodobnie zatrzymało okno MyBot. MyBot instaluje najnowszą wersję, a potem uruchomi się ponownie.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.recoveryWindowTitle": "Odzyskiwanie MyBot",
  "startup.recoveryTitle": "MyBot się nie otworzył",
  "startup.recoveryBody": {
    one: "MyBot {version} zatrzymał się przed otwarciem {count} raz z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
    few: "MyBot {version} zatrzymał się przed otwarciem {count} razy z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
    many: "MyBot {version} zatrzymał się przed otwarciem {count} razy z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
    other:
      "MyBot {version} zatrzymał się przed otwarciem {count} razy z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
  },
  "startup.recoveryHint":
    "Spróbuj ponownie albo zainstaluj ostatnią wersję, która się otwierała. Aby uzyskać pomoc, wyeksportuj diagnostykę i wyślij plik ze zgłoszeniem.",
  "startup.recoveryHintLatest":
    "MyBot nie znalazł wcześniejszej wersji, która może otworzyć Twoje dane. Spróbuj ponownie albo zainstaluj najnowszą wersję. Aby uzyskać pomoc, wyeksportuj diagnostykę i wyślij plik ze zgłoszeniem.",
  "startup.recoveryHintDamagedData":
    "Dane MyBot na tym komputerze są uszkodzone. Inna wersja MyBot też ich nie otworzy. Nie usuwaj folderu danych: otwórz go i zrób kopię. Potem wyeksportuj diagnostykę i wyślij plik ze zgłoszeniem.",
  "startup.recoveryRetry": "Spróbuj ponownie",
  "startup.recoveryExportDiagnostics": "Eksportuj diagnostykę",
  "startup.recoveryOpenDataFolder": "Otwórz folder danych",
  "startup.recoveryQuit": "Zakończ",
  "startup.recoveryDiagnosticsSaved": "Plik diagnostyki został zapisany.",
  "startup.recoveryActionFailed": "MyBot nie mógł wykonać tej czynności.",
  "startup.databaseTitle": "Przygotowywanie Twoich danych",
  "startup.databaseBody": "MyBot otworzy się sam, gdy to się skończy.",
  "startup.databaseReading": "Odczytywanie danych",
  "startup.databaseReadAmount": "{read} z {total}",
  "startup.databaseUpdating": "Aktualizowanie danych do tej wersji",
  "startup.databaseChecking": "Sprawdzanie, czy dane nie są uszkodzone",
} as const satisfies PartialTranslation<typeof source>;
