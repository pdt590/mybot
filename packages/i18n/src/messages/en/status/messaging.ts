import { defineMessages } from "../../../message";

export const messages = defineMessages("status.messaging", {
  "status.messaging.working": "Working on it…",
  "status.messaging.queued": "Waiting for an earlier request to finish. The answer comes here.",
  "status.messaging.busy": "Too many requests are waiting. Try again later.",
  "status.messaging.requestRefused":
    "A message from {name} did not reach the agent because too many requests were waiting. Send it again when the agent is free.",
  "status.messaging.failed": "MyBot could not finish this request. The MyBot host has the details.",
  "status.messaging.stalled":
    "The agent showed no progress for a long time, so MyBot ended this request. Send the message again.",
  "status.messaging.noAnswer": "MyBot finished without a written answer.",
  "status.messaging.answerNotPosted":
    "The agent finished, but MyBot could not confirm that the answer was posted here. If you do not see it, send your message again.",
  "status.messaging.answerNotConfirmed":
    "MyBot could not confirm that this answer was posted, so the person may not have it.",
  "status.messaging.noAgent": "No agent can answer here yet. Add the Slack Orchestrator in MyBot.",
  "status.messaging.delegated": "A teammate is working on it. The answer comes here.",
  "status.messaging.delegatedBehindOtherWork":
    "A teammate starts on it after it finishes its current work. The answer comes here.",
  "status.messaging.delegatedTo": "Teammate {agent} is working on it. The answer comes here.",
  "status.messaging.delegatedToBusy":
    "Teammate {agent} starts on it after it finishes its current work. The answer comes here.",
  "status.messaging.stopped": "Stopped.",
  "status.messaging.stop": "Stop",
  "status.messaging.approvalTitle": "MyBot asks for approval to continue.",
  "status.messaging.approvalTitleTeammate": "Teammate {agent} asks for approval to continue.",
  "status.messaging.approvalCommand": "Run a command",
  "status.messaging.approvalFileChange": "Change files",
  "status.messaging.approvalPermissions": "Get more permissions",
  "status.messaging.approve": "Approve",
  "status.messaging.deny": "Deny",
  "status.messaging.approvedBy": "Approved by {user}.",
  "status.messaging.deniedBy": "Denied by {user}.",
  "status.messaging.answeredOnHost": "Answered on the MyBot host.",
  "status.messaging.requestInactive": "This request is no longer active.",
  "status.messaging.onlyRequester": "Only {user} can do this. The MyBot host can also answer.",
  "status.messaging.hostOnly": "Only the MyBot host can answer this request.",
  "status.messaging.approvalTooLong":
    "This request is too long to show here. Read all of it in MyBot, on the MyBot host, to allow it.",
  "status.messaging.filesSkipped": "Some files were not sent: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Answers in Slack and asks the team",
  "status.messaging.discordNoAgent": "No agent can answer here yet. Add the Discord Orchestrator in MyBot.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Answers in Discord and asks the team",
  "status.messaging.integrationsSection": "Integrations",
  "status.messaging.signInReceived": "MyBot received the Slack install. You can close this tab.",
  "status.messaging.signInUnknown": "MyBot did not start this Slack install. Start it again in MyBot.",
  "status.messaging.telegramNoAgent":
    "No agent can answer here yet. In MyBot, open Marketplace > Apps > Telegram and click Add agent.",
  "status.messaging.telegramLinked":
    "MyBot is connected to this chat. Mention {bot} or reply to a message of MyBot to ask the agents.",
  "status.messaging.telegramNotLinked":
    "MyBot is not connected to this chat. To connect it, open the MyBot app and go to Marketplace → Apps → Telegram. On a computer, first select Connect Telegram, or Link a chat when you already have linked chats. Then select Add to a group or Open a direct chat.",
  "status.messaging.telegramLinkTaken":
    "Another MyBot account is connected to this chat. To connect it to your MyBot, first disconnect it in the other account: Marketplace → Apps → Telegram → Disconnect.",
  "status.messaging.telegramLinkLimit":
    "This MyBot server has the maximum number of Telegram chats. To connect this chat, disconnect a different chat in MyBot: Marketplace → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "This link expired or was already used. In MyBot, go to Marketplace → Apps → Telegram. On a computer, first select Connect Telegram, or Link a chat when you already have linked chats. Then select Open a direct chat or Add to a group again.",
  "status.messaging.telegramLinkFailed":
    "MyBot could not connect this chat. Wait a few minutes. Then, in MyBot, go to Marketplace → Apps → Telegram. On a computer, first select Connect Telegram, or Link a chat when you already have linked chats. Next, select Add to a group or Open a direct chat again.",
  "status.messaging.telegramLinkRefusedGroup":
    "MyBot could not connect this group. Possible causes: the link expired, the MyBot server has the maximum number of chats, or a different MyBot account is connected to this group. In MyBot, go to Marketplace → Apps → Telegram. On a computer, first select Connect Telegram, or Link a chat when you already have linked chats. Then select Add to a group again.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Answers in Telegram and asks the team",
  "status.messaging.whatsappGroupFailed": "I could not complete your request.",
  // MyBot: text that an agent's own Telegram bot posts. Telegram users read it.
  "status.messaging.telegramBotLinked": "Connected. Your messages here now go to the agent.",
  "status.messaging.telegramBotPairing":
    "This bot answers only the people that its owner allows. Ask the owner to approve the code {code} in MyBot.",
  "status.messaging.telegramBotGroupAllowed": "Hi! Mention me or reply to my messages, and the agent answers.",
  "status.messaging.telegramBotNewConversation":
    "New conversation started. The agent answers your next message in a fresh session.",
  "status.messaging.whatsappNoAgent":
    "No agent can answer here yet. In MyBot, open Marketplace > Apps > WhatsApp and add the WhatsApp Orchestrator.",
  // MyBot: the name of the owner's own chat of an agent's own Zalo account.
  "status.messaging.zaloOwnChat": "My Cloud",
  "status.messaging.whatsappApprovalMenu": "Reply 1 to approve or 2 to deny.",
  "status.messaging.whatsappDenyMenu": "Reply 2 to deny.",
  "status.messaging.whatsappStopMenu": "Reply stop to stop.",
  "status.messaging.whatsappQuotedMedia": "Attachment",
  "status.messaging.whatsappPairingCode":
    "This number answers only people that its owner allowed. Give the owner this code: {code}",
  "status.messaging.whatsappPairingApproved": "You can now send requests to this number.",
  "status.messaging.whatsappOwnChat": "Message yourself",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *MyBot is connected*\n\nWrite here to ask your agents. The WhatsApp Orchestrator answers, or gives the work to the right agent.\n\nSend *stop* to stop a request.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *MyBot is connected*\n\nThe people you allow in MyBot can now write to this number. A new person gets a code: approve it in MyBot under Requests.\n\nSend *stop* to stop a request.",
  "status.messaging.whatsappOtherOpenBot":
    "Another MyBot is linked to this WhatsApp number, so you can get two answers. To fix this, open Linked devices in WhatsApp on your phone and log out the MyBot that you do not use.",
  "status.messaging.whatsappPaused":
    "MyBot stopped answering here for 10 minutes: too many messages came in a short time. If another MyBot is linked to this number, open Linked devices in WhatsApp on your phone and log out the MyBot that you do not use.",
  "status.messaging.whatsappNotDelivered": "WhatsApp did not accept this answer, so the person did not get it.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp did not accept all of this answer, so the person got only a part of it.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Answers in WhatsApp and asks the team",
});
