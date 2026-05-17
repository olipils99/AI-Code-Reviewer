"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import type { LineSuggestion } from "@/lib/types";

interface LineSuggestionsSectionProps {
  items: LineSuggestion[];
}

function formatCopy(item: LineSuggestion): string {
  return [
    `Line ${item.line}`,
    `Original:\n${item.original}`,
    `Suggested:\n${item.suggested}`,
    `Reason: ${item.reason}`,
  ].join("\n\n");
}

export function LineSuggestionsSection({ items }: LineSuggestionsSectionProps) {
  const [open, setOpen] = useState(items.length > 0);

  return (
    <section className="overflow-hidden rounded-lg border border-violet-500/30 bg-slate-900/50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between bg-violet-500/10 px-4 py-3 text-left text-violet-300"
      >
        <span className="flex items-center gap-2 font-semibold">
          <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-bold text-violet-300">
            {items.length}
          </span>
          Line-by-line suggestions
        </span>
        <span className="text-slate-500">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="divide-y divide-slate-800/80 border-t border-slate-800/80">
          {items.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-500">
              No line-specific suggestions.
            </p>
          ) : (
            items.map((item, i) => (
              <article
                key={`line-${item.line}-${i}`}
                className="border-l-2 border-l-violet-500 px-4 py-3"
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-violet-300">
                    Line {item.line}
                  </span>
                  <CopyButton text={formatCopy(item)} />
                </div>
                <p className="mb-2 text-sm text-slate-400">{item.reason}</p>
                <div className="mb-2 rounded-md bg-red-950/30 p-2">
                  <p className="mb-1 text-xs font-medium uppercase text-red-400/80">
                    Original
                  </p>
                  <pre className="overflow-x-auto font-mono text-sm text-red-200/90">
                    {item.original}
                  </pre>
                </div>
                <div className="rounded-md bg-emerald-950/30 p-2">
                  <p className="mb-1 text-xs font-medium uppercase text-emerald-400/80">
                    Suggested
                  </p>
                  <pre className="overflow-x-auto font-mono text-sm text-emerald-200/90">
                    {item.suggested}
                  </pre>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </section>
  );
}
