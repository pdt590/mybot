import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/mcp";

export const messages = {
  "error.mcp.publicAddressUnavailable": "כתובת ה-HTTPS הציבורית אינה מוכנה. נסה שוב בעוד דקה.",
  "error.mcp.redirectByName": "הכתובת הזו אינה נגישה לפי שם.",
  "error.mcp.redirectNotSignIn": "הכתובת הזו אינה חלק מהתחברות.",
  "error.mcp.redirectRefused": "ההתחברות נדחתה. יש לחזור אל MyBot ולנסות שוב.",
  "error.mcp.redirectNoSignIn": "ההתחברות הזו כבר לא פעילה. אפשר לחזור ל-MyBot ולהתחיל את ההתחברות מחדש.",
  "error.mcp.redirectNotWaiting":
    "MyBot במחשב הזה לא מחכה להתחברות הזו. אם התחלתם אותה באפליקציית הרשת של MyBot, באפליקציה בטלפון או במחשב אחר, העתיקו את הכתובת המלאה של הדף הזה משורת הכתובת והדביקו אותה בחלון ההתחברות שם. אם התחלתם אותה במחשב הזה, חזרו ל-MyBot והתחילו את ההתחברות מחדש.",
  "error.mcp.redirectSignedIn": "MyBot מחובר. אפשר לסגור את החלון הזה.",
  "error.mcp.redirectNotSaved": "ההתחברות לא הסתיימה. חזרו ל-MyBot כדי לראות למה.",
  "error.mcp.signInFileUnreadable": "לא ניתן לקרוא את קובץ ההתחברות של MCP.",
  "error.mcp.signInFileTooLarge": "קובץ ההתחברות של MCP גדול מדי.",
  "error.mcp.unsupported": "שרתי MCP אינם נתמכים בשרת הזה.",
  "error.mcp.signInOnHost": "התחברות לשרת MCP פועלת רק ב-MyBot במחשב המארח.",
  "error.mcp.signInPageOnServer": "דף ההתחברות הזה נפתח רק בשרת. יש לבקש מבעלים או ממנהל של השרת להתחבר.",
  "error.mcp.signInPageOnServerSwitch": "דף ההתחברות הזה נפתח רק בשרת. יש לעבור לשרת הזה, ואז לבחור שוב התחברות.",
  "error.mcp.signInAppUnsupported": "השרת הזה אינו תומך באפליקציות התחברות. יש לעדכן את MyBot במארח.",
  "error.mcp.redirectRelayed": "MyBot שלח את ההתחברות לשרת. אפשר לסגור את החלון הזה.",
  "error.mcp.relayEnded": "ההתחברות הזו הסתיימה. יש להתחיל אותה מחדש.",
  "error.mcp.signInLinkNotReady": "דף ההתחברות עוד לא נפתח. אפשר לנסות שוב בעוד רגע.",
  "error.mcp.relayNoState": "דף ההתחברות של השרת אינו מגן על כתובת החזרה שלו, ולכן MyBot אינו פותח אותו במחשב הזה.",
  "error.mcp.relayAddressInvalid": "זו אינה הכתובת שבסוף ההתחברות הזו. יש להעתיק את הכתובת המלאה מהדפדפן.",
} as const satisfies PartialTranslation<typeof source>;
