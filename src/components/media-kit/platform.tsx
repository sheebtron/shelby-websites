"use client";

import { createContext, useContext, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Platform } from "@/data/media-kit";

const PLATFORMS: Platform[] = ["instagram", "tiktok", "youtube"];

const PlatformContext = createContext<{
  platform: Platform;
  setPlatform: (platform: Platform) => void;
} | null>(null);

function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) throw new Error("usePlatform must be used inside <PlatformProvider>");
  return context;
}

/** Shares the selected platform between the tabs and every platform-specific section. */
export function PlatformProvider({ children }: { children: ReactNode }) {
  const [platform, setPlatform] = useState<Platform>("instagram");
  return <PlatformContext value={{ platform, setPlatform }}>{children}</PlatformContext>;
}

export function PlatformTabs() {
  const { platform, setPlatform } = usePlatform();

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : PLATFORMS.length - 1;
    const next = (PLATFORMS.indexOf(platform) + delta) % PLATFORMS.length;
    setPlatform(PLATFORMS[next]);
    (event.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div
      className="platform-tabs"
      role="tablist"
      aria-label="Social analytics platforms"
      onKeyDown={onKeyDown}
    >
      {PLATFORMS.map((id) => {
        const active = id === platform;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            className={active ? "active" : undefined}
            aria-selected={active}
            aria-label={`${id} analytics and content`}
            tabIndex={active ? 0 : -1}
            onClick={() => setPlatform(id)}
          >
            <img className="platform-icon" src={`https://cdn.simpleicons.org/${id}`} alt="" />
            @sheebaverse
          </button>
        );
      })}
    </div>
  );
}

/** Content that is only visible while its platform is selected. */
export function PlatformPanel({
  platform,
  as: Tag = "div",
  children,
  ...props
}: {
  platform: Platform;
  as?: "div" | "section" | "span";
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const selected = usePlatform().platform;
  return (
    <Tag data-platform-panel={platform} hidden={platform !== selected} {...props}>
      {children}
    </Tag>
  );
}
