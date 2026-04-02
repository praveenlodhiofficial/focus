import type { WeekBar } from "@/types/background";

interface WeekBarsChartProps {
  weekBars: WeekBar[];
}

export function PopupWeekBarsChart({ weekBars }: WeekBarsChartProps) {
  return (
    <div className="mx-3 mt-5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] uppercase tracking-widest" style={{ color: "rgba(240,238,248,0.45)" }}>
          This week
        </span>
        <span className="text-[9px]" style={{ color: "rgba(240,238,248,0.45)" }}>
          focused vs lost
        </span>
      </div>
      <div className="flex items-end gap-1 h-10">
        {weekBars.map(({ day, focused, type }, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
            <div
              className="w-full rounded-t-[3px]"
              style={{
                height: `${Math.max(focused, 0)}px`,
                background: type === "focused" ? "#7C6AF7" : "#F87171",
                opacity: type === "focused" ? 0.85 : 0.7,
                minHeight: 3,
              }}
            />
            <span className="text-[8px]" style={{ color: "rgba(240,238,248,0.45)" }}>
              {day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}