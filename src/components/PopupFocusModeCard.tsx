import { Switch } from "@/components/ui/switch";

interface FocusModeCardProps {
  focusOn: boolean;
  onToggle: (value: boolean) => void;
}

export function PopupFocusModeCard({ focusOn, onToggle }: FocusModeCardProps) {
  return (
    <div
      className="mx-3 px-3.5 py-3 rounded-xl flex items-center justify-between cursor-pointer transition-all"
      style={{
        background: focusOn ? "rgba(124,106,247,0.15)" : "#22222E",
        border: focusOn
          ? "0.5px solid rgba(124,106,247,0.35)"
          : "0.5px solid rgba(255,255,255,0.07)",
      }}
      onClick={() => onToggle(!focusOn)}
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 border border-zinc-700 rounded-lg flex items-center justify-center text-[15px]"
          style={{ background: "#2A2A38" }}
        >
          {focusOn ? "🎯" : "⏸"}
        </div>
        <div>
          <p className="text-sm font-semibold leading-none">Focus Mode</p>
          <p className="text-[10px] mt-1 leading-none" style={{ color: "rgba(240,238,248,0.45)" }}>
            {focusOn ? "tracking your activity" : "focus mode off"}
          </p>
        </div>
      </div>
      <Switch
        checked={focusOn}
        onCheckedChange={onToggle}
        className="data-[state=checked]:bg-[#7C6AF7]"
        style={{ pointerEvents: "none" }}
      />
    </div>
  );
}