import { defineMessages } from "../../../message";

export const messages = defineMessages("status.host", {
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
  "status.host.signalLost": "Other devices cannot reach this MyBot now. It connects again.",
  "status.host.stopping": "Making this MyBot private…",
  "status.host.private": "This MyBot is private.",
  "status.host.removed": "This MyBot was removed from your account. Publish it again to share it.",
});
