// MyBot: the own Zalo account of each agent of this computer. The session comes from a QR login in
// main and goes to the encrypted credential store; no answer carries it. A joined server has no such
// endpoint: an account is logged in on the computer that runs the agent.

import {
  parseAddZaloPersonalGroupInput,
  parseAnswerZaloPersonalRequestInput,
  parseSetZaloPersonalWhoCanWriteInput,
  parseZaloPersonalAgentInput,
  parseZaloPersonalSenderInput,
} from "@openbot/contracts/ipc";
import { runCauseEffect } from "../../backend/effect-boundary";
import type { MessagingService } from "../../backend/messaging/messaging-service";
import { type IpcGroupHandlers, payloadHandler } from "./define-ipc-group";

export interface ZaloPersonalIpcDependencies {
  messaging: Pick<
    MessagingService,
    | "zaloPersonalStatus"
    | "startZaloPersonalLogin"
    | "cancelZaloPersonalLogin"
    | "disconnectZaloPersonal"
    | "reconnectZaloPersonal"
    | "removeZaloPersonalSender"
    | "answerZaloPersonalRequest"
    | "zaloPersonalGroups"
    | "addZaloPersonalGroup"
    | "setZaloPersonalWhoCanWrite"
  >;
}

export function zaloPersonalIpcHandlers({
  messaging,
}: ZaloPersonalIpcDependencies): Pick<IpcGroupHandlers, "zaloPersonal"> {
  return {
    zaloPersonal: {
      status: payloadHandler(parseZaloPersonalAgentInput, ({ agentId }) => messaging.zaloPersonalStatus(agentId)),
      startLogin: payloadHandler(parseZaloPersonalAgentInput, ({ agentId }) =>
        runCauseEffect(messaging.startZaloPersonalLogin(agentId)),
      ),
      cancelLogin: payloadHandler(parseZaloPersonalAgentInput, ({ agentId }) =>
        messaging.cancelZaloPersonalLogin(agentId),
      ),
      disconnect: payloadHandler(parseZaloPersonalAgentInput, ({ agentId }) =>
        runCauseEffect(messaging.disconnectZaloPersonal(agentId)),
      ),
      reconnect: payloadHandler(parseZaloPersonalAgentInput, ({ agentId }) =>
        runCauseEffect(messaging.reconnectZaloPersonal(agentId)),
      ),
      removeSender: payloadHandler(parseZaloPersonalSenderInput, ({ agentId, senderId }) =>
        runCauseEffect(messaging.removeZaloPersonalSender(agentId, senderId)),
      ),
      answerRequest: payloadHandler(parseAnswerZaloPersonalRequestInput, ({ agentId, senderId, approve }) =>
        runCauseEffect(messaging.answerZaloPersonalRequest(agentId, senderId, approve)),
      ),
      groups: payloadHandler(parseZaloPersonalAgentInput, ({ agentId }) =>
        runCauseEffect(messaging.zaloPersonalGroups(agentId)),
      ),
      addGroup: payloadHandler(parseAddZaloPersonalGroupInput, ({ agentId, groupId }) =>
        runCauseEffect(messaging.addZaloPersonalGroup(agentId, groupId)),
      ),
      setWhoCanWrite: payloadHandler(parseSetZaloPersonalWhoCanWriteInput, ({ agentId, whoCanWrite }) =>
        runCauseEffect(messaging.setZaloPersonalWhoCanWrite(agentId, whoCanWrite)),
      ),
    },
  };
}
