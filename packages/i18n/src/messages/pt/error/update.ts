import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "As atualizações estão disponíveis nas versões instaladas do desktop.",
  "error.update.notReady": "Não há atualização pronta para instalar.",
  "error.update.restartFailed": "O MyBot não pôde reiniciar para instalar a atualização.",
  "error.update.downloadStalled": "O download da atualização parou de responder. Tente de novo.",
  "error.update.downloadStopped":
    "O download da atualização parou. Verifique a conexão com a internet e tente novamente.",
  "error.update.downloadNotChecked":
    "O MyBot baixou a atualização, mas não conseguiu terminar de verificá-la. Tente novamente.",
  "error.update.installFailed":
    "Não foi possível instalar a atualização. Feche o MyBot, abra-o de novo e tente outra vez.",
  "error.update.notInstalled": "A última reinicialização não instalou a atualização. Reinicie para tentar outra vez.",
  "error.update.notInstalledAgain":
    "A atualização não foi instalada outra vez. Baixe o MyBot em openbot.run/download e instale-o manualmente.",
  "error.update.needsAdministrator":
    "O MyBot não conseguiu instalar a atualização sozinho, porque o macOS pede uma senha de administrador para substituir o MyBot. Clique em Reiniciar neste computador e depois digite a senha.",
  "error.update.downloadFailed": "Não foi possível baixar a atualização. Tente de novo.",
  "error.update.signatureNotConfirmed": "O MyBot não conseguiu verificar a atualização. Tente novamente.",
  "error.update.macSignatureRejected": "O macOS não conseguiu verificar a assinatura da atualização.",
  "error.update.checkFailed": "Não foi possível verificar se há atualizações. Tente de novo.",
  "error.update.checkStalled": "A verificação de atualizações parou de responder. Tente de novo.",
  "error.update.checkOffline":
    "Não foi possível acessar o serviço de atualização. Verifique sua conexão com a internet e tente de novo.",
  "error.update.checkUnavailable":
    "O serviço de atualização não respondeu. O MyBot tenta de novo sozinho em alguns minutos.",
  "error.update.checkUnavailableLater":
    "O serviço de atualização não respondeu. O MyBot tenta de novo sozinho em cerca de uma hora.",
  "error.update.checkNoRelease":
    "Nenhuma atualização publicada foi encontrada para esta plataforma. O MyBot tenta de novo sozinho em alguns minutos.",
  "error.update.checkNoReleaseLater":
    "Nenhuma atualização publicada foi encontrada para esta plataforma. O MyBot tenta de novo sozinho em cerca de uma hora.",
  "error.update.managedByNix": "O Nix instala as atualizações desta cópia do MyBot. Atualize-a com o Nix.",
  "error.update.managedByHost":
    "As atualizações neste Mac são instaladas pelo anfitrião. A atualização fica pronta até a manutenção do anfitrião ser executada.",
  "error.update.siblingSession":
    "Outra sessão do MyBot ainda está em execução a partir deste aplicativo. Primeiro, encerre o MyBot em todas as outras contas de usuário do macOS e depois instale a atualização de novo.",
  "error.update.siblingSessionSameAccount":
    "Outro processo do MyBot ainda está rodando nesta conta de usuário. Feche-o e instale a atualização de novo.",
  "error.update.siblingCheckFailed":
    "Não foi possível verificar as outras sessões do MyBot. Tente de novo antes de instalar.",
  "error.update.readOnlyLocation":
    "O MyBot não consegue instalar atualizações deste local. Encerre o MyBot. No Finder, arraste o MyBot para a pasta Aplicativos (se ele já estiver lá, arraste-o para fora e de volta). Depois, abra o MyBot e instale a atualização novamente.",
  "error.update.appImageMissing":
    "O MyBot não pode instalar a atualização porque o arquivo AppImage dele foi movido, renomeado ou substituído. Feche o MyBot e abra o arquivo AppImage novamente.",
  "error.update.appImageReadOnly":
    "O MyBot não pode instalar atualizações na pasta do arquivo AppImage dele. Feche o MyBot, mova o arquivo AppImage para uma pasta dentro da sua pasta pessoal, abra-o e instale a atualização novamente.",
  "error.update.remoteDisabled": "Neste computador, as atualizações dos administradores do servidor estão desligadas.",
  "error.update.restartStarted": "O MyBot já está reiniciando para aplicar a atualização.",
  "error.update.alreadyRestarting": "O MyBot já está reiniciando.",
} as const satisfies PartialTranslation<typeof source>;
