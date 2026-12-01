"use client";

import { useState } from "react";

/**
 * A prompt or command to copy, in a post: a mono label, the text in a box that keeps its line
 * breaks, and a Copy button that says Copied for a moment after.
 */
export function PromptBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);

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
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.6] whitespace-pre-wrap lg:text-[14px]">{text}</pre>
    </figure>
  );
}
