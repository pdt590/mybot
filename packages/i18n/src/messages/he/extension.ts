import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/extension";

export const messages = {
  "extension.signIn.unreachable":
    "MyBot לא יכול להתחבר אל {host} מהדפדפן הזה. ודא שלתוסף יש גישה אל {host} בהגדרות הגישה לאתרים, ושאין חומת אש, VPN או מדיניות ארגונית שחוסמים אותו. אחר כך נסה שוב.",
  "extension.signIn.accessOff": "Chrome חוסם את MyBot",
  "extension.signIn.accessOffDetail": "הגישה אל {host} כבויה.",
  "extension.signIn.allow": "אפשר",
  "extension.signIn.cannotReach": "אין חיבור ל-MyBot",
  "extension.signIn.tipVpn": "כבה את ה-VPN או את ה-proxy.",
  "extension.signIn.tipIt": "בקש מצוות ה-IT לאשר את {host}.",
  "extension.signIn.tipFirewall": "אפשר ל-Chrome לעבור דרך חומת האש.",
  "extension.signIn.connected": "מחובר ל-MyBot",
  "extension.home.settings": "הגדרות",
  "extension.browser.shareTabs": "שיתוף לשוניות דפדפן",
  "extension.browser.shareTabsDescription":
    "אפשר לסוכנים לראות כותרות וכתובות של לשוניות פתוחות ללא פרמטרים של שאילתה, ולבקש אישור לפני שימוש בלשונית.",
  "extension.signIn.withApp": "שליחה לאפליקציות MyBot שלי",
  "extension.signIn.appDescription": "נשלח בקשת התחברות ל-MyBot במחשב ובטלפון שלך.",
  "extension.signIn.email": "אימייל",
  "extension.signIn.approveTitle": "אישור במכשיר שלך",
  "extension.signIn.approveBody": "יש לפתוח את MyBot באחד המכשירים שלך ולבחור את המספר הזה.",
  "extension.signIn.number": "מספר {value}",
  "extension.signIn.deniedTitle": "הבקשה נדחתה",
  "extension.signIn.deniedBody": "מישהו דחה אותה באפליקציית MyBot. אף אחד לא התחבר.",
  "extension.signIn.blockedTitle": "מספר שגוי",
  "extension.signIn.blockedBody": "מישהו בחר מספר אחר באפליקציית MyBot. אף אחד לא התחבר.",
  "extension.signIn.expiredTitle": "תוקף הבקשה פג",
  "extension.signIn.expiredBody": "אף אחד לא השיב תוך 5 דקות. אף אחד לא התחבר.",
  "extension.signIn.rateLimited": "יותר מדי בקשות התחברות. יש לנסות שוב בעוד {minutes} דק׳.",
} as const satisfies PartialTranslation<typeof source>;
