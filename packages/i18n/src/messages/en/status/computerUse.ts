import { defineMessages } from "../../../message";

export const messages = defineMessages("status.computerUse", {
  "status.computerUse.driverNotStarted": "The Computer Use driver did not start. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "The Computer Use driver stopped before it could answer.",
  "status.computerUse.driverNoAnswer": "The Computer Use driver did not answer. {reason}",
  "status.computerUse.driverStopped": "The Computer Use driver stopped.",
  "status.computerUse.unsupported": "Computer Use is available on macOS, Windows and Linux.",
  "status.computerUse.driverMissing": "This build of MyBot carries no Computer Use driver.",
  "status.computerUse.restartServer":
    "macOS blocks clicks and typing although both permissions are on. In MyBot on this Mac, right-click this server and select “Restart server”. If it happens again, remove MyBot from “Accessibility” (“System & App Protection Override” in macOS 27), add it again and restart the server.",
  "status.computerUse.restartApp":
    "macOS blocks clicks and typing although both permissions are on. In MyBot on this Mac, open Settings > Computer Use and select “Restart MyBot”. If it happens again, remove MyBot from “Accessibility” (“System & App Protection Override” in macOS 27), add it again and restart MyBot.",
  "status.computerUse.inputRefused":
    "On this desktop, MyBot cannot type or click in other apps. For tasks on websites, ask the agent to use the MyBot browser.",
  "status.computerUse.progressActing": "Using an app on this computer…",
  "status.computerUse.progressDeciding": "Deciding the next step in the app…",
});
