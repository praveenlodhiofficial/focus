import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useEffect, useState } from "react";

const INTENT_OPTIONS = ["Work session", "Deep focus", "Study", "Custom…"];

const WEEK_BARS = [
  { day: "M", focused: 22, type: "focused" },
  { day: "T", focused: 30, type: "focused" },
  { day: "W", focused: 18, type: "focused" },
  { day: "T", focused: 10, type: "distracted" },
  { day: "F", focused: 26, type: "focused" },
  { day: "S", focused: 8, type: "distracted" },
  { day: "S", focused: 20, type: "focused" },
];

const SITES = [
  { icon: "🔴", name: "youtube.com", time: "28m", pct: 90, productive: false },
  { icon: "📷", name: "instagram.com", time: "12m", pct: 40, productive: false },
  { icon: "💼", name: "notion.so", time: "21m", pct: 70, productive: true },
  { icon: "🐦", name: "twitter.com", time: "6m", pct: 20, productive: false },
];

export default function Popup() {
  const [focusOn, setFocusOn] = useState(true);
  const [intent, setIntent] = useState("Work session");
  const [sites, setSites] = useState(SITES);
  const [showAlert, setShowAlert] = useState(true);
  const [streak] = useState(5);

  useEffect(() => {
    console.log("Foco popup mounted");
  }, []);

  function resetSession() {
    setSites(sites.map((s) => ({ ...s, time: "0m", pct: 0 })));
    setShowAlert(false);
  }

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
      {/* ── Header (sticky) ── */}
      <div
        className="shrink-0 flex items-center justify-between px-4 py-3"
        style={{
          background: "#22222E",
          borderBottom: "0.5px solid rgba(255,255,255,0.07)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-[26px] h-[26px] rounded-lg flex items-center justify-center"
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
          <span className="text-base font-extrabold tracking-widest uppercase">
            Foco
          </span>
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

      {/* ── Scrollable Section ── */}
      <section className="flex-1 custom-scrollbar overflow-y-auto min-h-0 py-3 flex flex-col gap-3">

        {/* Focus Mode Toggle */}
        <div
          className="mx-3 px-3.5 py-3 rounded-xl flex items-center justify-between cursor-pointer transition-all"
          style={{
            background: focusOn ? "rgba(124,106,247,0.15)" : "#22222E",
            border: focusOn
              ? "0.5px solid rgba(124,106,247,0.35)"
              : "0.5px solid rgba(255,255,255,0.07)",
          }}
          onClick={() => setFocusOn((v) => !v)}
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
              <p
                className="text-[10px] mt-1 leading-none"
                style={{ color: "rgba(240,238,248,0.45)" }}
              >
                {focusOn ? "2:14:08 remaining" : "focus mode off"}
              </p>
            </div>
          </div>
          <Switch
            checked={focusOn}
            onCheckedChange={setFocusOn}
            className="data-[state=checked]:bg-[#7C6AF7]"
            style={{ pointerEvents: "none" }}
          />
        </div>

        {/* Intent Chips */}
        <div
          className="mx-3 px-3 py-2.5 rounded-xl"
          style={{
            background: "#22222E",
            border: "0.5px solid rgba(255,255,255,0.07)",
          }}
        >
          <p
            className="text-[10px] uppercase tracking-widest mb-1.5"
            style={{ color: "rgba(240,238,248,0.45)" }}
          >
            Intent
          </p>
          <div className="flex flex-wrap gap-1.5">
            {INTENT_OPTIONS.map((opt) => (
              <Badge
                key={opt}
                variant="outline"
                onClick={() => setIntent(opt)}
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

        {/* Stats Row */}
        <div className="mx-3 grid grid-cols-3 gap-1.5">
          {[
            { val: "1h 42m", lbl: "focused", green: true },
            { val: "38m", lbl: "lost", red: true },
            { val: `🔥 ${streak}`, lbl: "day streak" },
          ].map(({ val, lbl, green, red }) => (
            <div
              key={lbl}
              className="rounded-xl px-2.5 py-2"
              style={{
                background: green
                  ? "rgba(74,222,128,0.12)"
                  : red
                    ? "rgba(248,113,113,0.12)"
                    : "#22222E",
                border: green
                  ? "0.5px solid rgba(74,222,128,0.2)"
                  : red
                    ? "0.5px solid rgba(248,113,113,0.2)"
                    : "0.5px solid rgba(255,255,255,0.07)",
              }}
            >
              <p
                className="text-[15px] font-semibold"
                style={{ color: green ? "#4ADE80" : red ? "#F87171" : "#FBBF24" }}
              >
                {val}
              </p>
              <p className="text-[9px] mt-0.5" style={{ color: "rgba(240,238,248,0.45)" }}>
                {lbl}
              </p>
            </div>
          ))}
        </div>

        {/* Weekly Bar Chart */}
        <div className="mx-3 mt-5">
          <div className="flex items-center justify-between mb-1.5">
            <span
              className="text-[10px] uppercase tracking-widest"
              style={{ color: "rgba(240,238,248,0.45)" }}
            >
              This week
            </span>
            <span className="text-[9px]" style={{ color: "rgba(240,238,248,0.45)" }}>
              focused vs lost
            </span>
          </div>
          <div className="flex items-end gap-1 h-10">
            {WEEK_BARS.map(({ day, focused, type }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-0.5">
                <div
                  className="w-full rounded-t-[3px]"
                  style={{
                    height: `${focused}px`,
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

        {/* Alert Banner */}
        {showAlert && (
          <div
            className="mx-3 px-3 py-2 rounded-xl flex items-center gap-2"
            style={{
              background: "rgba(251,191,36,0.08)",
              border: "0.5px solid rgba(251,191,36,0.25)",
            }}
          >
            <span className="text-[13px]">⚠</span>
            <p className="text-[10px] leading-relaxed" style={{ color: "#FBBF24" }}>
              You've been on YouTube for 28 min. Time to refocus?
            </p>
            <button
              className="ml-auto text-[10px] opacity-50 hover:opacity-100 transition-opacity"
              style={{ color: "#FBBF24", background: "none", border: "none", cursor: "pointer" }}
              onClick={() => setShowAlert(false)}
            >
              ✕
            </button>
          </div>
        )}

        {/* Current Session Sites */}
        <div className="mx-3 mt-5">
          <div className="flex items-center justify-between mb-1.5">
            <span
              className="text-[10px] uppercase tracking-widest"
              style={{ color: "rgba(240,238,248,0.45)" }}
            >
              Current session
            </span>
            <Badge
              variant="outline"
              className="text-[9px] px-1.5 py-0"
              style={{
                background: "#2A2A38",
                color: "rgba(240,238,248,0.45)",
                border: "0.5px solid rgba(255,255,255,0.07)",
              }}
            >
              today
            </Badge>
          </div>

          {sites.map((site, i) => (
            <div key={site.name}>
              <div className="flex items-center gap-2 py-1.5">
                <div
                  className="w-5 h-5 rounded-[5px] flex items-center justify-center text-[10px] shrink-0"
                  style={{ background: "#2A2A38" }}
                >
                  {site.icon}
                </div>
                <span className="text-[11px] flex-1">{site.name}</span>
                <div
                  className="w-15 h-0.75 rounded-sm overflow-hidden"
                  style={{ background: "#2A2A38" }}
                >
                  <div
                    className="h-full rounded-sm"
                    style={{
                      width: `${site.pct}%`,
                      background: site.productive ? "#7C6AF7" : "#F87171",
                    }}
                  />
                </div>
                <span
                  className="text-[10px] w-9.5 text-right shrink-0"
                  style={{ color: "rgba(240,238,248,0.45)" }}
                >
                  {site.time}
                </span>
              </div>
              {i < sites.length - 1 && (
                <Separator
                  style={{ background: "rgba(255,255,255,0.07)", height: "0.5px" }}
                />
              )}
            </div>
          ))}
        </div>

      </section>

      {/* ── Footer (sticky) ── */}
      <div
        className="shrink-0 px-3 py-2.5 flex gap-1.5"
        style={{ borderTop: "0.5px solid rgba(255,255,255,0.07)" }}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={resetSession}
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
    </div>
  );
}