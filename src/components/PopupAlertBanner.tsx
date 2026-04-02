interface AlertBannerProps {
  alertDomain: string;
  onClose: () => void;
}

export function PopupAlertBanner({ alertDomain, onClose }: AlertBannerProps) {
  return (
    <div
      className="mx-3 px-3 py-2 rounded-xl flex items-center gap-2"
      style={{
        background: "rgba(251,191,36,0.08)",
        border: "0.5px solid rgba(251,191,36,0.25)",
      }}
    >
      <span className="text-[13px]">⚠</span>
      <p className="text-[10px] leading-relaxed" style={{ color: "#FBBF24" }}>
        You've been on {alertDomain} for 10+ min. Time to refocus?
      </p>
      <button
        className="ml-auto text-[10px] opacity-50 hover:opacity-100 transition-opacity"
        style={{ color: "#FBBF24", background: "none", border: "none", cursor: "pointer" }}
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
}