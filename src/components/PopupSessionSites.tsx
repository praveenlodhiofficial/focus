import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getDomainInitial, getFaviconByDomain, normalizeDomain } from "@/utils/popup-utils";

import type { PopupDisplaySite } from "@/types/popup";

interface SessionSitesProps {
  sites: PopupDisplaySite[];
  siteIcons: Record<string, string>;
}

export function PopupSessionSites({ sites, siteIcons }: SessionSitesProps) {
  return (
    <div className="mx-3 mt-5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] uppercase tracking-widest" style={{ color: "rgba(240,238,248,0.45)" }}>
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

      {sites.length === 0 ? (
        <p className="text-[10px] py-3 text-center" style={{ color: "rgba(240,238,248,0.25)" }}>
          No activity yet
        </p>
      ) : (
        sites.map((site, i) => {
          const normalized = normalizeDomain(site.name);
          return (
            <div key={site.name}>
              <div className="flex items-center gap-2 py-1.5">
                <div
                  className="w-5 h-5 rounded-[5px] relative flex items-center justify-center text-[10px] shrink-0 overflow-hidden"
                  style={{ background: "#2A2A38" }}
                >
                  <span className="text-[10px] font-semibold" style={{ color: "rgba(240,238,248,0.7)" }}>
                    {getDomainInitial(site.name)}
                  </span>
                  <img
                    src={siteIcons[normalized] || getFaviconByDomain(normalized)}
                    alt={site.name}
                    className="absolute inset-0 m-auto w-3.5 h-3.5 rounded-[3px]"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
                <span className="text-[11px] flex-1">{site.name}</span>
                <div className="w-15 h-0.75 rounded-sm overflow-hidden" style={{ background: "#2A2A38" }}>
                  <div
                    className="h-full rounded-sm"
                    style={{
                      width: `${site.pct}%`,
                      background: site.productive ? "#7C6AF7" : "#F87171",
                    }}
                  />
                </div>
                <span className="text-[10px] w-9.5 text-right shrink-0" style={{ color: "rgba(240,238,248,0.45)" }}>
                  {site.time}
                </span>
              </div>
              {i < sites.length - 1 && (
                <Separator style={{ background: "rgba(255,255,255,0.07)", height: "0.5px" }} />
              )}
            </div>
          );
        })
      )}
    </div>
  );
}