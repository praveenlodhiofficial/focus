import { Badge } from "@/components/ui/badge";

import { INTENT_OPTIONS } from "@/constants/popup";

interface IntentChipsProps {
  intent: string;
  onSelect: (value: string) => void;
}

export function PopupIntentChips({ intent, onSelect }: IntentChipsProps) {
  return (
    <div
      className="mx-3 px-3 py-2.5 rounded-xl"
      style={{
        background: "#22222E",
        border: "0.5px solid rgba(255,255,255,0.07)",
      }}
    >
      <p className="text-[10px] uppercase tracking-widest mb-1.5" style={{ color: "rgba(240,238,248,0.45)" }}>
        Intent
      </p>
      <div className="flex flex-wrap gap-1.5">
        {INTENT_OPTIONS.map((opt) => (
          <Badge
            key={opt}
            variant="outline"
            onClick={() => onSelect(opt)}
            className="text-[10px] px-2.5 py-0.5 rounded-full cursor-pointer transition-all"
            style={
              intent === opt
                ? {
                    background: "rgba(124,106,247,0.15)",
                    color: "#7C6AF7",
                    border: "0.5px solid rgba(124,106,247,0.5)",
                  }
                : {
                    background: "transparent",
                    color: "rgba(240,238,248,0.45)",
                    border: "0.5px solid rgba(255,255,255,0.12)",
                  }
            }
          >
            {opt}
          </Badge>
        ))}
      </div>
    </div>
  );
}