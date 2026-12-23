"use client";

import { useEffect, useRef } from "react";

const STOPS = [50, 75, 100, 125, 150];
const ONE_LINE_FROM = 560;

// Zoek de letterbreedte (font-stretch) waarbij de tekst precies `target` em breed is
function stretchFor(widths: number[], target: number) {
  if (target <= widths[0]) return STOPS[0];
  for (let i = 1; i < STOPS.length; i++) {
    if (target <= widths[i]) {
      const t = (target - widths[i - 1]) / (widths[i] - widths[i - 1]);
      return STOPS[i - 1] + t * (STOPS[i] - STOPS[i - 1]);
    }
  }
  return STOPS[STOPS.length - 1];
}

// De naam vult altijd de volle breedte: op één regel als het past, anders op twee
export function StretchName({ first, last }: { first: string; last: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h1 = ref.current;
    if (!h1) return;
    let observer: ResizeObserver | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      // Meet één keer hoe breed elke tekst is per letterbreedte, in em
      const probe = document.createElement("span");
      probe.style.cssText = "position:absolute;visibility:hidden;font-size:100px;transition:none;width:max-content";
      probe.setAttribute("aria-hidden", "true");
      h1.appendChild(probe);
      const measure = (text: string) =>
        STOPS.map((stop) => {
          probe.textContent = text;
          probe.style.fontStretch = `${stop}%`;
          return probe.getBoundingClientRect().width / 100;
        });
      const full = measure(`${first} ${last}`);
      const parts = [measure(first), measure(last)];
      probe.remove();

      const [a, b] = Array.from(h1.children) as HTMLElement[];
      const fit = (width: number) => {
        const oneLine = width >= ONE_LINE_FROM;
        const narrowest = oneLine ? full[0] : Math.max(parts[0][0], parts[1][0]);
        const size = Math.min(oneLine ? 168 : 128, width / narrowest);
        h1.style.fontSize = `${size}px`;
        h1.style.display = oneLine ? "flex" : "block";
        h1.style.columnGap = "0.22em";
        if (oneLine) {
          // Zelfde letterbreedte voor beide woorden, met de spatie eraf
          const words = parts[0].map((w, i) => w + parts[1][i]);
          const stretch = `${stretchFor(words, width / size - 0.22)}%`;
          a.style.fontStretch = stretch;
          b.style.fontStretch = stretch;
        } else {
          a.style.fontStretch = `${stretchFor(parts[0], width / size)}%`;
          b.style.fontStretch = `${stretchFor(parts[1], width / size)}%`;
        }
      };

      // Alleen de eerste keer animeren; daarna volgt de naam de rand direct
      h1.dataset.animate = "true";
      timer = setTimeout(() => delete h1.dataset.animate, 1000);
      observer = new ResizeObserver(([entry]) => fit(entry.contentRect.width));
      observer.observe(h1);
    };

    document.fonts.load('800 100px ' + getComputedStyle(h1).fontFamily).then(start, start);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, [first, last]);

  return (
    <h1 ref={ref} className="stretch-name" aria-label={`${first} ${last}`} translate="no">
      <span aria-hidden>{first}</span>
      <span aria-hidden>{last}</span>
    </h1>
  );
}
