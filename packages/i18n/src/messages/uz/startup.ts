import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot ishga tushmadi",
  "startup.failedBody":
    "{message}\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi. Tiklash bosqichlari uchun nosozliklarni bartaraf etish qoʻllanmasiga qarang.",
  "startup.damagedDataBody":
    "Ushbu kompyuterdagi MyBot maʼlumotlari shikastlangan va MyBot ularni ocha olmaydi. Mahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.\n\nMyBot maʼlumotlar jildini oʻchirmang. Qayta urinishdan oldin uning nusxasini oling. Agar MyBot bir necha urinishdan keyin ham ochilmasa, tiklash oynasi koʻrsatiladi. U yerda diagnostikani eksport qilib, hisobotingiz bilan birga yuborishingiz mumkin.",
  "startup.archiveChangedTitle": "MyBot fayllari oʻzgartirildi",
  "startup.archiveChangedBody":
    "Boshqa dastur MyBotʼning app.asar faylini oʻzgartirdi. MyBot hozir ishlayapti, ammo undan chiqqaningizdan keyin qayta ochilmaydi.\n\nMyBotʼni tuzatish uchun uni qayta oʻrnating. Mahalliy maʼlumotlaringiz saqlanib qoladi.",
  "startup.filesDamagedBody":
    "Baʼzi MyBot fayllari shikastlangan yoki yetishmayapti.\n\nMyBotʼni tuzatish uchun uni qayta oʻrnating. Mahalliy maʼlumotlaringiz saqlanib qoladi.",
  "startup.newerDataUpdatingTitle": "MyBot yangilanmoqda",
  "startup.newerDataUpdatingBody":
    "Maʼlumotlaringiz MyBotʼning yangiroq versiyasi tomonidan saqlangan. MyBot eng soʻnggi versiyani oʻrnatadi va qayta ochiladi.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.newerDataTitle": "Eng soʻnggi MyBotʼni oʻrnating",
  "startup.newerDataBody":
    "Maʼlumotlaringiz MyBotʼning yangiroq versiyasi tomonidan saqlangan va bu versiya ({version}) ularni ocha olmaydi. Maʼlumotlaringizni ochish uchun eng soʻnggi versiyani oʻrnating.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.newerDataQuit": "Chiqish",
  "startup.newerDataLoopTitle": "Eng soʻnggi MyBot ochilmadi",
  "startup.newerDataLoopBody":
    "Maʼlumotlaringiz MyBotʼning yangiroq versiyasi tomonidan saqlangan va bu versiya ({version}) ularni ocha olmaydi. MyBot {loopVersion} ketma-ket bir necha marta ochilmasdan toʻxtagani uchun qayta oʻrnatilmadi.\n\n{loopVersion} dan yangiroq versiya chiqqanda uni oʻrnating. Yordam olish uchun qoʻllanmani oching.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.missingDataTitle": "MyBot agentlaringiz va chatlaringizni topa olmadi",
  "startup.missingDataBody":
    "Ushbu kompyuterda MyBotʼdan avval foydalanilgandagi agent jildlari mavjud, ammo MyBot maʼlumotlar fayli yoʻq. Davom etsangiz, MyBot agentlarsiz va chatlarsiz ishga tushadi. Agent jildlari saqlanib qoladi.\n\nAgar zaxira nusxangiz boʻlsa, avval MyBotʼdan chiqing va MyBot maʼlumotlar jildini tiklang.",
  "startup.missingDataStart": "Boʻsh boshlash",
  "startup.windowBlockedTitle": "MyBot oʻz oynasini ocha olmadi",
  "startup.windowBlockedBody":
    "Ushbu kompyuterdagi xavfsizlik dasturi MyBot oynasini bloklagan boʻlishi mumkin. MyBotʼning eng soʻnggi versiyasini oʻrnating va qayta ishga tushiring. Agar MyBot baribir ochilmasa, xavfsizlik dasturingizda MyBot.exe faylini ishonchli ilova sifatida qoʻshing. Windows Securityʼdagi Smart App Controlʼda buning uchun sozlama yoʻq.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.windowBlockedUpdatingBody":
    "Ushbu kompyuterdagi xavfsizlik dasturi MyBot oynasini bloklagan boʻlishi mumkin. MyBot eng soʻnggi versiyani oʻrnatadi va qayta ochiladi.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.recoveryWindowTitle": "MyBotʼni tiklash",
  "startup.recoveryTitle": "MyBot ochilmadi",
  "startup.recoveryBody": {
    one: "MyBot {version} ochilishidan oldin ketma-ket {count} marta toʻxtadi. Mahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
    other:
      "MyBot {version} ochilishidan oldin ketma-ket {count} marta toʻxtadi. Mahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  },
  "startup.recoveryHint":
    "Qayta urinib koʻring yoki oxirgi marta ochilgan versiyani oʻrnating. Yordam olish uchun diagnostikani eksport qiling va faylni hisobotingiz bilan yuboring.",
  "startup.recoveryHintLatest":
    "MyBot maʼlumotlaringizni ocha oladigan oldingi versiyani topmadi. Qayta urinib koʻring yoki eng soʻnggi versiyani oʻrnating. Yordam olish uchun diagnostikani eksport qiling va faylni hisobotingiz bilan yuboring.",
  "startup.recoveryHintDamagedData":
    "Ushbu kompyuterdagi MyBot maʼlumotlari shikastlangan. MyBotʼning boshqa versiyasi ham ularni ocha olmaydi. Maʼlumotlar jildini oʻchirmang: uni oching va nusxasini oling. Soʻng diagnostikani eksport qiling va faylni hisobotingiz bilan yuboring.",
  "startup.recoveryRetry": "Qayta urinish",
  "startup.recoveryExportDiagnostics": "Diagnostikani eksport qilish",
  "startup.recoveryOpenDataFolder": "Maʼlumotlar jildini ochish",
  "startup.recoveryQuit": "Chiqish",
  "startup.recoveryDiagnosticsSaved": "Diagnostika fayli saqlandi.",
  "startup.recoveryActionFailed": "MyBot bu amalni bajara olmadi.",
  "startup.databaseTitle": "Maʼlumotlaringiz tayyorlanmoqda",
  "startup.databaseBody": "Tugagach, MyBot oʻzi ochiladi.",
  "startup.databaseReading": "Maʼlumotlaringiz oʻqilmoqda",
  "startup.databaseReadAmount": "{total} dan {read}",
  "startup.databaseUpdating": "Maʼlumotlaringiz ushbu versiya uchun yangilanmoqda",
  "startup.databaseChecking": "Maʼlumotlaringiz shikastlanishga tekshirilmoqda",
} as const satisfies PartialTranslation<typeof source>;
