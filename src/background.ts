import browser from "webextension-polyfill";

import { TICK_INTERVAL_MS } from "@/constants/background-config";
import { todayString } from "@/utils/time";

import { createDefaultStorage, setStorage } from "@/lib/background/storage";
import { createTracker } from "@/lib/background/tracker";

const tracker = createTracker();

browser.alarms.create("foco-tick", {
  periodInMinutes: TICK_INTERVAL_MS / 60000,
});

browser.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "foco-tick") {
    await tracker.tick();
  }
});

browser.tabs.onActivated.addListener(() => {
  tracker.handleTabActivated();
});

browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  tracker.handleTabUpdated(tabId, changeInfo, tab);
});

browser.runtime.onInstalled.addListener(async (details) => {
  console.log("Foco installed:", details);

  await setStorage({
    ...createDefaultStorage(),
    lastActiveDate: todayString(),
  });
});

console.log("Foco background running.");