"use client";

import { useEffect, useRef, useState } from "react";

export type HotspotNote = { x: number; y: number; text: string };

/**
 * A pulsing blue dot on a screen, at x / y percent, with a note on why that part was designed
 * the way it was. The note shows on hover or keyboard focus, and a tap toggles it on phones.
 * It opens towards the middle of the screen (left or right, above or below the dot) so it stays
 * inside the frame.
 */
export function Hotspot({ x, y, text }: HotspotNote) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  // A tap anywhere else closes it
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const side = x > 55 ? "right-0" : "left-0";
  const vertical = y > 50 ? "bottom-full mb-2.5" : "top-full mt-2.5";

  return (
    <span ref={ref} className={`group/spot absolute size-[18px] sm:size-[22px] -translate-x-1/2 -translate-y-1/2 hover:z-4 focus-within:z-4 ${open ? "z-4" : "z-2"}`} style={{ left: `${x}%`, top: `${y}%` }}>
      <button
        type="button"
        aria-label="Why it’s designed this way"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="relative block size-full cursor-pointer rounded-full outline-offset-4"
      >
        {/* A soft ring that pulses out, then the dot */}
        <span aria-hidden className="hotspot-pulse absolute inset-0 rounded-full bg-accent" />
        <span aria-hidden className="relative grid size-[18px] place-items-center rounded-full bg-accent sm:size-[22px] shadow-[0_0_0_3px_rgb(255_255_255/0.9),0_2px_6px_rgb(0_0_0/0.25)]">
          <span className="size-1.5 rounded-full bg-white" />
        </span>
      </button>
      <span
        role="tooltip"
        className={`pointer-events-none absolute ${side} ${vertical} w-[min(210px,78cqw)] rounded-ui bg-dark px-3 py-2.5 text-[13px] leading-snug text-white opacity-0 shadow-[0_8px_24px_rgb(0_0_0/0.25)] transition-opacity duration-200 group-hover/spot:opacity-100 group-focus-within/spot:opacity-100 ${open ? "opacity-100" : ""}`}
      >
        {text}
      </span>
    </span>
  );
}
