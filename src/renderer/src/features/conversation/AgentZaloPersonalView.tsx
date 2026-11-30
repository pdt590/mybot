// MyBot: the own Zalo account of one agent, on the computer that runs it, as a page of the agent's
// settings panel, like the Telegram bot. The user scans a QR code with the Zalo app, then sees who can
// write, who waits for approval, and which groups the agent answers in.

import type { ZaloPersonalDesktopApi, ZaloPersonalGroup, ZaloPersonalStatus } from "@openbot/contracts/ipc";
import { Button, IconButton, Trash2 } from "@openbot/ui";
import { SettingsPanelContent, SettingsPanelHeader } from "@openbot/ui/components/SettingsPanel";
import { useText } from "@openbot/ui/text";
import { createEffect, createSignal, For, onCleanup, Show } from "solid-js";

/** While the page is open, it reads the state again this often: the QR code, requests, the connection. */
const REFRESH_MS = 2_000;

/** Read on each call: tests and stories replace `window.openbot`. */
export const zaloPersonalPort = (): ZaloPersonalDesktopApi => window.openbot.zaloPersonal;

interface AgentZaloPersonalViewProps {
  agentId: string;
  onBack: () => void;
  onClose: () => void;
  /** The account's name, or null without an account, for the settings row. */
  onStatusChange?: ((name: string | null) => void) | undefined;
  port?: ZaloPersonalDesktopApi | undefined;
}

