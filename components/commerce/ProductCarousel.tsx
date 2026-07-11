"use client";
import { useRef } from "react";
import type { ReactNode } from "react";

/**
 * Horizontal product carousel. Native overflow scrolling gives touch/swipe on
 * mobile for free; the prev/next buttons are a keyboard-and-mouse enhancement.
 * Respects prefers-reduced-motion. Card children are passed in from a server
 * parent so the cards themselves stay server-rendered.
 */
export default function ProductCarousel({
  children,
  ariaLabel,
}: {
  children: ReactNode;
  ariaLabel: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollByDir = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const amount = Math.min(track.clientWidth * 0.9, 640) * dir;
    track.scrollBy({ left: amount, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        aria-label={ariaLabel}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 motion-reduce:scroll-auto"
      >
        {children}
      </ul>

      <div className="mt-2 flex justify-end gap-2">
        <button
          type="button"
          aria-label="Scroll to previous products"
          onClick={() => scrollByDir(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1B2D1B] text-[#1B2D1B] transition-colors hover:bg-[#1B2D1B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Scroll to next products"
          onClick={() => scrollByDir(1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1B2D1B] text-[#1B2D1B] transition-colors hover:bg-[#1B2D1B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4963B]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
