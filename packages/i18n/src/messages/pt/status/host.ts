import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "O MyBot não consegue ler a sessão salva. O chaveiro original pode estar bloqueado ou ausente. Restaure o acesso a ele e reinicie o servidor antes de entrar novamente ou redefinir o Cofre.",
  "status.host.registered": "Este MyBot foi cadastrado para acesso via WebRTC.",
  "status.host.keyRotated": "Chave do servidor alterada. Os dispositivos pareados continuam pareados.",
  "status.host.identityUpdated": "A identidade do servidor foi atualizada.",
  "status.host.starting": "Iniciando o anfitrião WebRTC…",
  "status.host.ready": "Este MyBot está preparado para conexões WebRTC.",
  "status.host.readyEmailSubject": "Seu servidor MyBot está pronto",
  "status.host.readyEmailTitle": "Seu servidor está pronto",
  "status.host.readyEmailInstructions":
    "Entre no MyBot com este endereço de e-mail. Depois, selecione {name} na lista de servidores.",
  "status.host.readyEmailOpen": "Acessar o MyBot",
  "status.host.readyEmailHelp": "Precisa de ajuda? Responda a este e-mail.",
  "status.host.readyEmailFooter": "Você recebeu este e-mail porque solicitou um servidor personalizado.",
  "status.host.computerLinkEmailSubject": "Configure o MyBot no seu computador",
  "status.host.computerLinkEmailIntro": "Abra este e-mail no computador. Seu celular está esperando por ele.",
  "status.host.computerLinkEmailStepInstall": "Baixe e instale o MyBot.",
  "status.host.computerLinkEmailStepSignIn": "Entre com este endereço de e-mail.",
  "status.host.computerLinkEmailStepPhone": "Volte ao celular. Ele se conecta sozinho.",
  "status.host.computerLinkEmailDownload": "Baixar o MyBot",
  "status.host.computerLinkEmailFooter": "Você recebeu este e-mail porque o pediu no app MyBot do seu celular.",
  "status.host.signalLost":
    "Outros dispositivos não conseguem acessar este MyBot agora. Ele está se conectando novamente.",
  "status.host.stopping": "Deixando este MyBot privado…",
  "status.host.private": "Este MyBot está privado.",
  "status.host.removed": "Este MyBot foi removido da sua conta. Publique-o novamente para compartilhá-lo.",
} as const satisfies PartialTranslation<typeof source>;
