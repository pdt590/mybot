// @vitest-environment node

import type { MessagingConnectionState } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import { describe, expect, it } from "vitest";
import type { MessagingAllowedSender, MessagingConnectionRecord } from "../messaging-store";
import type { InboundAction, InboundMessage, TransportSink } from "../messaging-types";
import { ZaloPersonalAccess } from "./zalo-personal-access";
import { ZaloAccounts } from "./zalo-personal-account";
import {
  type ZaloClient,
  type ZaloIncoming,
  type ZaloListenerEvents,
  type ZaloLogin,
  type ZaloOutgoing,
  type ZaloRawMessage,
  ZaloSessionRefused,
} from "./zalo-personal-client";
import { zaloPersonalDriver } from "./zalo-personal-driver";
import { zaloChunks, zaloText } from "./zalo-personal-render";
import { decideZaloMessage } from "./zalo-personal-transport";

const OWN = "1111111111111111111";
const FRIEND = "2222222222222222222";
const STRANGER = "3333333333333333333";
const GROUP = "4444444444444444444";
const OTHER_GROUP = "5555555555555555555";
const CREDENTIALS = { zaloUid: OWN, zaloCookie: "[]", zaloImei: "imei", zaloUserAgent: "agent" };

function memoryStore() {
  const senders: MessagingAllowedSender[] = [];
  const record: MessagingConnectionRecord = {
    connectionId: "connection-1",
    platform: "zalo_personal",
    workspaceId: OWN,
    workspaceName: "Owner",
    enabled: true,
    botUserId: OWN,
    appId: "zalo",
    orchestratorAgentId: "agent-1",
    lastErrorCode: null,
  };
  return {
    senders,
    connectionForWorkspace: (_platform: string, workspaceId: string) => (workspaceId === OWN ? record : null),
    allowedSenders: () => [...senders],
    addAllowedSender: (_connectionId: string, sender: MessagingAllowedSender) => {
      const known = senders.findIndex((candidate) => candidate.id === sender.id);
      if (known >= 0) senders[known] = sender;
      else senders.push(sender);
    },
    removeAllowedSender: (_connectionId: string, senderId: string) => {
      const known = senders.findIndex((candidate) => candidate.id === senderId);
      if (known >= 0) senders.splice(known, 1);
    },
  };
}

class FakeClient implements ZaloClient {
  readonly ownId = OWN;
  readonly sent: { threadId: string; isGroup: boolean; message: ZaloOutgoing }[] = [];
  readonly undone: string[] = [];
  readonly reactions: string[] = [];
  events: ZaloListenerEvents | null = null;
  #next = 9000;

