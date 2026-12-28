"use client";

import { useRef, type ReactNode } from "react";

export function VideoScroller({ id, children }: { id: string; children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 1 | -1) => {
    const grid = gridRef.current;
    grid?.scrollBy({ left: direction * grid.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={gridRef}
        id={id}
        className="content-grid"
        tabIndex={0}
        role="group"
        aria-label="Videos; scroll horizontally for more"
      >
        {children}
      </div>
      <div className="video-scroll-controls">
        <button
          type="button"
          className="video-scroll-button"
          aria-label="Previous videos"
          onClick={() => scroll(-1)}
        >
          ←
        </button>
        <button
          type="button"
          className="video-scroll-button"
          aria-label="Next videos"
          onClick={() => scroll(1)}
        >
          →
        </button>
      </div>
    </>
  );
}
