import browser from "webextension-polyfill";

// ── Types ──────────────────────────────────────────────────────────────────

export interface SiteSession {
  domain: string;
  seconds: number;
  productive: boolean;
}

export interface WeekBar {
  day: string;
  focused: number;   // minutes
  type: "focused" | "distracted";
}

export interface StorageData {
  focusOn: boolean;
  intent: string;
  sessions: Record<string, SiteSession>;   // domain → session data
  totalFocusedSec: number;
  totalLostSec: number;
  streak: number;
  lastActiveDate: string;
  weekBars: WeekBar[];
  alertDomain: string | null;             // domain currently triggering alert
  sessionStartedAt: number;              // timestamp ms
}

// ── Constants ──────────────────────────────────────────────────────────────

const DISTRACTED_SITES = [
  "youtube.com",
  "instagram.com",
  "twitter.com",
  "reddit.com",
  "tiktok.com",
  "facebook.com",
  "linkedin.com",
];

const PRODUCTIVE_SITES = [
  "notion.so",
  "github.com",
  "stackoverflow.com",
  "linear.app",
  "figma.com",
  "docs.google.com",
  "claude.ai",
  "chat.openai.com",
];

const DOOMSCROLL_THRESHOLD_SEC = 10 * 60; // 10 minutes
const TICK_INTERVAL_MS = 5000;            // tick every 5 seconds

const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];

// ── Helpers ────────────────────────────────────────────────────────────────

function extractDomain(url: string): string | null {
  try {
    const { hostname } = new URL(url);
    return hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

function isProductive(domain: string): boolean {
  return PRODUCTIVE_SITES.some((s) => domain.includes(s));
}

function isDistracted(domain: string): boolean {
  return DISTRACTED_SITES.some((s) => domain.includes(s));
}

function todayString(): string {
  return new Date().toDateString();
}

function getDayIndex(): number {
  return new Date().getDay(); // 0 = Sun
}

async function getStorage(): Promise<StorageData> {
  const defaults: StorageData = {
    focusOn: true,
    intent: "Work session",
    sessions: {},
    totalFocusedSec: 0,
    totalLostSec: 0,
    streak: 0,
    lastActiveDate: "",
    weekBars: WEEK_DAYS.map((day) => ({ day, focused: 0, type: "focused" })),
    alertDomain: null,
    sessionStartedAt: Date.now(),
  };

  const result = await browser.storage.local.get(defaults);
  return result as unknown as StorageData;
}

async function setStorage(data: Partial<StorageData>): Promise<void> {
  await browser.storage.local.set(data);
}

// ── Streak ─────────────────────────────────────────────────────────────────

async function updateStreak(data: StorageData): Promise<Partial<StorageData>> {
  const today = todayString();
  if (data.lastActiveDate === today) return {};

  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const newStreak =
    data.lastActiveDate === yesterday ? data.streak + 1 : 1;

  return { streak: newStreak, lastActiveDate: today };
}

// ── Week bars ──────────────────────────────────────────────────────────────

function updateWeekBars(
  weekBars: WeekBar[],
  domain: string,
  seconds: number
): WeekBar[] {
  const idx = getDayIndex();
  const updated = [...weekBars];
  const minutes = Math.round(seconds / 60);

  updated[idx] = {
    ...updated[idx],
    focused: Math.min(updated[idx].focused + minutes, 60), // cap at 60min display
    type: isDistracted(domain) ? "distracted" : "focused",
  };

  return updated;
}

// ── Active tab tracker ─────────────────────────────────────────────────────

let activeTabId: number | null = null;
let activeTabUrl: string | null = null;
let lastTickTime: number = Date.now();

async function getActiveTabUrl(): Promise<string | null> {
  try {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    return tab?.url ?? null;
  } catch {
    return null;
  }
}

async function tick(): Promise<void> {
  const data = await getStorage();
  if (!data.focusOn) return;

  const url = await getActiveTabUrl();
  if (!url) return;

  const domain = extractDomain(url);
  if (!domain) return;

  const now = Date.now();
  const elapsedSec = Math.round((now - lastTickTime) / 1000);
  lastTickTime = now;

  // Update session for this domain
  const existing = data.sessions[domain] ?? {
    domain,
    seconds: 0,
    productive: isProductive(domain),
  };

  const updatedSeconds = existing.seconds + elapsedSec;
  const productive = isProductive(domain) || !isDistracted(domain);

  const updatedSessions: Record<string, SiteSession> = {
    ...data.sessions,
    [domain]: { domain, seconds: updatedSeconds, productive },
  };

  // Update totals
  const totalFocusedSec = productive
    ? data.totalFocusedSec + elapsedSec
    : data.totalFocusedSec;
  const totalLostSec = !productive
    ? data.totalLostSec + elapsedSec
    : data.totalLostSec;

  // Doomscroll alert
  const alertDomain =
    !productive && updatedSeconds >= DOOMSCROLL_THRESHOLD_SEC ? domain : null;

  // Week bars
  const weekBars = updateWeekBars(data.weekBars, domain, elapsedSec);

  // Streak
  const streakUpdate = await updateStreak(data);

  await setStorage({
    sessions: updatedSessions,
    totalFocusedSec,
    totalLostSec,
    weekBars,
    alertDomain,
    ...streakUpdate,
  });
}

// ── Tab event listeners ────────────────────────────────────────────────────

browser.tabs.onActivated.addListener(async ({ tabId }) => {
  activeTabId = tabId;
  lastTickTime = Date.now();

  try {
    const tab = await browser.tabs.get(tabId);
    activeTabUrl = tab.url ?? null;
  } catch {
    activeTabUrl = null;
  }
});

browser.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.url) {
    activeTabUrl = changeInfo.url;
    lastTickTime = Date.now();
  }
});

// ── Alarm tick ────────────────────────────────────────────────────────────

browser.alarms.create("foco-tick", {
  periodInMinutes: TICK_INTERVAL_MS / 60000,
});

browser.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "foco-tick") {
    await tick();
  }
});

// ── Install / startup ──────────────────────────────────────────────────────

browser.runtime.onInstalled.addListener(async (details) => {
  console.log("Foco installed:", details);

  await setStorage({
    focusOn: true,
    intent: "Work session",
    sessions: {},
    totalFocusedSec: 0,
    totalLostSec: 0,
    streak: 0,
    lastActiveDate: todayString(),
    weekBars: WEEK_DAYS.map((day) => ({ day, focused: 0, type: "focused" })),
    alertDomain: null,
    sessionStartedAt: Date.now(),
  });
});

console.log("Foco background running.");