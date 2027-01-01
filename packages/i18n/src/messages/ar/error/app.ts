import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/app";

export const messages = {
  "error.app.externalLinkProtocol": "يمكن فتح روابط HTTP(S) فقط في المتصفح الخارجي.",
  "error.app.notificationsUnsupported": "لا يدعم هذا النظام إشعارات سطح المكتب.",
  "error.app.notificationSettingsMissing": "لا توجد في هذا النظام صفحة لإعدادات الإشعارات.",
  "error.app.notReady": "MyBot غير جاهز.",
  "error.app.macSecureStorageUnavailable": "التخزين الآمن في macOS غير متاح.",
  "error.app.secretStorageUnavailable": "تخزين الأسرار في النظام غير متاح.",
  "error.app.remoteIdentityUnavailable": "هوية المضيف البعيد غير متاحة.",
  "error.app.iceServersMissing": "لم يقدّم Remote Signal خوادم ICE بعد.",
  "error.app.finishLocalTest": "أكمل الاختبار المحلي قبل تبديل الشاشات.",
  "error.app.windowBlockedBySecuritySoftware":
    "من المحتمل أن برنامج الحماية على هذا الكمبيوتر أوقف نافذة MyBot. في برنامج الحماية، مثل Kaspersky، أضف MyBot.exe كتطبيق موثوق. ثم شغّل MyBot مرة أخرى.",
  "error.app.fileWindowUnavailable":
    "لا يستطيع MyBot فتح نافذة ملفات، لأن سطح مكتب Linux هذا لا يستطيع تحميل الصور لها. ثبّت bubblewrap أو أصلحه، وثبّت بوابة سطح مكتب فيها منتقي ملفات، مثل xdg-desktop-portal-gtk. ثم أعد تشغيل MyBot.",
} as const satisfies PartialTranslation<typeof source>;
