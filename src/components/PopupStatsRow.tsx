interface StatsRowProps {
  totalFocused: string;
  totalLost: string;
  streak: number;
}

export function PopupStatsRow({ totalFocused, totalLost, streak }: StatsRowProps) {
  return (
    <div className="mx-3 grid grid-cols-3 gap-1.5">
      {[
        { val: totalFocused, lbl: "focused", green: true },
        { val: totalLost, lbl: "lost", red: true },
        { val: `🔥 ${streak}`, lbl: "day streak" },
      ].map(({ val, lbl, green, red }) => (
        <div
          key={lbl}
          className="rounded-xl px-2.5 py-2"
          style={{
            background: green ? "rgba(74,222,128,0.12)" : red ? "rgba(248,113,113,0.12)" : "#22222E",
            border: green
              ? "0.5px solid rgba(74,222,128,0.2)"
              : red
                ? "0.5px solid rgba(248,113,113,0.2)"
                : "0.5px solid rgba(255,255,255,0.07)",
          }}
        >
          <p className="text-[15px] font-semibold" style={{ color: green ? "#4ADE80" : red ? "#F87171" : "#FBBF24" }}>
            {val}
          </p>
          <p className="text-[9px] mt-0.5" style={{ color: "rgba(240,238,248,0.45)" }}>
            {lbl}
          </p>
        </div>
      ))}
    </div>
  );
}