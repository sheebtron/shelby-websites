"use client";

import { useState } from "react";
import { experience } from "@/data/experience";
import { RichText } from "./rich-text";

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
    </div>
  );
}
