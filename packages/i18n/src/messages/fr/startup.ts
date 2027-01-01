import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot n’a pas pu démarrer",
  "startup.failedBody":
    "{message}\n\nVos données locales n’ont pas été réinitialisées ni écrasées. Consultez le guide de dépannage pour savoir comment récupérer la situation.",
  "startup.damagedDataBody":
    "Les données d’MyBot sur cet ordinateur sont endommagées, et MyBot ne peut pas les ouvrir. Vos données locales n’ont pas été réinitialisées ni écrasées.\n\nNe supprimez pas le dossier des données d’MyBot. Faites-en une copie avant de réessayer. Si MyBot ne s’ouvre pas après plusieurs essais, il affiche une fenêtre de récupération. Vous pourrez y exporter le diagnostic et envoyer le fichier avec votre rapport.",
  "startup.archiveChangedTitle": "Des fichiers d’MyBot ont été modifiés",
  "startup.archiveChangedBody":
    "Un autre programme a modifié le fichier app.asar d’MyBot. MyBot fonctionne maintenant, mais il ne s’ouvrira plus après sa fermeture.\n\nPour le réparer, réinstallez MyBot. Vos données locales sont conservées.",
  "startup.filesDamagedBody":
    "Certains fichiers d’MyBot sont endommagés ou manquants.\n\nPour le réparer, réinstallez MyBot. Vos données locales sont conservées.",
  "startup.newerDataUpdatingTitle": "Mise à jour d’MyBot",
  "startup.newerDataUpdatingBody":
    "Une version plus récente d’MyBot a enregistré vos données. MyBot installe la dernière version, puis se rouvre.\n\nVos données locales n’ont pas été réinitialisées ni écrasées.",
  "startup.newerDataTitle": "Installez la dernière version d’MyBot",
  "startup.newerDataBody":
    "Une version plus récente d’MyBot a enregistré vos données, et cette version ({version}) ne peut pas les ouvrir. Installez la dernière version pour ouvrir vos données.\n\nVos données locales n’ont pas été réinitialisées ni écrasées.",
  "startup.newerDataQuit": "Quitter",
  "startup.newerDataLoopTitle": "La dernière version d’MyBot ne s’est pas ouverte",
  "startup.newerDataLoopBody":
    "Une version plus récente d’MyBot a enregistré vos données, et cette version ({version}) ne peut pas les ouvrir. MyBot {loopVersion} s’est arrêté avant de s’ouvrir plusieurs fois de suite : il n’est donc pas réinstallé.\n\nInstallez une version plus récente que {loopVersion} dès qu’elle est disponible. Pour obtenir de l’aide, ouvrez le guide.\n\nVos données locales n’ont pas été réinitialisées ni écrasées.",
  "startup.missingDataTitle": "MyBot ne trouve pas vos agents ni vos chats",
  "startup.missingDataBody":
    "Cet ordinateur contient des dossiers d’agents d’une utilisation précédente d’MyBot, mais le fichier de données d’MyBot est introuvable. Si vous continuez, MyBot démarre sans agents ni chats. Les dossiers des agents sont conservés.\n\nSi vous avez une sauvegarde, quittez MyBot et restaurez d’abord le dossier des données d’MyBot.",
  "startup.missingDataStart": "Démarrer à vide",
  "startup.windowBlockedTitle": "MyBot n’a pas pu ouvrir sa fenêtre",
  "startup.windowBlockedBody":
    "Un logiciel de sécurité de cet ordinateur a probablement arrêté la fenêtre d’MyBot. Installez la dernière version d’MyBot, puis redémarrez-le. Si MyBot ne s’ouvre toujours pas, ajoutez MyBot.exe comme application de confiance dans votre logiciel de sécurité. Le Contrôle intelligent des applications de Sécurité Windows n’a pas de réglage pour cela.\n\nVos données locales n’ont pas été réinitialisées ni écrasées.",
  "startup.windowBlockedUpdatingBody":
    "Un logiciel de sécurité de cet ordinateur a probablement arrêté la fenêtre d’MyBot. MyBot installe la dernière version, puis se rouvre.\n\nVos données locales n’ont pas été réinitialisées ni écrasées.",
  "startup.recoveryWindowTitle": "Récupération d’MyBot",
  "startup.recoveryTitle": "MyBot ne s’est pas ouvert",
  "startup.recoveryBody": {
    one: "MyBot {version} s’est arrêté avant de s’ouvrir, {count} fois de suite. Vos données locales n’ont pas été réinitialisées ni écrasées.",
    other:
      "MyBot {version} s’est arrêté avant de s’ouvrir, {count} fois de suite. Vos données locales n’ont pas été réinitialisées ni écrasées.",
  },
  "startup.recoveryHint":
    "Réessayez, ou installez la dernière version qui s’est ouverte. Pour obtenir de l’aide, exportez le diagnostic et envoyez le fichier avec votre rapport.",
  "startup.recoveryHintLatest":
    "MyBot n’a trouvé aucune version antérieure capable d’ouvrir vos données. Réessayez, ou installez la dernière version. Pour obtenir de l’aide, exportez le diagnostic et envoyez le fichier avec votre rapport.",
  "startup.recoveryHintDamagedData":
    "Les données d’MyBot sur cet ordinateur sont endommagées. Une autre version d’MyBot ne peut pas non plus les ouvrir. Ne supprimez pas le dossier des données : ouvrez-le et faites-en une copie. Exportez ensuite le diagnostic et envoyez le fichier avec votre rapport.",
  "startup.recoveryRetry": "Réessayer",
  "startup.recoveryExportDiagnostics": "Exporter le diagnostic",
  "startup.recoveryOpenDataFolder": "Ouvrir le dossier des données",
  "startup.recoveryQuit": "Quitter",
  "startup.recoveryDiagnosticsSaved": "Le fichier de diagnostic est enregistré.",
  "startup.recoveryActionFailed": "MyBot n’a pas pu effectuer cette action.",
  "startup.databaseTitle": "Préparation de vos données",
  "startup.databaseBody": "MyBot s’ouvrira tout seul à la fin.",
  "startup.databaseReading": "Lecture de vos données",
  "startup.databaseReadAmount": "{read} sur {total}",
  "startup.databaseUpdating": "Mise à jour de vos données pour cette version",
  "startup.databaseChecking": "Vérification de l’état de vos données",
} as const satisfies PartialTranslation<typeof source>;
