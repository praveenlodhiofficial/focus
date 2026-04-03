import browser from "webextension-polyfill";

import { WEEK_DAYS } from "@/constants/background-config";
import type { StorageData } from "@/types/background";

export function createDefaultStorage(): StorageData {
  return {
    focusOn: true,
    intent: "Work session",
    sessions: {},
    siteIcons: {},
    totalFocusedSec: 0,
    totalLostSec: 0,
    currentLostSec: 0,
    lastLostNotificationBucket: 0,
    streak: 0,
    lastActiveDate: "",
    weekBars: WEEK_DAYS.map((day) => ({ day, focused: 0, type: "focused" })),
    alertDomain: null,
    sessionStartedAt: Date.now(),
  };
}

export async function getStorage(): Promise<StorageData> {
  const defaults = createDefaultStorage();
  const result = await browser.storage.local.get(defaults);
  return result as unknown as StorageData;
}

export async function setStorage(data: Partial<StorageData>): Promise<void> {
  await browser.storage.local.set(data);
}