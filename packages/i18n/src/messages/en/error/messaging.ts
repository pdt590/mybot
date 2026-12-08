import { defineMessages } from "../../../message";

export const messages = defineMessages("error.messaging", {
  "error.messaging.notConnected": "This Slack workspace is not connected.",
  "error.messaging.unsupported": "This computer cannot connect to Slack.",
  "error.messaging.relayUnavailable":
    "MyBot cannot receive Slack events on this computer. Sign in, give this computer a name, and try again.",
  "error.messaging.discordNotConnected": "This Discord server is not connected.",
  "error.messaging.discordUnsupported": "This computer cannot connect to Discord.",
  "error.messaging.discordRelayUnavailable":
    "MyBot cannot receive Discord events on this computer. Sign in, give this computer a name, and try again.",
  "error.messaging.discordRolesUnsupported": "MyBot cannot list Discord roles yet. Try again later.",
  "error.messaging.telegramNotConnected": "This Telegram chat is not connected.",
  "error.messaging.telegramUnsupported": "This computer cannot connect to Telegram.",
  "error.messaging.telegramRelayUnavailable":
    "MyBot cannot reach Telegram on this computer. Sign in, give this computer a name, and try again.",
  "error.messaging.telegramRelayUnreachable":
    "MyBot cannot connect to its service from this computer. Check the internet connection, VPN, proxy, or firewall, and try again.",
  "error.messaging.telegramRelayCertificate":
    "MyBot cannot make a secure connection to its service from this computer. Security software that scans HTTPS traffic, or a wrong date and time on this computer, can cause this. Check them, and try again.",
  "error.messaging.telegramServiceUnavailable": "MyBot cannot connect Telegram now. Try again later.",
  // MyBot: errors of an agent's own Telegram bot.
  "error.messaging.telegramBotNotConnected": "This agent has no Telegram bot.",
  "error.messaging.telegramBotTokenInvalid": "Telegram does not accept this token. Copy it again from @BotFather.",
  "error.messaging.telegramBotUnreachable": "MyBot cannot reach Telegram. Check the network and try again.",
  "error.messaging.telegramBotInUse": "This bot already belongs to another agent. Disconnect it there first.",
  "error.messaging.telegramBotRequestGone": "This request ended. Ask the person to write to the bot again.",
  // MyBot: errors of an agent's own Zalo account.
  "error.messaging.zaloPersonalNotConnected": "This agent has no Zalo account.",
  "error.messaging.zaloPersonalUnreachable": "MyBot cannot reach Zalo. Check the network and try again.",
  "error.messaging.zaloPersonalInUse": "This Zalo account already belongs to another agent. Disconnect it there first.",
  "error.messaging.zaloPersonalLoginExpired": "The QR code expired. Start the login again.",
  "error.messaging.zaloPersonalLoginDeclined": "The login was declined on the phone.",
  "error.messaging.zaloPersonalRequestGone": "This request ended. Ask the person to write again.",
  "error.messaging.zaloPersonalTooMany": "A Zalo account can allow up to 200 people and groups.",
  "error.messaging.whatsappNotConnected": "This WhatsApp number is not connected.",
  "error.messaging.whatsappUnsupported": "This computer cannot connect to WhatsApp.",
  "error.messaging.whatsappTooManySenders": "A WhatsApp number can allow up to 200 contacts and groups.",
  "error.messaging.whatsappNumberNotFound":
    "This number has no WhatsApp account. Type it with its country code, such as +44 7700 900123.",
  "error.messaging.whatsappSenderNotFound": "This contact or group is not on the list now.",
  "error.messaging.whatsappRequestEnded": "This request ended. Ask the person to write again for a new code.",
  "error.messaging.whatsappAgentUnsupported": "This computer cannot connect a WhatsApp agent.",
  "error.messaging.whatsappAgentAgentMissing": "This agent does not exist now. Pick another agent.",
  "error.messaging.whatsappAgentTokenRefused":
    "WhatsApp did not accept this API key. Copy the key again from WhatsApp → Settings → Agents, or make a new key.",
  "error.messaging.whatsappAgentUnreachable":
    "MyBot cannot reach WhatsApp now. Check the internet connection, and try again.",
  "error.messaging.whatsappAgentLimit":
    "WhatsApp allows up to 5 agents. Disconnect one here, then connect the new key.",
  "error.messaging.memoryLimit": "A connected workspace can have up to {limit} memories. Delete one first.",
});
