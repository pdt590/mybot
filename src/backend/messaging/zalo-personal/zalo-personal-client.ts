// MyBot: the thin layer over `zca-js`, the unofficial Zalo Web client of an agent's own Zalo account.
//
// The rest of the channel uses only `ZaloClient` and `ZaloLogin`, so the tests give fakes and an
// update of `zca-js` touches this file only. `zca-js` keeps one websocket per account ("listener");
// Zalo allows one web session at a time, so Zalo Web opened in a browser closes this one (3000/3003).

import { open, rm, stat } from "node:fs/promises";
import { isDynamicRecord, isString } from "@openbot/contracts/runtime-values";
import { createOpenBotLogger } from "@openbot/logging";
import {
  type API,
  CloseReason,
  type Cookie,
  type Credentials,
  DestType,
  type GroupMessage,
  LoginQRCallbackEventType,
  type Message,
  Reactions,
  type SendMessageQuote,
  ThreadType,
  type TMessage,
  type UserMessage,
  Zalo,
  ZaloApiError,
} from "zca-js";
import { imageSize } from "../../image-size";

const logger = createOpenBotLogger("zalo-personal");

/** The values that log the account in again. The cookie is the secret. */
export interface ZaloSession {
  cookie: string;
  imei: string;
  userAgent: string;
}

/** The fields of a raw message that a quote and a reaction need. */
export type ZaloRawMessage = Pick<
  TMessage,
  "msgId" | "cliMsgId" | "msgType" | "uidFrom" | "content" | "propertyExt" | "ts" | "ttl"
>;

/** One message as this channel reads it. */
export interface ZaloIncoming {
  isGroup: boolean;
  /** The user ID of a direct chat (the other person, or the account itself for "My Cloud"), or the group ID. */
  threadId: string;
  /** Sent by the logged-in account, from any of its devices. */
  isSelf: boolean;
  msgId: string;
  cliMsgId: string;
  authorId: string;
  authorName: string;
  /** Milliseconds. */
  sentAt: number;
  msgType: string;
  content: TMessage["content"];
  mentions: { uid: string; pos: number; len: number }[];
  quote: { ownerId: string; msgId: string; text: string; authorName: string } | null;
  /** The raw message, to quote and react to it later. */
  raw: ZaloRawMessage;
}

export interface ZaloOutgoing {
  text: string;
  mentions?: { uid: string; pos: number; len: number }[];
  quote?: ZaloRawMessage;
  attachments?: string[];
}

export interface ZaloSent {
  msgId: string | null;
  attachmentIds: string[];
}

export interface ZaloListenerEvents {
  connected(): void;
  disconnected(code: number): void;
  closed(code: number): void;
  message(message: ZaloIncoming): void;
  error(error: unknown): void;
}

/** One logged-in account. */
export interface ZaloClient {
  readonly ownId: string;
  displayName(): Promise<string>;
  listen(events: ZaloListenerEvents): void;
  stopListening(): void;
  send(threadId: string, isGroup: boolean, message: ZaloOutgoing): Promise<ZaloSent>;
  react(threadId: string, isGroup: boolean, raw: ZaloRawMessage, reaction: ZaloReaction | null): Promise<void>;
  undo(threadId: string, isGroup: boolean, msgId: string, cliMsgId: string): Promise<void>;
  typing(threadId: string, isGroup: boolean): Promise<void>;
  userName(userId: string): Promise<string | null>;
  groups(): Promise<{ id: string; name: string; members: number }[]>;
  /** The account's Zalo friends. */
  friends(): Promise<{ id: string; name: string }[]>;
  groupName(groupId: string): Promise<string | null>;
}

export type ZaloReaction = "failed" | "stopped";

/** The steps of a QR login that the settings page shows. */
export type ZaloQrEvent =
  | { type: "qr"; image: string }
  | { type: "expired" }
  | { type: "scanned"; name: string }
  | { type: "declined" };

export interface ZaloQrLogin {
  /** Resolves with the account and its session once the owner confirms on the phone. */
  readonly done: Promise<{ client: ZaloClient; session: ZaloSession }>;
  /** Asks Zalo for a new code. */
  retry(): void;
  abort(): void;
}

/** How this channel logs an account in. Tests give a fake. */
export interface ZaloLogin {
  login(session: ZaloSession): Promise<ZaloClient>;
  loginQr(onEvent: (event: ZaloQrEvent) => void): ZaloQrLogin;
}

/** The session was refused: the owner logged out on the phone, or Zalo ended it. */
export class ZaloSessionRefused extends Error {
  constructor() {
    super("Zalo refused the session.");
    this.name = "ZaloSessionRefused";
  }
}

export const ZALO_CLOSE_CONFLICT: ReadonlySet<number> = new Set([
  CloseReason.DuplicateConnection,
  CloseReason.KickConnection,
]);

