// MyBot: the settings side of each agent's own Zalo account: log an account in to one agent with a
// QR code, show its state and its allowed people, approve the people who wrote, add groups, and
// disconnect it.
//
// One account is one connection (`zalo_personal`, workspace = the account's Zalo user ID) whose
// `orchestratorAgentId` is its agent, never shared. A disconnect stops the websocket and deletes the
// session, but keeps the agent, the conversations, the memories and the allowed people, so the same
// account logged in again gets them back. No disconnect deletes an agent.

import {
  IDLE_ZALO_PERSONAL_LOGIN,
  type MessagingConnection,
  ZALO_PERSONAL_GROUPS_LIMIT,
  ZALO_PERSONAL_PLATFORM,
  type ZaloPersonalGroup,
  type ZaloPersonalLogin,
  type ZaloPersonalStatus,
  type ZaloPersonalWhoCanWrite,
} from "@openbot/contracts/ipc";
import { sourceText } from "@openbot/i18n/source";
import { createOpenBotLogger } from "@openbot/logging";
import { Effect, Schema } from "effect";
import { causeHelpers } from "../../effect-boundary";
import type { MessagingCredentials, MessagingOperationFailed } from "../messaging-service";
import type { MessagingConnectionRecord, MessagingStore } from "../messaging-store";
import type { ZaloPersonalAccess } from "./zalo-personal-access";
import { type ZaloAccounts, zaloOpenToEveryone } from "./zalo-personal-account";
import type { ZaloClient, ZaloQrLogin, ZaloSession } from "./zalo-personal-client";

const logger = createOpenBotLogger("zalo-personal");

/** A code that nobody scans is asked again this many times, then the login ends. */
const QR_RETRIES = 3;
/** A login that nobody finishes ends after this. */
const LOGIN_MS = 10 * 60_000;

export class ZaloPersonalConnectFailed extends Schema.TaggedError<ZaloPersonalConnectFailed>()(
  "ZaloPersonalConnectFailed",
  { cause: Schema.Defect() },
) {}

const { io, sync: step } = causeHelpers(ZaloPersonalConnectFailed);

/** What the messaging service does for an account. */
export interface ZaloPersonalConnectHooks {
  start(connectionId: string): Effect.Effect<void, MessagingOperationFailed>;
  stop(connectionId: string): Effect.Effect<void, MessagingOperationFailed>;
  summary(record: MessagingConnectionRecord): MessagingConnection;
  agentIds(): ReadonlySet<string>;
  /** Runs an effect of a login that finished in the background. */
  dispatch(effect: Effect.Effect<void>): void;
}

export interface ZaloPersonalConnectOptions {
  store: MessagingStore;
  credentials: MessagingCredentials;
  access: ZaloPersonalAccess;
  accounts: ZaloAccounts;
  hooks: ZaloPersonalConnectHooks;
}

interface RunningLogin {
  state: ZaloPersonalLogin;
  qr: ZaloQrLogin;
  retries: number;
  timer: ReturnType<typeof setTimeout>;
}

export class ZaloPersonalConnect {
  readonly #store: MessagingStore;
  readonly #credentials: MessagingCredentials;
  readonly #access: ZaloPersonalAccess;
  readonly #accounts: ZaloAccounts;
  readonly #hooks: ZaloPersonalConnectHooks;
  readonly #logins = new Map<string, RunningLogin>();
  /** The last failed login of each agent, until it starts another. */
  readonly #failed = new Map<string, ZaloPersonalLogin>();

  constructor(options: ZaloPersonalConnectOptions) {
    this.#store = options.store;
    this.#credentials = options.credentials;
    this.#access = options.access;
    this.#accounts = options.accounts;
    this.#hooks = options.hooks;
  }

