import { isBelowMinimumVersion } from "@openbot/contracts/app-minimum-version";
import { useMobileSession } from "@/features/auth/context/mobile-session-context";
import { BlockingOverlay, BlockingSheet } from "@/shared/components/states/blocking-sheet";
import { currentAppVersion, useMinimumAppVersion, useMobileFeaturesRefresh } from "@/shared/lib/mobile-features";
import { useText } from "@/shared/lib/text";
import { CircleArrowUp } from "@/shared/ui/icons";

export function UpdateRequiredOverlay() {
  const { session } = useMobileSession();
  const apiUrl = session?.apiUrl ?? null;
  const minimum = useMinimumAppVersion(apiUrl ?? "");
  const current = currentAppVersion();

  useMobileFeaturesRefresh(apiUrl, { onAppActive: true });

  if (!apiUrl || !current || !minimum || !isBelowMinimumVersion(current, minimum)) return null;
  return (
    <BlockingOverlay>
      <UpdateRequiredSheet version={current} minimum={minimum} />
    </BlockingOverlay>
  );
}

function UpdateRequiredSheet({ version, minimum }: { version: string; minimum: string }) {
  const { t } = useText();
  // MyBot: no update button. It opened the upstream app in the stores.
  return (
    <BlockingSheet
      icon={CircleArrowUp}
      title={t("mobile.app.update.requiredTitle")}
      message={t("mobile.app.update.requiredBody", { version, minimum })}
      backdrop="canvas"
    />
  );
}
