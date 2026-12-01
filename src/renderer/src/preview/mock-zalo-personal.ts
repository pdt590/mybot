// MyBot: the preview's own Zalo accounts, one per agent, in memory. A login "scans" itself.

import { IDLE_ZALO_PERSONAL_LOGIN, type ZaloPersonalDesktopApi, type ZaloPersonalStatus } from "@openbot/contracts/ipc";

/** A 1×1 white PNG stands in for the QR code. */
const PREVIEW_QR = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

export function createMockZaloPersonal(): ZaloPersonalDesktopApi {
  const accounts = new Map<string, ZaloPersonalStatus>();
  const status = (agentId: string): ZaloPersonalStatus =>
    accounts.get(agentId) ?? {
      agentId,
      connection: null,
      displayName: null,
      problem: null,
      allowedSenders: [],
      pendingRequests: [],
      whoCanWrite: "approved",
      login: IDLE_ZALO_PERSONAL_LOGIN,
    };
  const update = (agentId: string, change: (account: ZaloPersonalStatus) => ZaloPersonalStatus) => {
    accounts.set(agentId, change(status(agentId)));
  };
  const finish = (agentId: string) =>
    update(agentId, (account) => ({
      ...account,
      connection: {
        workspaceId: "1111111111111111111",
        platform: "zalo_personal",
        enabled: true,
        state: "connected",
        workspaceName: "Preview Zalo",
        botUserId: "1111111111111111111",
        missingScopes: [],
        retryAt: null,
        credentials: "saved",
        orchestratorAgentId: agentId,
      },
      displayName: "Preview Zalo",
      login: IDLE_ZALO_PERSONAL_LOGIN,
      pendingRequests: [
        {
          senderId: "3333333333333333333",
          name: "Minh",
          preview: "Chào bạn, cho mình hỏi…",
          expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
        },
      ],
    }));
  return {
    status: async ({ agentId }) => status(agentId),
    startLogin: async ({ agentId }) => {
      update(agentId, (account) => ({
        ...account,
        login: { status: "waiting", qrImage: PREVIEW_QR, scannedName: null, error: null },
      }));
      setTimeout(() => finish(agentId), 4_000);
      return status(agentId);
    },
    cancelLogin: async ({ agentId }) => update(agentId, (account) => ({ ...account, login: IDLE_ZALO_PERSONAL_LOGIN })),
    disconnect: async ({ agentId }) => {
      accounts.delete(agentId);
    },
    reconnect: async () => undefined,
    removeSender: async ({ agentId, senderId }) =>
      update(agentId, (account) => ({
        ...account,
        allowedSenders: account.allowedSenders.filter((sender) => sender.id !== senderId),
      })),
    answerRequest: async ({ agentId, senderId, approve }) =>
      update(agentId, (account) => {
        const request = account.pendingRequests.find((candidate) => candidate.senderId === senderId);
        return {
          ...account,
          pendingRequests: account.pendingRequests.filter((candidate) => candidate.senderId !== senderId),
          allowedSenders:
            approve && request
              ? [...account.allowedSenders, { id: request.senderId, kind: "contact", name: request.name }]
              : account.allowedSenders,
        };
      }),
    groups: async () => [
      { id: "4444444444444444444", name: "Nhóm dự án", members: 8 },
      { id: "5555555555555555555", name: "Gia đình", members: 5 },
    ],
    setWhoCanWrite: async ({ agentId, whoCanWrite }) => update(agentId, (account) => ({ ...account, whoCanWrite })),
    addGroup: async ({ agentId, groupId }) =>
      update(agentId, (account) => ({
        ...account,
        allowedSenders: [...account.allowedSenders, { id: groupId, kind: "group", name: "Nhóm dự án" }],
      })),
  };
}
