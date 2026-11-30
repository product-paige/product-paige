"use client";

import { useId, useState, type ReactNode } from "react";
import { sansTitle } from "./ui";

/**
 * Accordion that slides each answer open and closed; the questions are mono eyebrows (or, with `plain`,
 * ordinary sentence-case text, as on the FAQs). One answer at a time: opening a
 * question closes the one before it. The first starts open.
 */
export function Faq({ items, plain = false, rows = false, startOpen = 0 }: { items: { q: string; a: ReactNode }[]; plain?: boolean; rows?: boolean; /** Which row starts open; null for none. */ startOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(startOpen);
  const id = useId();

  function toggle(i: number) {
    setOpen((prev) => (prev === i ? null : i));
  }

  return (
    // Rows split by fine rules: each question an eyebrow, the open one with the red dot. With `rows`, the
    // rows run edge to edge in the serif like the Capabilities accordion, open and hovered rows tinted.
    <div className={rows ? "divide-y divide-grid" : "divide-y divide-line border-y border-line"}>
      {items.map((f, i) => {
        const isOpen = open === i;
        const buttonId = `${id}-q${i}`;
        const panelId = `${id}-a${i}`;
        return (
          <div key={f.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={`group/q flex w-full cursor-pointer items-center justify-between gap-6 text-left ${rows ? `${sansTitle} px-4 pt-6 sm:px-6 lg:px-10 ${isOpen ? "pb-3" : "pb-6"}` : plain ? `${sansTitle} py-4` : "mono py-3"}`}
              >
                {/* The red dot shows only on the open row: it grows in and pushes the label over */}
                <span className="flex items-center gap-3">
                  <i aria-hidden className={`${rows ? "hidden " : ""}h-3 shrink-0 rounded-full bg-accent transition-[width,margin,opacity] duration-500 ${isOpen ? "w-3 opacity-100" : "-mr-3 w-0 opacity-0"}`} />
                  {f.q}
                </span>
                {/* Thin plus that rotates 45° into a cross when open: the same lines
                    at the same size, just rotated. The stroke stays 1px. */}
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={rows ? 0.75 : 1}
                  strokeLinecap="round"
                  className={`-my-1 shrink-0 transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${rows ? "size-6 lg:size-7" : "size-5 lg:size-6"} ${isOpen ? "rotate-45" : ""}`}
                >
                  <path d="M12 4v16M4 12h16" vectorEffect={rows ? undefined : "non-scaling-stroke"} />
                </svg>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div
                  className={`${rows ? "copy px-4 pb-6 text-muted sm:px-6 lg:px-10 lg:pr-24" : "copy max-w-xl pr-10 pb-4"} transition-[opacity,translate] duration-500 ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
                >
                  {f.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
