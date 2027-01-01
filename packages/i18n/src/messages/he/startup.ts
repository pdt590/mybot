import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot לא הצליח להיפתח",
  "startup.failedBody":
    "{message}\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו. בצעדי השחזור שבמדריך לפתרון בעיות אפשר לקרוא איך להמשיך.",
  "startup.damagedDataBody":
    "הנתונים של MyBot במחשב הזה פגומים, ו-MyBot לא יכול לפתוח אותם. הנתונים המקומיים שלך לא אופסו ולא נדרסו.\n\nאל תמחק את תיקיית הנתונים של MyBot. צור ממנה עותק לפני שתנסה שוב. אם MyBot לא נפתח אחרי כמה ניסיונות, הוא מציג חלון שחזור. שם אפשר לייצא את נתוני האבחון ולשלוח את הקובץ עם הדיווח שלך.",
  "startup.archiveChangedTitle": "קובצי MyBot שונו",
  "startup.archiveChangedBody":
    "תוכנה אחרת שינתה את קובץ MyBot app.asar. MyBot פועל כעת, אך לא ייפתח לאחר היציאה ממנו.\n\nכדי לתקן את MyBot, יש להתקין אותו מחדש. הנתונים המקומיים נשמרים.",
  "startup.filesDamagedBody":
    "חלק מקובצי MyBot פגומים או חסרים.\n\nכדי לתקן את MyBot, יש להתקין אותו מחדש. הנתונים המקומיים נשמרים.",
  "startup.newerDataUpdatingTitle": "MyBot מתעדכן",
  "startup.newerDataUpdatingBody":
    "גרסה חדשה יותר של MyBot שמרה את הנתונים שלך. MyBot מתקין את הגרסה האחרונה ואז נפתח מחדש.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataTitle": "התקנת MyBot העדכני ביותר",
  "startup.newerDataBody":
    "גרסה חדשה יותר של MyBot שמרה את הנתונים שלך, והגרסה הזו ({version}) אינה יכולה לפתוח אותם. יש להתקין את הגרסה האחרונה כדי לפתוח את הנתונים.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataQuit": "יציאה",
  "startup.newerDataLoopTitle": "הגרסה האחרונה של MyBot לא נפתחה",
  "startup.newerDataLoopBody":
    "גרסה חדשה יותר של MyBot שמרה את הנתונים שלך, והגרסה הזו ({version}) אינה יכולה לפתוח אותם. MyBot {loopVersion} נעצר לפני שנפתח כמה פעמים ברצף, ולכן הוא לא יותקן שוב.\n\nיש להתקין גרסה חדשה יותר מ-{loopVersion} כשתהיה זמינה. לקבלת עזרה, יש לפתוח את המדריך.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.missingDataTitle": "MyBot לא מוצא את הסוכנים והצ׳אטים שלך",
  "startup.missingDataBody":
    "במחשב הזה יש תיקיות סוכנים משימוש קודם ב-MyBot, אבל קובץ הנתונים של MyBot חסר. אם ממשיכים, MyBot ייפתח בלי סוכנים ובלי צ׳אטים. תיקיות הסוכנים יישארו.\n\nאם יש לך גיבוי, יש לצאת מ-MyBot ולשחזר קודם את תיקיית הנתונים של MyBot.",
  "startup.missingDataStart": "התחלה ריקה",
  "startup.windowBlockedTitle": "MyBot לא הצליח לפתוח את החלון שלו",
  "startup.windowBlockedBody":
    "כנראה שתוכנת אבטחה במחשב הזה עצרה את החלון של MyBot. יש להתקין את הגרסה האחרונה של MyBot ולהפעיל אותו שוב. אם MyBot עדיין לא נפתח, יש להוסיף את MyBot.exe כאפליקציה מהימנה בתוכנת האבטחה. לבקרת אפליקציות חכמה באבטחת Windows אין הגדרה לכך.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.windowBlockedUpdatingBody":
    "כנראה שתוכנת אבטחה במחשב הזה עצרה את החלון של MyBot. MyBot מתקין את הגרסה האחרונה ואז נפתח מחדש.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.recoveryWindowTitle": "שחזור MyBot",
  "startup.recoveryTitle": "MyBot לא נפתח",
  "startup.recoveryBody": {
    one: "MyBot {version} נעצר לפני שנפתח, פעם אחת ({count}). הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
    two: "MyBot {version} נעצר לפני שנפתח, פעמיים ברצף ({count}). הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
    other: "MyBot {version} נעצר לפני שנפתח, {count} פעמים ברצף. הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  },
  "startup.recoveryHint":
    "נסה שוב, או התקן את הגרסה האחרונה שנפתחה. לקבלת עזרה, ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryHintLatest":
    "MyBot לא מצא גרסה קודמת שיכולה לפתוח את הנתונים שלך. נסה שוב, או התקן את הגרסה האחרונה. לקבלת עזרה, ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryHintDamagedData":
    "הנתונים של MyBot במחשב הזה פגומים. גם גרסה אחרת של MyBot לא יכולה לפתוח אותם. אל תמחק את תיקיית הנתונים: פתח אותה וצור עותק. אחר כך ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryRetry": "נסה שוב",
  "startup.recoveryExportDiagnostics": "ייצוא אבחון",
  "startup.recoveryOpenDataFolder": "פתיחת תיקיית הנתונים",
  "startup.recoveryQuit": "יציאה",
  "startup.recoveryDiagnosticsSaved": "קובץ האבחון נשמר.",
  "startup.recoveryActionFailed": "MyBot לא הצליח לבצע את הפעולה הזו.",
  "startup.databaseTitle": "מכין את הנתונים שלך",
  "startup.databaseBody": "MyBot ייפתח מעצמו בסיום.",
  "startup.databaseReading": "קורא את הנתונים שלך",
  "startup.databaseReadAmount": "{read} מתוך {total}",
  "startup.databaseUpdating": "מעדכן את הנתונים שלך לגרסה הזו",
  "startup.databaseChecking": "בודק אם הנתונים שלך ניזוקו",
} as const satisfies PartialTranslation<typeof source>;
