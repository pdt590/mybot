import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot 没能启动",
  "startup.failedBody": "{message}\n\n你的本地数据没有被重置或覆盖。有关恢复步骤，请查看故障排除指南。",
  "startup.damagedDataBody":
    "这台电脑上的 MyBot 数据已损坏，MyBot 无法打开它。你的本地数据没有被重置或覆盖。\n\n请不要删除 MyBot 数据文件夹。再次尝试之前，请先复制一份。如果多次尝试后 MyBot 仍无法打开，它会显示恢复窗口。你可以在那里导出诊断信息，并将文件随报告一起发送。",
  "startup.archiveChangedTitle": "MyBot 文件已被更改",
  "startup.archiveChangedBody":
    "另一个程序更改了 MyBot 的文件 app.asar。MyBot 现在仍在运行，但退出后将无法再次打开。\n\n要修复 MyBot，请重新安装。你的本地数据会保留。",
  "startup.filesDamagedBody": "部分 MyBot 文件已损坏或缺失。\n\n要修复 MyBot，请重新安装。你的本地数据会保留。",
  "startup.newerDataUpdatingTitle": "正在更新 MyBot",
  "startup.newerDataUpdatingBody":
    "较新版本的 MyBot 保存了你的数据。MyBot 将安装最新版本，然后重新打开。\n\n你的本地数据未被重置或覆盖。",
  "startup.newerDataTitle": "请安装最新版 MyBot",
  "startup.newerDataBody":
    "较新版本的 MyBot 保存了你的数据，此版本（{version}）无法打开这些数据。请安装最新版本以打开你的数据。\n\n你的本地数据未被重置或覆盖。",
  "startup.newerDataQuit": "退出",
  "startup.newerDataLoopTitle": "最新版本的 MyBot 未能打开",
  "startup.newerDataLoopBody":
    "较新版本的 MyBot 保存了你的数据，此版本（{version}）无法打开这些数据。MyBot {loopVersion} 连续多次在打开前停止，因此不会再次安装它。\n\n请在有比 {loopVersion} 更新的版本时安装它。如需帮助，请打开指南。\n\n你的本地数据未被重置或覆盖。",
  "startup.missingDataTitle": "MyBot 找不到你的智能体和聊天",
  "startup.missingDataBody":
    "此电脑上有之前使用 MyBot 时留下的智能体文件夹，但 MyBot 数据文件缺失。如果继续，MyBot 启动后将没有智能体和聊天。智能体文件夹会保留。\n\n如果你有备份，请先退出 MyBot 并恢复 MyBot 数据文件夹。",
  "startup.missingDataStart": "空白启动",
  "startup.windowBlockedTitle": "MyBot 无法打开窗口",
  "startup.windowBlockedBody":
    "这台电脑上的安全软件可能停止了 MyBot 窗口。请安装最新版本的 MyBot，然后重新启动。如果 MyBot 仍然无法打开，请在安全软件中将 MyBot.exe 添加为受信任的应用程序。Windows 安全中心的智能应用控制没有此设置。\n\n你的本地数据未被重置或覆盖。",
  "startup.windowBlockedUpdatingBody":
    "这台电脑上的安全软件可能停止了 MyBot 窗口。MyBot 将安装最新版本，然后重新打开。\n\n你的本地数据未被重置或覆盖。",
  "startup.recoveryWindowTitle": "MyBot 恢复",
  "startup.recoveryTitle": "MyBot 未能打开",
  "startup.recoveryBody": {
    other: "MyBot {version} 在打开前已连续 {count} 次停止。你的本地数据没有被重置或覆盖。",
  },
  "startup.recoveryHint": "请重试，或安装上一个能打开的版本。如需帮助，请导出诊断信息，并将文件随报告一起发送。",
  "startup.recoveryHintLatest":
    "MyBot 未找到能打开你数据的早期版本。请重试，或安装最新版本。如需帮助，请导出诊断信息，并将文件随报告一起发送。",
  "startup.recoveryHintDamagedData":
    "这台电脑上的 MyBot 数据已损坏。其他版本的 MyBot 也无法打开它。请不要删除数据文件夹：打开它并复制一份。然后导出诊断信息，并将文件随报告一起发送。",
  "startup.recoveryRetry": "重试",
  "startup.recoveryExportDiagnostics": "导出诊断信息",
  "startup.recoveryOpenDataFolder": "打开数据文件夹",
  "startup.recoveryQuit": "退出",
  "startup.recoveryDiagnosticsSaved": "诊断文件已保存。",
  "startup.recoveryActionFailed": "MyBot 无法执行此操作。",
  "startup.databaseTitle": "正在准备你的数据",
  "startup.databaseBody": "完成后 MyBot 会自动打开。",
  "startup.databaseReading": "正在读取你的数据",
  "startup.databaseReadAmount": "{read}，共 {total}",
  "startup.databaseUpdating": "正在为此版本更新你的数据",
  "startup.databaseChecking": "正在检查你的数据是否损坏",
} as const satisfies PartialTranslation<typeof source>;