  /** The account of an agent: the connection whose agent it is and that still has its session. */
  #record(agentId: string): MessagingConnectionRecord | null {
    return (
      this.#store
        .connections()
        .find(
          (record) =>
            record.platform === ZALO_PERSONAL_PLATFORM &&
            record.orchestratorAgentId === agentId &&
            this.#credentials.status(record.connectionId) !== "missing",
        ) ?? null
    );
  }

  #require(agentId: string): MessagingConnectionRecord {
    const record = this.#record(agentId);
    if (!record) throw new Error(sourceText("error.messaging.zaloPersonalNotConnected"));
    return record;
  }

  #login(agentId: string): ZaloPersonalLogin {
    return this.#logins.get(agentId)?.state ?? this.#failed.get(agentId) ?? IDLE_ZALO_PERSONAL_LOGIN;
  }

  status(agentId: string): ZaloPersonalStatus {
    const record = this.#record(agentId);
    const login = this.#login(agentId);
    if (!record)
      return {
        agentId,
        connection: null,
        displayName: null,
        problem: null,
        allowedSenders: [],
        pendingRequests: [],
        whoCanWrite: "approved",
        login,
      };
    return {
      agentId,
      connection: this.#hooks.summary(record),
      displayName: record.workspaceName || null,
      problem: record.enabled ? this.#access.problem(record.workspaceId) : null,
      allowedSenders: this.#access.senders(record.workspaceId),
      pendingRequests: this.#access.requests(record.workspaceId),
      whoCanWrite: zaloOpenToEveryone(this.#credentials.get(record.connectionId) ?? {}) ? "everyone" : "approved",
      login,
    };
  }

  /** Starts a QR login for the agent. The settings page asks `status` for the code and the result. */
  readonly startLogin = Effect.fn("ZaloPersonalConnect.startLogin")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
  ) {
    if (!this.#hooks.agentIds().has(agentId))
      return yield* step(() => {
        throw new Error(sourceText("error.agent.gone"));
      });
    this.cancelLogin(agentId);
    this.#failed.delete(agentId);
    const state: ZaloPersonalLogin = { status: "waiting", qrImage: null, scannedName: null, error: null };
    const qr = this.#accounts.login.loginQr((event) => {
      const running = this.#logins.get(agentId);
      if (!running || running.qr !== qr) return;
      if (event.type === "qr") running.state = { ...running.state, status: "waiting", qrImage: event.image };
      else if (event.type === "scanned")
        running.state = { ...running.state, status: "scanned", qrImage: null, scannedName: event.name || null };
      else if (event.type === "expired") {
        if (running.retries < QR_RETRIES) {
          running.retries += 1;
          running.state = { ...running.state, status: "waiting", qrImage: null };
          qr.retry();
        } else this.#fail(agentId, sourceText("error.messaging.zaloPersonalLoginExpired"));
      } else if (event.type === "declined")
        this.#fail(agentId, sourceText("error.messaging.zaloPersonalLoginDeclined"));
    });
    const timer = setTimeout(
      () => this.#fail(agentId, sourceText("error.messaging.zaloPersonalLoginExpired")),
      LOGIN_MS,
    );
    timer.unref?.();
    this.#logins.set(agentId, { state, qr, retries: 0, timer });
    qr.done.then(
      ({ client, session }) => {
        if (this.#logins.get(agentId)?.qr !== qr) {
          client.stopListening();
          return;
        }
        this.#hooks.dispatch(
          this.#finish(agentId, client, session).pipe(
            Effect.matchEffect({
              onSuccess: () => Effect.sync(() => this.#end(agentId, qr)),
              onFailure: (failure) =>
                Effect.sync(() => {
                  client.stopListening();
                  this.#fail(agentId, messageOf(failure.cause));
                }),
            }),
          ),
        );
      },
      (error: unknown) => {
        if (this.#logins.get(agentId)?.qr !== qr) return;
        logger.warn("A Zalo QR login failed.", { error: error instanceof Error ? error.name : "unknown" });
        this.#fail(agentId, sourceText("error.messaging.zaloPersonalUnreachable"));
      },
    );
    return this.status(agentId);
  });

  cancelLogin(agentId: string): void {
    const running = this.#logins.get(agentId);
    if (!running) return;
    this.#end(agentId, running.qr);
    try {
      running.qr.abort();
    } catch {
      // The login already ended.
    }
  }

  #end(agentId: string, qr: ZaloQrLogin): void {
    const running = this.#logins.get(agentId);
    if (!running || running.qr !== qr) return;
    clearTimeout(running.timer);
    this.#logins.delete(agentId);
  }

  #fail(agentId: string, error: string): void {
    const running = this.#logins.get(agentId);
    if (!running) return;
    this.#end(agentId, running.qr);
    try {
      running.qr.abort();
    } catch {
      // The login already ended.
    }
    this.#failed.set(agentId, { status: "failed", qrImage: null, scannedName: null, error });
  }

  /**
   * Gives the account that was just logged in to the agent. An account of another agent is refused.
   * The agent's earlier account, when it had another one, is disconnected.
   */
  readonly #finish = Effect.fn("ZaloPersonalConnect.finish")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
    client: ZaloClient,
    session: ZaloSession,
  ) {
    if (!this.#hooks.agentIds().has(agentId))
      return yield* step(() => {
        throw new Error(sourceText("error.agent.gone"));
      });
    const uid = client.ownId;
    const displayName = (yield* io(() => client.displayName()).pipe(Effect.orElseSucceed(() => ""))) || uid;
    const existing = this.#store.connectionForWorkspace(ZALO_PERSONAL_PLATFORM, uid);
    const owner = existing?.orchestratorAgentId ?? null;
    if (
      existing &&
      owner &&
      owner !== agentId &&
      this.#hooks.agentIds().has(owner) &&
      this.#credentials.status(existing.connectionId) !== "missing"
    )
      return yield* step(() => {
        throw new Error(sourceText("error.messaging.zaloPersonalInUse"));
      });
    const previous = this.#record(agentId);
    if (previous && previous.workspaceId !== uid) yield* this.#disconnectRecord(previous);
    const record = yield* step(() => this.#store.ensureConnection(ZALO_PERSONAL_PLATFORM, uid, displayName));
    yield* this.#hooks.stop(record.connectionId);
    // A new login of the same account keeps who can write.
    const whoCanWrite = this.#credentials.get(record.connectionId)?.zaloWhoCanWrite;
    yield* this.#credentials.set(record.connectionId, {
      zaloCookie: session.cookie,
      zaloImei: session.imei,
      zaloUserAgent: session.userAgent,
      zaloUid: uid,
      ...(whoCanWrite ? { zaloWhoCanWrite: whoCanWrite } : {}),
    });
    yield* step(() =>
      this.#store.updateConnection(record.connectionId, {
        enabled: true,
        workspaceName: displayName,
        botUserId: uid,
        appId: "zalo",
        lastErrorCode: null,
        orchestratorAgentId: agentId,
      }),
    );
    const account = this.#accounts.adopt(uid, session, client);
    account.displayName = displayName;
    account.openToEveryone = whoCanWrite === "everyone";
    this.#access.setProblem(uid, null);
    yield* this.#hooks.start(record.connectionId);
  });

  /** Stops the account and deletes its session. The agent and what the account learned stay. */
  readonly disconnect = Effect.fn("ZaloPersonalConnect.disconnect")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
  ) {
    const record = yield* step(() => this.#require(agentId));
    yield* this.#disconnectRecord(record);
  }, Effect.uninterruptible);

  readonly #disconnectRecord = Effect.fn("ZaloPersonalConnect.disconnectRecord")(function* (
    this: ZaloPersonalConnect,
    record: MessagingConnectionRecord,
  ) {
    yield* this.#hooks.stop(record.connectionId);
    yield* this.#credentials.clear(record.connectionId);
    yield* step(() => this.#store.updateConnection(record.connectionId, { enabled: false, lastErrorCode: null }));
    this.#accounts.drop(record.workspaceId);
    this.#access.forget(record.workspaceId);
  });

  /** Connects again, such as after the owner closed Zalo Web. */
  readonly reconnect = Effect.fn("ZaloPersonalConnect.reconnect")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
  ) {
    const record = yield* step(() => this.#require(agentId));
    yield* this.#hooks.stop(record.connectionId);
    this.#accounts.find(record.workspaceId)?.close();
    this.#access.setProblem(record.workspaceId, null);
    yield* step(() => this.#store.updateConnection(record.connectionId, { enabled: true, lastErrorCode: null }));
    yield* this.#hooks.start(record.connectionId);
  }, Effect.uninterruptible);

  readonly removeSender = Effect.fn("ZaloPersonalConnect.removeSender")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
    senderId: string,
  ) {
    const record = yield* step(() => this.#require(agentId));
    this.#access.remove(record.workspaceId, senderId);
  });

  readonly answerRequest = Effect.fn("ZaloPersonalConnect.answerRequest")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
    senderId: string,
    approve: boolean,
  ) {
    const record = yield* step(() => this.#require(agentId));
    if (!this.#access.answer(record.workspaceId, senderId, approve))
      return yield* step(() => {
        throw new Error(sourceText("error.messaging.zaloPersonalRequestGone"));
      });
  });

  /** The groups of the account, to pick from. */
  readonly groups = Effect.fn("ZaloPersonalConnect.groups")(function* (this: ZaloPersonalConnect, agentId: string) {
    const record = yield* step(() => this.#require(agentId));
    const values = yield* step(() => this.#credentials.get(record.connectionId) ?? {});
    const account = this.#accounts.account({ ...values, zaloUid: record.workspaceId });
    const groups = yield* io(async () => (await account.client()).groups()).pipe(
      Effect.mapError(
        () =>
          new ZaloPersonalConnectFailed({ cause: new Error(sourceText("error.messaging.zaloPersonalUnreachable")) }),
      ),
    );
    for (const group of groups) account.rememberGroup(group.id, group.name);
    return groups.slice(0, ZALO_PERSONAL_GROUPS_LIMIT) satisfies ZaloPersonalGroup[];
  });

  readonly addGroup = Effect.fn("ZaloPersonalConnect.addGroup")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
    groupId: string,
  ) {
    const record = yield* step(() => this.#require(agentId));
    const account = this.#accounts.find(record.workspaceId);
    let name = account?.groupName(groupId) ?? null;
    if (!name && account)
      name = yield* io(async () => (await account.client()).groupName(groupId)).pipe(Effect.orElseSucceed(() => null));
    if (!this.#access.allow(record.workspaceId, { id: groupId, kind: "group", name: name || groupId }))
      return yield* step(() => {
        throw new Error(sourceText("error.messaging.zaloPersonalTooMany"));
      });
  });

  /**
   * Who reaches the agent in a direct chat: only the approved people, or everyone who writes. It is
   * kept with the login, so a new login of the same account keeps it.
   */
  readonly setWhoCanWrite = Effect.fn("ZaloPersonalConnect.setWhoCanWrite")(function* (
    this: ZaloPersonalConnect,
    agentId: string,
    whoCanWrite: ZaloPersonalWhoCanWrite,
  ) {
    const record = yield* step(() => this.#require(agentId));
    const values = yield* step(() => this.#credentials.get(record.connectionId) ?? {});
    yield* this.#credentials.set(record.connectionId, { ...values, zaloWhoCanWrite: whoCanWrite });
    const account = this.#accounts.find(record.workspaceId);
    if (account) account.openToEveryone = whoCanWrite === "everyone";
  });

  /** Disconnects each account whose agent was deleted, so nothing listens for a gone agent. */
  readonly sweep = Effect.fn("ZaloPersonalConnect.sweep")(function* (this: ZaloPersonalConnect) {
    const agents = this.#hooks.agentIds();
    const orphans = this.#store
      .connections()
      .filter(
        (record) =>
          record.platform === ZALO_PERSONAL_PLATFORM &&
          this.#credentials.status(record.connectionId) !== "missing" &&
          (!record.orchestratorAgentId || !agents.has(record.orchestratorAgentId)),
      );
    for (const record of orphans) yield* this.#disconnectRecord(record);
    for (const agentId of this.#logins.keys()) if (!agents.has(agentId)) this.cancelLogin(agentId);
  });
}

function messageOf(cause: unknown): string {
  if (cause instanceof Error && cause.message) return cause.message.slice(0, 1_000);
  return sourceText("error.messaging.zaloPersonalUnreachable");
}
