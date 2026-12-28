"use client";

import { useState } from "react";

export function VerificationBadge({ date }: { date: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="verification-badge"
        aria-label={`Creator-provided TikTok snapshot verified ${date}`}
        aria-expanded={open}
        title="Creator-provided snapshot; automatic account syncing is not connected."
        onClick={() => setOpen(!open)}
      >
        ✓ Verified {date}
      </button>
      <p className="verification-note" hidden={!open}>
        Creator-provided snapshot. Automatic syncing is not connected.
      </p>
    </>
  );
}
