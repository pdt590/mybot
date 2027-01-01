import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Yangilanishlar oʻrnatilgan kompyuter versiyalarida mavjud.",
  "error.update.notReady": "Yangilanish oʻrnatishga tayyor emas.",
  "error.update.restartFailed": "MyBot yangilanishni oʻrnatish uchun qayta ishga tusha olmadi.",
  "error.update.downloadStalled": "Yangilanishni yuklab olish javob bermay qoʻydi. Qayta urinib koʻring.",
  "error.update.downloadStopped":
    "Yangilanishni yuklab olish toʻxtadi. Internet aloqasini tekshirib, qayta urinib koʻring.",
  "error.update.downloadNotChecked":
    "MyBot yangilanishni yuklab oldi, lekin tekshiruvni yakunlay olmadi. Qayta urinib koʻring.",
  "error.update.installFailed":
    "Yangilanishni oʻrnatib boʻlmadi. MyBot ilovasidan chiqib, qayta oching, soʻngra yana urinib koʻring.",
  "error.update.notInstalled":
    "Oxirgi qayta ishga tushirishda yangilanish oʻrnatilmadi. Qayta urinish uchun qayta ishga tushiring.",
  "error.update.notInstalledAgain":
    "Yangilanish yana oʻrnatilmadi. MyBot ilovasini openbot.run/download sahifasidan yuklab olib, qoʻlda oʻrnating.",
  "error.update.needsAdministrator":
    "MyBot yangilanishni mustaqil oʻrnata olmadi, chunki macOS MyBot ilovasini almashtirish uchun administrator parolini soʻraydi. Ushbu kompyuterda Qayta ishga tushirish tugmasini bosing, soʻngra parolni kiriting.",
  "error.update.downloadFailed": "Yangilanishni yuklab olib boʻlmadi. Qayta urinib koʻring.",
  "error.update.signatureNotConfirmed":
    "MyBot yangilanishni tasdiqlay olmadi. Qayta urinib koʻring. Agar bu xato davom etsa, MyBot ilovasini openbot.run/download sahifasidan yuklab oling.",
  "error.update.macSignatureRejected":
    "macOS yangilanish imzosini tasdiqlay olmadi. MyBot ilovasini openbot.run/download sahifasidan yuklab olib, qoʻlda oʻrnating.",
  "error.update.checkFailed": "Yangilanishlarni tekshirib boʻlmadi. Qayta urinib koʻring.",
  "error.update.checkStalled": "Yangilanishlarni tekshirish javob bermay qoʻydi. Qayta urinib koʻring.",
  "error.update.checkOffline":
    "Yangilanish xizmatiga ulanib boʻlmadi. Internet aloqangizni tekshirib, qayta urinib koʻring.",
  "error.update.checkUnavailable":
    "Yangilanish xizmati javob bermadi. MyBot bir necha daqiqadan keyin oʻzi qayta urinib koʻradi.",
  "error.update.checkUnavailableLater":
    "Yangilanish xizmati javob bermadi. MyBot taxminan bir soatdan keyin oʻzi qayta urinib koʻradi.",
  "error.update.checkNoRelease":
    "Ushbu platforma uchun nashr qilingan yangilanish topilmadi. MyBot bir necha daqiqadan keyin oʻzi qayta urinib koʻradi.",
  "error.update.checkNoReleaseLater":
    "Ushbu platforma uchun nashr qilingan yangilanish topilmadi. MyBot taxminan bir soatdan keyin oʻzi qayta urinib koʻradi.",
  "error.update.managedByNix": "Ushbu MyBot nusxasi uchun yangilanishlarni Nix oʻrnatadi. Uni Nix orqali yangilang.",
  "error.update.managedByHost":
    "Ushbu Mac qurilmasida yangilanishlarni xost oʻrnatadi. Xost texnik xizmati ishga tushgunicha yangilanish tayyor holda turadi.",
  "error.update.siblingSession":
    "Ushbu ilovadan boshqa bir MyBot seansi hali ham ishlamoqda. Avval boshqa barcha macOS foydalanuvchi hisoblarida MyBot ilovasini toʻxtating, soʻngra yangilanishni qayta oʻrnating.",
  "error.update.siblingSessionSameAccount":
    "Ushbu foydalanuvchi hisobida boshqa bir MyBot jarayoni hali ham ishlamoqda. Undan chiqing, soʻngra yangilanishni qayta oʻrnating.",
  "error.update.siblingCheckFailed":
    "Boshqa MyBot seanslarini tekshirib boʻlmadi. Oʻrnatishdan oldin qayta urinib koʻring.",
  "error.update.readOnlyLocation":
    "MyBot ushbu joylashuvdan yangilanishlarni oʻrnata olmaydi. MyBot ilovasidan chiqing. Finder oynasida MyBot ilovasini Applications jildiga tortib oʻtkazing (agar u allaqachon oʻsha yerda boʻlsa, tashqariga olib qayta ichkariga qoʻying). Soʻngra MyBot ilovasini ochib, yangilanishni qayta oʻrnating.",
  "error.update.appImageMissing":
    "MyBot yangilanishni oʻrnata olmayapti, chunki uning AppImage fayli koʻchirilgan, nomi oʻzgartirilgan yoki almashtirilgan. MyBot ilovasidan chiqing, soʻngra AppImage faylini qayta oching.",
  "error.update.appImageReadOnly":
    "MyBot oʻzining AppImage fayli joylashgan jildda yangilanishlarni oʻrnata olmaydi. MyBot ilovasidan chiqing, AppImage faylini uy jildingizdagi biror jildga koʻchiring, soʻngra uni ochib yangilanishni qayta oʻrnating.",
  "error.update.remoteDisabled": "Ushbu kompyuterda server adminlari tomonidan yangilash oʻchirilgan.",
  "error.update.restartStarted": "MyBot yangilanishni oʻrnatish uchun allaqachon qayta ishga tushmoqda.",
  "error.update.alreadyRestarting": "MyBot allaqachon qayta ishga tushmoqda.",
} as const satisfies PartialTranslation<typeof source>;
