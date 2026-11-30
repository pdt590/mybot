// MyBot: who can reach the agent through its own Zalo account.
//
// The allowed people and groups are the connection's allowed senders in `openbot.db`
// (`projection_messaging_allowed_senders`, as for WhatsApp and the Telegram bot): a `contact` is a Zalo
// user ID, which is also the ID of their direct chat, and a `group` is a group ID. The owner of the
// account always counts, in their own "My Cloud" chat. A person who is not allowed is told nothing:
// it is a personal account, and their friends write to it as usual. Their request waits in MyBot,
// in memory only, with the polling problem of each account.

import {
  MESSAGING_LIMITS,
  ZALO_PERSONAL_PLATFORM,
  type ZaloPersonalProblem,
  type ZaloPersonalRequest,
  type ZaloPersonalSender,
} from "@openbot/contracts/ipc";
import type { MessagingStore } from "../messaging-store";

/** How long a request waits for the owner. */
const REQUEST_MS = 24 * 60 * 60_000;
const PREVIEW_LIMIT = 200;

type AccessStore = Pick<
  MessagingStore,
  "connectionForWorkspace" | "allowedSenders" | "addAllowedSender" | "removeAllowedSender"
>;

export class ZaloPersonalAccess {
  readonly #store: AccessStore;
  readonly #now: () => number;
  readonly #requests = new Map<string, ZaloPersonalRequest[]>();
  readonly #problems = new Map<string, ZaloPersonalProblem>();

  constructor(store: AccessStore, now: () => number = Date.now) {
    this.#store = store;
    this.#now = now;
  }

  senders(accountId: string): ZaloPersonalSender[] {
    const connectionId = this.#connectionId(accountId);
    return connectionId ? this.#store.allowedSenders(connectionId) : [];
  }

  allowedUser(accountId: string, userId: string): boolean {
    return (
      userId === accountId ||
      this.senders(accountId).some((sender) => sender.kind === "contact" && sender.id === userId)
    );
  }

  allowedGroup(accountId: string, groupId: string): boolean {
    return this.senders(accountId).some((sender) => sender.kind === "group" && sender.id === groupId);
  }

  /** Adds a person or a group, or gives one that is there its new name. False past the limit. */
  allow(accountId: string, sender: ZaloPersonalSender): boolean {
    const connectionId = this.#connectionId(accountId);
    if (!connectionId) return false;
    const senders = this.#store.allowedSenders(connectionId);
    if (!senders.some((known) => known.id === sender.id) && senders.length >= MESSAGING_LIMITS.allowedSenders)
      return false;
    this.#store.addAllowedSender(connectionId, {
      id: sender.id,
      kind: sender.kind,
      name: sender.name.slice(0, MESSAGING_LIMITS.name),
    });
    return true;
  }

  remove(accountId: string, senderId: string): void {
    const connectionId = this.#connectionId(accountId);
    if (connectionId) this.#store.removeAllowedSender(connectionId, senderId);
  }

  /**
   * Records that a person who is not allowed wrote. A person who already waits keeps their request.
   * False when the list is full: a flood of strangers cannot fill it.
   */
  request(accountId: string, senderId: string, name: string, text: string): boolean {
    const requests = this.requests(accountId);
    if (requests.some((request) => request.senderId === senderId)) return true;
    if (requests.length >= MESSAGING_LIMITS.pendingRequests) return false;
    this.#requests.set(accountId, [
      ...requests,
      {
        senderId,
        name: (name || senderId).slice(0, MESSAGING_LIMITS.name),
        preview: text.replace(/\s+/gu, " ").trim().slice(0, PREVIEW_LIMIT),
        expiresAt: new Date(this.#now() + REQUEST_MS).toISOString(),
      },
    ]);
    return true;
  }

  requests(accountId: string): ZaloPersonalRequest[] {
    const now = this.#now();
    const live = (this.#requests.get(accountId) ?? []).filter((request) => Date.parse(request.expiresAt) > now);
    this.#requests.set(accountId, live);
    return live;
  }

  /** Ends a request. An approved one allows the person. Returns the request, or null when it is gone. */
  answer(accountId: string, senderId: string, approve: boolean): ZaloPersonalRequest | null {
    const requests = this.requests(accountId);
    const request = requests.find((candidate) => candidate.senderId === senderId) ?? null;
    if (!request) return null;
    this.#requests.set(
      accountId,
      requests.filter((candidate) => candidate !== request),
    );
    if (approve) this.allow(accountId, { id: request.senderId, kind: "contact", name: request.name });
    return request;
  }

  problem(accountId: string): ZaloPersonalProblem | null {
    return this.#problems.get(accountId) ?? null;
  }

  setProblem(accountId: string, problem: ZaloPersonalProblem | null): void {
    if (problem) this.#problems.set(accountId, problem);
    else this.#problems.delete(accountId);
  }

  /** Forgets the requests of an account that was disconnected. Its allowed senders stay. */
  forget(accountId: string): void {
    this.#requests.delete(accountId);
    this.#problems.delete(accountId);
  }

  #connectionId(accountId: string): string | null {
    return this.#store.connectionForWorkspace(ZALO_PERSONAL_PLATFORM, accountId)?.connectionId ?? null;
  }
}
