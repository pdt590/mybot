import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "تم تسجيل MyBot هذا للوصول عبر WebRTC.",
  "status.host.keyRotated": "تغيّر مفتاح الخادم. تبقى الأجهزة المقترنة مقترنة.",
  "status.host.identityUpdated": "تم تحديث هوية الخادم.",
  "status.host.starting": "جارٍ تشغيل مضيف WebRTC…",
  "status.host.ready": "MyBot هذا جاهز لاتصالات WebRTC.",
  "status.host.readyEmailSubject": "خادم MyBot الخاص بك جاهز",
  "status.host.readyEmailTitle": "خادمك جاهز",
  "status.host.readyEmailInstructions":
    "سجّل الدخول إلى MyBot باستخدام عنوان البريد الإلكتروني هذا. ثم اختر {name} من قائمة خوادمك.",
  "status.host.readyEmailOpen": "الانتقال إلى MyBot",
  "status.host.readyEmailHelp": "هل تحتاج إلى مساعدة؟ ردّ على هذه الرسالة.",
  "status.host.readyEmailFooter": "تلقيت هذه الرسالة لأنك طلبت خادمًا مخصصًا.",
  "status.host.signalLost": "لا يمكن للأجهزة الأخرى الوصول إلى MyBot هذا الآن. سيتصل مرة أخرى.",
  "status.host.stopping": "جارٍ جعل MyBot هذا خاصًا…",
  "status.host.private": "MyBot هذا خاص.",
  "status.host.removed": "أُزيل MyBot هذا من حسابك. انشره مرة أخرى لمشاركته.",
} as const satisfies PartialTranslation<typeof source>;