export function AgentZaloPersonalView(props: AgentZaloPersonalViewProps) {
  const { t, errorMessage } = useText();
  const [status, setStatus] = createSignal<ZaloPersonalStatus | null>(null);
  const [groups, setGroups] = createSignal<ZaloPersonalGroup[] | null>(null);
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);
  const port = () => props.port ?? zaloPersonalPort();
  let timer: ReturnType<typeof setInterval> | undefined;

  function show(next: ZaloPersonalStatus): void {
    setStatus(next);
    props.onStatusChange?.(next.connection ? next.displayName : null);
  }

  async function load(): Promise<void> {
    try {
      show(await port().status({ agentId: props.agentId }));
    } catch (caught) {
      setError(errorMessage(caught, t("agentSettings.zalo.loadFailed")));
    }
  }

  function stopRefresh(): void {
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  }

  createEffect(
    () => props.agentId,
    (agentId) => {
      stopRefresh();
      setStatus(null);
      setGroups(null);
      setError(null);
      void load();
      timer = setInterval(() => void load(), REFRESH_MS);
      return () => {
        // A login that nobody watches ends with the page.
        void port()
          .cancelLogin({ agentId })
          .catch(() => undefined);
      };
    },
  );
  onCleanup(stopRefresh);

  async function run(action: () => Promise<unknown>): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      await action();
      await load();
    } catch (caught) {
      setError(errorMessage(caught, t("agentSettings.zalo.actionFailed")));
    } finally {
      setBusy(false);
    }
  }

  const startLogin = () =>
    run(async () => {
      show(await port().startLogin({ agentId: props.agentId }));
    });

  const loadGroups = () =>
    run(async () => {
      setGroups(await port().groups({ agentId: props.agentId }));
    });

  function stateText(account: ZaloPersonalStatus): string {
    const connection = account.connection;
    if (!connection) return t("agentSettings.zalo.notConnected");
    if (account.problem === "conflict") return t("agentSettings.zalo.stateConflict");
    switch (connection.state) {
      case "connected":
        return t("agentSettings.zalo.stateConnected");
      case "connecting":
        return t("agentSettings.zalo.stateConnecting");
      case "reconnecting":
      case "rate_limited":
        return t("agentSettings.zalo.stateReconnecting");
      case "invalid_token":
        return t("agentSettings.zalo.stateLoggedOut");
      case "paused":
        return t("agentSettings.zalo.statePaused");
      default:
        return t("agentSettings.zalo.stateError");
    }
  }

  const connected = () => status()?.connection ?? null;
  const healthy = () => connected()?.state === "connected" && status()?.problem === null;
  const login = () => status()?.login ?? null;
  const loginRunning = () => login()?.status === "waiting" || login()?.status === "scanned";
  const allowedIds = () => new Set(status()?.allowedSenders.map((sender) => sender.id) ?? []);

  const loginCard = () => (
    <div class="agent-telegram-card">
      <Show
        when={loginRunning()}
        fallback={
          <>
            <span class="agent-telegram-note">{t("agentSettings.zalo.steps")}</span>
            <Show when={login()?.status === "failed" && login()?.error}>
              {(message) => (
                <p class="agent-memory-error" role="alert">
                  {message()}
                </p>
              )}
            </Show>
            <div class="agent-telegram-actions">
              <Button type="button" loading={busy()} onClick={() => void startLogin()}>
                {t("agentSettings.zalo.login")}
              </Button>
            </div>
          </>
        }
      >
        <Show
          when={login()?.status === "scanned"}
          fallback={
            <Show when={login()?.qrImage} fallback={<p class="agent-memory-state">…</p>}>
              {(image) => (
                <div class="agent-zalo-qr">
                  <img src={`data:image/png;base64,${image()}`} alt={t("agentSettings.zalo.qrAlt")} />
                  <span class="agent-telegram-note">{t("agentSettings.zalo.scanHint")}</span>
                </div>
              )}
            </Show>
          }
        >
          <span class="agent-telegram-note">
            {t("agentSettings.zalo.scanned", { name: login()?.scannedName ?? "Zalo" })}
          </span>
        </Show>
        <div class="agent-telegram-actions">
          <Button
            type="button"
            variant="ghost"
            disabled={busy()}
            onClick={() => void run(() => port().cancelLogin({ agentId: props.agentId }))}
          >
            {t("common.cancel")}
          </Button>
        </div>
      </Show>
    </div>
  );

  return (
    <>
      <SettingsPanelHeader
        title={t("agentSettings.zalo.title")}
        onBack={props.onBack}
        backLabel={t("agentSettings.backToSettings")}
        onClose={props.onClose}
        closeLabel={t("agentSettings.closeDetails")}
      />
      <SettingsPanelContent>
        <div class="agent-settings-page agent-telegram-page">
          <Show when={error()}>
            {(message) => (
              <p class="agent-memory-error" role="alert">
                {message()}
              </p>
            )}
          </Show>

          <Show when={status()} fallback={<p class="agent-memory-state">…</p>}>
            {(account) => (
              <Show
                when={connected()}
                fallback={
                  <>
                    <span class="agent-telegram-note">{t("agentSettings.zalo.description")}</span>
                    {loginCard()}
                    <span class="agent-telegram-note">{t("agentSettings.zalo.riskNote")}</span>
                  </>
                }
              >
                {(connection) => (
                  <>
                    <div class="agent-settings-notifications">
                      <div>
                        <strong>{connection().workspaceName}</strong>
                        <span>{stateText(account())}</span>
                      </div>
                      <Show when={!healthy() && connection().state !== "invalid_token"}>
                        <Button
                          variant="outline"
                          type="button"
                          disabled={busy()}
                          onClick={() => void run(() => port().reconnect({ agentId: props.agentId }))}
                        >
                          {t("agentSettings.zalo.reconnect")}
                        </Button>
                      </Show>
                    </div>

                    <span class="agent-telegram-note">{t("agentSettings.zalo.ownChatHint")}</span>

                    <Show when={account().pendingRequests.length > 0}>
                      <div class="agent-telegram-card">
                        <strong>{t("agentSettings.zalo.requests")}</strong>
                        <ul class="agent-telegram-list">
                          <For each={account().pendingRequests}>
                            {(request) => (
                              <li class="agent-telegram-row">
                                <span class="agent-telegram-sender">
                                  <span>{request.name}</span>
                                  <Show when={request.preview}>
                                    <span class="agent-telegram-note">{request.preview}</span>
                                  </Show>
                                </span>
                                <span class="agent-telegram-row-actions">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    disabled={busy()}
                                    onClick={() =>
                                      void run(() =>
                                        port().answerRequest({
                                          agentId: props.agentId,
                                          senderId: request.senderId,
                                          approve: false,
                                        }),
                                      )
                                    }
                                  >
                                    {t("agentSettings.zalo.deny")}
                                  </Button>
                                  <Button
                                    size="sm"
                                    disabled={busy()}
                                    onClick={() =>
                                      void run(() =>
                                        port().answerRequest({
                                          agentId: props.agentId,
                                          senderId: request.senderId,
                                          approve: true,
                                        }),
                                      )
                                    }
                                  >
                                    {t("agentSettings.zalo.approve")}
                                  </Button>
                                </span>
                              </li>
                            )}
                          </For>
                        </ul>
                      </div>
                    </Show>

                    <div class="agent-telegram-card">
                      <strong>{t("agentSettings.zalo.allowed")}</strong>
                      <div class="agent-zalo-mode">
                        <For each={["approved", "everyone"] as const}>
                          {(mode) => (
                            <Button
                              size="sm"
                              type="button"
                              variant={account().whoCanWrite === mode ? "default" : "outline"}
                              aria-pressed={account().whoCanWrite === mode ? "true" : "false"}
                              disabled={busy()}
                              onClick={() =>
                                void run(() => port().setWhoCanWrite({ agentId: props.agentId, whoCanWrite: mode }))
                              }
                            >
                              {mode === "everyone"
                                ? t("agentSettings.zalo.modeEveryone")
                                : t("agentSettings.zalo.modeApproved")}
                            </Button>
                          )}
                        </For>
                      </div>
                      <span class="agent-telegram-note">
                        {account().whoCanWrite === "everyone"
                          ? t("agentSettings.zalo.modeEveryoneHint")
                          : t("agentSettings.zalo.modeApprovedHint")}
                      </span>
                      <Show
                        when={account().allowedSenders.length > 0}
                        fallback={<span class="agent-telegram-note">{t("agentSettings.zalo.allowedEmpty")}</span>}
                      >
                        <ul class="agent-telegram-list">
                          <For each={account().allowedSenders}>
                            {(sender) => (
                              <li class="agent-telegram-row">
                                <span class="agent-telegram-sender">
                                  <span>{sender.name}</span>
                                  <span class="agent-telegram-note">
                                    {sender.kind === "group"
                                      ? t("agentSettings.zalo.group")
                                      : t("agentSettings.zalo.contact")}
                                  </span>
                                </span>
                                <IconButton
                                  label={t("agentSettings.zalo.remove", { name: sender.name })}
                                  variant="destructive-ghost"
                                  disabled={busy()}
                                  onClick={() =>
                                    void run(() => port().removeSender({ agentId: props.agentId, senderId: sender.id }))
                                  }
                                >
                                  <Trash2 />
                                </IconButton>
                              </li>
                            )}
                          </For>
                        </ul>
                      </Show>
                    </div>

                    <Show
                      when={groups()}
                      fallback={
                        <div class="agent-settings-notifications">
                          <div>
                            <strong>{t("agentSettings.zalo.addGroup")}</strong>
                            <span>{t("agentSettings.zalo.groupHint")}</span>
                          </div>
                          <Button
                            variant="outline"
                            type="button"
                            disabled={busy() || !healthy()}
                            onClick={() => void loadGroups()}
                          >
                            {t("agentSettings.zalo.chooseGroup")}
                          </Button>
                        </div>
                      }
                    >
                      {(list) => (
                        <div class="agent-telegram-card">
                          <strong>{t("agentSettings.zalo.addGroup")}</strong>
                          <Show
                            when={list().some((group) => !allowedIds().has(group.id))}
                            fallback={<span class="agent-telegram-note">{t("agentSettings.zalo.groupsEmpty")}</span>}
                          >
                            <ul class="agent-telegram-list agent-zalo-groups">
                              <For each={list().filter((group) => !allowedIds().has(group.id))}>
                                {(group) => (
                                  <li class="agent-telegram-row">
                                    <span class="agent-telegram-sender">
                                      <span>{group.name}</span>
                                      <span class="agent-telegram-note">
                                        {t("agentSettings.zalo.members", { count: group.members })}
                                      </span>
                                    </span>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      disabled={busy()}
                                      onClick={() =>
                                        void run(() => port().addGroup({ agentId: props.agentId, groupId: group.id }))
                                      }
                                    >
                                      {t("agentSettings.zalo.add")}
                                    </Button>
                                  </li>
                                )}
                              </For>
                            </ul>
                          </Show>
                          <div class="agent-telegram-actions">
                            <Button type="button" variant="ghost" disabled={busy()} onClick={() => setGroups(null)}>
                              {t("common.cancel")}
                            </Button>
                          </div>
                        </div>
                      )}
                    </Show>

                    <Show
                      when={loginRunning() || login()?.status === "failed" || connection().state === "invalid_token"}
                      fallback={
                        <div class="agent-settings-notifications">
                          <div>
                            <strong>{t("agentSettings.zalo.loginAgain")}</strong>
                            <span>{t("agentSettings.zalo.loginAgainHint")}</span>
                          </div>
                          <Button variant="outline" type="button" disabled={busy()} onClick={() => void startLogin()}>
                            {t("agentSettings.zalo.login")}
                          </Button>
                        </div>
                      }
                    >
                      {loginCard()}
                    </Show>

                    <div class="agent-settings-notifications">
                      <div>
                        <strong>{t("agentSettings.zalo.disconnect")}</strong>
                        <span>{t("agentSettings.zalo.disconnectHint")}</span>
                      </div>
                      <Button
                        variant="destructive"
                        type="button"
                        disabled={busy()}
                        onClick={() => void run(() => port().disconnect({ agentId: props.agentId }))}
                      >
                        {t("agentSettings.zalo.disconnect")}
                      </Button>
                    </div>

                    <span class="agent-telegram-note">{t("agentSettings.zalo.riskNote")}</span>
                  </>
                )}
              </Show>
            )}
          </Show>
        </div>
      </SettingsPanelContent>
    </>
  );
}
