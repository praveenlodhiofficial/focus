import type { StorageData } from "@/types/background";
import { todayString } from "@/utils/time";

export async function updateStreak(
  data: StorageData
): Promise<Partial<StorageData>> {
  const today = todayString();
  if (data.lastActiveDate === today) {
    return {};
  }

  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const streak = data.lastActiveDate === yesterday ? data.streak + 1 : 1;

  return { streak, lastActiveDate: today };
}