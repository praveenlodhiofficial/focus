import { useEffect, useState } from "react";
import browser from "webextension-polyfill";

import { formatPct, formatSeconds } from "@/utils/popup-utils";
import type { SiteSession, StorageData, WeekBar } from "@/types/background";
import type { PopupDisplaySite } from "@/types/popup";

export function usePopupData() {
  const [focusOn, setFocusOnState] = useState(true);
  const [intent, setIntentState] = useState("Work session");
  const [sites, setSites] = useState<PopupDisplaySite[]>([]);
  const [siteIcons, setSiteIcons] = useState<Record<string, string>>({});
  const [showAlert, setShowAlert] = useState(false);
  const [alertDomain, setAlertDomain] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [totalFocused, setTotalFocused] = useState("0m");
  const [totalLost, setTotalLost] = useState("0m");
  const [weekBars, setWeekBars] = useState<WeekBar[]>([]);

  useEffect(() => {
    async function loadData() {
      const data = (await browser.storage.local.get()) as unknown as StorageData;
      applyData(data);
    }

    loadData();

    const listener = () => {
      browser.storage.local.get().then((raw) => {
        applyData(raw as unknown as StorageData);
      });
    };

    browser.storage.onChanged.addListener(listener);
    return () => browser.storage.onChanged.removeListener(listener);
  }, []);

  function applyData(data: StorageData) {
    if (data.focusOn !== undefined) setFocusOnState(data.focusOn);
    if (data.intent) setIntentState(data.intent);
    if (data.streak !== undefined) setStreak(data.streak);
    if (data.totalFocusedSec !== undefined) setTotalFocused(formatSeconds(data.totalFocusedSec));
    if (data.totalLostSec !== undefined) setTotalLost(formatSeconds(data.totalLostSec));
    if (data.weekBars) setWeekBars(data.weekBars);
    if (data.siteIcons) setSiteIcons(data.siteIcons);

    if (data.alertDomain) {
      setAlertDomain(data.alertDomain);
      setShowAlert(true);
    }

    if (data.sessions) {
      const sessionList = Object.values(data.sessions) as SiteSession[];
      const totalSec = sessionList.reduce((acc, s) => acc + s.seconds, 0);

      const display: PopupDisplaySite[] = sessionList
        .sort((a, b) => b.seconds - a.seconds)
        .slice(0, 6)
        .map((s) => ({
          name: s.domain,
          time: formatSeconds(s.seconds),
          pct: formatPct(s.seconds, totalSec),
          productive: s.productive,
        }));

      setSites(display);
    }
  }

  async function setFocusOn(val: boolean) {
    setFocusOnState(val);
    await browser.storage.local.set({ focusOn: val, currentLostSec: 0 });
  }

  async function setIntent(val: string) {
    setIntentState(val);
    await browser.storage.local.set({ intent: val });
  }

  async function resetSession() {
    setShowAlert(false);
    setSites([]);
    setTotalFocused("0m");
    setTotalLost("0m");
    await browser.storage.local.set({
      sessions: {},
      totalFocusedSec: 0,
      totalLostSec: 0,
      currentLostSec: 0,
      lastLostNotificationBucket: 0,
      alertDomain: null,
      sessionStartedAt: Date.now(),
    });
  }

  function closeAlert() {
    setShowAlert(false);
  }

  return {
    focusOn,
    intent,
    sites,
    siteIcons,
    showAlert,
    alertDomain,
    streak,
    totalFocused,
    totalLost,
    weekBars,
    setFocusOn,
    setIntent,
    resetSession,
    closeAlert,
  };
}