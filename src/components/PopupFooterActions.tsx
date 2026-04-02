import { Button } from "@/components/ui/button";

interface FooterActionsProps {
  onResetSession: () => void;
}

export function PopupFooterActions({ onResetSession }: FooterActionsProps) {
  return (
    <div
      className="shrink-0 px-3 py-2.5 flex gap-1.5"
      style={{ borderTop: "0.5px solid rgba(255,255,255,0.07)" }}
    >
      <Button
        variant="outline"
        size="sm"
        onClick={onResetSession}
        className="flex-1 text-[11px] tracking-wide cursor-pointer"
        style={{
          background: "#2A2A38",
          border: "0.5px solid rgba(255,255,255,0.12)",
          color: "rgba(240,238,248,0.6)",
        }}
      >
        Reset session
      </Button>
      <Button
        size="sm"
        className="flex-1 text-[11px] tracking-wide cursor-pointer"
        style={{ background: "#7C6AF7", color: "white", border: "none" }}
      >
        Dashboard ↗
      </Button>
    </div>
  );
}