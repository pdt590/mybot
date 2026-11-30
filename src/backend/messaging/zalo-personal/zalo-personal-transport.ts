// MyBot: the inbound half of an agent's own Zalo account. `zca-js` keeps a websocket to Zalo, as
// Zalo Web does, and gives each message of the account. Zalo allows one web session per account: when
// the owner opens Zalo Web in a browser, Zalo closes this one (3000/3003), and the settings page shows
// the conflict with a Reconnect button.
//
// Each message passes the owner's rules first (`ZaloPersonalAccess`):
// - The owner's own messages count only in their "My Cloud" chat (the direct chat whose ID is the
//   account's own), and never the agent's own answers there.
// - A direct chat counts when its person is allowed, or when the owner opened the account to everyone.
//   Another person is told nothing; their request waits in MyBot.
// - A group counts when it is allowed, and then only a message that mentions the account or replies
//   to one of its messages. The other messages of an allowed group are kept as context.

import { isDynamicRecord, isString } from "@openbot/contracts/runtime-values";
import { createOpenBotLogger } from "@openbot/logging";
import { Effect } from "effect";
import type {
  ConnectionIdentity,
  InboundFile,
  InboundMessage,
  MessageTarget,
  MessagingTransport,
  TransportSink,
} from "../messaging-types";
import type { ZaloPersonalAccess } from "./zalo-personal-access";
import { ZALO_DIRECT_THREAD, ZALO_FILE_ECHO, ZALO_GROUP_THREAD, type ZaloAccount } from "./zalo-personal-account";
import { ZALO_CLOSE_CONFLICT, type ZaloClient, type ZaloIncoming, ZaloSessionRefused } from "./zalo-personal-client";

const logger = createOpenBotLogger("zalo-personal");

const RETRY_FIRST_MS = 2_000;
const RETRY_LAST_MS = 5 * 60_000;
const APPROVE_TEXT = /^(1|approve|yes|ok|đồng ý|duyệt|có)$/iu;
const DECLINE_TEXT = /^(2|deny|no|từ chối|không)$/iu;

const FILE_TYPES: Record<string, { prefix: string; ext: string; mimeType: string }> = {
  "chat.photo": { prefix: "image", ext: "jpg", mimeType: "image/jpeg" },
  "chat.video.msg": { prefix: "video", ext: "mp4", mimeType: "video/mp4" },
  "chat.voice": { prefix: "voice", ext: "m4a", mimeType: "audio/mp4" },
  "chat.gif": { prefix: "image", ext: "gif", mimeType: "image/gif" },
};

const MIME_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  txt: "text/plain",
  csv: "text/csv",
  json: "application/json",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  zip: "application/zip",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
};

export interface ZaloPersonalTransportOptions {
  account: ZaloAccount;
  access: ZaloPersonalAccess;
  identity: ConnectionIdentity;
}

/** What one message is for the agent. */
export type ZaloDecision =
  | { type: "ignore" }
  | { type: "request" }
  | { type: "history" }
  | { type: "action"; decision: "accept" | "decline"; token: string; menuId: string; target: MessageTarget }
  | { type: "message"; message: InboundMessage };

export class ZaloPersonalTransport implements MessagingTransport {
  readonly #account: ZaloAccount;
  readonly #access: ZaloPersonalAccess;
  #sink: TransportSink | null = null;
  #run = 0;
  #retry = RETRY_FIRST_MS;
  #timer: ReturnType<typeof setTimeout> | null = null;

  constructor(options: ZaloPersonalTransportOptions) {
    this.#account = options.account;
    this.#access = options.access;
  }

  start(sink: TransportSink): void {
    this.#sink = sink;
    void this.#connect(++this.#run);
  }

