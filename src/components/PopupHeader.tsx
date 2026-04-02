import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  focusOn: boolean;
}

export function PopupHeader({ focusOn }: HeaderProps) {
  return (
    <div
      className="shrink-0 flex items-center justify-between px-4 py-3"
      style={{
        background: "#22222E",
        borderBottom: "0.5px solid rgba(255,255,255,0.07)",
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-6.5 h-6.5 rounded-lg flex items-center justify-center"
          style={{ background: "#7C6AF7" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="2.5" fill="white" />
            <circle
              cx="7"
              cy="7"
              r="5.5"
              stroke="white"
              strokeWidth="1.2"
              strokeDasharray="2.5 2"
            />
          </svg>
        </div>
        <span className="text-base font-extrabold tracking-widest uppercase">Foco</span>
      </div>

      <Badge
        variant="outline"
        className="text-[10px] px-2.5 py-0.5 gap-1.5 rounded-full"
        style={
          focusOn
            ? {
                background: "rgba(74,222,128,0.12)",
                color: "#4ADE80",
                border: "0.5px solid rgba(74,222,128,0.25)",
              }
            : {
                background: "rgba(255,255,255,0.05)",
                color: "rgba(240,238,248,0.45)",
                border: "0.5px solid rgba(255,255,255,0.07)",
              }
        }
      >
        <span
          className="w-1.25 h-1.25 rounded-full"
          style={{
            background: "currentColor",
            animation: focusOn ? "pulse 1.6s ease-in-out infinite" : "none",
          }}
        />
        {focusOn ? "focusing" : "paused"}
      </Badge>
    </div>
  );
}