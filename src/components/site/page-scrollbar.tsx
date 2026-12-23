"use client";

import { useEffect, useRef } from "react";

const MIN_THUMB = 40;

// Scrollbalk die over de pagina zweeft en dus nooit breedte inneemt. Het scrollen zelf blijft van de
// browser; op touchschermen staat hij uit, want die hebben al een zwevende balk (zie globals.css).
export function PageScrollbar() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  // Afstand van de aanwijzer tot de bovenkant van de greep tijdens het slepen
  const grab = useRef<number | null>(null);

  const measure = () => {
    const { scrollHeight, clientHeight } = document.documentElement;
    const height = Math.max((clientHeight / scrollHeight) * clientHeight, MIN_THUMB);
    return { height, room: clientHeight - height, scrollable: scrollHeight - clientHeight };
  };

  useEffect(() => {
    const update = () => {
      if (!track.current || !thumb.current) return;
      const { height, room, scrollable } = measure();
      track.current.style.visibility = scrollable > 0 ? "visible" : "hidden";
      if (scrollable <= 0) return;
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      thumb.current.style.height = `${height}px`;
      thumb.current.style.transform = `translateY(${progress * room}px)`;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollToPointer = (y: number) => {
    const { room, scrollable } = measure();
    if (room > 0) window.scrollTo({ top: ((y - (grab.current ?? 0)) / room) * scrollable, behavior: "instant" });
  };

  const stop = () => {
    grab.current = null;
    delete track.current?.dataset.dragging;
  };

  return (
    <div
      ref={track}
      aria-hidden
      className="page-scrollbar"
      onPointerDown={(e) => {
        if (e.button !== 0 || !thumb.current) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging = "true";
        const box = thumb.current.getBoundingClientRect();
        const onThumb = e.clientY >= box.top && e.clientY <= box.bottom;
        grab.current = onThumb ? e.clientY - box.top : box.height / 2;
        if (!onThumb) scrollToPointer(e.clientY);
      }}
      onPointerMove={(e) => {
        if (grab.current !== null) scrollToPointer(e.clientY);
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <div ref={thumb} className="page-scrollbar-thumb" />
    </div>
  );
}
