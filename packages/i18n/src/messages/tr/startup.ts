import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot açılamadı",
  "startup.failedBody":
    "{message}\n\nYerel verilerinize dokunulmadı, silinmedi ya da üzerine yazılmadı. Kurtarma adımları için sorun giderme rehberine göz atın.",
  "startup.damagedDataBody":
    "Bu bilgisayardaki MyBot verileri hasarlı ve MyBot bu verileri açamıyor. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.\n\nMyBot veri klasörünü silmeyin. Yeniden denemeden önce klasörün bir kopyasını alın. MyBot birkaç denemeden sonra da açılmazsa bir kurtarma penceresi gösterir. Orada tanılamayı dışa aktarabilir ve dosyayı raporunuzla gönderebilirsiniz.",
  "startup.archiveChangedTitle": "MyBot dosyaları değiştirildi",
  "startup.archiveChangedBody":
    "Başka bir program MyBot’un app.asar dosyasını değiştirdi. MyBot şu an çalışıyor, ancak kapattıktan sonra açılmayacak.\n\nOnarmak için MyBot’u yeniden yükleyin. Yerel verileriniz korunur.",
  "startup.filesDamagedBody":
    "Bazı MyBot dosyaları hasarlı veya eksik.\n\nOnarmak için MyBot’u yeniden yükleyin. Yerel verileriniz korunur.",
  "startup.newerDataUpdatingTitle": "MyBot güncelleniyor",
  "startup.newerDataUpdatingBody":
    "MyBot’un daha yeni bir sürümü verilerinizi kaydetti. MyBot en son sürümü yüklüyor ve ardından yeniden açılacak.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataTitle": "En son MyBot’u yükleyin",
  "startup.newerDataBody":
    "MyBot’un daha yeni bir sürümü verilerinizi kaydetti ve bu sürüm ({version}) onları açamıyor. Verilerinizi açmak için en son sürümü yükleyin.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataQuit": "Çık",
  "startup.newerDataLoopTitle": "En son MyBot açılmadı",
  "startup.newerDataLoopBody":
    "MyBot’un daha yeni bir sürümü verilerinizi kaydetti ve bu sürüm ({version}) onları açamıyor. MyBot {loopVersion} art arda birkaç kez açılmadan durdu, bu yüzden yeniden yüklenmiyor.\n\n{loopVersion} sürümünden daha yeni bir sürüm çıktığında onu yükleyin. Yardım almak için kılavuzu açın.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.missingDataTitle": "MyBot ajanlarınızı ve sohbetlerinizi bulamıyor",
  "startup.missingDataBody":
    "Bu bilgisayarda MyBot’un önceki kullanımından kalan ajan klasörleri var, ancak MyBot veri dosyası eksik. Devam ederseniz MyBot ajanlar ve sohbetler olmadan başlar. Ajan klasörleri kalır.\n\nYedeğiniz varsa MyBot’tan çıkın ve önce MyBot veri klasörünü geri yükleyin.",
  "startup.missingDataStart": "Boş başlat",
  "startup.windowBlockedTitle": "MyBot penceresini açamadı",
  "startup.windowBlockedBody":
    "Bu bilgisayardaki güvenlik yazılımı muhtemelen MyBot penceresini durdurdu. MyBot'un en son sürümünü yükleyin, ardından yeniden başlatın. MyBot yine açılmazsa, güvenlik yazılımınızda MyBot.exe dosyasını güvenilir uygulama olarak ekleyin. Windows Güvenliği'ndeki Akıllı Uygulama Denetimi'nde bunun için bir ayar yoktur.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.windowBlockedUpdatingBody":
    "Bu bilgisayardaki güvenlik yazılımı muhtemelen MyBot penceresini durdurdu. MyBot en son sürümü yüklüyor ve ardından yeniden açılacak.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.recoveryWindowTitle": "MyBot kurtarma",
  "startup.recoveryTitle": "MyBot açılmadı",
  "startup.recoveryBody": {
    one: "MyBot {version}, açılmadan önce art arda {count} kez durdu. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
    other:
      "MyBot {version}, açılmadan önce art arda {count} kez durdu. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  },
  "startup.recoveryHint":
    "Yeniden deneyin veya açılan son sürümü yükleyin. Yardım almak için tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryHintLatest":
    "MyBot verilerinizi açabilen daha eski bir sürüm bulamadı. Yeniden deneyin veya en son sürümü yükleyin. Yardım almak için tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryHintDamagedData":
    "Bu bilgisayardaki MyBot verileri hasarlı. MyBot'un başka bir sürümü de bu verileri açamaz. Veri klasörünü silmeyin: açın ve bir kopyasını alın. Ardından tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryRetry": "Yeniden dene",
  "startup.recoveryExportDiagnostics": "Tanılamayı dışa aktar",
  "startup.recoveryOpenDataFolder": "Veri klasörünü aç",
  "startup.recoveryQuit": "Çık",
  "startup.recoveryDiagnosticsSaved": "Tanılama dosyası kaydedildi.",
  "startup.recoveryActionFailed": "MyBot bu işlemi yapamadı.",
  "startup.databaseTitle": "Verileriniz hazırlanıyor",
  "startup.databaseBody": "Bu bitince MyBot kendiliğinden açılır.",
  "startup.databaseReading": "Verileriniz okunuyor",
  "startup.databaseReadAmount": "{read} / {total}",
  "startup.databaseUpdating": "Verileriniz bu sürüm için güncelleniyor",
  "startup.databaseChecking": "Verilerinizde hasar olup olmadığı denetleniyor",
} as const satisfies PartialTranslation<typeof source>;
