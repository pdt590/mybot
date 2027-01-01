import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot を起動できませんでした",
  "startup.failedBody":
    "{message}\n\nお使いのデータは初期化も上書きもされていません。復旧の手順はトラブルシューティングガイドをご覧ください。",
  "startup.damagedDataBody":
    "このコンピューターの MyBot のデータが破損しているため、MyBot はデータを開けません。お使いのデータは初期化も上書きもされていません。\n\nMyBot のデータフォルダーは削除しないでください。もう一度試す前に、フォルダーのコピーを作成してください。何度か試しても MyBot が開かない場合は、復旧ウィンドウが表示されます。そこで診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.archiveChangedTitle": "MyBot のファイルが変更されました",
  "startup.archiveChangedBody":
    "別のプログラムが MyBot のファイル app.asar を変更しました。MyBot は今は動作していますが、終了すると次は起動しません。\n\n修復するには、MyBot をもう一度インストールしてください。ローカルのデータはそのまま残ります。",
  "startup.filesDamagedBody":
    "MyBot の一部のファイルが破損しているか、見つかりません。\n\n修復するには、MyBot をもう一度インストールしてください。ローカルのデータはそのまま残ります。",
  "startup.newerDataUpdatingTitle": "MyBot を更新しています",
  "startup.newerDataUpdatingBody":
    "新しいバージョンの MyBot がデータを保存しました。MyBot は最新バージョンをインストールしてから、もう一度開きます。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.newerDataTitle": "最新の MyBot をインストールしてください",
  "startup.newerDataBody":
    "新しいバージョンの MyBot がデータを保存したため、このバージョン ({version}) では開けません。データを開くには最新バージョンをインストールしてください。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.newerDataQuit": "終了",
  "startup.newerDataLoopTitle": "最新の MyBot が開きませんでした",
  "startup.newerDataLoopBody":
    "新しいバージョンの MyBot がデータを保存したため、このバージョン ({version}) では開けません。MyBot {loopVersion} は開く前に何度も続けて停止したため、再インストールしません。\n\n{loopVersion} より新しいバージョンが公開されたら、それをインストールしてください。サポートが必要な場合は、ガイドを開いてください。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.missingDataTitle": "エージェントとチャットが見つかりません",
  "startup.missingDataBody":
    "このコンピュータには以前使用した MyBot のエージェントフォルダがありますが、MyBot のデータファイルがありません。続行すると、MyBot はエージェントもチャットもない状態で起動します。エージェントフォルダは残ります。\n\nバックアップがある場合は、MyBot を終了し、先に MyBot のデータフォルダを復元してください。",
  "startup.missingDataStart": "空の状態で開始",
  "startup.windowBlockedTitle": "MyBot のウィンドウを開けませんでした",
  "startup.windowBlockedBody":
    "このコンピューターのセキュリティソフトが MyBot のウィンドウを停止した可能性があります。最新バージョンの MyBot をインストールしてから、もう一度起動してください。それでも開かない場合は、セキュリティソフトで MyBot.exe を信頼するアプリケーションに追加してください。Windows セキュリティのスマート アプリ コントロールには、この設定はありません。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.windowBlockedUpdatingBody":
    "このコンピューターのセキュリティソフトが MyBot のウィンドウを停止した可能性があります。MyBot は最新バージョンをインストールしてから、もう一度開きます。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.recoveryWindowTitle": "MyBot の復旧",
  "startup.recoveryTitle": "MyBot を開けませんでした",
  "startup.recoveryBody": {
    other:
      "MyBot {version} は開く前に {count} 回続けて停止しました。ローカルデータはリセットも上書きもされていません。",
  },
  "startup.recoveryHint":
    "もう一度試すか、最後に開けたバージョンをインストールしてください。サポートが必要な場合は、診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.recoveryHintLatest":
    "データを開ける以前のバージョンが見つかりませんでした。もう一度試すか、最新バージョンをインストールしてください。サポートが必要な場合は、診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.recoveryHintDamagedData":
    "このコンピューターの MyBot のデータが破損しています。別のバージョンの MyBot でも開けません。データフォルダーは削除せず、開いてコピーを作成してください。その後、診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.recoveryRetry": "再試行",
  "startup.recoveryExportDiagnostics": "診断情報を書き出す",
  "startup.recoveryOpenDataFolder": "データフォルダを開く",
  "startup.recoveryQuit": "終了",
  "startup.recoveryDiagnosticsSaved": "診断ファイルを保存しました。",
  "startup.recoveryActionFailed": "MyBot はこの操作を実行できませんでした。",
  "startup.databaseTitle": "データを準備しています",
  "startup.databaseBody": "完了すると MyBot が自動的に開きます。",
  "startup.databaseReading": "データを読み込んでいます",
  "startup.databaseReadAmount": "{total} 中 {read}",
  "startup.databaseUpdating": "このバージョンに合わせてデータを更新しています",
  "startup.databaseChecking": "データに破損がないか確認しています",
} as const satisfies PartialTranslation<typeof source>;
