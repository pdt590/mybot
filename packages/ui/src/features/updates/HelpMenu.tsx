import type { CreditMediaModel } from "@openbot/contracts/credit-media";
import { DropdownMenu, Gift, MotionTooltip } from "@openbot/ui";
import { createSignal, For, Show } from "solid-js";
import { useText } from "../../text";
import { RailIcon } from "../window/RailIcon";

export interface HelpMenuNews {
  headline: string;
  date: string;
}

export interface HelpMenuProps {
  news: readonly HelpMenuNews[];
  triggerClass?: string;
  onOpen?: () => void;
  onOpenWhatsNew: () => void;
  /** Unused: MyBot hides the external links of the menu. */
  onOpenChangelog?: () => void;
  onOpenGuides?: () => void;
  onOpenDiscord?: () => void;
  onReportProblem?: () => void;
  onSendFeedback?: () => void;
  onOpenCreditsExplainer?: () => void;
  onOpenCreditPrices?: () => void;
  creditModels?: readonly CreditMediaModel[] | undefined;
}

function releaseDate(value: string): Date {
  const [year = 0, month = 1, day = 1] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function HelpMenu(props: HelpMenuProps) {
  const { t, format } = useText();
  const [open, setOpen] = createSignal(false);
  // MyBot: no credits explainer, because MyBot sells no credits.
  return (
    <DropdownMenu.Root
      placement="right-end"
      gutter={10}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) props.onOpen?.();
      }}
    >
      <MotionTooltip content={t("app.help.label")} suppressed={open()}>
        <DropdownMenu.Trigger class={props.triggerClass} aria-label={t("app.help.label")}>
          <RailIcon name="help" />
        </DropdownMenu.Trigger>
      </MotionTooltip>
      <DropdownMenu.Portal>
        <DropdownMenu.Content class="agent-context-menu help-menu" aria-label={t("app.help.label")}>
          <Show when={props.news.length > 0}>
            <div class="ui-menu-label" aria-hidden="true">
              {t("app.help.whatsNew")}
            </div>
            <For each={props.news}>
              {(item) => (
                <DropdownMenu.Item class="help-menu-news" onSelect={() => props.onOpenWhatsNew()}>
                  <span class="help-menu-news-headline" title={item.headline}>
                    {item.headline}
                  </span>
                  <span class="ui-menu-trailing">
                    {format.date(releaseDate(item.date), { month: "short", day: "numeric" })}
                  </span>
                </DropdownMenu.Item>
              )}
            </For>
          </Show>
          {/* MyBot: the changelog, guides, Discord, problem report and feedback links are hidden. */}
          <DropdownMenu.Item onSelect={() => props.onOpenWhatsNew()}>
            <Gift class="agent-context-icon size-4" aria-hidden="true" />
            <span>{t("app.help.whatsNew")}</span>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
