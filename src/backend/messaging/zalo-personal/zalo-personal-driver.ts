// MyBot: the messaging driver of an agent's own Zalo account (`platform: "zalo_personal"`).
//
// One connection is one personal Zalo account, logged in by QR as for Zalo Web (`zca-js`). Its places
// are the owner's own "My Cloud" chat, the direct chats of the people the owner allows, and the
// allowed groups. Zalo has no message edit and no buttons: an edit sends a new message and takes the
// old one back, and an approval asks for "1" or "2", as for WhatsApp.

import { stat } from "node:fs/promises";
import { ZALO_PERSONAL_PLATFORM } from "@openbot/contracts/ipc";
import { sourceText } from "@openbot/i18n/source";
import { createOpenBotLogger } from "@openbot/logging";
import { Effect } from "effect";
import type { MessagingAnswerFile } from "../messaging-threads";
import {
  type ConnectionIdentity,
  type ContextEntry,
  type HistoryFilter,
  type InboundFile,
  type MessageBody,
  type MessageTarget,
  type MessagingAdapter,
  MessagingAdapterError,
  MessagingConnectionError,
  type MessagingDriver,
  type MessagingPlace,
  type MessagingPlaces,
  MessagingRefusal,
  type RecentMessages,
  type StatusReaction,
} from "../messaging-types";
import type { ZaloPersonalAccess } from "./zalo-personal-access";
import {
  ZALO_DIRECT_THREAD,
  ZALO_FILE_ECHO,
  ZALO_GROUP_THREAD,
  type ZaloAccount,
  type ZaloAccounts,
} from "./zalo-personal-account";
import { downloadZaloFile, type ZaloFetch, type ZaloOutgoing, ZaloSessionRefused } from "./zalo-personal-client";
import { ZALO_TEXT_LIMIT, zaloChunks, zaloText } from "./zalo-personal-render";
import { ZaloPersonalTransport } from "./zalo-personal-transport";

/** Zalo refuses larger files from a web client. */
export const ZALO_FILE_BYTES_LIMIT = 25 * 1024 * 1024;
const NAME_TIMEOUT_MS = 5_000;
const FRIENDS_TIMEOUT_MS = 10_000;
/** The places that one listing gives: the agent searches them by name. */
const PLACES_LIMIT = 1_000;
const PLACE_UNKNOWN =
  "This is not a Zalo place id. Call openbot.messaging_list_places for the ids of the owner's own chat, their friends and the added groups.";
const GROUP_NOT_ADDED =
  "This Zalo group is not added for this agent, so nothing was posted. Tell the user to add the group in the agent's Zalo settings first.";
const SAVED_HISTORY_NOTE =
  "Zalo gives no older messages to MyBot. MyBot has only the messages that it saw since it started, in the chats that the owner allows. Fewer messages here does not mean that the connection has a problem: tell the user what MyBot can read.";

const logger = createOpenBotLogger("zalo-personal");

function failure(cause: unknown): MessagingAdapterError {
  return new MessagingAdapterError({ cause });
}

/** MessagingService does not log a failed post, so the driver says why Zalo refused it. No text. */
function sendFailure(cause: unknown, isGroup: boolean | null): MessagingAdapterError {
  if (!(cause instanceof MessagingRefusal))
    logger.warn("Zalo did not take a message.", {
      group: isGroup,
      error: cause instanceof Error ? cause.name : "unknown",
      message: cause instanceof Error ? cause.message.slice(0, 200) : "",
      ...(cause instanceof Error && "code" in cause ? { code: String(cause.code) } : {}),
    });
  return failure(cause);
}

class ZaloPersonalAdapter implements MessagingAdapter {
  readonly platform = ZALO_PERSONAL_PLATFORM;
  readonly #account: ZaloAccount;
  readonly #access: ZaloPersonalAccess;
  readonly #fetch: ZaloFetch;

