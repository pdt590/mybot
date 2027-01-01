import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Обновления доступны в установленных версиях для компьютера.",
  "error.update.notReady": "Обновление ещё не готово к установке.",
  "error.update.restartFailed": "MyBot не удалось перезапуститься для установки обновления.",
  "error.update.downloadStalled": "Скачивание обновления перестало отвечать. Повторите попытку.",
  "error.update.downloadStopped":
    "Загрузка обновления остановилась. Проверьте подключение к интернету и повторите попытку.",
  "error.update.downloadNotChecked": "MyBot скачал обновление, но не смог завершить его проверку. Повторите попытку.",
  "error.update.installFailed":
    "Обновление установить не удалось. Выйдите из MyBot, откройте его снова и попробуйте ещё раз.",
  "error.update.notInstalled": "Последний перезапуск не установил обновление. Перезапустите, чтобы повторить попытку.",
  "error.update.notInstalledAgain":
    "Обновление снова не установилось. Скачайте MyBot с сайта openbot.run/download и установите его вручную.",
  "error.update.needsAdministrator":
    "MyBot не смог сам установить обновление, потому что macOS запрашивает пароль администратора для замены MyBot. Нажмите «Перезапустить» на этом компьютере, затем введите пароль.",
  "error.update.downloadFailed": "Не удалось скачать обновление. Повторите попытку.",
  "error.update.signatureNotConfirmed": "MyBot не удалось проверить обновление. Повторите попытку.",
  "error.update.macSignatureRejected": "macOS не удалось проверить подпись обновления.",
  "error.update.checkFailed": "Не удалось проверить наличие обновлений. Повторите попытку.",
  "error.update.checkStalled": "Проверка обновлений зависла. Попробуйте ещё раз.",
  "error.update.checkOffline":
    "Не удалось подключиться к службе обновлений. Проверьте подключение к интернету и повторите попытку.",
  "error.update.checkUnavailable": "Сервис обновлений не ответил. Через несколько минут MyBot попробует снова сам.",
  "error.update.checkUnavailableLater": "Сервис обновлений не ответил. Примерно через час MyBot попробует снова сам.",
  "error.update.checkNoRelease":
    "Опубликованных обновлений для этой платформы не найдено. Через несколько минут MyBot попробует снова сам.",
  "error.update.checkNoReleaseLater":
    "Опубликованных обновлений для этой платформы не найдено. Примерно через час MyBot попробует снова сам.",
  "error.update.managedByNix": "Обновления этой копии MyBot устанавливает Nix. Обновите её через Nix.",
  "error.update.managedByHost":
    "Обновления на этом Mac устанавливает хост. Обновление остаётся готовым до запуска обслуживания хоста.",
  "error.update.siblingSession":
    "Из этого приложения всё ещё работает другой сеанс MyBot. Сначала закройте MyBot во всех других учётных записях пользователей macOS, затем установите обновление снова.",
  "error.update.siblingSessionSameAccount":
    "В этой учётной записи пользователя всё ещё работает другой процесс MyBot. Закройте его и установите обновление снова.",
  "error.update.siblingCheckFailed": "Не удалось проверить другие сеансы MyBot. Повторите попытку перед установкой.",
  "error.update.readOnlyLocation":
    "MyBot не может устанавливать обновления из этого места. Закройте MyBot. В Finder перетащите MyBot в папку «Программы» (если он уже там, перетащите его наружу и обратно). Затем откройте MyBot и установите обновление снова.",
  "error.update.appImageMissing":
    "MyBot не может установить обновление, потому что его файл AppImage был перемещён, переименован или заменён. Закройте MyBot, затем снова откройте файл AppImage.",
  "error.update.appImageReadOnly":
    "MyBot не может устанавливать обновления в папку своего файла AppImage. Закройте MyBot, переместите файл AppImage в папку внутри домашней папки, затем откройте его и снова установите обновление.",
  "error.update.remoteDisabled": "На этом компьютере обновления по команде администраторов сервера отключены.",
  "error.update.restartStarted": "MyBot уже перезапускается, чтобы установить обновление.",
  "error.update.alreadyRestarting": "MyBot уже в процессе перезапуска.",
} as const satisfies PartialTranslation<typeof source>;
