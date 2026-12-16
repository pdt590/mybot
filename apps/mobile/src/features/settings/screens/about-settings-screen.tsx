import Constants from "expo-constants";
import * as Updates from "expo-updates";
import { Typography } from "heroui-native";
import { View } from "react-native";
import { AppLogo } from "@/features/auth/components/app-logo";
import { SettingsContent } from "@/features/settings/components/settings-content";
import { nativeBuildVersion } from "@/shared/lib/native-application";
import { useText } from "@/shared/lib/text";

const PRODUCT_NAME = "MyBot"; // MyBot: brand name.

export function AboutSettingsScreen() {
  const { t } = useText();
  const version = Constants.expoConfig?.version ?? t("mobile.settings.about.development");
  const build = nativeBuildVersion();
  const update = Updates.isEmbeddedLaunch ? null : Updates.updateId?.slice(0, 8);
  const versionLabel = [build ? `${version} (${build})` : version, ...(update ? [update] : [])].join(" · ");
  return (
    <SettingsContent>
      {/* MyBot: no website or privacy policy links. They go to openbot.run. */}
      <View className="items-center gap-4 px-4 pb-6 pt-8">
        <AppLogo size={56} interactive />
        <View className="items-center gap-1">
          <Typography.Heading type="h4" align="center">
            {PRODUCT_NAME}
          </Typography.Heading>
          <Typography.Paragraph type="body-xs" align="center" className="text-grouped-secondary" selectable>
            {versionLabel}
          </Typography.Paragraph>
        </View>
      </View>
    </SettingsContent>
  );
}
