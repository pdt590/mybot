import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "Bu MyBot, WebRTC üzerinden erişim için kaydedildi.",
  "status.host.keyRotated": "Sunucu anahtarı değiştirildi. Eşlenmiş cihazlar eşli kalır.",
  "status.host.identityUpdated": "Sunucunun kimliği yenilendi.",
  "status.host.starting": "WebRTC ana makinesi açılıyor…",
  "status.host.ready": "Bu MyBot, WebRTC bağlantılarını kabul etmeye hazır.",
  "status.host.signalLost": "Diğer cihazlar şu anda bu MyBot'a ulaşamıyor. Yeniden bağlanıyor.",
  "status.host.stopping": "Bu MyBot özel yapılıyor…",
  "status.host.private": "Bu MyBot özel.",
  "status.host.removed": "Bu MyBot hesabınızdan kaldırıldı. Paylaşmak için yeniden yayımlayın.",
} as const satisfies PartialTranslation<typeof source>;
