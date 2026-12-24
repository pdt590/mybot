import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "ה-MyBot הזה נרשם לגישת WebRTC.",
  "status.host.keyRotated": "מפתח השרת השתנה. המכשירים המותאמים נשארים מותאמים.",
  "status.host.identityUpdated": "זהות השרת עודכנה.",
  "status.host.starting": "מפעיל את מארח ה-WebRTC…",
  "status.host.ready": "ה-MyBot הזה מוכן לחיבורי WebRTC.",
  "status.host.readyEmailSubject": "שרת MyBot שלך מוכן",
  "status.host.readyEmailTitle": "השרת שלך מוכן",
  "status.host.readyEmailInstructions":
    "יש להיכנס ל-MyBot עם כתובת האימייל הזו. לאחר מכן יש לבחור את {name} ברשימת השרתים שלך.",
  "status.host.readyEmailOpen": "מעבר ל-MyBot",
  "status.host.readyEmailHelp": "צריך עזרה? אפשר להשיב להודעה הזו.",
  "status.host.readyEmailFooter": "הודעה זו נשלחה אליך כי הזמנת שרת בהתאמה אישית.",
  "status.host.signalLost": "מכשירים אחרים לא יכולים להגיע ל-MyBot הזה כרגע. הוא מתחבר שוב.",
  "status.host.stopping": "הופך את ה-MyBot הזה לפרטי…",
  "status.host.private": "ה-MyBot הזה פרטי.",
  "status.host.removed": "ה-MyBot הזה הוסר מהחשבון שלך. יש לפרסם אותו שוב כדי לשתף אותו.",
} as const satisfies PartialTranslation<typeof source>;
