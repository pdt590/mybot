import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/extension";

export const messages = {
  "extension.signIn.unreachable":
    "MyBot nie może połączyć się z {host} z tej przeglądarki. Sprawdź, czy rozszerzenie ma dostęp do {host} w ustawieniach dostępu do witryn i czy nie blokuje go zapora, VPN ani zasady firmy. Potem spróbuj ponownie.",
  "extension.signIn.accessOff": "Chrome blokuje MyBot",
  "extension.signIn.accessOffDetail": "Dostęp do {host} jest wyłączony.",
  "extension.signIn.allow": "Zezwól",
  "extension.signIn.cannotReach": "Nie można połączyć się z MyBot",
  "extension.signIn.tipVpn": "Wyłącz VPN lub proxy.",
  "extension.signIn.tipIt": "Poproś dział IT o zezwolenie na {host}.",
  "extension.signIn.tipFirewall": "Przepuść Chrome przez zaporę.",
  "extension.signIn.connected": "Połączono z MyBot",
  "extension.home.settings": "Ustawienia",
  "extension.browser.shareTabs": "Udostępniaj karty przeglądarki",
  "extension.browser.shareTabsDescription":
    "Pozwól agentom widzieć tytuły otwartych kart i adresy stron bez parametrów zapytania oraz pytać przed użyciem karty.",
  "extension.signIn.withApp": "Wyślij do moich aplikacji MyBot",
  "extension.signIn.appDescription": "Wyślemy prośbę o logowanie do MyBot na Twoim komputerze i telefonie.",
  "extension.signIn.email": "E-mail",
  "extension.signIn.approveTitle": "Zatwierdź na urządzeniu",
  "extension.signIn.approveBody": "Otwórz MyBot na jednym ze swoich urządzeń i wybierz tę liczbę.",
  "extension.signIn.number": "Liczba {value}",
  "extension.signIn.deniedTitle": "Prośba odrzucona",
  "extension.signIn.deniedBody": "Ktoś odrzucił ją w aplikacji MyBot. Nikt się nie zalogował.",
  "extension.signIn.blockedTitle": "Zła liczba",
  "extension.signIn.blockedBody": "Ktoś wybrał inną liczbę w aplikacji MyBot. Nikt się nie zalogował.",
  "extension.signIn.expiredTitle": "Prośba wygasła",
  "extension.signIn.expiredBody": "Nikt nie odpowiedział w ciągu 5 minut. Nikt się nie zalogował.",
  "extension.signIn.rateLimited": "Za dużo próśb o logowanie. Spróbuj ponownie za {minutes} min.",
} as const satisfies PartialTranslation<typeof source>;
