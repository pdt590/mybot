import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/link";

export const messages = {
  "mobile.link.connectFailed": "MyBot se nemohl připojit. Zkuste to znovu.",
  "mobile.link.invite.signInTitle": "Přihlaste se pro připojení k tomuto serveru",
  "mobile.link.invite.signInDescription":
    "Naskenujte QR kód v MyBotu na svém počítači. Poté si budete moci pozvánku zkontrolovat.",
  "mobile.link.invite.cancel": "Zrušit pozvánku",
  "mobile.link.pairing.title": "Připojit tento telefon",
  "mobile.link.pairing.alreadySignedIn": "Už jste přihlášeni. Před připojením jiného účtu se odhlaste v Nastavení.",
  "mobile.link.pairing.description":
    "Pokračujte jen tehdy, pokud jste si tento odkaz Mobile Connect vyžádali na svém počítači.",
  "mobile.link.pairing.accountService":
    "Tento odkaz se připojuje ke službě účtů na adrese {origin}, nikoli ke službě účtů MyBot.",
  "mobile.link.pairing.connect": "Připojit",
  "mobile.link.plugin.title": "Otevřít stránku pluginu",
  "mobile.link.plugin.description": "Zobrazit tento plugin na webu MyBot.",
  "mobile.link.plugin.openFailed": "Nepodařilo se otevřít stránku pluginu.",
  "mobile.link.plugin.view": "Zobrazit plugin",
  "mobile.link.unavailable.title": "Odkaz není dostupný",
  "mobile.link.unavailable.description":
    "Tento odkaz je neplatný, už není dostupný nebo není v mobilní aplikaci podporován.",
  "mobile.link.unavailable.home": "Přejít na úvod",
  "mobile.link.template.signInTitle": "Přihlaste se pro přidání tohoto agenta",
  "mobile.link.template.signInDescription":
    "Naskenujte QR kód v MyBotu na svém počítači. Poté si budete moci agenta před přidáním prohlédnout.",
  "mobile.link.template.loading": "Načítání agenta…",
  "mobile.link.template.creator": "Autor: {name}",
  "mobile.link.template.section.instructions": "Pokyny",
  "mobile.link.template.section.skills": "Dovednosti",
  "mobile.link.template.section.noSkills": "Žádné dovednosti.",
  "mobile.link.template.section.routines": "Rutiny",
  "mobile.link.template.section.noRoutines": "Žádné rutiny.",
  "mobile.link.template.skill.local": "Místní dovednost (jen SKILL.md)",
  "mobile.link.template.skill.marketplace": "Dovednost z Marketplace, verze {version}",
  "mobile.link.template.server.title": "Přidat na server",
  "mobile.link.template.server.footer": "Zobrazují se pouze servery, na kterých jste vlastník nebo správce.",
  "mobile.link.template.server.updateRequired": "Pro přidávání sdílených agentů aktualizujte MyBot na tomto serveru.",
  "mobile.link.template.server.none": "Pro přidání sdíleného agenta musíte být vlastníkem nebo správcem serveru.",
  "mobile.link.template.install.action": "Přidat agenta",
  "mobile.link.template.install.pending": "Přidávání…",
  "mobile.link.template.install.failed": "Agenta se nepodařilo přidat.",
  "mobile.link.template.notFound.title": "Agent nenalezen",
  "mobile.link.template.notFound.description": "Tento sdílený agent neexistuje nebo jej jeho autor stáhl z publikace.",
  "mobile.link.template.error.title": "Agenta se nepodařilo načíst",
  "mobile.link.template.error.loadFailed": "Sdíleného agenta se nepodařilo přečíst. Zkuste to znovu.",
  "mobile.link.template.error.unsupported":
    "Tento server nemůže přidávat sdílené agenty. Aktualizujte MyBot na počítači, kde server běží.",
} as const satisfies PartialTranslation<typeof source>;
