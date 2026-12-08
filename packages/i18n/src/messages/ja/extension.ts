import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/extension";

export const messages = {
  "extension.signIn.unreachable":
    "このブラウザから MyBot が {host} に接続できません。拡張機能の「サイトへのアクセス」設定で {host} へのアクセスが許可されていること、ファイアウォール、VPN、会社のポリシーでブロックされていないことを確認してから、もう一度お試しください。",
  "extension.signIn.accessOff": "Chrome が MyBot をブロックしています",
  "extension.signIn.accessOffDetail": "{host} へのアクセスがオフです。",
  "extension.signIn.allow": "許可",
  "extension.signIn.cannotReach": "MyBot に接続できません",
  "extension.signIn.tipVpn": "VPN またはプロキシをオフにしてください。",
  "extension.signIn.tipIt": "IT 部門に {host} の許可を依頼してください。",
  "extension.signIn.tipFirewall": "ファイアウォールで Chrome を許可してください。",
  "extension.signIn.connected": "MyBot に接続しました",
  "extension.home.settings": "設定",
  "extension.browser.shareTabs": "ブラウザのタブを共有",
  "extension.browser.shareTabsDescription":
    "開いているタブのタイトルとクエリパラメーターを除いたアドレスをエージェントに表示し、タブを使う前に確認します。",
  "extension.signIn.withApp": "MyBot アプリに送信",
  "extension.signIn.appDescription": "コンピューターとスマートフォンの MyBot にサインインリクエストを送信します。",
  "extension.signIn.email": "メールアドレス",
  "extension.signIn.approveTitle": "デバイスで承認",
  "extension.signIn.approveBody": "いずれかのデバイスで MyBot を開き、この番号を選んでください。",
  "extension.signIn.number": "番号 {value}",
  "extension.signIn.deniedTitle": "リクエストが拒否されました",
  "extension.signIn.deniedBody": "MyBot アプリで拒否されました。サインインは行われませんでした。",
  "extension.signIn.blockedTitle": "番号が違います",
  "extension.signIn.blockedBody": "MyBot アプリで別の番号が選ばれました。サインインは行われませんでした。",
  "extension.signIn.expiredTitle": "リクエストの期限が切れました",
  "extension.signIn.expiredBody": "5 分以内に応答がありませんでした。サインインは行われませんでした。",
  "extension.signIn.rateLimited": "サインインリクエストが多すぎます。{minutes} 分後にもう一度お試しください。",
} as const satisfies PartialTranslation<typeof source>;