  constructor(account: ZaloAccount, access: ZaloPersonalAccess, fetchImpl: ZaloFetch) {
    this.#account = account;
    this.#access = access;
    this.#fetch = fetchImpl;
  }

  identify(): Effect.Effect<ConnectionIdentity, MessagingAdapterError> {
    const account = this.#account;
    return Effect.tryPromise({
      try: async () => {
        const client = await account.client();
        if (!account.displayName) account.displayName = await client.displayName().catch(() => "");
        return client;
      },
      catch: (error) =>
        failure(error instanceof ZaloSessionRefused ? new MessagingConnectionError("invalid_token") : error),
    }).pipe(
      Effect.map((client) => ({
        workspaceId: client.ownId,
        workspaceName: account.displayName || client.ownId,
        botUserId: client.ownId,
        appId: "zalo",
        missingScopes: [],
      })),
    );
  }

  /** Whether a place is a group: an allowed group, or a chat that this computer saw as one. */
  #isGroup(threadId: string): boolean {
    return this.#access.allowedGroup(this.#account.uid, threadId) || this.#account.isGroupChat(threadId);
  }

  /**
   * Where the agent may post. The account is the owner's, and the agent writes for them: any person
   * (a direct chat, such as a friend the owner names) and the groups that the owner added. A group that
   * is not added is refused, so the agent never posts in a large group by mistake. Who reaches the agent
   * is a separate rule, in the transport.
   */
  async #checkPlace(threadId: string): Promise<void> {
    if (!/^[0-9]{1,24}$/u.test(threadId)) throw new MessagingRefusal(PLACE_UNKNOWN);
    if (this.#access.allowedGroup(this.#account.uid, threadId)) return;
    if (threadId === this.#account.uid || this.#access.allowedUser(this.#account.uid, threadId)) return;
    if (!this.#account.isGroupChat(threadId)) await this.#loadGroups();
    if (this.#account.isGroupChat(threadId)) throw new MessagingRefusal(GROUP_NOT_ADDED);
  }

  /** Learns the groups of the account once, so that a group ID is never sent to as a person. */
  async #loadGroups(): Promise<void> {
    if (this.#account.groupsLoaded) return;
    const groups = await (await this.#account.client()).groups();
    for (const group of groups) this.#account.rememberGroup(group.id, group.name);
    this.#account.groupsLoaded = true;
  }

  /** Sends one message to the place of `target`, quoting the message it answers in a group. */
  #send(target: MessageTarget, message: ZaloOutgoing, quote = true): Effect.Effect<string, MessagingAdapterError> {
    const account = this.#account;
    const threadId = target.platformChannelId;
    let isGroup: boolean | null = null;
    return Effect.tryPromise({
      try: async () => {
        await this.#checkPlace(threadId);
        isGroup = this.#isGroup(threadId);
        const quoted = quote && isGroup ? quoteId(target) : null;
        const raw = quoted ? account.raw(quoted)?.raw : undefined;
        const client = await account.client();
        const outgoing: ZaloOutgoing = {
          ...message,
          ...(raw ? { quote: raw } : {}),
          ...(isGroup ? this.#mentions(message.text) : {}),
        };
        if (outgoing.attachments?.length) for (const _ of outgoing.attachments) account.sending(ZALO_FILE_ECHO);
        if (outgoing.text) account.sending(outgoing.text);
        const sent = await client.send(threadId, isGroup, outgoing);
        if (!sent.msgId && !sent.attachmentIds.length)
          logger.warn("Zalo gave no message id for a post.", { group: isGroup });
        else logger.info("Zalo took a message.", { group: isGroup, own: threadId === account.uid });
        const ids = [sent.msgId, ...sent.attachmentIds].filter((id): id is string => Boolean(id));
        for (const id of ids) account.rememberOwnPost(id);
        const first = ids[0] ?? "";
        if (first)
          account.rememberMessage(threadId, {
            id: first,
            threadKey: isGroup ? ZALO_GROUP_THREAD : ZALO_DIRECT_THREAD,
            authorName: account.displayName || "MyBot",
            text: outgoing.text || (outgoing.attachments ?? []).map((path) => path.split(/[\\/]/u).pop()).join(", "),
            sentAt: new Date().toISOString(),
          });
        return first;
      },
      catch: (cause) => sendFailure(cause, isGroup),
    });
  }

  /** Mentions as `@<user ID>` become Zalo mentions of that person, with their name. */
  #mentions(text: string): { text: string; mentions?: ZaloOutgoing["mentions"] } {
    const mentions: NonNullable<ZaloOutgoing["mentions"]> = [];
    let out = "";
    let last = 0;
    for (const match of text.matchAll(/(?<![\w@])@([0-9]{5,24})\b/gu)) {
      const uid = match[1] ?? "";
      const name = this.#account.name(uid);
      if (!name) continue;
      out += text.slice(last, match.index);
      const label = `@${name}`;
      mentions.push({ uid, pos: out.length, len: label.length });
      out += label;
      last = (match.index ?? 0) + match[0].length;
    }
    if (!mentions.length) return { text };
    return { text: out + text.slice(last), mentions };
  }

  #statusText(body: MessageBody): string {
    const actions = new Set(body.buttons?.map((button) => button.action));
    const menu = [
      actions.has("accept") && actions.has("decline") ? sourceText("status.messaging.whatsappApprovalMenu") : "",
      actions.has("stop") ? sourceText("status.messaging.whatsappStopMenu") : "",
    ].filter(Boolean);
    return [zaloText(body.text), ...menu].join("\n\n");
  }

  fits(body: MessageBody): boolean {
    return this.#statusText(body).length <= ZALO_TEXT_LIMIT;
  }

  readonly post = Effect.fnUntraced(function* (this: ZaloPersonalAdapter, target: MessageTarget, body: MessageBody) {
    const sent = yield* this.#send(target, { text: this.#statusText(body) });
    if (sent && body.buttons?.some((button) => button.action === "accept" || button.action === "decline"))
      this.#account.rememberMenu(sent, { threadId: target.platformChannelId, buttons: body.buttons });
    return sent;
  });

  /** Zalo has no edit: the new text is a new message, and the old one is taken back. */
  readonly edit = Effect.fnUntraced(function* (
    this: ZaloPersonalAdapter,
    target: MessageTarget,
    messageId: string,
    body: MessageBody,
  ) {
    this.#account.forgetMenu(messageId);
    const sent = yield* this.post(target, body);
    yield* this.remove(target, messageId).pipe(Effect.catch(() => Effect.void));
    return sent;
  });

  remove(target: MessageTarget, messageId: string): Effect.Effect<void, MessagingAdapterError> {
    const account = this.#account;
    return Effect.tryPromise({
      try: async () => {
        account.forgetMenu(messageId);
        const known = account.raw(messageId);
        const cliMsgId = known ? String(known.raw.cliMsgId) : messageId;
        const client = await account.client();
        await client.undo(target.platformChannelId, this.#isGroup(target.platformChannelId), messageId, cliMsgId);
      },
      catch: failure,
    });
  }

  postPrivate(target: MessageTarget, _userId: string, text: string): Effect.Effect<void, MessagingAdapterError> {
    return this.post(target, { text }).pipe(Effect.asVoid);
  }

  /** Only a failure or a stop gets a reaction; "typing…" and the answer show the rest. */
  react(
    target: MessageTarget,
    messageId: string,
    reaction: StatusReaction,
    on: boolean,
  ): Effect.Effect<void, MessagingAdapterError> {
    if (!on || (reaction !== "failed" && reaction !== "stopped")) return Effect.void;
    const account = this.#account;
    return Effect.tryPromise({
      try: async () => {
        const known = account.raw(messageId);
        if (!known) return;
        const client = await account.client();
        await client.react(target.platformChannelId, known.isGroup, known.raw, reaction);
      },
      catch: failure,
    });
  }

  typing(target: MessageTarget): Effect.Effect<void, MessagingAdapterError> {
    const account = this.#account;
    const threadId = target.platformChannelId;
    // The owner's own chat shows no "typing…".
    if (threadId === account.uid) return Effect.void;
    return Effect.tryPromise({
      try: async () => (await account.client()).typing(threadId, this.#isGroup(threadId)),
      catch: failure,
    });
  }

  readonly postAnswer = Effect.fnUntraced(function* (
    this: ZaloPersonalAdapter,
    target: MessageTarget,
    markdown: string,
    replaceMessageId: string | null,
  ) {
    const [first = "", ...rest] = zaloChunks(markdown);
    const firstId = yield* this.#send(target, { text: first });
    if (replaceMessageId) yield* this.remove(target, replaceMessageId).pipe(Effect.catch(() => Effect.void));
    for (const chunk of rest) yield* this.#send(target, { text: chunk }, false);
    return firstId;
  });

  readonly upload = Effect.fnUntraced(function* (
    this: ZaloPersonalAdapter,
    target: MessageTarget,
    files: MessagingAnswerFile[],
  ) {
    const skipped: string[] = [];
    let firstId: string | null = null;
    for (const file of files) {
      const size = yield* Effect.tryPromise({
        try: () => stat(file.path).then((info) => info.size),
        catch: failure,
      }).pipe(Effect.orElseSucceed(() => 0));
      if (size === 0 || size > ZALO_FILE_BYTES_LIMIT) {
        skipped.push(file.name);
        continue;
      }
      const sent = yield* this.#send(target, { text: "", attachments: [file.path] }, false).pipe(
        Effect.orElseSucceed(() => null),
      );
      if (sent === null) skipped.push(file.name);
      else if (sent) firstId ??= sent;
    }
    return { skipped, firstId };
  });

  history(
    platformChannelId: string,
    threadKey: string,
    afterId: string | null,
    beforeId: string,
  ): Effect.Effect<ContextEntry[], MessagingAdapterError> {
    return Effect.sync(() => this.#account.history(platformChannelId, threadKey, afterId, beforeId));
  }

  recent(
    platformChannelId: string,
    threadKey: string | null,
    limit: number,
    filter?: HistoryFilter,
  ): Effect.Effect<RecentMessages, MessagingAdapterError> {
    return Effect.sync(() => {
      const messages = this.#account.recent(platformChannelId, threadKey, limit, filter);
      return messages.length < limit ? { messages, note: SAVED_HISTORY_NOTE } : { messages };
    });
  }

  download(file: InboundFile, destination: string, maxBytes: number): Effect.Effect<void, MessagingAdapterError> {
    if (file.size > Math.min(maxBytes, ZALO_FILE_BYTES_LIMIT)) return Effect.fail(failure(new Error("file_too_large")));
    return Effect.tryPromise({
      try: () => downloadZaloFile(this.#fetch, file.url, destination, Math.min(maxBytes, ZALO_FILE_BYTES_LIMIT)),
      catch: failure,
    });
  }

  authorName(userId: string): Effect.Effect<string, MessagingAdapterError> {
    const account = this.#account;
    const known =
      account.name(userId) ?? this.#access.senders(account.uid).find((sender) => sender.id === userId)?.name;
    if (known) return Effect.succeed(known);
    if (userId === account.uid && account.displayName) return Effect.succeed(account.displayName);
    return Effect.tryPromise({
      try: async () => (await account.client()).userName(userId),
      catch: failure,
    }).pipe(
      Effect.timeoutOrElse({ duration: NAME_TIMEOUT_MS, orElse: () => Effect.succeed(null) }),
      Effect.orElseSucceed(() => null),
      Effect.map((name) => {
        if (name) account.rememberName(userId, name);
        return name ?? userId;
      }),
    );
  }

  placeName(platformChannelId: string): Effect.Effect<string, MessagingAdapterError> {
    const account = this.#account;
    if (platformChannelId === account.uid) return Effect.succeed(sourceText("status.messaging.zaloOwnChat"));
    const known = this.#access.senders(account.uid).find((sender) => sender.id === platformChannelId)?.name;
    if (known) return Effect.succeed(known);
    if (!this.#isGroup(platformChannelId)) return this.authorName(platformChannelId);
    const group = account.groupName(platformChannelId);
    if (group) return Effect.succeed(group);
    return Effect.tryPromise({
      try: async () => (await account.client()).groupName(platformChannelId),
      catch: failure,
    }).pipe(
      Effect.timeoutOrElse({ duration: NAME_TIMEOUT_MS, orElse: () => Effect.succeed(null) }),
      Effect.orElseSucceed(() => null),
      Effect.map((name) => {
        if (name) account.rememberGroup(platformChannelId, name);
        return name ?? "Zalo group";
      }),
    );
  }

  /**
   * The owner's own chat, the allowed people and groups, and the owner's Zalo friends, so the agent can
   * write to a person that the user names. Groups that are not added are not places.
   */
  places(): Effect.Effect<MessagingPlaces, MessagingAdapterError> {
    const account = this.#account;
    return Effect.tryPromise({
      try: async () => (await account.client()).friends(),
      catch: failure,
    }).pipe(
      Effect.timeoutOrElse({ duration: FRIENDS_TIMEOUT_MS, orElse: () => Effect.succeed(null) }),
      Effect.orElseSucceed(() => null),
      Effect.map((friends) => {
        const places: MessagingPlace[] = [
          { id: account.uid, name: sourceText("status.messaging.zaloOwnChat"), kind: "chat" },
        ];
        const seen = new Set([account.uid]);
        for (const sender of this.#access.senders(account.uid)) {
          seen.add(sender.id);
          places.push({
            id: sender.id,
            name: sender.name || sender.id,
            kind: sender.kind === "group" ? "channel" : "chat",
          });
        }
        for (const friend of friends ?? []) {
          account.rememberName(friend.id, friend.name);
          if (seen.has(friend.id)) continue;
          seen.add(friend.id);
          places.push({ id: friend.id, name: friend.name || friend.id, kind: "chat" });
          if (places.length >= PLACES_LIMIT) break;
        }
        return friends
          ? { places }
          : { places, note: "Zalo did not give the friend list now. A person's Zalo user id still works as a place." };
      }),
    );
  }

  directChat(target: MessageTarget): { userId: string; threadKey: string } | null {
    if (this.#isGroup(target.platformChannelId)) return null;
    return { userId: target.platformChannelId, threadKey: ZALO_DIRECT_THREAD };
  }

  mention(userId: string): string {
    return /^[0-9]+$/u.test(userId) ? `@${userId}` : userId;
  }
}

/** The message that a reply in a group quotes: the message that the agent answers. */
function quoteId(target: MessageTarget): string | null {
  if (!target.replyThreadId) return null;
  const [, msgId = ""] = target.replyThreadId.split(":");
  return /^[0-9]+$/u.test(msgId) ? msgId : null;
}

export interface ZaloPersonalDriverOptions {
  accounts: ZaloAccounts;
  access: ZaloPersonalAccess;
  /** Downloads the files of messages. Main gives Electron's network stack. */
  fetch?: ZaloFetch;
}

/** Each agent's own Zalo account. Its messages come over Zalo's websocket; no public address. */
export function zaloPersonalDriver(options: ZaloPersonalDriverOptions): MessagingDriver {
  const fetchImpl: ZaloFetch = options.fetch ?? ((input, init) => fetch(input, init));
  return {
    platform: ZALO_PERSONAL_PLATFORM,
    requiredCredential: "zaloCookie",
    createAdapter(credentials) {
      return new ZaloPersonalAdapter(options.accounts.account(credentials), options.access, fetchImpl);
    },
    createTransport(credentials, identity) {
      return new ZaloPersonalTransport({
        account: options.accounts.account(credentials),
        access: options.access,
        identity,
      });
    },
  };
}
