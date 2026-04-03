import browser from "webextension-polyfill";

import {
  DOOMSCROLL_THRESHOLD_SEC,
  LOST_TIME_NOTIFICATION_INTERVAL_SEC,
} from "@/constants/background-config";
import { smartClassifier } from "@/helpers/classifier";
import { extractDomain } from "@/helpers/domain";
import type { SiteSession } from "@/types/background";

import { updateStreak } from "./features/streak";
import { updateWeekBars } from "./features/weekBars";
import { getStorage, setStorage } from "./storage";

export function createTracker() {
  let lastTickTime = Date.now();

  async function getActiveTabInfo(): Promise<{
    url: string | null;
    title: string | null;
    favIconUrl: string | null;
  }> {
    try {
      const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
      return {
        url: tab?.url ?? null,
        title: tab?.title ?? null,
        favIconUrl: tab?.favIconUrl ?? null,
      };
    } catch {
      return { url: null, title: null, favIconUrl: null };
    }
  }

  async function showLostTimeNotification(domain: string, lostSec: number): Promise<void> {
    try {
      const minutesLost = Math.max(1, Math.floor(lostSec / 60));
      const notificationId = `foco-lost-time-${Date.now()}`;
      await browser.notifications.create(notificationId, {
        type: "basic",
        title: "Time to refocus",
        message: `You have spent ${minutesLost} minute${minutesLost === 1 ? "" : "s"} on ${domain}.`,
        contextMessage: "Foco reminder",
        iconUrl: browser.runtime.getURL("icon/128.png"),
      });
    } catch {
      // Notifications are best-effort.
    }
  }

  async function tick(): Promise<void> {
    const data = await getStorage();
    if (!data.focusOn) {
      await setStorage({ currentLostSec: 0, alertDomain: null });
      return;
    }

    const { url, title, favIconUrl } = await getActiveTabInfo();
    if (!url) {
      return;
    }

    const domain = extractDomain(url);
    if (!domain) {
      return;
    }

    const now = Date.now();
    const elapsedSec = Math.round((now - lastTickTime) / 1000);
    lastTickTime = now;

    const classification = smartClassifier(url, title ?? "");
    const productive = classification.type !== "entertainment";

    const existing = data.sessions[domain] ?? {
      domain,
      seconds: 0,
      productive,
      classificationType: classification.type,
      classificationConfidence: classification.confidence,
      classificationTags: classification.tags,
    };

    const updatedSeconds = existing.seconds + elapsedSec;

    const updatedSessions: Record<string, SiteSession> = {
      ...data.sessions,
      [domain]: {
        domain,
        seconds: updatedSeconds,
        productive,
        classificationType: classification.type,
        classificationConfidence: classification.confidence,
        classificationTags: classification.tags,
      },
    };

    const updatedSiteIcons: Record<string, string> = {
      ...data.siteIcons,
      ...(favIconUrl ? { [domain]: favIconUrl } : {}),
    };

    const totalFocusedSec = productive
      ? data.totalFocusedSec + elapsedSec
      : data.totalFocusedSec;
    const totalLostSec = !productive ? data.totalLostSec + elapsedSec : data.totalLostSec;
    const currentLostSec = !productive ? data.currentLostSec + elapsedSec : 0;
    const currentLostBucket = Math.floor(totalLostSec / LOST_TIME_NOTIFICATION_INTERVAL_SEC);

    const alertDomain =
      !productive && updatedSeconds >= DOOMSCROLL_THRESHOLD_SEC ? domain : null;

    const shouldNotifyLostTime =
      !productive &&
      currentLostBucket > data.lastLostNotificationBucket &&
      totalLostSec >= LOST_TIME_NOTIFICATION_INTERVAL_SEC;

    const weekBars = updateWeekBars(data.weekBars, classification.type, elapsedSec);
    const streakUpdate = await updateStreak(data);

    if (shouldNotifyLostTime) {
      await showLostTimeNotification(domain, totalLostSec);
    }

    await setStorage({
      sessions: updatedSessions,
      siteIcons: updatedSiteIcons,
      totalFocusedSec,
      totalLostSec,
      currentLostSec,
      lastLostNotificationBucket: shouldNotifyLostTime ? currentLostBucket : data.lastLostNotificationBucket,
      weekBars,
      alertDomain,
      ...streakUpdate,
    });
  }

  function handleTabActivated(): void {
    lastTickTime = Date.now();
  }

  function handleTabUpdated(
    _tabId: number,
    changeInfo: browser.Tabs.OnUpdatedChangeInfoType,
    tab: browser.Tabs.Tab
  ): void {
    if (tab.active && changeInfo.url) {
      lastTickTime = Date.now();
    }
  }

  return {
    tick,
    handleTabActivated,
    handleTabUpdated,
  };
}
