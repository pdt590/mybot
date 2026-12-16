module.exports = () => ({
  type: "watch-widget",
  name: "OpenBotWatchComplication",
  displayName: "MyBot",
  bundleIdentifier: ".watchkitapp.widgets",
  deploymentTarget: "10.0",
  entitlements: {
    "com.apple.security.application-groups": ["group.app.mybot.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)app.mybot.mobile.watch"],
    "aps-environment": "development",
  },
  colors: {
    $accent: "#007CF7",
    $widgetBackground: "#000000",
  },
});
