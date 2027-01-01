import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Üzerinde çalışıyorum…",
  "status.messaging.queued": "Bekleniyor: önceki bir istek henüz bitmedi. Yanıt buraya gelecek.",
  "status.messaging.busy": "Çok fazla istek bekliyor. Daha sonra yeniden deneyin.",
  "status.messaging.requestRefused":
    "{name} kişisinden gelen bir mesaj aracıya ulaşmadı, çünkü çok fazla istek bekliyordu. Aracı boşaldığında tekrar gönderin.",
  "status.messaging.failed": "MyBot bu isteği tamamlayamadı. Ayrıntılar MyBot ana makinesinde.",
  "status.messaging.stalled":
    "Ajan uzun süre ilerleme göstermedi, bu yüzden MyBot bu isteği sonlandırdı. Mesajı yeniden gönderin.",
  "status.messaging.noAnswer": "MyBot yazılı bir yanıt vermeden bitirdi.",
  "status.messaging.answerNotPosted":
    "Ajan işini bitirdi ama MyBot yanıtın buraya gönderildiğini doğrulayamadı. Yanıtı görmüyorsanız mesajınızı yeniden gönderin.",
  "status.messaging.answerNotConfirmed":
    "MyBot bu yanıtın gönderildiğini doğrulayamadı, bu yüzden kişi yanıtı almamış olabilir.",
  "status.messaging.noAgent": "Burada henüz yanıt verebilecek bir ajan yok. MyBot'ta Slack Orchestrator'ı ekleyin.",
  "status.messaging.delegated": "Bir ekip arkadaşı üzerinde çalışıyor. Yanıt buraya gelir.",
  "status.messaging.delegatedBehindOtherWork":
    "Bir ekip arkadaşı mevcut işini bitirince buna başlayacak. Yanıt buraya gelecek.",
  "status.messaging.delegatedTo": "Ekip arkadaşı {agent} üzerinde çalışıyor. Yanıt buraya gelecek.",
  "status.messaging.delegatedToBusy":
    "Ekip arkadaşı {agent} mevcut işini bitirince buna başlayacak. Yanıt buraya gelecek.",
  "status.messaging.stopped": "Durdu.",
  "status.messaging.stop": "Dur",
  "status.messaging.approvalTitle": "MyBot sürdürmek için izin istiyor.",
  "status.messaging.approvalTitleTeammate": "Ekip arkadaşı {agent} devam etmek için onay istiyor.",
  "status.messaging.approvalCommand": "Komut çalıştır",
  "status.messaging.approvalFileChange": "Dosyalarda değişiklik yap",
  "status.messaging.approvalPermissions": "Ek izinler iste",
  "status.messaging.approve": "Kabul et",
  "status.messaging.deny": "Geri çevir",
  "status.messaging.approvedBy": "{user} onayladı.",
  "status.messaging.deniedBy": "{user} reddetti.",
  "status.messaging.answeredOnHost": "MyBot ana makinesinden cevaplandı.",
  "status.messaging.requestInactive": "Bu isteğin süresi geçti.",
  "status.messaging.onlyRequester": "Bunu yalnızca {user} yapabilir. MyBot ana makinesi de yanıtlayabilir.",
  "status.messaging.hostOnly": "Bu isteğe yalnızca MyBot ana makinesinden cevap verilebilir.",
  "status.messaging.approvalTooLong":
    "Bu istek burada gösterilemeyecek kadar uzun. İzin vermek için tamamını MyBot ana makinesinde, MyBot içinde okuyun.",
  "status.messaging.filesSkipped": "Şu dosyalar iletilmedi: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Slack'te yanıtlar ve ekibe sorar",
  "status.messaging.discordNoAgent":
    "Henüz burada yanıt verebilecek bir ajan yok. MyBot'ta Discord Düzenleyicisini ekleyin.",
  "status.messaging.discordOrchestratorName": "Discord Düzenleyicisi",
  "status.messaging.discordOrchestratorTitle": "Discord'da yanıt verir ve ekibe sorar",
  "status.messaging.integrationsSection": "Bağlantılı hizmetler",
  "status.messaging.signInReceived": "MyBot, Slack kurulumunu aldı. Bu sekmeyi kapatabilirsiniz.",
  "status.messaging.signInUnknown": "MyBot bu Slack kurulumunu başlatmadı. MyBot'ta yeniden başlatın.",
  "status.messaging.telegramNoAgent":
    "Henüz burada yanıt verebilecek bir ajan yok. MyBot'ta Pazar yeri > Uygulamalar > Telegram'ı açın ve Ajan ekle'ye tıklayın.",
  "status.messaging.telegramLinked":
    "MyBot bu sohbete bağlandı. Ajanlara sormak için {bot} adını anın veya MyBot'un bir mesajını yanıtlayın.",
  "status.messaging.telegramNotLinked":
    'MyBot bu sohbete bağlı değil. Bağlamak için MyBot uygulamasını açın, Pazaryeri → Uygulamalar → Telegram\'a gidin. Bilgisayarda önce "Telegram\'a bağlan" seçeneğini, zaten bağlı sohbetleriniz varsa "Sohbet bağla" seçeneğini seçin. Ardından "Bir gruba ekle" veya "Doğrudan sohbet aç" seçeneğini seçin.',
  "status.messaging.telegramLinkTaken":
    'Bu sohbete başka bir MyBot hesabı bağlı. Sohbeti kendi MyBot\'unuza bağlamak için önce diğer hesapta bağlantısını kesin: Pazaryeri → Uygulamalar → Telegram → "Bağlantıyı kes".',
  "status.messaging.telegramLinkLimit":
    "Bu MyBot sunucusu en fazla Telegram sohbeti sayısına ulaştı. Bu sohbeti bağlamak için MyBot'ta başka bir sohbetin bağlantısını kesin: Pazaryeri → Uygulamalar → Telegram.",
  "status.messaging.telegramLinkExpired":
    'Bu bağlantının süresi doldu veya bağlantı zaten kullanıldı. MyBot\'ta Pazaryeri → Uygulamalar → Telegram\'a gidin. Bilgisayarda önce "Telegram\'a bağlan" seçeneğini, zaten bağlı sohbetleriniz varsa "Sohbet bağla" seçeneğini seçin. Ardından yeniden "Doğrudan sohbet aç" veya "Bir gruba ekle" seçeneğini seçin.',
  "status.messaging.telegramLinkFailed":
    'MyBot bu sohbeti bağlayamadı. Birkaç dakika bekleyin. Ardından MyBot\'ta Pazaryeri → Uygulamalar → Telegram\'a gidin. Bilgisayarda önce "Telegram\'a bağlan" seçeneğini, zaten bağlı sohbetleriniz varsa "Sohbet bağla" seçeneğini seçin. Sonra yeniden "Bir gruba ekle" veya "Doğrudan sohbet aç" seçeneğini seçin.',
  "status.messaging.telegramLinkRefusedGroup":
    'MyBot bu grubu bağlayamadı. Olası nedenler: bağlantının süresi doldu, MyBot sunucusu en fazla sohbet sayısına ulaştı veya bu gruba başka bir MyBot hesabı bağlı. MyBot\'ta Pazaryeri → Uygulamalar → Telegram\'a gidin. Bilgisayarda önce "Telegram\'a bağlan" seçeneğini, zaten bağlı sohbetleriniz varsa "Sohbet bağla" seçeneğini seçin. Ardından yeniden "Bir gruba ekle" seçeneğini seçin.',
  "status.messaging.telegramOrchestratorName": "Telegram Düzenleyicisi",
  "status.messaging.telegramOrchestratorTitle": "Telegram'da yanıt verir ve ekibe sorar",
  "status.messaging.whatsappGroupFailed": "İsteğinizi tamamlayamadım.",
  "status.messaging.whatsappNoAgent":
    "Henüz burada yanıt verebilecek bir ajan yok. MyBot'ta Pazar yeri > Uygulamalar > WhatsApp'ı açın ve WhatsApp Düzenleyicisini ekleyin.",
  "status.messaging.whatsappApprovalMenu": "Onaylamak için 1, reddetmek için 2 yazın.",
  "status.messaging.whatsappDenyMenu": "Reddetmek için 2 yazın.",
  "status.messaging.whatsappStopMenu": "Durdurmak için “stop” yazın.",
  "status.messaging.whatsappQuotedMedia": "Ek",
  "status.messaging.whatsappPairingCode":
    "Bu numara yalnızca sahibinin izin verdiği kişileri yanıtlar. Sahibine şu kodu verin: {code}",
  "status.messaging.whatsappPairingApproved": "Artık bu numaraya istek gönderebilirsiniz.",
  "status.messaging.whatsappOwnChat": "Kendine mesaj gönder",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *MyBot bağlandı*\n\nAjanlarına sormak için buraya yaz. WhatsApp Orchestrator yanıtlar ya da işi doğru ajana verir.\n\nBir isteği durdurmak için *stop* gönder.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *MyBot bağlandı*\n\nMyBot'ta izin verdiğin kişiler artık bu numaraya yazabilir. Yeni bir kişi bir kod alır: MyBot'ta İstekler altında onayla.\n\nBir isteği durdurmak için *stop* gönder.",
  "status.messaging.whatsappOtherOpenBot":
    "Bu WhatsApp numarasına başka bir MyBot da bağlı, bu yüzden iki yanıt alabilirsin. Düzeltmek için telefonundaki WhatsApp'ta Bağlı cihazlar'ı aç ve kullanmadığın MyBot'tan çıkış yap.",
  "status.messaging.whatsappPaused":
    "MyBot burada 10 dakika yanıt vermeyi durdurdu: kısa sürede çok fazla mesaj geldi. Bu numaraya başka bir MyBot da bağlıysa telefonundaki WhatsApp'ta Bağlı cihazlar'ı aç ve kullanmadığın MyBot'tan çıkış yap.",
  "status.messaging.whatsappNotDelivered": "WhatsApp bu yanıtı kabul etmedi, bu yüzden kişi yanıtı almadı.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp bu yanıtın tamamını kabul etmedi, bu yüzden kişi yalnızca bir kısmını aldı.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Düzenleyicisi",
  "status.messaging.whatsappOrchestratorTitle": "WhatsApp'ta yanıt verir ve ekibe sorar",
} as const satisfies PartialTranslation<typeof source>;
