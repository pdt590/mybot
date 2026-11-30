// MyBot: one Zalo account of an agent, shared by its adapter, its transport and the settings side.
//
// It holds the logged-in client (one websocket per account) and what this computer learned since it
// started: names, the messages it saw (Zalo gives no history to a web client), the approval menus
// that wait for "1" or "2", and the messages that the agent sent, so that its own answers in the
// owner's "My Cloud" chat never come back to it as new requests. All of it is in memory.

import { matchesHistoryFilter } from "../messaging-history-store";
import type { ContextEntry, HistoryFilter, MessageBody } from "../messaging-types";
import type { ZaloClient, ZaloLogin, ZaloRawMessage, ZaloSession } from "./zalo-personal-client";

const HISTORY_PER_CHAT = 200;
const RAW_MESSAGES = 1_000;
const MENUS = 200;
const OWN_POSTS = 1_000;
/** An own post can come back before `sendMessage` returns its ID: its text counts this long. */
const OWN_TEXT_MS = 2 * 60_000;

export const ZALO_DIRECT_THREAD = "dm";
export const ZALO_GROUP_THREAD = "g";
/** The echo key of a file that the agent sent: its message has no text to match. */
export const ZALO_FILE_ECHO = "\u0000file";

export interface ZaloHistoryEntry extends ContextEntry {
  threadKey: string;
}

export interface ZaloMenu {
  threadId: string;
  buttons: NonNullable<MessageBody["buttons"]>;
}

/** Whether anyone who writes to the account in a direct chat reaches the agent (`zaloWhoCanWrite`). */
export function zaloOpenToEveryone(values: Record<string, string>): boolean {
  return values.zaloWhoCanWrite === "everyone";
}

export function zaloSessionOf(values: Record<string, string>): ZaloSession & { uid: string } {
  return {
    uid: values.zaloUid ?? "",
    cookie: values.zaloCookie ?? "",
    imei: values.zaloImei ?? "",
    userAgent: values.zaloUserAgent ?? "",
  };
}

export class ZaloAccount {
  readonly uid: string;
  #session: ZaloSession;
  readonly #login: ZaloLogin;
  #client: ZaloClient | null = null;
  #connecting: Promise<ZaloClient> | null = null;
  displayName = "";
  /** Anyone who writes in a direct chat reaches the agent, not only the approved people. */
  openToEveryone = false;
  /** The account's group list was read once, so every group ID it has is known as a group. */
  groupsLoaded = false;
  readonly #names = new Map<string, string>();
  readonly #groupNames = new Map<string, string>();
  readonly #raw = new Map<string, { threadId: string; isGroup: boolean; raw: ZaloRawMessage }>();
  readonly #history = new Map<string, ZaloHistoryEntry[]>();
  readonly #groupChats = new Set<string>();
  readonly #menus = new Map<string, ZaloMenu>();
  readonly #ownPosts = new Set<string>();
  readonly #ownTexts: { text: string; at: number }[] = [];

  constructor(uid: string, session: ZaloSession, login: ZaloLogin) {
    this.uid = uid;
    this.#session = session;
    this.#login = login;
  }

