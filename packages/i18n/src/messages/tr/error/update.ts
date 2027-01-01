import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Güncellemeler, kurulu masaüstü sürümlerinde kullanılabilir.",
  "error.update.notReady": "Kurulmaya hazır bir güncelleme yok.",
  "error.update.restartFailed": "MyBot, güncellemeyi kurmak için yeniden başlatılamadı.",
  "error.update.downloadStalled": "Güncelleme indirmesi yanıt vermeyi bıraktı. Tekrar deneyin.",
  "error.update.downloadStopped":
    "Güncelleme indirmesi durdu. İnternet bağlantısını kontrol edin, ardından yeniden deneyin.",
  "error.update.downloadNotChecked": "MyBot güncellemeyi indirdi ancak denetimini tamamlayamadı. Tekrar deneyin.",
  "error.update.installFailed": "Güncelleme kurulamadı. MyBot'tan çıkıp yeniden açın, sonra tekrar deneyin.",
  "error.update.notInstalled": "Son yeniden başlatma güncellemeyi yüklemedi. Tekrar denemek için yeniden başlatın.",
  "error.update.notInstalledAgain":
    "Güncelleme yine yüklenmedi. MyBot’u openbot.run/download adresinden indirip elle yükleyin.",
  "error.update.needsAdministrator":
    "macOS, MyBot'u değiştirmek için yönetici parolası istediğinden MyBot güncellemeyi kendisi yükleyemedi. Bu bilgisayarda Yeniden başlat'a tıklayın, ardından parolayı girin.",
  "error.update.downloadFailed": "Güncelleme indirilemedi. Yeniden deneyin.",
  "error.update.signatureNotConfirmed": "MyBot güncellemeyi doğrulayamadı. Tekrar deneyin.",
  "error.update.macSignatureRejected": "macOS güncellemenin imzasını doğrulayamadı.",
  "error.update.checkFailed": "Güncellemeler denetlenemedi. Tekrar deneyin.",
  "error.update.checkStalled": "Güncelleme denetimi yanıt vermeyi durdurdu. Tekrar deneyin.",
  "error.update.checkOffline": "Güncelleme hizmetine ulaşılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.",
  "error.update.checkUnavailable":
    "Güncelleme hizmeti yanıt vermedi. MyBot birkaç dakika içinde kendiliğinden yeniden dener.",
  "error.update.checkUnavailableLater":
    "Güncelleme hizmeti yanıt vermedi. MyBot yaklaşık bir saat içinde kendiliğinden yeniden dener.",
  "error.update.checkNoRelease":
    "Bu platform için yayımlanmış bir güncelleme bulunamadı. MyBot birkaç dakika içinde kendiliğinden yeniden dener.",
  "error.update.checkNoReleaseLater":
    "Bu platform için yayımlanmış bir güncelleme bulunamadı. MyBot yaklaşık bir saat içinde kendiliğinden yeniden dener.",
  "error.update.managedByNix": "Bu MyBot kopyasının güncellemelerini Nix yükler. Nix ile güncelleyin.",
  "error.update.managedByHost":
    "Bu Mac'teki güncellemeleri ana makine kurar. Güncelleme, ana makinenin bakımı çalışana kadar hazır bekler.",
  "error.update.siblingSession":
    "Bu uygulamadan başka bir MyBot oturumu hâlâ çalışıyor. Önce diğer tüm macOS kullanıcı hesaplarında MyBot'u durdurun, sonra güncellemeyi yeniden kurun.",
  "error.update.siblingSessionSameAccount":
    "Bu kullanıcı hesabında başka bir MyBot işlemi hâlâ çalışıyor. Bu işlemi kapatın, ardından güncellemeyi tekrar yükleyin.",
  "error.update.siblingCheckFailed": "Diğer MyBot oturumları doğrulanamadı. Kurmadan önce tekrar deneyin.",
  "error.update.readOnlyLocation":
    "MyBot bu konumdan güncelleme yükleyemez. MyBot'tan çıkın. Finder'da MyBot'u Uygulamalar klasörüne sürükleyin (zaten oradaysa dışarı sürükleyip geri koyun). Ardından MyBot'u açın ve güncellemeyi yeniden yükleyin.",
  "error.update.appImageMissing":
    "AppImage dosyası taşındığı, yeniden adlandırıldığı veya değiştirildiği için MyBot güncellemeyi yükleyemiyor. MyBot'tan çıkın, sonra AppImage dosyasını yeniden açın.",
  "error.update.appImageReadOnly":
    "MyBot, AppImage dosyasının bulunduğu klasöre güncelleme yükleyemiyor. MyBot'tan çıkın, AppImage dosyasını ana klasörünüzdeki bir klasöre taşıyın, sonra dosyayı açıp güncellemeyi yeniden yükleyin.",
  "error.update.remoteDisabled": "Bu bilgisayarda sunucu yöneticilerinin gönderdiği güncellemeler kapatılmış.",
  "error.update.restartStarted": "MyBot, güncellemeyi kurmak için zaten yeniden başlıyor.",
  "error.update.alreadyRestarting": "MyBot zaten yeniden başlıyor.",
} as const satisfies PartialTranslation<typeof source>;
