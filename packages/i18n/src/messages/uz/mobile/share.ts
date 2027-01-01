import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/share";

export const messages = {
  "mobile.share.signInTitle": "Ulashish uchun kiring",
  "mobile.share.signInDescription":
    "Kompyuteringizdagi MyBotʼda QR kodini skanerlang. Shundan soʻng ulashgan narsangizni oladigan agent yoki kanalni tanlashingiz mumkin.",
  "mobile.share.reading": "Ulashgan narsangiz oʻqilmoqda…",
  "mobile.share.readFailedTitle": "Ulashilgan maʼlumotni oʻqib boʻlmadi",
  "mobile.share.readFailed": "MyBot ulashgan narsangizni oʻqiy olmadi. Qaytadan ulashing.",
  "mobile.share.content": "Ulashish uchun",
  "mobile.share.footer": "Chat xabar maydonida shu matn bilan ochiladi. Yubormaguningizcha hech narsa yuborilmaydi.",
  "mobile.share.sendFooter": "MyBot buni yuboradi, soʻng chatni ochadi.",
  "mobile.share.lastUsed": "Oxirgi ishlatilgan",
  "mobile.share.noAgents": "Agentlar yoki kanallar yoʻq",
  "mobile.share.chooseAgent": "Chat tanlang",
  "mobile.share.action": "{name} bilan ulashish",
  "mobile.share.extension.send": "Yuborish",
  "mobile.share.extension.footer": "MyBot buni hozir yuboradi. Ilova ochilmaydi.",
  "mobile.share.extension.message": "Xabar qoʻshish",
  "mobile.share.extension.sending": "{name} ga yuborilmoqda…",
  "mobile.share.extension.sent": "{name} ga yuborildi",
  "mobile.share.extension.failed": "MyBot buni yubora olmadi. Oʻsha yerdan yuborish uchun ilovani oching.",
  "mobile.share.extension.unconfirmed": "Server xabarni tasdiqlamadi. Qayta yuborishdan oldin chatni tekshiring.",
  "mobile.share.extension.openApp": "MyBotʼni ochish",
} as const satisfies PartialTranslation<typeof source>;
