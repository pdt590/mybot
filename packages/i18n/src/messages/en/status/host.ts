import { defineMessages } from "../../../message";

export const messages = defineMessages("status.host", {
  "status.host.sessionRecovery":
    "MyBot cannot read the saved session. The original keyring may be locked or missing. Restore access to it and restart the server before you sign in again or reset the Vault.",
  "status.host.registered": "Registered this MyBot for WebRTC access.",
  "status.host.keyRotated": "Server key changed. Paired devices stay paired.",
  "status.host.identityUpdated": "Server identity updated.",
  "status.host.starting": "Starting the WebRTC host…",
  "status.host.ready": "This MyBot is ready for WebRTC connections.",
  "status.host.readyEmailSubject": "Your MyBot server is ready",
  "status.host.readyEmailTitle": "Your server is ready",
  "status.host.readyEmailInstructions":
    "Sign in to MyBot with this email address. Then select {name} from your server list.",
  "status.host.readyEmailOpen": "Go to MyBot",
  "status.host.readyEmailHelp": "Need help? Reply to this email.",
  "status.host.readyEmailFooter": "You received this email because you ordered a custom server.",
  "status.host.computerLinkEmailSubject": "Set up MyBot on your computer",
  "status.host.computerLinkEmailIntro": "Open this email on your computer. Your phone waits for it.",
  "status.host.computerLinkEmailStepInstall": "Download and install MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Sign in with this email address.",
  "status.host.computerLinkEmailStepPhone": "Go back to your phone. It connects by itself.",
  "status.host.computerLinkEmailDownload": "Download MyBot",
  "status.host.computerLinkEmailFooter":
    "You received this email because you asked for it in the MyBot app on your phone.",
  "status.host.signalLost": "Other devices cannot reach this MyBot now. It connects again.",
  "status.host.stopping": "Making this MyBot private…",
  "status.host.private": "This MyBot is private.",
  "status.host.removed": "This MyBot was removed from your account. Publish it again to share it.",
});