const REACTIONS: Record<ZaloReaction, Reactions> = {
  failed: Reactions.CRY,
  stopped: Reactions.OK,
};

function zaloOptions() {
  return {
    selfListen: true,
    checkUpdate: false,
    logging: false,
    imageMetadataGetter: async (path: string) => {
      const [size, info] = await Promise.all([imageSize(path).catch(() => null), stat(path)]);
      return size ? { width: size.width, height: size.height, size: info.size } : null;
    },
  };
}

function quoteOf(raw: ZaloRawMessage): SendMessageQuote {
  return {
    content: raw.content,
    msgType: raw.msgType,
    propertyExt: raw.propertyExt,
    uidFrom: raw.uidFrom,
    msgId: raw.msgId,
    cliMsgId: raw.cliMsgId,
    ts: raw.ts,
    ttl: raw.ttl,
  };
}

function incoming(message: Message, ownId: string): ZaloIncoming {
  const data = message.data;
  const isGroup = message.type === ThreadType.Group;
  const mentions = message.type === ThreadType.Group ? (message.data.mentions ?? []) : [];
  const quote = data.quote;
  return {
    isGroup,
    threadId: message.threadId,
    isSelf: message.isSelf,
    msgId: String(data.msgId),
    cliMsgId: String(data.cliMsgId),
    authorId: message.isSelf ? ownId : String(data.uidFrom),
    authorName: data.dName ?? "",
    sentAt: Number(data.ts) || Date.now(),
    msgType: data.msgType ?? "",
    content: data.content,
    mentions: mentions.map((mention) => ({ uid: String(mention.uid), pos: mention.pos, len: mention.len })),
    quote: quote
      ? {
          ownerId: String(quote.ownerId),
          msgId: String(quote.globalMsgId),
          text: typeof quote.msg === "string" ? quote.msg : "",
          authorName: quote.fromD ?? "",
        }
      : null,
    raw: data,
  };
}

class ZcaClient implements ZaloClient {
  readonly ownId: string;
  readonly #api: API;
  #listening = false;

  constructor(api: API) {
    this.#api = api;
    this.ownId = String(api.getOwnId());
  }

  async displayName(): Promise<string> {
    const info = await this.#api.fetchAccountInfo().catch(() => null);
    const profile = info?.profile;
    return profile?.displayName || profile?.zaloName || "";
  }

  listen(events: ZaloListenerEvents): void {
    const listener = this.#api.listener;
    listener.removeAllListeners();
    listener.on("connected", () => events.connected());
    listener.on("disconnected", (code) => events.disconnected(code));
    listener.on("closed", (code) => {
      this.#listening = false;
      events.closed(code);
    });
    listener.on("error", (error) => events.error(error));
    listener.on("message", (message: UserMessage | GroupMessage) => {
      try {
        events.message(incoming(message, this.ownId));
      } catch (error) {
        logger.warn("A Zalo message could not be read.", { error: error instanceof Error ? error.name : "unknown" });
      }
    });
    if (!this.#listening) {
      this.#listening = true;
      listener.start({ retryOnClose: true });
    }
  }

  stopListening(): void {
    const listener = this.#api.listener;
    listener.removeAllListeners();
    if (this.#listening) {
      this.#listening = false;
      try {
        listener.stop();
      } catch {
        // Already closed.
      }
    }
  }

  async send(threadId: string, isGroup: boolean, message: ZaloOutgoing): Promise<ZaloSent> {
    const sent = await this.#api.sendMessage(
      {
        msg: message.text,
        ...(message.mentions?.length ? { mentions: message.mentions } : {}),
        ...(message.quote ? { quote: quoteOf(message.quote) } : {}),
        ...(message.attachments?.length ? { attachments: message.attachments } : {}),
      },
      threadId,
      isGroup ? ThreadType.Group : ThreadType.User,
    );
    return {
      msgId: sent.message ? String(sent.message.msgId) : null,
      attachmentIds: sent.attachment.map((attachment) => String(attachment.msgId)),
    };
  }

  async react(threadId: string, isGroup: boolean, raw: ZaloRawMessage, reaction: ZaloReaction | null): Promise<void> {
    await this.#api.addReaction(reaction ? REACTIONS[reaction] : Reactions.NONE, {
      data: { msgId: String(raw.msgId), cliMsgId: String(raw.cliMsgId) },
      threadId,
      type: isGroup ? ThreadType.Group : ThreadType.User,
    });
  }

  async undo(threadId: string, isGroup: boolean, msgId: string, cliMsgId: string): Promise<void> {
    await this.#api.undo({ msgId, cliMsgId }, threadId, isGroup ? ThreadType.Group : ThreadType.User);
  }

  async typing(threadId: string, isGroup: boolean): Promise<void> {
    if (isGroup) await this.#api.sendTypingEvent(threadId, ThreadType.Group);
    else await this.#api.sendTypingEvent(threadId, ThreadType.User, DestType.User);
  }

  async userName(userId: string): Promise<string | null> {
    const info = await this.#api.getUserInfo(userId);
    const profile = info.changed_profiles[userId] ?? info.changed_profiles[`${userId}_0`];
    return profile?.displayName || profile?.zaloName || null;
  }

  async groups(): Promise<{ id: string; name: string; members: number }[]> {
    const all = await this.#api.getAllGroups();
    const ids = Object.keys(all.gridVerMap);
    const groups: { id: string; name: string; members: number }[] = [];
    for (let index = 0; index < ids.length; index += 50) {
      const info = await this.#api.getGroupInfo(ids.slice(index, index + 50));
      for (const [id, group] of Object.entries(info.gridInfoMap))
        groups.push({ id, name: group.name || id, members: group.totalMember ?? 0 });
    }
    return groups.sort((left, right) => left.name.localeCompare(right.name));
  }

  async friends(): Promise<{ id: string; name: string }[]> {
    const friends = await this.#api.getAllFriends();
    return friends
      .filter((friend) => Boolean(friend.userId))
      .map((friend) => ({ id: String(friend.userId), name: friend.displayName || friend.zaloName || "" }));
  }

  async groupName(groupId: string): Promise<string | null> {
    const info = await this.#api.getGroupInfo(groupId);
    return info.gridInfoMap[groupId]?.name || null;
  }
}

