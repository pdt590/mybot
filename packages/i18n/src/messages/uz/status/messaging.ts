import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Ishlanmoqda…",
  "status.messaging.queued": "Oldingi soʻrov tugashi kutilmoqda. Javob shu yerga keladi.",
  "status.messaging.busy": "Juda koʻp soʻrovlar kutmoqda. Keyinroq qayta urinib koʻring.",
  "status.messaging.requestRefused":
    "Juda koʻp soʻrovlar kutayotgani sababli {name} yuborgan xabar agentga yetib bormadi. Agent boʻshagach uni qayta yuboring.",
  "status.messaging.failed": "MyBot ushbu soʻrovni bajara olmadi. Tafsilotlar MyBot xostida mavjud.",
  "status.messaging.stalled":
    "Agent uzoq vaqt davomida siljish koʻrsatmadi, shuning uchun MyBot ushbu soʻrovni yakunladi. Xabarni qayta yuboring.",
  "status.messaging.noAnswer": "MyBot yozma javobsiz yakunladi.",
  "status.messaging.answerNotPosted":
    "Agent ishni tugatdi, lekin MyBot javob shu yerda chop etilganini tasdiqlay olmadi. Agar uni koʻrmasangiz, xabaringizni qayta yuboring.",
  "status.messaging.answerNotConfirmed":
    "MyBot ushbu javob yuborilganini tasdiqlay olmadi, shuning uchun u foydalanuvchiga yetib bormagan boʻlishi mumkin.",
  "status.messaging.noAgent":
    "Bu yerda hali hech qaysi agent javob bera olmaydi. MyBotʼda Slack Orchestratorʼni qoʻshing.",
  "status.messaging.delegated": "Jamoa aʼzosi buning ustida ishlamoqda. Javob shu yerga keladi.",
  "status.messaging.delegatedBehindOtherWork":
    "Jamoa aʼzosi joriy ishini tugatgach bunga kirishadi. Javob shu yerga keladi.",
  "status.messaging.delegatedTo": "Jamoa aʼzosi {agent} buning ustida ishlamoqda. Javob shu yerga keladi.",
  "status.messaging.delegatedToBusy":
    "Jamoa aʼzosi {agent} joriy ishini tugatgach bunga kirishadi. Javob shu yerga keladi.",
  "status.messaging.stopped": "Toʻxtatildi.",
  "status.messaging.stop": "Toʻxtatish",
  "status.messaging.approvalTitle": "MyBot davom etish uchun tasdiqlashni soʻramoqda.",
  "status.messaging.approvalTitleTeammate": "Jamoa aʼzosi {agent} davom etish uchun tasdiqlashni soʻramoqda.",
  "status.messaging.approvalCommand": "Buyruqni ishga tushirish",
  "status.messaging.approvalFileChange": "Fayllarni oʻzgartirish",
  "status.messaging.approvalPermissions": "Qoʻshimcha ruxsatlar olish",
  "status.messaging.approve": "Tasdiqlash",
  "status.messaging.deny": "Rad etish",
  "status.messaging.approvedBy": "{user} tomonidan tasdiqlandi.",
  "status.messaging.deniedBy": "{user} tomonidan rad etildi.",
  "status.messaging.answeredOnHost": "MyBot xostida javob berildi.",
  "status.messaging.requestInactive": "Ushbu soʻrov endi faol emas.",
  "status.messaging.onlyRequester": "Buni faqat {user} bajarishi mumkin. MyBot xosti ham javob bera oladi.",
  "status.messaging.hostOnly": "Ushbu soʻrovga faqat MyBot xosti javob bera oladi.",
  "status.messaging.approvalTooLong":
    "Ushbu soʻrov bu yerda koʻrsatish uchun juda uzun. Ruxsat berish uchun uni toʻliq MyBotʼda, MyBot xostida oʻqing.",
  "status.messaging.filesSkipped": "Ayrim fayllar yuborilmadi: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Slackʼda javob beradi va jamoadan soʻraydi",
  "status.messaging.discordNoAgent":
    "Bu yerda hali hech qaysi agent javob bera olmaydi. MyBotʼda Discord Orchestratorʼni qoʻshing.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Discordʼda javob beradi va jamoadan soʻraydi",
  "status.messaging.integrationsSection": "Integratsiyalar",
  "status.messaging.signInReceived": "MyBot Slack oʻrnatilishini qabul qildi. Ushbu yorliqni yopishingiz mumkin.",
  "status.messaging.signInUnknown": "MyBot ushbu Slack oʻrnatilishini boshlamagan. Uni MyBotʼda qayta boshlang.",
  "status.messaging.telegramNoAgent":
    "Bu yerda hali hech qaysi agent javob bera olmaydi. MyBotʼda Marketplace > Ilovalar > Telegram boʻlimini oching va Agent qoʻshish tugmasini bosing.",
  "status.messaging.telegramLinked":
    "MyBot ushbu chatga ulangan. Agentlardan soʻrash uchun {bot}ʼni eslatib oʻting yoki MyBot xabariga javob bering.",
  "status.messaging.telegramNotLinked":
    "MyBot ushbu chatga ulanmagan. Ulash uchun MyBot ilovasini oching va Marketplace → Ilovalar → Telegram boʻlimiga oʻting. Kompyuterda avval Telegramʼni ulash, yoki ulangan chatlaringiz boʻlsa Chatni bogʻlash bandini tanlang. Soʻng Guruhga qoʻshish yoki Shaxsiy chat ochish bandini tanlang.",
  "status.messaging.telegramLinkTaken":
    "Ushbu chatga boshqa MyBot hisobi ulangan. Uni oʻz MyBotʼingizga ulash uchun avval boshqa hisobdan uzing: Marketplace → Ilovalar → Telegram → Uzish.",
  "status.messaging.telegramLinkLimit":
    "Ushbu MyBot serverida Telegram chatlari eng koʻp soniga yetdi. Ushbu chatni ulash uchun MyBotʼda boshqa chatni uzing: Marketplace → Ilovalar → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Ushbu havola muddati tugagan yoki allaqachon ishlatilgan. MyBotʼda Marketplace → Ilovalar → Telegram boʻlimiga oʻting. Kompyuterda avval Telegramʼni ulash, yoki ulangan chatlaringiz boʻlsa Chatni bogʻlash bandini tanlang. Soʻng Shaxsiy chat ochish yoki Guruhga qoʻshish bandini qayta tanlang.",
  "status.messaging.telegramLinkFailed":
    "MyBot ushbu chatni ulay olmadi. Bir necha daqiqa kuting. Soʻng MyBotʼda Marketplace → Ilovalar → Telegram boʻlimiga oʻting. Kompyuterda avval Telegramʼni ulash, yoki ulangan chatlaringiz boʻlsa Chatni bogʻlash bandini tanlang. Keyin Guruhga qoʻshish yoki Shaxsiy chat ochish bandini qayta tanlang.",
  "status.messaging.telegramLinkRefusedGroup":
    "MyBot ushbu guruhni ulay olmadi. Mumkin boʻlgan sabablar: havola muddati tugagan, MyBot serveri chatlar chegarasiga yetgan yoki bu guruhga boshqa MyBot hisobi ulangan. MyBotʼda Marketplace → Ilovalar → Telegram boʻlimiga oʻting. Kompyuterda avval Telegramʼni ulash, yoki ulangan chatlaringiz boʻlsa Chatni bogʻlash bandini tanlang. Soʻng Guruhga qoʻshish bandini qayta tanlang.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Telegramʼda javob beradi va jamoadan soʻraydi",
  "status.messaging.whatsappGroupFailed": "Soʻrovingizni bajara olmadim.",
  "status.messaging.whatsappNoAgent":
    "Bu yerda hali hech qaysi agent javob bera olmaydi. MyBotʼda Marketplace > Ilovalar > WhatsApp boʻlimini oching va WhatsApp Orchestratorʼni qoʻshing.",
  "status.messaging.whatsappApprovalMenu": "Tasdiqlash uchun 1, rad etish uchun 2 deb javob bering.",
  "status.messaging.whatsappDenyMenu": "Rad etish uchun 2 deb javob bering.",
  "status.messaging.whatsappStopMenu": "Toʻxtatish uchun stop deb javob bering.",
  "status.messaging.whatsappQuotedMedia": "Biriktirma",
  "status.messaging.whatsappPairingCode":
    "Ushbu raqam faqat egasi ruxsat bergan odamlarga javob beradi. Egaga ushbu kodni bering: {code}",
  "status.messaging.whatsappPairingApproved": "Endi ushbu raqamga soʻrovlar yuborishingiz mumkin.",
  "status.messaging.whatsappOwnChat": "Oʻzingizga xabar yozing",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *MyBot ulandi*\n\nAgentlaringizdan soʻrash uchun shu yerga yozing. WhatsApp Orchestrator javob beradi yoki ishni kerakli agentga topshiradi.\n\nSoʻrovni toʻxtatish uchun *stop* deb yuboring.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *MyBot ulandi*\n\nMyBotʼda ruxsat bergan odamlaringiz endi ushbu raqamga yozishi mumkin. Yangi kishi kod oladi: uni MyBotʼda Soʻrovlar boʻlimida tasdiqlang.\n\nSoʻrovni toʻxtatish uchun *stop* deb yuboring.",
  "status.messaging.whatsappOtherOpenBot":
    "Ushbu WhatsApp raqamiga boshqa MyBot ham ulangan, shuning uchun ikkita javob olishingiz mumkin. Buni tuzatish uchun telefoningizdagi WhatsAppʼda Ulangan qurilmalar boʻlimini oching va foydalanmayotgan MyBotʼdan chiqing.",
  "status.messaging.whatsappPaused":
    "MyBot bu yerda 10 daqiqaga javob berishni toʻxtatdi: qisqa vaqt ichida juda koʻp xabar keldi. Agar ushbu raqamga boshqa MyBot ulangan boʻlsa, telefoningizdagi WhatsAppʼda Ulangan qurilmalar boʻlimini oching va foydalanmayotgan MyBotʼdan chiqing.",
  "status.messaging.whatsappNotDelivered":
    "WhatsApp ushbu javobni qabul qilmadi, shuning uchun qabul qiluvchi uni olmadi.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp ushbu javobning barchasini qabul qilmadi, shuning uchun qabul qiluvchi faqat bir qismini oldi.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "WhatsAppʼda javob beradi va jamoadan soʻraydi",
} as const satisfies PartialTranslation<typeof source>;
