import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "تعذّر بدء تشغيل MyBot",
  "startup.failedBody":
    "{message}\n\nلم تُعَد تعيين بياناتك المحلية ولم يُكتب فوقها. راجع دليل استكشاف الأخطاء وإصلاحها لمعرفة خطوات الاسترداد.",
  "startup.damagedDataBody":
    "بيانات MyBot على هذا الكمبيوتر تالفة، ولا يستطيع MyBot فتحها. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.\n\nلا تحذف مجلد بيانات MyBot. أنشئ نسخة منه قبل أن تعيد المحاولة. إذا لم يُفتح MyBot بعد عدة محاولات، فسيعرض نافذة الاسترداد. هناك يمكنك تصدير بيانات التشخيص وإرسال الملف مع بلاغك.",
  "startup.archiveChangedTitle": "تم تغيير ملفات MyBot",
  "startup.archiveChangedBody":
    "غيّر برنامج آخر ملف MyBot المسمى app.asar. يعمل MyBot الآن، لكنه لن يفتح بعد إنهائه.\n\nلإصلاح MyBot، ثبّته من جديد. تبقى بياناتك المحلية.",
  "startup.filesDamagedBody": "بعض ملفات MyBot تالفة أو مفقودة.\n\nلإصلاح MyBot، ثبّته من جديد. تبقى بياناتك المحلية.",
  "startup.newerDataUpdatingTitle": "جارٍ تحديث MyBot",
  "startup.newerDataUpdatingBody":
    "حفظ إصدار أحدث من MyBot بياناتك. يثبّت MyBot أحدث إصدار ثم يفتح مرة أخرى.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.newerDataTitle": "ثبّت أحدث إصدار من MyBot",
  "startup.newerDataBody":
    "حفظ إصدار أحدث من MyBot بياناتك، ولا يستطيع هذا الإصدار ({version}) فتحها. ثبّت أحدث إصدار لفتح بياناتك.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.newerDataQuit": "إنهاء",
  "startup.newerDataLoopTitle": "لم يُفتح أحدث إصدار من MyBot",
  "startup.newerDataLoopBody":
    "حفظ إصدار أحدث من MyBot بياناتك، ولا يستطيع هذا الإصدار ({version}) فتحها. توقف MyBot {loopVersion} قبل أن يُفتح عدة مرات متتالية، لذلك لن يُثبَّت مرة أخرى.\n\nثبّت إصدارًا أحدث من {loopVersion} عندما يتوفر. للحصول على المساعدة، افتح الدليل.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.missingDataTitle": "يتعذّر على MyBot العثور على وكلائك ومحادثاتك",
  "startup.missingDataBody":
    "توجد على هذا الكمبيوتر مجلدات وكلاء من استخدام سابق لـ MyBot، لكن ملف بيانات MyBot مفقود. إذا تابعت، فسيبدأ MyBot من دون وكلاء أو محادثات. ستبقى مجلدات الوكلاء.\n\nإذا كانت لديك نسخة احتياطية، فأنهِ MyBot واستعد مجلد بيانات MyBot أولًا.",
  "startup.missingDataStart": "البدء فارغًا",
  "startup.windowBlockedTitle": "تعذّر على MyBot فتح نافذته",
  "startup.windowBlockedBody":
    "من المحتمل أن برنامج الحماية على هذا الكمبيوتر أوقف نافذة MyBot. ثبّت أحدث إصدار من MyBot، ثم شغّله مرة أخرى. إذا لم يفتح MyBot بعد ذلك، فأضف MyBot.exe كتطبيق موثوق في برنامج الحماية. لا يحتوي التحكم الذكي في التطبيقات في أمان Windows على إعداد لذلك.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.windowBlockedUpdatingBody":
    "من المحتمل أن برنامج الحماية على هذا الكمبيوتر أوقف نافذة MyBot. يثبّت MyBot أحدث إصدار ثم يفتح مرة أخرى.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.recoveryWindowTitle": "استرداد MyBot",
  "startup.recoveryTitle": "لم يُفتح MyBot",
  "startup.recoveryBody": {
    zero: "توقف MyBot {version} قبل أن يُفتح {count} مرة متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    one: "توقف MyBot {version} قبل أن يُفتح مرة واحدة ({count}). لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    two: "توقف MyBot {version} قبل أن يُفتح مرتين متتاليتين ({count}). لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    few: "توقف MyBot {version} قبل أن يُفتح {count} مرات متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    many: "توقف MyBot {version} قبل أن يُفتح {count} مرة متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    other: "توقف MyBot {version} قبل أن يُفتح {count} مرة متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  },
  "startup.recoveryHint":
    "أعد المحاولة، أو ثبّت آخر إصدار فُتح. للحصول على المساعدة، صدّر بيانات التشخيص وأرسل الملف مع بلاغك.",
  "startup.recoveryHintLatest":
    "لم يجد MyBot إصدارًا سابقًا يستطيع فتح بياناتك. أعد المحاولة، أو ثبّت أحدث إصدار. للحصول على المساعدة، صدّر بيانات التشخيص وأرسل الملف مع بلاغك.",
  "startup.recoveryHintDamagedData":
    "بيانات MyBot على هذا الكمبيوتر تالفة. لا يستطيع إصدار آخر من MyBot فتحها. لا تحذف مجلد البيانات: افتحه وأنشئ نسخة منه. ثم صدّر بيانات التشخيص وأرسل الملف مع بلاغك.",
  "startup.recoveryRetry": "إعادة المحاولة",
  "startup.recoveryExportDiagnostics": "تصدير التشخيص",
  "startup.recoveryOpenDataFolder": "فتح مجلد البيانات",
  "startup.recoveryQuit": "إنهاء",
  "startup.recoveryDiagnosticsSaved": "تم حفظ ملف التشخيص.",
  "startup.recoveryActionFailed": "تعذّر على MyBot تنفيذ هذا الإجراء.",
  "startup.databaseTitle": "جارٍ تجهيز بياناتك",
  "startup.databaseBody": "سيفتح MyBot تلقائيًا عند الانتهاء.",
  "startup.databaseReading": "جارٍ قراءة بياناتك",
  "startup.databaseReadAmount": "{read} من {total}",
  "startup.databaseUpdating": "جارٍ تحديث بياناتك لهذا الإصدار",
  "startup.databaseChecking": "جارٍ التحقق من عدم تلف بياناتك",
} as const satisfies PartialTranslation<typeof source>;
