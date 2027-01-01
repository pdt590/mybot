import type { AppTranslate } from "@openbot/i18n";
import { dialog } from "electron";

export class MissingDataQuit extends Error {}

export function takeMissingDataTest(environment: NodeJS.ProcessEnv, isPackaged: boolean): boolean {
  const value = environment.OPENBOT_E2E_ASK_MISSING_DATA;
  delete environment.OPENBOT_E2E_ASK_MISSING_DATA;
  return !isPackaged && value === "1";
}

export async function askToStartWithoutData(translate: AppTranslate): Promise<void> {
  // MyBot: no guide button, which opened the upstream repository.
  const { response } = await dialog.showMessageBox({
    type: "warning",
    message: translate("startup.missingDataTitle"),
    detail: translate("startup.missingDataBody"),
    buttons: [translate("startup.missingDataStart"), translate("startup.newerDataQuit")],
    defaultId: 1,
    cancelId: 1,
    noLink: true,
  });
  if (response !== 0) throw new MissingDataQuit("The user quit because the data file is missing.");
}
