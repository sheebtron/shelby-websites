"use client";

import { useState } from "react";
import { experience } from "@/data/experience";
import { RichText } from "./rich-text";

const stats = [
  ["80–100M+", "Monthly reach across Meta Quest, Ray-Ban Meta & Horizon"],
  ["500K+", "Discord community scale led at DraftKings"],
  ["1M+", "TikTok followers grown at Artie"],
  ["450K–600K+", "Global player communities built at Everreach & Upland"],
];

export function ExperienceTabs() {
  const [active, setActive] = useState(experience[0]);

  return (
    <div className="exp-layout">
      <div className="exp-tabs" role="tablist" aria-label="Companies">
        {experience.map((item) => {
          const selected = item === active;
          return (
            <button
              key={item.id}
              type="button"
              className={selected ? "exp-tab active" : "exp-tab"}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(item)}
            >
              {item.tab}
            </button>
          );
        })}
      </div>
      <div className="exp-panel" role="tabpanel">
        <h3>
          {active.title} <span>{active.company}</span>
        </h3>
        <span className="exp-date">{active.date}</span>
        <ul className="exp-bullets">
          {active.bullets.map((bullet) => (
            <li key={bullet}>
              <RichText text={bullet} />
            </li>
          ))}
        </ul>
      </div>
      <aside className="about-card experience-stats" aria-label="Career achievements">
        {stats.map(([value, label]) => (
          <div className="stat-row" key={value}>
            <span className="stat-num">{value}</span>
            <span className="stat-desc">{label}</span>
          </div>
        ))}
        <div className="availability-note">
          <span className="dot-live" />
          Open to Remote Full-Time, Part-Time &amp; Contract · US Citizen · All Timezones
        </div>
      </aside>
    </div>
  );
}
