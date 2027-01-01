import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Pracuję nad tym…",
  "status.messaging.queued": "Oczekiwanie na zakończenie wcześniejszego żądania. Odpowiedź pojawi się tutaj.",
  "status.messaging.busy": "Czeka zbyt wiele żądań. Spróbuj ponownie później.",
  "status.messaging.requestRefused":
    "Wiadomość od {name} nie dotarła do agenta, bo czekało zbyt wiele żądań. Wyślij ją ponownie, gdy agent będzie wolny.",
  "status.messaging.failed": "MyBot nie mógł dokończyć tego żądania. Szczegóły są na hoście MyBot.",
  "status.messaging.stalled":
    "Agent przez długi czas nie robił postępów, więc MyBot zakończył to żądanie. Wyślij wiadomość ponownie.",
  "status.messaging.noAnswer": "MyBot zakończył pracę bez odpowiedzi tekstowej.",
  "status.messaging.answerNotPosted":
    "Agent skończył, ale MyBot nie mógł potwierdzić, że odpowiedź została tu opublikowana. Jeśli jej nie widzisz, wyślij wiadomość ponownie.",
  "status.messaging.answerNotConfirmed":
    "MyBot nie mógł potwierdzić, że ta odpowiedź została opublikowana, więc ta osoba mogła jej nie dostać.",
  "status.messaging.noAgent": "Żaden agent nie może tu jeszcze odpowiadać. Dodaj Slack Orchestrator w MyBot.",
  "status.messaging.delegated": "Członek zespołu nad tym pracuje. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedBehindOtherWork":
    "Członek zespołu zajmie się tym po zakończeniu bieżącej pracy. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedTo": "Członek zespołu {agent} nad tym pracuje. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedToBusy":
    "Członek zespołu {agent} zajmie się tym po zakończeniu bieżącej pracy. Odpowiedź pojawi się tutaj.",
  "status.messaging.stopped": "Zatrzymano.",
  "status.messaging.stop": "Zatrzymaj",
  "status.messaging.approvalTitle": "MyBot prosi o zatwierdzenie, aby kontynuować.",
  "status.messaging.approvalTitleTeammate": "Członek zespołu {agent} prosi o zatwierdzenie, aby kontynuować.",
  "status.messaging.approvalCommand": "Uruchomienie polecenia",
  "status.messaging.approvalFileChange": "Zmiana plików",
  "status.messaging.approvalPermissions": "Dodatkowe uprawnienia",
  "status.messaging.approve": "Zatwierdź",
  "status.messaging.deny": "Odrzuć",
  "status.messaging.approvedBy": "Zatwierdzone przez: {user}.",
  "status.messaging.deniedBy": "Odrzucone przez: {user}.",
  "status.messaging.answeredOnHost": "Odpowiedziano na hoście MyBot.",
  "status.messaging.requestInactive": "To żądanie nie jest już aktywne.",
  "status.messaging.onlyRequester": "Tylko {user} może to zrobić. Może też odpowiedzieć host MyBot.",
  "status.messaging.hostOnly": "Na to żądanie może odpowiedzieć tylko host MyBot.",
  "status.messaging.approvalTooLong":
    "To żądanie jest zbyt długie, aby je tutaj pokazać. Przeczytaj je w całości w MyBot na hoście MyBot, aby na nie zezwolić.",
  "status.messaging.filesSkipped": "Niektóre pliki nie zostały wysłane: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Odpowiada w Slacku i pyta zespół",
  "status.messaging.discordNoAgent": "Żaden agent nie może tu jeszcze odpowiadać. Dodaj Discord Orchestrator w MyBot.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Odpowiada na Discordzie i pyta zespół",
  "status.messaging.integrationsSection": "Integracje",
  "status.messaging.signInReceived": "MyBot otrzymał instalację Slack. Możesz zamknąć tę kartę.",
  "status.messaging.signInUnknown": "MyBot nie rozpoczął tej instalacji Slack. Rozpocznij ją ponownie w MyBot.",
  "status.messaging.telegramNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. W MyBot otwórz Marketplace > Aplikacje > Telegram i kliknij Dodaj agenta.",
  "status.messaging.telegramLinked":
    "MyBot jest połączony z tym czatem. Oznacz {bot} lub odpowiedz na wiadomość MyBot, aby zapytać agentów.",
  "status.messaging.telegramNotLinked":
    "MyBot nie jest połączony z tym czatem. Aby go połączyć, otwórz aplikację MyBot, przejdź do Marketplace → Aplikacje → Telegram. Na komputerze najpierw wybierz „Połącz Telegram” albo „Połącz czat”, jeśli masz już połączone czaty. Następnie wybierz „Dodaj do grupy” lub „Otwórz czat prywatny”.",
  "status.messaging.telegramLinkTaken":
    "Inne konto MyBot jest połączone z tym czatem. Aby połączyć go z Twoim MyBot, najpierw odłącz go na tamtym koncie: Marketplace → Aplikacje → Telegram → „Odłącz”.",
  "status.messaging.telegramLinkLimit":
    "Ten serwer MyBot ma maksymalną liczbę czatów Telegram. Aby połączyć ten czat, odłącz inny czat w MyBot: Marketplace → Aplikacje → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Ten link wygasł lub został już użyty. W MyBot przejdź do Marketplace → Aplikacje → Telegram. Na komputerze najpierw wybierz „Połącz Telegram” albo „Połącz czat”, jeśli masz już połączone czaty. Następnie ponownie wybierz „Otwórz czat prywatny” lub „Dodaj do grupy”.",
  "status.messaging.telegramLinkFailed":
    "MyBot nie mógł połączyć tego czatu. Poczekaj kilka minut. Następnie w MyBot przejdź do Marketplace → Aplikacje → Telegram. Na komputerze najpierw wybierz „Połącz Telegram” albo „Połącz czat”, jeśli masz już połączone czaty. Potem ponownie wybierz „Dodaj do grupy” lub „Otwórz czat prywatny”.",
  "status.messaging.telegramLinkRefusedGroup":
    "MyBot nie mógł połączyć tej grupy. Możliwe przyczyny: link wygasł, serwer MyBot ma maksymalną liczbę czatów albo inne konto MyBot jest połączone z tą grupą. W MyBot przejdź do Marketplace → Aplikacje → Telegram. Na komputerze najpierw wybierz „Połącz Telegram” albo „Połącz czat”, jeśli masz już połączone czaty. Następnie ponownie wybierz „Dodaj do grupy”.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Odpowiada w Telegramie i pyta zespół",
  "status.messaging.whatsappGroupFailed": "Nie udało mi się wykonać Twojej prośby.",
  "status.messaging.whatsappNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. W MyBot otwórz Marketplace > Aplikacje > WhatsApp i dodaj WhatsApp Orchestrator.",
  "status.messaging.whatsappApprovalMenu": "Odpowiedz 1, aby zatwierdzić, lub 2, aby odrzucić.",
  "status.messaging.whatsappDenyMenu": "Odpowiedz 2, aby odrzucić.",
  "status.messaging.whatsappStopMenu": "Odpowiedz „stop”, aby zatrzymać.",
  "status.messaging.whatsappQuotedMedia": "Załącznik",
  "status.messaging.whatsappPairingCode":
    "Ten numer odpowiada tylko osobom, którym pozwolił właściciel. Przekaż właścicielowi ten kod: {code}",
  "status.messaging.whatsappPairingApproved": "Możesz teraz wysyłać prośby na ten numer.",
  "status.messaging.whatsappOwnChat": "Wiadomość do siebie",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *MyBot jest połączony*\n\nNapisz tutaj, aby poprosić swoich agentów. WhatsApp Orchestrator odpowiada albo przekazuje pracę właściwemu agentowi.\n\nWyślij *stop*, aby zatrzymać prośbę.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *MyBot jest połączony*\n\nOsoby, na które pozwolisz w MyBot, mogą już pisać na ten numer. Nowa osoba dostaje kod: zatwierdź go w MyBot w sekcji Prośby.\n\nWyślij *stop*, aby zatrzymać prośbę.",
  "status.messaging.whatsappOtherOpenBot":
    "Z tym numerem WhatsApp jest połączony inny MyBot, więc możesz dostać dwie odpowiedzi. Aby to naprawić, otwórz Połączone urządzenia w WhatsAppie na telefonie i wyloguj MyBot, którego nie używasz.",
  "status.messaging.whatsappPaused":
    "MyBot przestał tu odpowiadać na 10 minut: w krótkim czasie przyszło za dużo wiadomości. Jeśli z tym numerem jest połączony inny MyBot, otwórz Połączone urządzenia w WhatsAppie na telefonie i wyloguj MyBot, którego nie używasz.",
  "status.messaging.whatsappNotDelivered": "WhatsApp nie przyjął tej odpowiedzi, więc ta osoba jej nie dostała.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp nie przyjął całej tej odpowiedzi, więc ta osoba dostała tylko jej część.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Odpowiada w WhatsApp i pyta zespół",
} as const satisfies PartialTranslation<typeof source>;
