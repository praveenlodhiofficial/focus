import { PopupAlertBanner } from "@/components/PopupAlertBanner";
import { PopupFocusModeCard } from "@/components/PopupFocusModeCard";
import { PopupFooterActions } from "@/components/PopupFooterActions";
import { PopupHeader } from "@/components/PopupHeader";
import { PopupIntentChips } from "@/components/PopupIntentChips";
import { PopupSessionSites } from "@/components/PopupSessionSites";
import { PopupStatsRow } from "@/components/PopupStatsRow";
import { PopupWeekBarsChart } from "@/components/PopupWeekBarsChart";
import { usePopupData } from "@/hooks/usePopupData";

export default function Popup() {
  const {
    focusOn,
    intent,
    sites,
    siteIcons,
    showAlert,
    alertDomain,
    streak,
    totalFocused,
    totalLost,
    weekBars,
    setFocusOn,
    setIntent,
    resetSession,
    closeAlert,
  } = usePopupData();

  return (
    <div
      className="h-full flex flex-col overflow-hidden"
      style={{
        background: "#1A1A22",
        border: "0.5px solid rgba(255,255,255,0.12)",
        fontFamily: "'Syne', sans-serif",
        color: "#F0EEF8",
      }}
    >
      <PopupHeader focusOn={focusOn} />

      <section className="flex-1 custom-scrollbar overflow-y-auto min-h-0 py-3 flex flex-col gap-3">
        <PopupFocusModeCard focusOn={focusOn} onToggle={setFocusOn} />
        {/* <PopupIntentChips intent={intent} onSelect={setIntent} /> */}
        <PopupStatsRow totalFocused={totalFocused} totalLost={totalLost} streak={streak} />
        <PopupWeekBarsChart weekBars={weekBars} />
        {showAlert && alertDomain && (
          <PopupAlertBanner alertDomain={alertDomain} onClose={closeAlert} />
        )}
        <PopupSessionSites sites={sites} siteIcons={siteIcons} />
      </section>

      <PopupFooterActions onResetSession={resetSession} />
    </div>
  );
}