import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Computer Use ドライバーが起動しませんでした。{reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "Computer Use ドライバーは応答する前に停止しました。",
  "status.computerUse.driverNoAnswer": "Computer Use ドライバーが応答しませんでした。{reason}",
  "status.computerUse.driverStopped": "Computer Use ドライバーが停止しました。",
  "status.computerUse.unsupported": "Computer Use は macOS、Windows、Linux で使用できます。",
  "status.computerUse.driverMissing": "この MyBot ビルドには Computer Use ドライバーが含まれていません。",
  "status.computerUse.restartServer":
    "両方の権限がオンでも、macOS がクリックと入力をブロックしています。この Mac の MyBot でこのサーバーを右クリックし、「サーバーを再起動」を選択してください。また起きた場合は、「アクセシビリティ」（macOS 27 では「システムとアプリの保護の上書き」）から MyBot を削除してもう一度追加し、サーバーを再起動してください。",
  "status.computerUse.restartApp":
    "両方の権限がオンでも、macOS がクリックと入力をブロックしています。この Mac の MyBot で「設定」>「Computer Use」を開き、「MyBot を再起動」を選択してください。また起きた場合は、「アクセシビリティ」（macOS 27 では「システムとアプリの保護の上書き」）から MyBot を削除してもう一度追加し、MyBot を再起動してください。",
  "status.computerUse.inputRefused":
    "このデスクトップでは、MyBot は他のアプリで入力やクリックができません。Web サイトでの作業は、エージェントに MyBot ブラウザーを使うよう頼んでください。",
  "status.computerUse.progressActing": "このコンピューターのアプリを操作しています…",
  "status.computerUse.progressDeciding": "アプリでの次の操作を決めています…",
} as const satisfies PartialTranslation<typeof source>;
