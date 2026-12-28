import type { ReactNode } from "react";
import type { Metric, Platform } from "@/data/media-kit";
import { PlatformPanel } from "./platform";

type Props = {
  platform: Platform;
  name: string;
  checkedOn: string;
  metrics: Metric[];
  /** Snapshot badge shown beside the platform name. */
  badge: ReactNode;
  period: string;
  footnote: string;
};

export function AnalyticsPanel({
  platform,
  name,
  checkedOn,
  metrics,
  badge,
  period,
  footnote,
}: Props) {
  return (
    <PlatformPanel platform={platform}>
      <div className="analytics-header">
        <div>
          <strong>{name}</strong>
          <span>@SHEEBAVERSE</span>
        </div>
        <div className="sync-status">
          {badge}
          <p>{period}</p>
        </div>
      </div>
      <h3 className="summary-title">Summary</h3>
      <div className="metric-grid">
        {metrics.map(([value, label]) => (
          <div className="metric" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
            <button
              type="button"
              className="metric-verification"
              aria-label={`Snapshot last checked ${checkedOn}; automatic syncing is not connected`}
              data-tooltip={`Snapshot checked ${checkedOn}`}
            >
              ✓
            </button>
          </div>
        ))}
      </div>
      <p className="footnote">{footnote}</p>
    </PlatformPanel>
  );
}
