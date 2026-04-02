import type { ClassificationType } from "@/helpers/classifier";
import type { WeekBar } from "@/types/background";
import { getDayIndex } from "@/utils/time";

export function updateWeekBars(
  weekBars: WeekBar[],
  classificationType: ClassificationType,
  seconds: number
): WeekBar[] {
  const index = getDayIndex();
  const updated = [...weekBars];
  const minutes = Math.round(seconds / 60);

  updated[index] = {
    ...updated[index],
    focused: Math.min(updated[index].focused + minutes, 60),
    type: classificationType === "entertainment" ? "distracted" : "focused",
  };

  return updated;
}