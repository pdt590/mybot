import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "MyBot mahalliy xosti",
  "window.localClientTitle": "MyBot mahalliy mijozi",
  "window.computerUsePermissionTitle": "Kompyuter boshqaruvini yoqish",
  "window.rendererStoppedTitle": "MyBot ishlashdan toʻxtadi",
  "window.rendererStoppedBody":
    "Oyna bir necha marta toʻxtab qoldi. Chatlaringiz saqlangan, agentlaringiz ishlashda davom etmoqda.",
  "window.rendererStoppedReload": "Qayta yuklash",
} as const satisfies PartialTranslation<typeof source>;