  async displayName() {
    return "Owner";
  }
  listen(events: ZaloListenerEvents) {
    this.events = events;
    events.connected();
  }
  stopListening() {
    this.events = null;
  }
  async send(threadId: string, isGroup: boolean, message: ZaloOutgoing) {
    this.sent.push({ threadId, isGroup, message });
    return { msgId: String(this.#next++), attachmentIds: [] };
  }
  async react(_threadId: string, _isGroup: boolean, raw: ZaloRawMessage, reaction: string | null) {
    this.reactions.push(`${raw.msgId}:${reaction}`);
  }
  async undo(_threadId: string, _isGroup: boolean, msgId: string) {
    this.undone.push(msgId);
  }
  async typing() {}
  async userName() {
    return "Someone";
  }
  async groups() {
    return [{ id: GROUP, name: "Team", members: 3 }];
  }
  async groupName() {
    return "Team";
  }
  async friends() {
    return [{ id: FRIEND, name: "Friend" }];
  }
}

function fakeLogin(client: ZaloClient | Error): ZaloLogin {
  return {
    login: async () => {
      if (client instanceof Error) throw client;
      return client;
    },
    loginQr: () => {
      throw new Error("not used");
    },
  };
}

let nextId = 100;
function message(overrides: Partial<ZaloIncoming> = {}): ZaloIncoming {
  const msgId = overrides.msgId ?? String(nextId++);
  const base: ZaloIncoming = {
    isGroup: false,
    threadId: FRIEND,
    isSelf: false,
    msgId,
    cliMsgId: `c${msgId}`,
    authorId: FRIEND,
    authorName: "Friend",
    sentAt: Date.now(),
    msgType: "webchat",
    content: "hello",
    mentions: [],
    quote: null,
    raw: {
      msgId,
      cliMsgId: `c${msgId}`,
      msgType: "webchat",
      uidFrom: FRIEND,
      content: "hello",
      propertyExt: undefined,
      ts: String(Date.now()),
      ttl: 0,
    },
  };
  return { ...base, ...overrides, msgId };
}

function setup() {
  const store = memoryStore();
  const access = new ZaloPersonalAccess(store);
  const client = new FakeClient();
  const accounts = new ZaloAccounts(fakeLogin(client));
  const account = accounts.account(CREDENTIALS);
  return { store, access, client, accounts, account };
}

describe("ZaloPersonalAccess", () => {
  it("keeps one silent request per stranger and allows on approval", () => {
    const { access } = setup();
    expect(access.request(OWN, STRANGER, "Stranger", "hi there")).toBe(true);
    expect(access.request(OWN, STRANGER, "Stranger", "again")).toBe(true);
    expect(access.requests(OWN)).toHaveLength(1);
    expect(access.requests(OWN)[0]?.preview).toBe("hi there");
    expect(access.answer(OWN, STRANGER, true)?.senderId).toBe(STRANGER);
    expect(access.allowedUser(OWN, STRANGER)).toBe(true);
    expect(access.requests(OWN)).toHaveLength(0);
  });

  it("always allows the owner", () => {
    const { access } = setup();
    expect(access.allowedUser(OWN, OWN)).toBe(true);
  });
});

describe("decideZaloMessage", () => {
  it("records a stranger's request and sends them nothing", () => {
    const { access, account, client } = setup();
    const decision = decideZaloMessage(message({ threadId: STRANGER, authorId: STRANGER }), account, access);
    expect(decision.type).toBe("request");
    expect(access.requests(OWN).map((request) => request.senderId)).toEqual([STRANGER]);
    expect(client.sent).toHaveLength(0);
  });

  it("lets anyone write in a direct chat when the account is open to everyone, but not an unadded group", () => {
    const store = memoryStore();
    const access = new ZaloPersonalAccess(store);
    const account = new ZaloAccounts(fakeLogin(new FakeClient())).account({
      ...CREDENTIALS,
      zaloWhoCanWrite: "everyone",
    });
    expect(account.openToEveryone).toBe(true);
    const direct = decideZaloMessage(message({ threadId: STRANGER, authorId: STRANGER }), account, access);
    expect(direct.type).toBe("message");
    expect(access.requests(OWN)).toHaveLength(0);
    const group = decideZaloMessage(
      message({ isGroup: true, threadId: OTHER_GROUP, mentions: [{ uid: OWN, pos: 0, len: 6 }] }),
      account,
      access,
    );
    expect(group.type).toBe("ignore");
  });

  it("passes an allowed person's direct message as one conversation", () => {
    const { access, account } = setup();
    access.allow(OWN, { id: FRIEND, kind: "contact", name: "Friend" });
    const decision = decideZaloMessage(message(), account, access);
    expect(decision.type).toBe("message");
    if (decision.type !== "message") return;
    expect(decision.message).toMatchObject({ threadKey: "dm", isDirect: true, authorId: FRIEND, text: "hello" });
    expect(decision.message.target).toEqual({ platformChannelId: FRIEND, replyThreadId: null });
  });

  it("takes the owner's messages in My Cloud, but not the agent's own answers there", () => {
    const { access, account } = setup();
    const own = decideZaloMessage(
      message({ threadId: OWN, isSelf: true, authorId: OWN, content: "what's up" }),
      account,
      access,
    );
    expect(own.type).toBe("message");
    account.sending("the answer");
    const echo = decideZaloMessage(
      message({ threadId: OWN, isSelf: true, authorId: OWN, content: "the answer" }),
      account,
      access,
    );
    expect(echo.type).toBe("ignore");
    account.rememberOwnPost("777");
    const byId = decideZaloMessage(
      message({ msgId: "777", threadId: OWN, isSelf: true, authorId: OWN, content: "other" }),
      account,
      access,
    );
    expect(byId.type).toBe("ignore");
  });

  it("keeps the owner's messages to other people as context only", () => {
    const { access, account } = setup();
    access.allow(OWN, { id: FRIEND, kind: "contact", name: "Friend" });
    const decision = decideZaloMessage(message({ isSelf: true, authorId: OWN }), account, access);
    expect(decision.type).toBe("history");
  });

  it("ignores a group that is not allowed", () => {
    const { access, account } = setup();
    const decision = decideZaloMessage(
      message({ isGroup: true, threadId: OTHER_GROUP, mentions: [{ uid: OWN, pos: 0, len: 6 }] }),
      account,
      access,
    );
    expect(decision.type).toBe("ignore");
    expect(access.requests(OWN)).toHaveLength(0);
  });

  it("answers a mention or a reply in an allowed group, and keeps the rest as context", () => {
    const { access, account } = setup();
    access.allow(OWN, { id: GROUP, kind: "group", name: "Team" });
    const plain = decideZaloMessage(message({ isGroup: true, threadId: GROUP, content: "lunch?" }), account, access);
    expect(plain.type).toBe("history");
    const mention = decideZaloMessage(
      message({
        isGroup: true,
        threadId: GROUP,
        content: "@Owner summarize please",
        mentions: [{ uid: OWN, pos: 0, len: 6 }],
      }),
      account,
      access,
    );
    expect(mention.type).toBe("message");
    if (mention.type === "message") {
      expect(mention.message.text).toBe("summarize please");
      expect(mention.message.threadKey).toBe("g");
      expect(mention.message.isDirect).toBe(false);
      expect(mention.message.target.replyThreadId).toBe(`g:${mention.message.platformMessageId}`);
    }
    const reply = decideZaloMessage(
      message({
        isGroup: true,
        threadId: GROUP,
        content: "and more",
        quote: { ownerId: OWN, msgId: "1", text: "earlier", authorName: "Owner" },
      }),
      account,
      access,
    );
    expect(reply.type).toBe("message");
    expect(account.recent(GROUP, null, 10).map((entry) => entry.text)).toEqual([
      "lunch?",
      "@Owner summarize please",
      "and more",
    ]);
  });

  it("turns 1 or 2 after an approval menu into an approval", () => {
    const { access, account } = setup();
    access.allow(OWN, { id: FRIEND, kind: "contact", name: "Friend" });
    account.rememberMenu("500", {
      threadId: FRIEND,
      buttons: [
        { action: "accept", label: "Approve", token: "yes-token" },
        { action: "decline", label: "Deny", token: "no-token" },
      ],
    });
    const decision = decideZaloMessage(message({ content: "2" }), account, access);
    expect(decision).toMatchObject({ type: "action", decision: "decline", token: "no-token", menuId: "500" });
  });

  it("reads a shared file", () => {
    const { access, account } = setup();
    access.allow(OWN, { id: FRIEND, kind: "contact", name: "Friend" });
    const decision = decideZaloMessage(
      message({
        msgType: "share.file",
        content: {
          title: "report.pdf",
          description: "",
          href: "https://f.zdn.vn/report.pdf",
          thumb: "",
          childnumber: 0,
          action: "",
          params: JSON.stringify({ fileSize: "1234", fileExt: "pdf" }),
          type: "",
        },
      }),
      account,
      access,
    );
    expect(decision.type).toBe("message");
    if (decision.type === "message")
      expect(decision.message.files).toEqual([
        expect.objectContaining({ name: "report.pdf", mimeType: "application/pdf", size: 1234 }),
      ]);
  });
});

describe("Zalo personal driver", () => {
  function start(client: FakeClient | Error = new FakeClient()) {
    const store = memoryStore();
    const access = new ZaloPersonalAccess(store);
    const accounts = new ZaloAccounts(fakeLogin(client));
    const driver = zaloPersonalDriver({ accounts, access });
    const states: MessagingConnectionState[] = [];
    const messages: InboundMessage[] = [];
    const actions: InboundAction[] = [];
    const sink: TransportSink = {
      state: (state) => states.push(state),
      message: (inbound) => messages.push(inbound),
      action: (action) => actions.push(action),
    };
    const identity = { workspaceId: OWN, workspaceName: "Owner", botUserId: OWN, appId: "zalo", missingScopes: [] };
    const adapter = driver.createAdapter(CREDENTIALS, { connectionId: "connection-1", rateLimited: () => undefined });
    const transport = driver.createTransport(CREDENTIALS, identity);
    return { access, accounts, adapter, transport, sink, states, messages, actions };
  }

  it("connects, delivers allowed messages and answers without echoing itself", async () => {
    const client = new FakeClient();
    const { access, adapter, transport, sink, states, messages } = start(client);
    const identity = await Effect.runPromise(adapter.identify());
    expect(identity).toMatchObject({ workspaceId: OWN, workspaceName: "Owner" });
    transport.start(sink);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(states).toEqual(["connecting", "connected"]);
    client.events?.message(message({ threadId: OWN, isSelf: true, authorId: OWN, content: "hi" }));
    client.events?.message(message({ threadId: STRANGER, authorId: STRANGER, content: "spam" }));
    expect(messages).toHaveLength(1);
    expect(access.requests(OWN)).toHaveLength(1);
    const target = messages[0]?.target ?? { platformChannelId: OWN, replyThreadId: null };
    const id = await Effect.runPromise(adapter.postAnswer(target, "**Hello** there", null));
    expect(client.sent[0]).toMatchObject({ threadId: OWN, isGroup: false, message: { text: "Hello there" } });
    client.events?.message(message({ msgId: id, threadId: OWN, isSelf: true, authorId: OWN, content: "Hello there" }));
    expect(messages).toHaveLength(1);
    await Effect.runPromise(transport.stop());
  });

  it("posts to any person the owner names, but not to a group that is not added", async () => {
    const client = new FakeClient();
    const { adapter } = start(client);
    await Effect.runPromise(adapter.post({ platformChannelId: STRANGER, replyThreadId: null }, { text: "hi" }));
    expect(client.sent[0]).toMatchObject({ threadId: STRANGER, isGroup: false });
    const group = await Effect.runPromise(
      Effect.result(adapter.post({ platformChannelId: GROUP, replyThreadId: null }, { text: "hi" })),
    );
    expect(group._tag).toBe("Failure");
    expect(client.sent).toHaveLength(1);
  });

  it("lists the owner's chat and friends as places", async () => {
    const { adapter } = start();
    const { places } = await Effect.runPromise(adapter.places());
    expect(places.map((place) => place.id)).toEqual([OWN, FRIEND]);
  });

  it("asks for 1 or 2 for an approval, and replaces instead of editing", async () => {
    const client = new FakeClient();
    const { adapter } = start(client);
    const target = { platformChannelId: OWN, replyThreadId: null };
    const first = await Effect.runPromise(
      adapter.post(target, {
        text: "Run the command?",
        buttons: [
          { action: "accept", label: "Approve", token: "a" },
          { action: "decline", label: "Deny", token: "d" },
        ],
      }),
    );
    expect(client.sent[0]?.message.text).toContain("Reply 1 to approve or 2 to deny.");
    await Effect.runPromise(adapter.edit(target, first, { text: "Approved." }));
    expect(client.sent[1]?.message.text).toBe("Approved.");
    expect(client.undone).toEqual([first]);
  });

  it("quotes the message it answers in a group and mentions people by name", async () => {
    const client = new FakeClient();
    const { access, accounts, adapter } = start(client);
    access.allow(OWN, { id: GROUP, kind: "group", name: "Team" });
    const account = accounts.account(CREDENTIALS);
    const asked = message({ msgId: "321", isGroup: true, threadId: GROUP, authorId: FRIEND, authorName: "Friend" });
    decideZaloMessage({ ...asked, mentions: [{ uid: OWN, pos: 0, len: 1 }] }, account, access);
    await Effect.runPromise(
      adapter.postAnswer({ platformChannelId: GROUP, replyThreadId: "g:321" }, `Done, @${FRIEND}.`, null),
    );
    const sent = client.sent[0];
    expect(sent?.isGroup).toBe(true);
    expect(sent?.message.quote?.msgId).toBe("321");
    expect(sent?.message.text).toBe("Done, @Friend.");
    expect(sent?.message.mentions).toEqual([{ uid: FRIEND, pos: 6, len: 7 }]);
  });

  it("reports a refused session as an invalid token", async () => {
    const { transport, sink, states } = start(new ZaloSessionRefused());
    transport.start(sink);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(states).toEqual(["connecting", "invalid_token"]);
  });

  it("shows a conflict when Zalo Web takes the session", async () => {
    const client = new FakeClient();
    const { access, transport, sink, states } = start(client);
    transport.start(sink);
    await new Promise((resolve) => setTimeout(resolve, 0));
    client.events?.closed(3000);
    expect(access.problem(OWN)).toBe("conflict");
    expect(states.at(-1)).toBe("error");
  });
});

describe("zaloText", () => {
  it("shows Markdown as plain text", () => {
    expect(zaloText("# Title\n**bold** and [link](https://a.b)\n- item\n```\ncode\n```")).toBe(
      "Title\nbold and link (https://a.b)\n• item\ncode",
    );
  });

  it("splits a long answer", () => {
    const chunks = zaloChunks(Array.from({ length: 400 }, (_, index) => `line ${index}`).join("\n"));
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.every((chunk) => chunk.length <= 2_000)).toBe(true);
  });
});
