import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "لم يبدأ مشغّل التحكم في الحاسوب. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "توقف مشغّل التحكم في الحاسوب قبل أن يرد.",
  "status.computerUse.driverNoAnswer": "لم يرد مشغّل التحكم في الحاسوب. {reason}",
  "status.computerUse.driverStopped": "توقف مشغّل التحكم في الحاسوب.",
  "status.computerUse.unsupported": "التحكم في الحاسوب متاح على macOS وWindows وLinux.",
  "status.computerUse.driverMissing": "لا يتضمن هذا الإصدار من MyBot مشغّل التحكم في الحاسوب.",
  "status.computerUse.restartServer":
    "يمنع macOS النقر والكتابة رغم تفعيل الإذنين. في MyBot على جهاز Mac هذا، انقر بزر الفأرة الأيمن على هذا الخادم واختر «إعادة تشغيل الخادم». إذا تكرر ذلك، فأزل MyBot من «إمكانية الوصول» («تجاوز حماية النظام والتطبيقات» في macOS 27)، ثم أضفه مرة أخرى وأعد تشغيل الخادم.",
  "status.computerUse.restartApp":
    "يمنع macOS النقر والكتابة رغم تفعيل الإذنين. في MyBot على جهاز Mac هذا، افتح الإعدادات > التحكم في الحاسوب واختر «إعادة تشغيل MyBot». إذا تكرر ذلك، فأزل MyBot من «إمكانية الوصول» («تجاوز حماية النظام والتطبيقات» في macOS 27)، ثم أضفه مرة أخرى وأعد تشغيل MyBot.",
  "status.computerUse.inputRefused":
    "على سطح المكتب هذا، لا يستطيع MyBot الكتابة أو النقر في التطبيقات الأخرى. لمهام المواقع، اطلب من الوكيل استخدام متصفح MyBot.",
  "status.computerUse.progressActing": "جارٍ استخدام تطبيق على هذا الحاسوب…",
  "status.computerUse.progressDeciding": "جارٍ تحديد الخطوة التالية في التطبيق…",
} as const satisfies PartialTranslation<typeof source>;
