import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Não foi possível iniciar o MyBot",
  "startup.failedBody":
    "{message}\n\nSeus dados locais não foram redefinidos nem sobrescritos. Consulte o guia de solução de problemas para ver as etapas de recuperação.",
  "startup.damagedDataBody":
    "Os dados do MyBot neste computador estão danificados, e o MyBot não consegue abri-los. Seus dados locais não foram redefinidos nem substituídos.\n\nNão exclua a pasta de dados do MyBot. Faça uma cópia dela antes de tentar novamente. Se o MyBot não abrir após várias tentativas, ele mostra uma janela de recuperação. Lá você pode exportar o diagnóstico e enviar o arquivo com seu relato.",
  "startup.archiveChangedTitle": "Arquivos do MyBot foram alterados",
  "startup.archiveChangedBody":
    "Outro programa alterou o arquivo app.asar do MyBot. O MyBot funciona agora, mas não vai abrir depois que você fechá-lo.\n\nPara reparar, instale o MyBot novamente. Seus dados locais são mantidos.",
  "startup.filesDamagedBody":
    "Alguns arquivos do MyBot estão danificados ou faltando.\n\nPara reparar, instale o MyBot novamente. Seus dados locais são mantidos.",
  "startup.newerDataUpdatingTitle": "Atualizando o MyBot",
  "startup.newerDataUpdatingBody":
    "Uma versão mais recente do MyBot salvou seus dados. O MyBot instala a versão mais recente e depois abre de novo.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataTitle": "Instale o MyBot mais recente",
  "startup.newerDataBody":
    "Uma versão mais recente do MyBot salvou seus dados, e esta versão ({version}) não consegue abri-los. Instale a versão mais recente para abrir seus dados.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataQuit": "Sair",
  "startup.newerDataLoopTitle": "A versão mais recente do MyBot não abriu",
  "startup.newerDataLoopBody":
    "Uma versão mais recente do MyBot salvou seus dados, e esta versão ({version}) não consegue abri-los. O MyBot {loopVersion} parou antes de abrir várias vezes seguidas, então ele não será instalado de novo.\n\nInstale uma versão mais recente que a {loopVersion} quando houver uma disponível. Para obter ajuda, abra o guia.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.missingDataTitle": "O MyBot não encontra seus agentes e chats",
  "startup.missingDataBody":
    "Este computador tem pastas de agentes de um uso anterior do MyBot, mas o arquivo de dados do MyBot está ausente. Se você continuar, o MyBot será iniciado sem agentes e sem chats. As pastas dos agentes permanecem.\n\nSe você tiver um backup, saia do MyBot e restaure primeiro a pasta de dados do MyBot.",
  "startup.missingDataStart": "Iniciar vazio",
  "startup.windowBlockedTitle": "O MyBot não conseguiu abrir a janela",
  "startup.windowBlockedBody":
    "Um software de segurança neste computador provavelmente parou a janela do MyBot. Instale a versão mais recente do MyBot e abra-o de novo. Se o MyBot ainda não abrir, adicione o MyBot.exe como aplicativo confiável no seu software de segurança. O Controle Inteligente de Aplicativos da Segurança do Windows não tem uma configuração para isso.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.windowBlockedUpdatingBody":
    "Um software de segurança neste computador provavelmente parou a janela do MyBot. O MyBot instala a versão mais recente e depois abre de novo.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.recoveryWindowTitle": "Recuperação do MyBot",
  "startup.recoveryTitle": "O MyBot não abriu",
  "startup.recoveryBody": {
    one: "O MyBot {version} parou antes de abrir, {count} vez seguida. Seus dados locais não foram redefinidos nem substituídos.",
    other:
      "O MyBot {version} parou antes de abrir, {count} vezes seguidas. Seus dados locais não foram redefinidos nem substituídos.",
  },
  "startup.recoveryHint":
    "Tente novamente ou instale a última versão que abriu. Para obter ajuda, exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryHintLatest":
    "O MyBot não encontrou uma versão anterior que consiga abrir seus dados. Tente novamente ou instale a versão mais recente. Para obter ajuda, exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryHintDamagedData":
    "Os dados do MyBot neste computador estão danificados. Outra versão do MyBot também não consegue abri-los. Não exclua a pasta de dados: abra-a e faça uma cópia. Depois exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryRetry": "Tentar de novo",
  "startup.recoveryExportDiagnostics": "Exportar diagnóstico",
  "startup.recoveryOpenDataFolder": "Abrir pasta de dados",
  "startup.recoveryQuit": "Sair",
  "startup.recoveryDiagnosticsSaved": "O arquivo de diagnóstico foi salvo.",
  "startup.recoveryActionFailed": "O MyBot não conseguiu fazer esta ação.",
  "startup.databaseTitle": "Preparando seus dados",
  "startup.databaseBody": "O MyBot abre sozinho quando terminar.",
  "startup.databaseReading": "Lendo seus dados",
  "startup.databaseReadAmount": "{read} de {total}",
  "startup.databaseUpdating": "Atualizando seus dados para esta versão",
  "startup.databaseChecking": "Verificando se há danos nos seus dados",
} as const satisfies PartialTranslation<typeof source>;
