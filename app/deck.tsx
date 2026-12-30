"use client";
import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Deck({ labels, children }: { labels: string[]; children: React.ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: Math.max(0, Math.min(i, labels.length - 1)) * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,[role=dialog],[role=tablist],[role=combobox],[role=listbox]")) return;
      if (e.key === "ArrowRight") go(active + 1);
      if (e.key === "ArrowLeft") go(active - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <>
      <main ref={track} className="deck" onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {Children.map(children, (child, i) => (
          <div className="slide" data-active={i === active} inert={i !== active}>{child}</div>
        ))}
      </main>
      <nav className="controls" aria-label="Slides">
        <button onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous slide"><ChevronLeft /></button>
        {labels.map((l, i) => <button key={l} className="dot" aria-label={l} aria-current={i === active} onClick={() => go(i)} />)}
        <button onClick={() => go(active + 1)} disabled={active === labels.length - 1} aria-label="Next slide"><ChevronRight /></button>
      </nav>
    </>
  );
}
