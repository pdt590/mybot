import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "עדכונים זמינים בגרסאות שולחן עבודה מותקנות.",
  "error.update.notReady": "עדכון אינו מוכן להתקנה.",
  "error.update.restartFailed": "MyBot לא הצליח להפעיל את עצמו מחדש כדי להתקין את העדכון.",
  "error.update.downloadStalled": "הורדת העדכון הפסיקה להגיב. יש לנסות שוב.",
  "error.update.downloadStopped": "הורדת העדכון נעצרה. יש לבדוק את החיבור לאינטרנט ואז לנסות שוב.",
  "error.update.downloadNotChecked": "MyBot הוריד את העדכון, אבל לא הצליח לסיים לבדוק אותו. יש לנסות שוב.",
  "error.update.installFailed": "לא ניתן להתקין את העדכון. יש לצאת מ-MyBot, לפתוח אותו מחדש ולנסות שוב.",
  "error.update.notInstalled": "ההפעלה מחדש האחרונה לא התקינה את העדכון. יש להפעיל מחדש כדי לנסות שוב.",
  "error.update.notInstalledAgain":
    "העדכון שוב לא הותקן. יש להוריד את MyBot מהכתובת openbot.run/download ולהתקין אותו ידנית.",
  "error.update.needsAdministrator":
    "MyBot לא הצליח להתקין את העדכון בעצמו, כי macOS מבקש סיסמת מנהל כדי להחליף את MyBot. יש ללחוץ על „הפעלה מחדש” במחשב הזה ואז להזין את הסיסמה.",
  "error.update.downloadFailed": "לא ניתן להוריד את העדכון. יש לנסות שוב.",
  "error.update.signatureNotConfirmed": "MyBot לא הצליח לאמת את העדכון. יש לנסות שוב.",
  "error.update.macSignatureRejected": "macOS לא הצליחה לאמת את חתימת העדכון.",
  "error.update.checkFailed": "לא ניתן לבדוק אם יש עדכונים. יש לנסות שוב.",
  "error.update.checkStalled": "בדיקת העדכונים הפסיקה להגיב. יש לנסות שוב.",
  "error.update.checkOffline": "לא ניתן להתחבר לשירות העדכונים. יש לבדוק את חיבור האינטרנט ולנסות שוב.",
  "error.update.checkUnavailable": "שירות העדכונים לא הגיב. MyBot ינסה שוב מעצמו בעוד כמה דקות.",
  "error.update.checkUnavailableLater": "שירות העדכונים לא הגיב. MyBot ינסה שוב מעצמו בעוד כשעה.",
  "error.update.checkNoRelease": "לא נמצא עדכון שפורסם עבור הפלטפורמה הזו. MyBot ינסה שוב מעצמו בעוד כמה דקות.",
  "error.update.checkNoReleaseLater": "לא נמצא עדכון שפורסם עבור הפלטפורמה הזו. MyBot ינסה שוב מעצמו בעוד כשעה.",
  "error.update.managedByNix": "Nix מתקין עדכונים עבור העותק הזה של MyBot. יש לעדכן אותו באמצעות Nix.",
  "error.update.managedByHost": "עדכונים ב-Mac הזה מותקנים על ידי המארח. העדכון נשאר מוכן עד להרצת התחזוקה של המארח.",
  "error.update.siblingSession":
    "סשן אחר של MyBot עדיין פועל מהאפליקציה הזו. יש לעצור את MyBot בכל חשבון משתמש אחר ב-macOS ואז להתקין את העדכון שוב.",
  "error.update.siblingSessionSameAccount":
    "תהליך אחר של MyBot עדיין פועל בחשבון המשתמש הזה. יש לסגור אותו ואז להתקין את העדכון שוב.",
  "error.update.siblingCheckFailed": "לא ניתן לאמת סשנים אחרים של MyBot. יש לנסות שוב לפני ההתקנה.",
  "error.update.readOnlyLocation":
    "MyBot לא יכול להתקין עדכונים מהמיקום הזה. צא מ-MyBot. ב-Finder, גרור את MyBot לתיקייה 'יישומים' (אם הוא כבר שם, גרור אותו החוצה ובחזרה פנימה). לאחר מכן פתח את MyBot והתקן את העדכון שוב.",
  "error.update.appImageMissing":
    "MyBot לא יכול להתקין את העדכון כי קובץ ה-AppImage שלו הועבר, שונה שמו או הוחלף. יש לצאת מ-MyBot ואז לפתוח שוב את קובץ ה-AppImage.",
  "error.update.appImageReadOnly":
    "MyBot לא יכול להתקין עדכונים בתיקייה של קובץ ה-AppImage שלו. יש לצאת מ-MyBot, להעביר את קובץ ה-AppImage לתיקייה בתוך תיקיית הבית, ואז לפתוח אותו ולהתקין שוב את העדכון.",
  "error.update.remoteDisabled": "עדכונים ממנהלי שרת כבויים במחשב הזה.",
  "error.update.restartStarted": "MyBot כבר מופעל מחדש כדי להתקין את העדכון.",
  "error.update.alreadyRestarting": "MyBot כבר מופעל מחדש.",
} as const satisfies PartialTranslation<typeof source>;