  /** Takes a new session of the same account, such as after a new QR login. */
  renew(session: ZaloSession, client: ZaloClient | null): void {
    const changed = session.cookie !== this.#session.cookie || session.imei !== this.#session.imei;
    this.#session = session;
    if (client) {
      if (this.#client && this.#client !== client) this.#client.stopListening();
      this.#client = client;
      this.#connecting = null;
    } else if (changed) this.close();
  }

  /** The logged-in client, logging in with the stored session the first time. */
  client(): Promise<ZaloClient> {
    if (this.#client) return Promise.resolve(this.#client);
    this.#connecting ??= this.#login.login(this.#session).then(
      (client) => {
        this.#client = client;
        this.#connecting = null;
        return client;
      },
      (error: unknown) => {
        this.#connecting = null;
        throw error;
      },
    );
    return this.#connecting;
  }

  /** The client when it is logged in, without logging in. */
  current(): ZaloClient | null {
    return this.#client;
  }

  /** Stops the websocket and forgets the client; the next `client()` logs in again. */
  close(): void {
    this.#client?.stopListening();
    this.#client = null;
    this.#connecting = null;
  }

  name(userId: string): string | null {
    return this.#names.get(userId) ?? null;
  }

  rememberName(userId: string, name: string): void {
    if (name.trim()) this.#names.set(userId, name.trim());
  }

  groupName(groupId: string): string | null {
    return this.#groupNames.get(groupId) ?? null;
  }

  rememberGroup(groupId: string, name: string): void {
    this.#groupChats.add(groupId);
    if (name.trim()) this.#groupNames.set(groupId, name.trim());
  }

  rememberRaw(threadId: string, isGroup: boolean, raw: ZaloRawMessage): void {
    if (isGroup) this.#groupChats.add(threadId);
    this.#raw.delete(String(raw.msgId));
    this.#raw.set(String(raw.msgId), { threadId, isGroup, raw });
    trim(this.#raw, RAW_MESSAGES);
  }

  isGroupChat(threadId: string): boolean {
    return this.#groupChats.has(threadId);
  }

  raw(msgId: string): { threadId: string; isGroup: boolean; raw: ZaloRawMessage } | null {
    return this.#raw.get(msgId) ?? null;
  }

  rememberMessage(threadId: string, entry: ZaloHistoryEntry): void {
    const entries = this.#history.get(threadId) ?? [];
    if (entries.some((known) => known.id === entry.id)) return;
    entries.push(entry);
    if (entries.length > HISTORY_PER_CHAT) entries.splice(0, entries.length - HISTORY_PER_CHAT);
    this.#history.set(threadId, entries);
  }

  /** The messages of a conversation after `afterId` (when known) and before `beforeId`. */
  history(threadId: string, threadKey: string, afterId: string | null, beforeId: string): ContextEntry[] {
    const entries = (this.#history.get(threadId) ?? []).filter((entry) => sameThread(entry.threadKey, threadKey));
    const end = entries.findIndex((entry) => entry.id === beforeId);
    const before = end === -1 ? entries : entries.slice(0, end);
    const start = afterId ? before.findIndex((entry) => entry.id === afterId) : -1;
    return before.slice(start + 1).map(contextEntry);
  }

  recent(threadId: string, threadKey: string | null, limit: number, filter: HistoryFilter = {}): ContextEntry[] {
    const entries = (this.#history.get(threadId) ?? []).filter(
      (entry) => (threadKey === null || sameThread(entry.threadKey, threadKey)) && matchesHistoryFilter(entry, filter),
    );
    const before = filter.before ? entries.findIndex((entry) => entry.id === filter.before) : -1;
    const kept = before === -1 ? entries : entries.slice(0, before);
    return kept.slice(-limit).map(contextEntry);
  }

  rememberMenu(msgId: string, menu: ZaloMenu): void {
    this.#menus.delete(msgId);
    this.#menus.set(msgId, menu);
    trim(this.#menus, MENUS);
  }

  /** The newest approval menu of a chat, or of the quoted message. */
  menu(threadId: string, quotedId: string | null): { msgId: string; menu: ZaloMenu } | null {
    const quoted = quotedId ? this.#menus.get(quotedId) : undefined;
    if (quotedId && quoted) return { msgId: quotedId, menu: quoted };
    let found: { msgId: string; menu: ZaloMenu } | null = null;
    for (const [msgId, menu] of this.#menus) if (menu.threadId === threadId) found = { msgId, menu };
    return found;
  }

  forgetMenu(msgId: string): void {
    this.#menus.delete(msgId);
  }

  /** Before a send: its text marks the echo that may come before the ID. */
  sending(text: string): void {
    const now = Date.now();
    this.#pruneTexts(now);
    if (text === ZALO_FILE_ECHO || text.trim())
      this.#ownTexts.push({ text: text === ZALO_FILE_ECHO ? text : text.trim(), at: now });
  }

  rememberOwnPost(msgId: string): void {
    this.#ownPosts.add(msgId);
    if (this.#ownPosts.size > OWN_POSTS) {
      const oldest = this.#ownPosts.values().next().value;
      if (oldest !== undefined) this.#ownPosts.delete(oldest);
    }
  }

  isOwnPost(msgId: string): boolean {
    return this.#ownPosts.has(msgId);
  }

  /** True once for a message that the agent sent, by its ID or, before the ID is known, its text. */
  isOwnEcho(msgId: string, text: string): boolean {
    if (this.#ownPosts.has(msgId)) return true;
    this.#pruneTexts(Date.now());
    const key = text === ZALO_FILE_ECHO ? text : text.trim();
    if (!key) return false;
    const index = this.#ownTexts.findIndex((own) => own.text === key);
    if (index === -1) return false;
    this.#ownTexts.splice(index, 1);
    this.rememberOwnPost(msgId);
    return true;
  }

  #pruneTexts(now: number): void {
    while (this.#ownTexts[0] && now - this.#ownTexts[0].at > OWN_TEXT_MS) this.#ownTexts.shift();
  }
}

/** The accounts of every agent, by Zalo user ID. The driver and the settings side share it. */
export class ZaloAccounts {
  readonly #login: ZaloLogin;
  readonly #accounts = new Map<string, ZaloAccount>();

  constructor(login: ZaloLogin) {
    this.#login = login;
  }

  get login(): ZaloLogin {
    return this.#login;
  }

  account(values: Record<string, string>): ZaloAccount {
    const { uid, ...session } = zaloSessionOf(values);
    const known = this.#accounts.get(uid);
    if (known) {
      known.renew(session, null);
      known.openToEveryone = zaloOpenToEveryone(values);
      return known;
    }
    const account = new ZaloAccount(uid, session, this.#login);
    account.openToEveryone = zaloOpenToEveryone(values);
    this.#accounts.set(uid, account);
    return account;
  }

  /** Gives the client of a QR login to its account, so it is not logged in a second time. */
  adopt(uid: string, session: ZaloSession, client: ZaloClient): ZaloAccount {
    const known = this.#accounts.get(uid);
    if (known) {
      known.renew(session, client);
      return known;
    }
    const account = new ZaloAccount(uid, session, this.#login);
    account.renew(session, client);
    this.#accounts.set(uid, account);
    return account;
  }

  find(uid: string): ZaloAccount | null {
    return this.#accounts.get(uid) ?? null;
  }

  drop(uid: string): void {
    this.#accounts.get(uid)?.close();
    this.#accounts.delete(uid);
  }
}

function sameThread(stored: string, wanted: string): boolean {
  // `/new` gives the conversation a new key (`dm:new-<time>`), but the chat's messages are the same.
  return stored === (wanted.split(":")[0] ?? wanted);
}

function contextEntry(entry: ZaloHistoryEntry): ContextEntry {
  const { threadKey: _threadKey, ...rest } = entry;
  return rest;
}

function trim<K, V>(map: Map<K, V>, limit: number): void {
  while (map.size > limit) {
    const oldest = map.keys().next().value;
    if (oldest === undefined) return;
    map.delete(oldest);
  }
}
