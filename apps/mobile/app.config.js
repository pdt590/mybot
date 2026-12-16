const { readFileSync } = require("node:fs");
const { join } = require("node:path");

// Android notifications come through Firebase Cloud Messaging, which needs the Firebase file of the
// app. The file is optional, so the app builds before the Firebase project exists, and such a build
// gets no notifications on Android. The file has public identifiers only; the account service has the
// key that sends.
const GOOGLE_SERVICES_FILE = "./google-services.json";

// MyBot: the file in the repository is for the upstream app ID, and the Android build fails when the file
// does not name the app. So the build uses the file only when it names this app ID.
/** @param {string | undefined} packageName */
function hasFirebaseApp(packageName) {
  try {
    const { client } = JSON.parse(readFileSync(join(__dirname, GOOGLE_SERVICES_FILE), "utf8"));
    return client.some((item) => item.client_info.android_client_info?.package_name === packageName);
  } catch {
    return false;
  }
}

/** @param {{ config: import('expo/config').ExpoConfig }} context */
module.exports = ({ config }) =>
  hasFirebaseApp(config.android?.package)
    ? { ...config, android: { ...config.android, googleServicesFile: GOOGLE_SERVICES_FILE } }
    : config;
