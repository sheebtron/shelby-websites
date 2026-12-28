"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";

const COLS = 90;
const ROWS = 100;
const POINTER_RADIUS = 105;
const OFFSCREEN = -10000;

type Point = {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  char: string;
  color: string;
};

const charFor = (light: number) => {
  if (light > 0.72) return "✦";
  if (light > 0.52) return "●";
  if (light > 0.32) return "•";
  if (light > 0.16) return "∙";
  return "·";
};

// The portrait is only sampled at 90x100, so load a small optimized copy.
const { props: portrait } = getImageProps({
  src: "/images/shelby-cutout.png",
  alt: "",
  width: 192,
  height: 242,
});

/** Portrait drawn as glyph particles that scatter away from the pointer. */
export function PortraitCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const source = new Image();
    const pointer = { x: OFFSCREEN, y: OFFSCREEN };
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let points: Point[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const move = (p: Point) => {
      const dx = p.x - pointer.x;
      const dy = p.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < POINTER_RADIUS && distance > 0) {
        const force = (1 - distance / POINTER_RADIUS) * 4.5;
        p.vx += (dx / distance) * force;
        p.vy += (dy / distance) * force;
      }
      p.vx = (p.vx + (p.originX - p.x) * 0.045) * 0.82;
      p.vy = (p.vy + (p.originY - p.y) * 0.045) * 0.82;
      p.x += p.vx;
      p.y += p.vy;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `${Math.max(6, width / 76)}px monospace`;
      for (const p of points) {
        if (!reducedMotion.matches) move(p);
        ctx.fillStyle = p.color;
        ctx.fillText(p.char, p.x, p.y);
      }
      if (!reducedMotion.matches) frame = requestAnimationFrame(render);
    };

    const setup = () => {
      if (!source.complete || !source.naturalWidth) return;
      ({ width, height } = canvas.getBoundingClientRect());
      if (!width || !height) return;

      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const sample = document.createElement("canvas");
      sample.width = COLS;
      sample.height = ROWS;
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleCtx) return;
      const scale = Math.min(COLS / source.naturalWidth, ROWS / source.naturalHeight);
      const w = source.naturalWidth * scale;
      const h = source.naturalHeight * scale;
      sampleCtx.drawImage(source, (COLS - w) / 2, (ROWS - h) / 2, w, h);
      const pixels = sampleCtx.getImageData(0, 0, COLS, ROWS).data;

      points = [];
      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const i = (row * COLS + col) * 4;
          const alpha = pixels[i + 3];
          if (alpha < 95) continue;
          const light =
            (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722) / 255;
          const x = ((col + 0.5) * width) / COLS;
          const y = ((row + 0.5) * height) / ROWS;
          const red = Math.round(105 + light * 115);
          const green = Math.round(112 + light * 105);
          const opacity = (alpha / 255) * (0.65 + light * 0.35);
          points.push({
            x,
            y,
            originX: x,
            originY: y,
            vx: 0,
            vy: 0,
            char: charFor(light),
            color: `rgba(${red},${green},255,${opacity})`,
          });
        }
      }
      cancelAnimationFrame(frame);
      render();
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = OFFSCREEN;
    };

    const observer = new ResizeObserver(setup);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    reducedMotion.addEventListener("change", setup);
    source.onload = setup;
    source.src = portrait.src;

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      reducedMotion.removeEventListener("change", setup);
      source.onload = null;
    };
  }, []);

  return <canvas ref={canvasRef} id="portraitCanvas" aria-hidden="true" />;
}
