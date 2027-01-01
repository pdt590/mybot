import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Cuidando disso…",
  "status.messaging.queued": "Aguardando o fim de uma solicitação anterior. A resposta chegará aqui.",
  "status.messaging.busy": "Há muitas solicitações em espera. Tente de novo mais tarde.",
  "status.messaging.requestRefused":
    "Uma mensagem de {name} não chegou ao agente porque havia muitas solicitações na fila. Envie de novo quando o agente estiver livre.",
  "status.messaging.failed": "O MyBot não conseguiu concluir esta solicitação. O anfitrião do MyBot tem os detalhes.",
  "status.messaging.stalled":
    "O agente não mostrou progresso por muito tempo, então o MyBot encerrou esta solicitação. Envie a mensagem de novo.",
  "status.messaging.noAnswer": "O MyBot terminou sem uma resposta escrita.",
  "status.messaging.answerNotPosted":
    "O agente terminou, mas o MyBot não conseguiu confirmar que a resposta foi publicada aqui. Se você não a vir, envie sua mensagem de novo.",
  "status.messaging.answerNotConfirmed":
    "O MyBot não conseguiu confirmar que esta resposta foi publicada, então a pessoa pode não tê-la recebido.",
  "status.messaging.noAgent": "Nenhum agente pode responder aqui ainda. Adicione o Slack Orchestrator no MyBot.",
  "status.messaging.delegated": "Um colega de equipe está cuidando disso. A resposta chega aqui.",
  "status.messaging.delegatedBehindOtherWork":
    "Um colega vai começar assim que terminar o trabalho atual. A resposta chegará aqui.",
  "status.messaging.delegatedTo": "O colega {agent} está trabalhando nisso. A resposta chegará aqui.",
  "status.messaging.delegatedToBusy":
    "O colega {agent} vai começar assim que terminar o trabalho atual. A resposta chegará aqui.",
  "status.messaging.stopped": "Parou.",
  "status.messaging.stop": "Parar",
  "status.messaging.approvalTitle": "O MyBot precisa de aprovação para continuar.",
  "status.messaging.approvalTitleTeammate": "O colega {agent} pede aprovação para continuar.",
  "status.messaging.approvalCommand": "Rodar um comando",
  "status.messaging.approvalFileChange": "Modificar arquivos",
  "status.messaging.approvalPermissions": "Pedir mais permissões",
  "status.messaging.approve": "Aprovar",
  "status.messaging.deny": "Recusar",
  "status.messaging.approvedBy": "{user} aprovou.",
  "status.messaging.deniedBy": "{user} recusou.",
  "status.messaging.answeredOnHost": "Respondido no anfitrião do MyBot.",
  "status.messaging.requestInactive": "Esta solicitação já não está ativa.",
  "status.messaging.onlyRequester": "Só {user} pode fazer isso. O anfitrião do MyBot também pode responder.",
  "status.messaging.hostOnly": "Só o anfitrião do MyBot pode responder a esta solicitação.",
  "status.messaging.approvalTooLong":
    "Esta solicitação é longa demais para aparecer aqui. Leia tudo no MyBot, no anfitrião do MyBot, para permitir.",
  "status.messaging.filesSkipped": "Alguns arquivos ficaram de fora: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Responde pelo Slack e consulta a equipe",
  "status.messaging.discordNoAgent":
    "Nenhum agente pode responder aqui ainda. Adicione o Orquestrador do Discord no MyBot.",
  "status.messaging.discordOrchestratorName": "Orquestrador do Discord",
  "status.messaging.discordOrchestratorTitle": "Responde no Discord e consulta a equipe",
  "status.messaging.integrationsSection": "Integrações",
  "status.messaging.signInReceived": "O MyBot recebeu a instalação do Slack. Pode fechar esta aba.",
  "status.messaging.signInUnknown": "O MyBot não iniciou esta instalação do Slack. Inicie-a de novo no MyBot.",
  "status.messaging.telegramNoAgent":
    "Nenhum agente pode responder aqui ainda. No MyBot, abra Loja > Apps > Telegram e clique em Adicionar agente.",
  "status.messaging.telegramLinked":
    "O MyBot está conectado a este chat. Mencione {bot} ou responda a uma mensagem do MyBot para falar com os agentes.",
  "status.messaging.telegramNotLinked":
    "O MyBot não está conectado a este chat. Para conectá-lo, abra o app MyBot, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Depois, selecione “Adicionar a um grupo” ou “Abrir um chat direto”.",
  "status.messaging.telegramLinkTaken":
    "Outra conta do MyBot está conectada a este chat. Para conectá-lo ao seu MyBot, primeiro desconecte-o na outra conta: Loja → Apps → Telegram → “Desconectar”.",
  "status.messaging.telegramLinkLimit":
    "Este servidor do MyBot tem o número máximo de chats do Telegram. Para conectar este chat, desconecte outro chat no MyBot: Loja → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Este link expirou ou já foi usado. No MyBot, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Depois, selecione de novo “Abrir um chat direto” ou “Adicionar a um grupo”.",
  "status.messaging.telegramLinkFailed":
    "O MyBot não conseguiu conectar este chat. Aguarde alguns minutos. Depois, no MyBot, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Em seguida, selecione de novo “Adicionar a um grupo” ou “Abrir um chat direto”.",
  "status.messaging.telegramLinkRefusedGroup":
    "O MyBot não conseguiu conectar este grupo. Causas possíveis: o link expirou, o servidor do MyBot tem o número máximo de chats ou outra conta do MyBot está conectada a este grupo. No MyBot, vá em Loja → Apps → Telegram. No computador, selecione primeiro “Conectar Telegram”, ou “Vincular um chat” se você já tem chats vinculados. Depois, selecione de novo “Adicionar a um grupo”.",
  "status.messaging.telegramOrchestratorName": "Orquestrador do Telegram",
  "status.messaging.telegramOrchestratorTitle": "Responde no Telegram e consulta a equipe",
  "status.messaging.whatsappGroupFailed": "Não consegui concluir sua solicitação.",
  "status.messaging.whatsappNoAgent":
    "Nenhum agente pode responder aqui ainda. No MyBot, abra Loja > Apps > WhatsApp e adicione o Orquestrador do WhatsApp.",
  "status.messaging.whatsappApprovalMenu": "Responda 1 para aprovar ou 2 para recusar.",
  "status.messaging.whatsappDenyMenu": "Responda 2 para recusar.",
  "status.messaging.whatsappStopMenu": "Responda “stop” para parar.",
  "status.messaging.whatsappQuotedMedia": "Anexo",
  "status.messaging.whatsappPairingCode":
    "Este número só responde a pessoas que o dono permitiu. Passe este código ao dono: {code}",
  "status.messaging.whatsappPairingApproved": "Agora você pode enviar solicitações para este número.",
  "status.messaging.whatsappOwnChat": "Mensagem para você mesmo",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *O MyBot está conectado*\n\nEscreva aqui para pedir aos seus agentes. O WhatsApp Orchestrator responde ou passa o trabalho para o agente certo.\n\nEnvie *stop* para parar um pedido.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *O MyBot está conectado*\n\nAs pessoas que você permitir no MyBot já podem escrever para este número. Uma pessoa nova recebe um código: aprove-o no MyBot, em Pedidos.\n\nEnvie *stop* para parar um pedido.",
  "status.messaging.whatsappOtherOpenBot":
    "Outro MyBot está conectado a este número do WhatsApp, então você pode receber duas respostas. Para corrigir, abra Dispositivos conectados no WhatsApp do seu celular e desconecte o MyBot que você não usa.",
  "status.messaging.whatsappPaused":
    "O MyBot parou de responder aqui por 10 minutos: chegaram mensagens demais em pouco tempo. Se outro MyBot estiver conectado a este número, abra Dispositivos conectados no WhatsApp do seu celular e desconecte o MyBot que você não usa.",
  "status.messaging.whatsappNotDelivered": "O WhatsApp não aceitou esta resposta, então a pessoa não a recebeu.",
  "status.messaging.whatsappPartlyDelivered":
    "O WhatsApp não aceitou toda esta resposta, então a pessoa recebeu só uma parte.",
  "status.messaging.whatsappOrchestratorName": "Orquestrador do WhatsApp",
  "status.messaging.whatsappOrchestratorTitle": "Responde no WhatsApp e consulta a equipe",
} as const satisfies PartialTranslation<typeof source>;