  reconnect(): void {
    if (!this.#sink) return;
    this.#account.close();
    this.#clearTimer();
    this.#retry = RETRY_FIRST_MS;
    void this.#connect(++this.#run);
  }

  stop(): Effect.Effect<void> {
    return Effect.sync(() => {
      this.#run++;
      this.#sink = null;
      this.#clearTimer();
      this.#account.current()?.stopListening();
    });
  }

  async #connect(run: number): Promise<void> {
    this.#sink?.state("connecting");
    let client: ZaloClient;
    try {
      client = await this.#account.client();
    } catch (error) {
      if (this.#run !== run) return;
      if (error instanceof ZaloSessionRefused) {
        // The owner logged this session out, or Zalo ended it: a new QR login is needed.
        this.#sink?.state("invalid_token");
        return;
      }
      // The message of a network error names no secret: the cookie is never in it.
      logger.warn("Zalo could not be reached.", {
        error: error instanceof Error ? error.name : "unknown",
        message: error instanceof Error ? error.message.slice(0, 200) : "",
        cause: error instanceof Error && error.cause instanceof Error ? error.cause.message.slice(0, 200) : "",
      });
      this.#access.setProblem(this.#account.uid, "unreachable");
      this.#sink?.state("reconnecting");
      this.#later(run);
      return;
    }
    if (this.#run !== run) return;
    if (!this.#account.displayName) this.#account.displayName = await client.displayName().catch(() => "");
    client.listen({
      connected: () => {
        if (this.#run !== run) return;
        this.#retry = RETRY_FIRST_MS;
        this.#access.setProblem(this.#account.uid, null);
        this.#sink?.state("connected");
      },
      disconnected: () => {
        if (this.#run === run) this.#sink?.state("reconnecting");
      },
      closed: (code) => {
        if (this.#run !== run) return;
        if (ZALO_CLOSE_CONFLICT.has(code)) {
          // Zalo Web, or another program with this session, took the connection. Taking it back at once
          // would close the owner's Zalo Web; the owner presses Reconnect.
          this.#access.setProblem(this.#account.uid, "conflict");
          this.#sink?.state("error");
          this.#account.close();
          return;
        }
        this.#access.setProblem(this.#account.uid, "unreachable");
        this.#sink?.state("reconnecting");
        this.#account.close();
        this.#later(run);
      },
      error: (error) => {
        logger.warn("The Zalo connection failed.", { error: error instanceof Error ? error.name : "unknown" });
      },
      message: (message) => {
        if (this.#run !== run) return;
        this.#handle(message);
      },
    });
  }

  #later(run: number): void {
    this.#clearTimer();
    const delay = this.#retry;
    this.#retry = Math.min(this.#retry * 2, RETRY_LAST_MS);
    this.#timer = setTimeout(() => {
      this.#timer = null;
      if (this.#run === run) void this.#connect(run);
    }, delay);
    this.#timer.unref?.();
  }

  #clearTimer(): void {
    if (this.#timer !== null) clearTimeout(this.#timer);
    this.#timer = null;
  }

  #handle(message: ZaloIncoming): void {
    const decision = decideZaloMessage(message, this.#account, this.#access);
    if (decision.type === "action")
      this.#sink?.action({
        type: "approval",
        decision: decision.decision,
        token: decision.token,
        actorId: message.authorId,
        target: decision.target,
        platformMessageId: decision.menuId,
      });
    else if (decision.type === "message") this.#sink?.message(decision.message);
  }
}

/** Applies the owner's rules to one message, and remembers what this computer may keep of it. */
export function decideZaloMessage(
  message: ZaloIncoming,
  account: ZaloAccount,
  access: ZaloPersonalAccess,
): ZaloDecision {
  const own = account.uid;
  const text = textOf(message);
  const selfChat = !message.isGroup && message.threadId === own;
  const files = filesOf(message);
  if (message.isSelf && selfChat && account.isOwnEcho(message.msgId, files.length ? ZALO_FILE_ECHO : text))
    return { type: "ignore" };
  if (message.isSelf && message.isGroup && account.isOwnPost(message.msgId)) return { type: "ignore" };

  const allowedPlace = message.isGroup
    ? access.allowedGroup(own, message.threadId)
    : selfChat || account.openToEveryone || access.allowedUser(own, message.threadId);
  if (!allowedPlace) {
    if (!message.isGroup && !message.isSelf) {
      access.request(own, message.authorId, message.authorName, text);
      return { type: "request" };
    }
    return { type: "ignore" };
  }

  account.rememberName(message.authorId, message.authorName);
  account.rememberRaw(message.threadId, message.isGroup, message.raw);
  const threadKey = message.isGroup ? ZALO_GROUP_THREAD : ZALO_DIRECT_THREAD;
  account.rememberMessage(message.threadId, {
    id: message.msgId,
    threadKey,
    authorName: message.authorName || account.name(message.authorId) || message.authorId,
    text: text || files.map((file) => file.name).join(", "),
    sentAt: new Date(message.sentAt).toISOString(),
    ...(files.length ? { files } : {}),
  });

  // The owner's own messages elsewhere are context only.
  if (message.isSelf && !selfChat) return { type: "history" };

  const target: MessageTarget = {
    platformChannelId: message.threadId,
    replyThreadId: message.isGroup ? `${ZALO_GROUP_THREAD}:${message.msgId}` : null,
  };
  const namesMe = message.mentions.some((mention) => mention.uid === own);
  const repliesToMe =
    message.quote !== null && (message.quote.ownerId === own || account.isOwnPost(message.quote.msgId));
  if (message.isGroup && !namesMe && !repliesToMe) return { type: "history" };

  const trimmed = withoutOwnMention(text, message.mentions, own).trim();
  const approve = APPROVE_TEXT.test(trimmed);
  if ((approve || DECLINE_TEXT.test(trimmed)) && files.length === 0) {
    const menu = account.menu(message.threadId, message.quote?.msgId ?? null);
    const button = menu?.menu.buttons.find((candidate) => candidate.action === (approve ? "accept" : "decline"));
    if (menu && button)
      return {
        type: "action",
        decision: approve ? "accept" : "decline",
        token: button.token,
        menuId: menu.msgId,
        target,
      };
  }

  const quote = message.quote;
  const replyTo =
    quote && !repliesToMe && quote.text
      ? {
          authorName: quote.authorName || account.name(quote.ownerId) || quote.ownerId,
          text: quote.text,
          mentionedUserIds: [],
          sentAt: new Date(message.sentAt).toISOString(),
          messageId: quote.msgId,
        }
      : null;
  return {
    type: "message",
    message: {
      dedupKey: `${message.threadId}:${message.msgId}`,
      platformChannelId: message.threadId,
      threadKey,
      target,
      platformMessageId: message.msgId,
      isDirect: !message.isGroup,
      requiresLink: false,
      authorId: message.authorId,
      text: trimmed,
      mentionedUserIds: message.mentions.filter((mention) => mention.uid !== own).map((mention) => mention.uid),
      files,
      ...(replyTo ? { replyTo } : {}),
    },
  };
}

/** The text of a message: the text itself, or the title of a link or a file. */
function textOf(message: ZaloIncoming): string {
  const content = message.content;
  if (typeof content === "string") return content;
  if (!content || typeof content !== "object") return "";
  if (FILE_TYPES[message.msgType] || message.msgType === "share.file") {
    const description = typeof content.description === "string" ? content.description : "";
    return message.msgType === "share.file" ? "" : description;
  }
  const title = typeof content.title === "string" ? content.title : "";
  const href = typeof content.href === "string" ? content.href : "";
  return [title, href].filter(Boolean).join("\n");
}

function filesOf(message: ZaloIncoming): InboundFile[] {
  const content = message.content;
  if (!content || typeof content !== "object") return [];
  const href = typeof content.href === "string" ? content.href : "";
  if (!href.startsWith("https://")) return [];
  const params = paramsOf(content.params);
  const size = params.fileSize;
  const id = `${message.threadId}|${message.msgId}`;
  const known = FILE_TYPES[message.msgType];
  if (known)
    return [{ id, name: `${known.prefix}-${message.msgId}.${known.ext}`, mimeType: known.mimeType, size, url: href }];
  if (message.msgType !== "share.file") return [];
  const title =
    typeof content.title === "string" && content.title.trim() ? content.title.trim() : `file-${message.msgId}`;
  const ext = (params.fileExt || (title.split(".").pop() ?? "")).toLowerCase();
  return [{ id, name: title.slice(0, 255), mimeType: MIME_TYPES[ext] ?? "application/octet-stream", size, url: href }];
}

/** The size and the extension of a file, from the JSON `params` of its message. */
function paramsOf(value: unknown): { fileSize: number; fileExt: string } {
  const none = { fileSize: 0, fileExt: "" };
  if (typeof value !== "string" || !value) return none;
  let parsed = null;
  try {
    parsed = JSON.parse(value);
  } catch {
    return none;
  }
  if (!isDynamicRecord(parsed)) return none;
  return {
    fileSize: Number(parsed.fileSize ?? 0) || 0,
    fileExt: isString(parsed.fileExt) ? parsed.fileExt : "",
  };
}

/** The text without the mentions of the account itself, such as "@Agent " at the start. */
function withoutOwnMention(text: string, mentions: ZaloIncoming["mentions"], own: string): string {
  const mine = mentions.filter((mention) => mention.uid === own).sort((left, right) => right.pos - left.pos);
  let out = text;
  for (const mention of mine) out = out.slice(0, mention.pos) + out.slice(mention.pos + mention.len);
  return out.replace(/\s{2,}/gu, " ");
}
