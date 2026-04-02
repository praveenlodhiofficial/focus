export interface SiteSession {
  domain: string;
  seconds: number;
  productive: boolean;
}

export interface WeekBar {
  day: string;
  focused: number;
  type: "focused" | "distracted";
}

export interface StorageData {
  focusOn: boolean;
  intent: string;
  sessions: Record<string, SiteSession>;
  siteIcons: Record<string, string>;
  totalFocusedSec: number;
  totalLostSec: number;
  streak: number;
  lastActiveDate: string;
  weekBars: WeekBar[];
  alertDomain: string | null;
  sessionStartedAt: number;
}