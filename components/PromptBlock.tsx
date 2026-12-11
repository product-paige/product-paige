"use client";

import { useId, useState } from "react";

/**
 * A prompt or command to copy, in a post: a mono label, the text in a box that keeps its line
 * breaks, and a Copy button that says Copied for a moment after. A long one starts folded to its
 * first few lines, fading out, with Show all underneath; short ones (a few commands) show in full.
 * Copy always copies the whole thing.
 */
export function PromptBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const id = useId();
  const long = text.split("\n").length > 8;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked (an old browser or an iframe): the text is still there to select
    }
  }

  return (
    <figure className="overflow-hidden rounded-ui border border-line bg-sheet">
      <figcaption className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
        <span className="mono flex items-center gap-2.5 text-[12px]"><i aria-hidden className="size-2 rounded-full bg-accent" />{label}</span>
        <button type="button" onClick={copy} className="mono cursor-pointer text-[12px] text-muted transition-colors hover:text-accent" aria-live="polite">
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <div className="relative">
        <pre
          id={id}
          className={`overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.6] whitespace-pre-wrap lg:text-[14px] ${long && !open ? "max-h-[11.5em] overflow-hidden" : ""}`}
        >
          {text}
        </pre>
        {/* The fold: the last lines fade into the box */}
        {long && !open && <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-sheet to-transparent" />}
      </div>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="mono flex w-full cursor-pointer items-center justify-center gap-2 border-t border-line py-2.5 text-[12px] text-muted transition-colors hover:text-accent"
        >
          {open ? "Show less" : "Show all"}
          <svg aria-hidden viewBox="0 0 12 12" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 4.5 6 7.5 9 4.5" />
          </svg>
        </button>
      )}
    </figure>
  );
}
