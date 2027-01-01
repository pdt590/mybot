import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "MyBot no pudo iniciarse",
  "startup.failedBody":
    "{message}\n\nTus datos locales no se han restablecido ni sobrescrito. Consulta la guía de solución de problemas para recuperarlos.",
  "startup.damagedDataBody":
    "Los datos de MyBot en este ordenador están dañados y MyBot no puede abrirlos. Tus datos locales no se restablecieron ni se sobrescribieron.\n\nNo elimines la carpeta de datos de MyBot. Haz una copia antes de volver a intentarlo. Si MyBot no se abre después de varios intentos, muestra una ventana de recuperación. Allí puedes exportar el diagnóstico y enviar el archivo con tu informe.",
  "startup.archiveChangedTitle": "Se cambiaron archivos de MyBot",
  "startup.archiveChangedBody":
    "Otro programa cambió el archivo app.asar de MyBot. MyBot funciona ahora, pero no se abrirá después de cerrarlo.\n\nPara repararlo, vuelve a instalar MyBot. Tus datos locales se conservan.",
  "startup.filesDamagedBody":
    "Algunos archivos de MyBot están dañados o faltan.\n\nPara repararlo, vuelve a instalar MyBot. Tus datos locales se conservan.",
  "startup.newerDataUpdatingTitle": "Actualizando MyBot",
  "startup.newerDataUpdatingBody":
    "Una versión más reciente de MyBot guardó tus datos. MyBot instala la última versión y luego se abre de nuevo.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataTitle": "Instala la última versión de MyBot",
  "startup.newerDataBody":
    "Una versión más reciente de MyBot guardó tus datos y esta versión ({version}) no puede abrirlos. Instala la última versión para abrir tus datos.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataQuit": "Salir",
  "startup.newerDataLoopTitle": "La última versión de MyBot no se abrió",
  "startup.newerDataLoopBody":
    "Una versión más reciente de MyBot guardó tus datos y esta versión ({version}) no puede abrirlos. MyBot {loopVersion} se detuvo antes de abrirse varias veces seguidas, así que no se vuelve a instalar.\n\nInstala una versión más reciente que {loopVersion} cuando esté disponible. Para obtener ayuda, abre la guía.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.missingDataTitle": "MyBot no encuentra tus agentes ni tus chats",
  "startup.missingDataBody":
    "Este ordenador tiene carpetas de agentes de un uso anterior de MyBot, pero falta el archivo de datos de MyBot. Si continúas, MyBot se iniciará sin agentes ni chats. Las carpetas de los agentes se conservan.\n\nSi tienes una copia de seguridad, sal de MyBot y restaura primero la carpeta de datos de MyBot.",
  "startup.missingDataStart": "Iniciar vacío",
  "startup.windowBlockedTitle": "MyBot no pudo abrir su ventana",
  "startup.windowBlockedBody":
    "Es probable que el software de seguridad de este ordenador haya detenido la ventana de MyBot. Instala la última versión de MyBot y vuelve a iniciarlo. Si MyBot sigue sin abrirse, añade MyBot.exe como aplicación de confianza en tu software de seguridad. El Control inteligente de aplicaciones de Seguridad de Windows no tiene un ajuste para esto.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.windowBlockedUpdatingBody":
    "Es probable que el software de seguridad de este ordenador haya detenido la ventana de MyBot. MyBot instala la última versión y luego se abre de nuevo.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.recoveryWindowTitle": "Recuperación de MyBot",
  "startup.recoveryTitle": "MyBot no se abrió",
  "startup.recoveryBody": {
    one: "MyBot {version} se detuvo antes de abrirse, {count} vez seguida. Tus datos locales no se restablecieron ni se sobrescribieron.",
    other:
      "MyBot {version} se detuvo antes de abrirse, {count} veces seguidas. Tus datos locales no se restablecieron ni se sobrescribieron.",
  },
  "startup.recoveryHint":
    "Vuelve a intentarlo o instala la última versión que se abrió. Para obtener ayuda, exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryHintLatest":
    "MyBot no encontró una versión anterior que pueda abrir tus datos. Vuelve a intentarlo o instala la última versión. Para obtener ayuda, exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryHintDamagedData":
    "Los datos de MyBot en este ordenador están dañados. Otra versión de MyBot tampoco puede abrirlos. No elimines la carpeta de datos: ábrela y haz una copia. Después exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryRetry": "Reintentar",
  "startup.recoveryExportDiagnostics": "Exportar diagnóstico",
  "startup.recoveryOpenDataFolder": "Abrir carpeta de datos",
  "startup.recoveryQuit": "Salir",
  "startup.recoveryDiagnosticsSaved": "El archivo de diagnóstico se guardó.",
  "startup.recoveryActionFailed": "MyBot no pudo realizar esta acción.",
  "startup.databaseTitle": "Preparando tus datos",
  "startup.databaseBody": "MyBot se abrirá solo cuando termine.",
  "startup.databaseReading": "Leyendo tus datos",
  "startup.databaseReadAmount": "{read} de {total}",
  "startup.databaseUpdating": "Actualizando tus datos para esta versión",
  "startup.databaseChecking": "Comprobando si tus datos están dañados",
} as const satisfies PartialTranslation<typeof source>;
