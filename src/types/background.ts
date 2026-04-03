export type SessionClassificationType = "work" | "study" | "entertainment";

export interface SiteSession {
  domain: string;
  seconds: number;
  productive: boolean;
  classificationType?: SessionClassificationType;
  classificationConfidence?: number;
  classificationTags?: string[];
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
  currentLostSec: number;
  lastLostNotificationBucket: number;
  streak: number;
  lastActiveDate: string;
  weekBars: WeekBar[];
  alertDomain: string | null;
  sessionStartedAt: number;
}