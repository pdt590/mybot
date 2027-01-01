import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "מנהל ההתקן של שליטה במחשב לא הופעל. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "מנהל ההתקן של שליטה במחשב נעצר לפני שהספיק להשיב.",
  "status.computerUse.driverNoAnswer": "מנהל ההתקן של שליטה במחשב לא השיב. {reason}",
  "status.computerUse.driverStopped": "מנהל ההתקן של שליטה במחשב נעצר.",
  "status.computerUse.unsupported": "שליטה במחשב זמינה ב-macOS, ב-Windows וב-Linux.",
  "status.computerUse.driverMissing": "גרסת MyBot הזו אינה כוללת מנהל התקן של שליטה במחשב.",
  "status.computerUse.restartServer":
    "macOS חוסם לחיצות והקלדה אף ששתי ההרשאות מופעלות. ב-MyBot ב-Mac הזה, יש ללחוץ לחיצה ימנית על השרת הזה ולבחור „הפעלת השרת מחדש”. אם זה קורה שוב, יש להסיר את MyBot מ„נגישות” („עקיפת הגנות המערכת והיישומים” ב-macOS 27), להוסיף אותו שוב ולהפעיל את השרת מחדש.",
  "status.computerUse.restartApp":
    "macOS חוסם לחיצות והקלדה אף ששתי ההרשאות מופעלות. ב-MyBot ב-Mac הזה, יש לפתוח הגדרות > שליטה במחשב ולבחור „הפעלה מחדש של MyBot”. אם זה קורה שוב, יש להסיר את MyBot מ„נגישות” („עקיפת הגנות המערכת והיישומים” ב-macOS 27), להוסיף אותו שוב ולהפעיל את MyBot מחדש.",
  "status.computerUse.inputRefused":
    "בשולחן העבודה הזה MyBot לא יכול להקליד או ללחוץ באפליקציות אחרות. למשימות באתרים, אפשר לבקש מהסוכן להשתמש בדפדפן של MyBot.",
  "status.computerUse.progressActing": "משתמש באפליקציה במחשב הזה…",
  "status.computerUse.progressDeciding": "מחליט על הצעד הבא באפליקציה…",
} as const satisfies PartialTranslation<typeof source>;