/** A stored cookie: the JSON of the cookies that the QR login gave. */
function isCookieList(value: unknown): value is Cookie[] {
  return (
    Array.isArray(value) &&
    value.every((cookie) => isDynamicRecord(cookie) && isString(cookie.key ?? cookie.name) && isString(cookie.value))
  );
}

function sessionCookie(cookie: string): Credentials["cookie"] {
  let parsed = null;
  try {
    parsed = JSON.parse(cookie);
  } catch {
    throw new ZaloSessionRefused();
  }
  if (!isCookieList(parsed)) throw new ZaloSessionRefused();
  return parsed;
}

/** The real login, with `zca-js`. */
export const zcaLogin: ZaloLogin = {
  async login(session) {
    const zalo = new Zalo(zaloOptions());
    let api: API;
    try {
      api = await zalo.login({
        cookie: sessionCookie(session.cookie),
        imei: session.imei,
        userAgent: session.userAgent,
      });
    } catch (error) {
      // `zca-js` throws a ZaloApiError for a refused session, and a network error otherwise.
      if (error instanceof ZaloSessionRefused || error instanceof ZaloApiError) throw new ZaloSessionRefused();
      throw error;
    }
    return new ZcaClient(api);
  },

  loginQr(onEvent) {
    const zalo = new Zalo(zaloOptions());
    let actions: { retry: () => unknown; abort: () => unknown } | null = null;
    let session: ZaloSession | null = null;
    const done = zalo
      .loginQR({ language: "vi" }, (event) => {
        if (event.actions) actions = event.actions;
        switch (event.type) {
          case LoginQRCallbackEventType.QRCodeGenerated:
            onEvent({ type: "qr", image: event.data.image });
            break;
          case LoginQRCallbackEventType.QRCodeExpired:
            onEvent({ type: "expired" });
            break;
          case LoginQRCallbackEventType.QRCodeScanned:
            onEvent({ type: "scanned", name: event.data.display_name ?? "" });
            break;
          case LoginQRCallbackEventType.QRCodeDeclined:
            onEvent({ type: "declined" });
            break;
          case LoginQRCallbackEventType.GotLoginInfo:
            session = {
              cookie: JSON.stringify(event.data.cookie),
              imei: event.data.imei,
              userAgent: event.data.userAgent,
            };
            break;
        }
      })
      .then((api) => {
        if (!session) throw new ZaloSessionRefused();
        const client: ZaloClient = new ZcaClient(api);
        return { client, session };
      });
    return {
      done,
      retry: () => {
        actions?.retry();
      },
      abort: () => {
        actions?.abort();
      },
    };
  },
};

/** The part of `fetch` this channel uses to download a file of a message. */
export type ZaloFetch = (input: string, init?: RequestInit) => Promise<Response>;

/** Writes the file at `url` to `destination`. Refuses more than `maxBytes`. */
export async function downloadZaloFile(
  fetchImpl: ZaloFetch,
  url: string,
  destination: string,
  maxBytes: number,
): Promise<void> {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:") throw new Error("file_unavailable");
  const response = await fetchImpl(url, { method: "GET" });
  if (!response.ok || !response.body) throw new Error("file_unavailable");
  const file = await open(destination, "w", 0o600);
  let size = 0;
  try {
    const reader = response.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new Error("file_too_large");
      }
      await file.write(value);
    }
  } catch (error) {
    await file.close();
    await rm(destination, { force: true });
    throw error;
  }
  await file.close();
}
