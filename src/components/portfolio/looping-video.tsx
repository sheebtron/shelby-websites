"use client";

import { useEffect, useRef, type ComponentProps } from "react";

type Props = ComponentProps<"video"> & { playing?: boolean };

/** Muted looping video. React omits `muted` from server HTML, so playback starts here. */
export function LoopingVideo({ playing = true, ...props }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (playing) video.play().catch(() => {});
    else video.pause();
  }, [playing]);

  return <video ref={ref} loop muted playsInline {...props} />;
}
