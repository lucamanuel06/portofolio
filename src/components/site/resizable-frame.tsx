"use client";

import { useEffect, useRef, useState } from "react";

const MIN = 260;
const clamp = (n: number, max: number) => Math.round(Math.min(Math.max(n, Math.min(MIN, max)), max));

// Kader met een versleepbare rechterrand. Werkt met muis, touch en pijltjestoetsen.
export function ResizableFrame({ children, hint }: { children: React.ReactNode; hint: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; width: number } | null>(null);
  const [max, setMax] = useState(0);
  // null = volle breedte, ook als het venster verandert
  const [width, setWidth] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setMax(Math.round(entry.contentRect.width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = width === null ? max : Math.min(width, max);
  const resize = (next: number) => setWidth(next >= max ? null : clamp(next, max));

  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.shiftKey ? 80 : 20;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") resize(current - step);
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") resize(current + step);
    else if (e.key === "Home") resize(MIN);
    else if (e.key === "End") setWidth(null);
    else return;
    e.preventDefault();
  }

  const stop = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <div ref={outer}>
      <div className="frame" style={{ width: width === null ? "100%" : current }}>
        <div className={dragging ? "pointer-events-none select-none" : undefined}>{children}</div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Frame width"
          aria-valuemin={Math.min(MIN, max)}
          aria-valuemax={max}
          aria-valuenow={current}
          aria-valuetext={`${current} pixels`}
          data-dragging={dragging}
          className="frame-handle"
          onKeyDown={onKeyDown}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, width: current };
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (drag.current) resize(drag.current.width + e.clientX - drag.current.x);
          }}
          onPointerUp={stop}
          onPointerCancel={stop}
        />
      </div>
      <p className="mt-3 flex min-h-6 max-w-full justify-between gap-4 text-soft" style={{ width: width === null ? "100%" : current }}>
        <span>{hint}</span>
        <span aria-hidden className="shrink-0 tabular-nums">{max ? `${current} px` : ""}</span>
      </p>
    </div>
  );
}
