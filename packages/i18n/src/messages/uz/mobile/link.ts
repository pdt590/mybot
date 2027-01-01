import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/link";

export const messages = {
  "mobile.link.connectFailed": "MyBot ulana olmadi. Qayta urinib koʻring.",
  "mobile.link.invite.signInTitle": "Ushbu serverga qoʻshilish uchun kiring",
  "mobile.link.invite.signInDescription":
    "Kompyuteringizdagi MyBotʼda QR kodini skanerlang. Shundan soʻng taklifni koʻrib chiqishingiz mumkin.",
  "mobile.link.invite.cancel": "Taklifni bekor qilish",
  "mobile.link.pairing.title": "Ushbu telefonni ulash",
  "mobile.link.pairing.alreadySignedIn":
    "Siz allaqachon tizimga kirgansiz. Boshqa hisobni ulashdan oldin Sozlamalar boʻlimidan chiqing.",
  "mobile.link.pairing.description":
    "Faqat ushbu Mobile Connect havolasini kompyuteringizdan oʻzingiz soʻragan boʻlsangiz davom eting.",
  "mobile.link.pairing.accountService":
    "Ushbu havola MyBot hisob xizmatiga emas, {origin} manzilidagi hisob xizmatiga ulanadi.",
  "mobile.link.pairing.connect": "Ulash",
  "mobile.link.plugin.title": "Plagin sahifasini ochish",
  "mobile.link.plugin.description": "Ushbu plaginni MyBot veb-saytida koʻring.",
  "mobile.link.plugin.openFailed": "Plagin sahifasini ochib boʻlmadi.",
  "mobile.link.plugin.view": "Plaginni koʻrish",
  "mobile.link.unavailable.title": "Havola mavjud emas",
  "mobile.link.unavailable.description":
    "Ushbu havola notoʻgʻri, endi mavjud emas yoki mobil ilovada qoʻllab-quvvatlanmaydi.",
  "mobile.link.unavailable.home": "Bosh sahifaga oʻtish",
  "mobile.link.template.signInTitle": "Ushbu agentni qoʻshish uchun kiring",
  "mobile.link.template.signInDescription":
    "Kompyuteringizdagi MyBotʼda QR kodini skanerlang. Shundan soʻng agentni qoʻshishdan oldin koʻrib chiqishingiz mumkin.",
  "mobile.link.template.loading": "Agent yuklanmoqda…",
  "mobile.link.template.creator": "Muallif: {name}",
  "mobile.link.template.section.instructions": "Koʻrsatmalar",
  "mobile.link.template.section.skills": "Koʻnikmalar",
  "mobile.link.template.section.noSkills": "Koʻnikmalar yoʻq.",
  "mobile.link.template.section.routines": "Muntazam vazifalar",
  "mobile.link.template.section.noRoutines": "Muntazam vazifalar yoʻq.",
  "mobile.link.template.skill.local": "Mahalliy koʻnikma (faqat SKILL.md)",
  "mobile.link.template.skill.marketplace": "Marketplace koʻnikmasi, {version}-versiya",
  "mobile.link.template.server.title": "Serverga qoʻshish",
  "mobile.link.template.server.footer": "Faqat siz egasi yoki maʼmuri boʻlgan serverlar roʻyxatga kiritiladi.",
  "mobile.link.template.server.updateRequired":
    "Ulashilgan agentlarni qoʻshish uchun ushbu serverda MyBotʼni yangilang.",
  "mobile.link.template.server.none": "Ulashilgan agentni qoʻshish uchun server egasi yoki maʼmuri boʻlishingiz kerak.",
  "mobile.link.template.install.action": "Agent qoʻshish",
  "mobile.link.template.install.pending": "Qoʻshilmoqda…",
  "mobile.link.template.install.failed": "Agentni qoʻshib boʻlmadi.",
  "mobile.link.template.notFound.title": "Agent topilmadi",
  "mobile.link.template.notFound.description":
    "Ushbu ulashilgan agent mavjud emas yoki muallifi uni nashrdan olib tashlagan.",
  "mobile.link.template.error.title": "Agentni yuklab boʻlmadi",
  "mobile.link.template.error.loadFailed": "Ulashilgan agentni oʻqib boʻlmadi. Qayta urinib koʻring.",
  "mobile.link.template.error.unsupported":
    "Ushbu server ulashilgan agentlarni qoʻsha olmaydi. Server ishlayotgan kompyuterda MyBotʼni yangilang.",
} as const satisfies PartialTranslation<typeof source>;
