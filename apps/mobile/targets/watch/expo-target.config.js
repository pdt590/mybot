module.exports = () => ({
  type: "watch",
  name: "OpenBotWatch",
  displayName: "MyBot",
  bundleIdentifier: ".watchkitapp",
  deploymentTarget: "10.0",
  icon: "../../assets/icons/app-icon.png",
  frameworks: ["WatchConnectivity", "WidgetKit", "AVFoundation"],
  entitlements: {
    "com.apple.security.application-groups": ["group.app.mybot.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)app.mybot.mobile.watch"],
  },
  colors: {
    $accent: "#FFFFFF",
  },
});
