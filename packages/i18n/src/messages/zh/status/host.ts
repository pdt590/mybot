import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "已为此 MyBot 注册 WebRTC 访问。",
  "status.host.keyRotated": "服务器密钥已更换。已配对的设备仍保持配对。",
  "status.host.identityUpdated": "服务器标识已更新。",
  "status.host.starting": "WebRTC 主机启动中…",
  "status.host.ready": "此 MyBot 已可接受 WebRTC 连接。",
  "status.host.readyEmailSubject": "你的 MyBot 服务器已就绪",
  "status.host.readyEmailTitle": "你的服务器已就绪",
  "status.host.readyEmailInstructions": "使用此邮箱地址登录 MyBot，然后在服务器列表中选择“{name}”。",
  "status.host.readyEmailOpen": "前往 MyBot",
  "status.host.readyEmailHelp": "需要帮助？请回复这封邮件。",
  "status.host.readyEmailFooter": "你收到这封邮件是因为你订购了自定义服务器。",
  "status.host.signalLost": "其他设备目前无法连接到本 MyBot。正在重新连接。",
  "status.host.stopping": "正在把此 MyBot 设为私有…",
  "status.host.private": "此 MyBot 是私有的。",
  "status.host.removed": "本 MyBot 已从你的账户中移除。如需共享，请重新发布。",
} as const satisfies PartialTranslation<typeof source>;
