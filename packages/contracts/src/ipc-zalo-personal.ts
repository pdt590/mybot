/**
 * MyBot: an agent's own Zalo account. The user logs one personal Zalo account in to one agent by
 * scanning a QR code, as for Zalo Web (the unofficial `zca-js` client). This computer keeps the
 * session itself, so no Signal and no account take part. One account is one messaging connection
 * (`platform: "zalo_personal"`, `workspaceId` = the account's Zalo user ID) whose every conversation
 * goes to that agent. Only the owner (in their own "My Cloud" chat) and the people and groups that the
 * owner allows reach the agent. A person who is not allowed gets no answer: their request waits in
 * MyBot. The session cookie travels only towards main; no result carries it.
 */

import { isBoundedString, isIdentifier } from "./ipc-bounded-values";
import { isMessagingConnection, MESSAGING_LIMITS, type MessagingConnection } from "./ipc-messaging";
import { type DynamicRecord, isBoolean, isDynamicRecord, isNumber, isOneOf } from "./runtime-values";

export const ZALO_PERSONAL_PLATFORM = "zalo_personal" as const;

/** A Zalo user ID (a person, and their direct chat) or a group ID. */
const ZALO_ID = /^[0-9]{1,24}$/u;
/** The base64 PNG of a login QR code. */
const ZALO_QR_IMAGE_LIMIT = 512 * 1024;
/** How many groups of the account the settings page lists. */
export const ZALO_PERSONAL_GROUPS_LIMIT = 500;

/** Why a logged-in account does not get its messages, beside the connection's state. */
export const ZALO_PERSONAL_PROBLEMS = ["conflict", "unreachable"] as const;
export type ZaloPersonalProblem = (typeof ZALO_PERSONAL_PROBLEMS)[number];

/**
 * Who reaches the agent in a direct chat: `approved`, only the people that the owner approved (a
 * stranger waits for approval and gets no answer), or `everyone` who writes to the account. Groups are
 * always added one by one.
 */
export const ZALO_PERSONAL_WHO_CAN_WRITE = ["approved", "everyone"] as const;
export type ZaloPersonalWhoCanWrite = (typeof ZALO_PERSONAL_WHO_CAN_WRITE)[number];

export const ZALO_PERSONAL_LOGIN_STATUSES = ["idle", "waiting", "scanned", "failed"] as const;
export type ZaloPersonalLoginStatus = (typeof ZALO_PERSONAL_LOGIN_STATUSES)[number];

/** A QR login that runs for an agent. */
export interface ZaloPersonalLogin {
  status: ZaloPersonalLoginStatus;
  /** The QR code as a base64 PNG, while it waits for a scan. */
  qrImage: string | null;
  /** The name of the account that scanned the code and has to confirm on the phone. */
  scannedName: string | null;
  error: string | null;
}

/** A person (`contact`, their user ID) or a group (`group`, its ID) that can give the agent work. */
export interface ZaloPersonalSender {
  id: string;
  kind: "contact" | "group";
  name: string;
}

/** A person who wrote to the account and waits for the owner. They were told nothing. */
export interface ZaloPersonalRequest {
  senderId: string;
  name: string;
  /** The start of their first message. */
  preview: string;
  /** ISO time. */
  expiresAt: string;
}

/** A group of the account, to pick from. */
export interface ZaloPersonalGroup {
  id: string;
  name: string;
  members: number;
}

/** The Zalo account of one agent. `connection` is null when the agent has none. */
export interface ZaloPersonalStatus {
  agentId: string;
  connection: MessagingConnection | null;
  /** The account's display name. */
  displayName: string | null;
  /**
   * `conflict`: Zalo Web, or another program with this session, took the connection; Zalo allows one.
   * `unreachable`: this computer cannot reach Zalo.
   */
  problem: ZaloPersonalProblem | null;
  allowedSenders: ZaloPersonalSender[];
  pendingRequests: ZaloPersonalRequest[];
  whoCanWrite: ZaloPersonalWhoCanWrite;
  login: ZaloPersonalLogin;
}

export interface SetZaloPersonalWhoCanWriteInput {
  agentId: string;
  whoCanWrite: ZaloPersonalWhoCanWrite;
}

export interface ZaloPersonalAgentInput {
  agentId: string;
}

export interface ZaloPersonalSenderInput {
  agentId: string;
  senderId: string;
}

export interface AnswerZaloPersonalRequestInput {
  agentId: string;
  senderId: string;
  approve: boolean;
}

export interface AddZaloPersonalGroupInput {
  agentId: string;
  groupId: string;
}

export const IDLE_ZALO_PERSONAL_LOGIN: ZaloPersonalLogin = {
  status: "idle",
  qrImage: null,
  scannedName: null,
  error: null,
};

function isZaloId(value: unknown): value is string {
  return typeof value === "string" && ZALO_ID.test(value);
}

function isZaloPersonalSender(value: unknown): value is ZaloPersonalSender {
  return (
    isDynamicRecord(value) &&
    isZaloId(value.id) &&
    (value.kind === "contact" || value.kind === "group") &&
    isBoundedString(value.name, MESSAGING_LIMITS.name)
  );
}

function isZaloPersonalRequest(value: unknown): value is ZaloPersonalRequest {
  return (
    isDynamicRecord(value) &&
    isZaloId(value.senderId) &&
    isBoundedString(value.name, MESSAGING_LIMITS.name) &&
    isBoundedString(value.preview, 200) &&
    isBoundedString(value.expiresAt, 64)
  );
}

function isZaloPersonalLogin(value: unknown): value is ZaloPersonalLogin {
  return (
    isDynamicRecord(value) &&
    isOneOf(ZALO_PERSONAL_LOGIN_STATUSES, value.status) &&
    (value.qrImage === null || isBoundedString(value.qrImage, ZALO_QR_IMAGE_LIMIT)) &&
    (value.scannedName === null || isBoundedString(value.scannedName, MESSAGING_LIMITS.name)) &&
    (value.error === null || isBoundedString(value.error, 1_000))
  );
}

export function isZaloPersonalStatus(value: unknown): value is ZaloPersonalStatus {
  return (
    isDynamicRecord(value) &&
    isIdentifier(value.agentId) &&
    (value.connection === null || isMessagingConnection(value.connection)) &&
    (value.displayName === null || isBoundedString(value.displayName, MESSAGING_LIMITS.name)) &&
    (value.problem === null || isOneOf(ZALO_PERSONAL_PROBLEMS, value.problem)) &&
    Array.isArray(value.allowedSenders) &&
    value.allowedSenders.length <= MESSAGING_LIMITS.allowedSenders &&
    value.allowedSenders.every(isZaloPersonalSender) &&
    Array.isArray(value.pendingRequests) &&
    value.pendingRequests.length <= MESSAGING_LIMITS.pendingRequests &&
    value.pendingRequests.every(isZaloPersonalRequest) &&
    isOneOf(ZALO_PERSONAL_WHO_CAN_WRITE, value.whoCanWrite) &&
    isZaloPersonalLogin(value.login)
  );
}

function isZaloPersonalGroup(value: unknown): value is ZaloPersonalGroup {
  return (
    isDynamicRecord(value) &&
    isZaloId(value.id) &&
    isBoundedString(value.name, MESSAGING_LIMITS.name) &&
    isNumber(value.members)
  );
}

function record(value: unknown, name: string): DynamicRecord {
  if (!isDynamicRecord(value)) throw new Error(`Invalid ${name}.`);
  return value;
}

function agentId(value: DynamicRecord): string {
  if (!isIdentifier(value.agentId)) throw new Error("Invalid agent.");
  return value.agentId;
}

export function parseZaloPersonalAgentInput(value: unknown): ZaloPersonalAgentInput {
  return { agentId: agentId(record(value, "Zalo input")) };
}

export function parseZaloPersonalSenderInput(value: unknown): ZaloPersonalSenderInput {
  const input = record(value, "Zalo input");
  if (!isZaloId(input.senderId)) throw new Error("Invalid Zalo sender.");
  return { agentId: agentId(input), senderId: input.senderId };
}

export function parseAnswerZaloPersonalRequestInput(value: unknown): AnswerZaloPersonalRequestInput {
  const input = record(value, "Zalo input");
  if (!isZaloId(input.senderId) || !isBoolean(input.approve)) throw new Error("Invalid Zalo request.");
  return { agentId: agentId(input), senderId: input.senderId, approve: input.approve };
}

export function parseAddZaloPersonalGroupInput(value: unknown): AddZaloPersonalGroupInput {
  const input = record(value, "Zalo input");
  if (!isZaloId(input.groupId)) throw new Error("Invalid Zalo group.");
  return { agentId: agentId(input), groupId: input.groupId };
}

export function parseSetZaloPersonalWhoCanWriteInput(value: unknown): SetZaloPersonalWhoCanWriteInput {
  const input = record(value, "Zalo input");
  if (!isOneOf(ZALO_PERSONAL_WHO_CAN_WRITE, input.whoCanWrite)) throw new Error("Invalid Zalo setting.");
  return { agentId: agentId(input), whoCanWrite: input.whoCanWrite };
}

export function decodeZaloPersonalStatus(value: unknown): ZaloPersonalStatus {
  if (!isZaloPersonalStatus(value)) throw new Error("Invalid Zalo response.");
  return value;
}

export function decodeZaloPersonalGroups(value: unknown): ZaloPersonalGroup[] {
  if (!Array.isArray(value) || value.length > ZALO_PERSONAL_GROUPS_LIMIT || !value.every(isZaloPersonalGroup))
    throw new Error("Invalid Zalo groups.");
  return value;
}
