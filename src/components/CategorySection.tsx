"use client";

import { useState } from "react";
import { CopyButton } from "./CopyButton";
import type { ReviewItem } from "@/lib/types";

type SectionVariant = "danger" | "warning" | "info" | "neutral";

const VARIANT_STYLES: Record<
  SectionVariant,
  { border: string; header: string; badge: string; accent: string }
> = {
  danger: {
    border: "border-red-500/30",
    header: "bg-red-500/10 text-red-300",
    badge: "bg-red-500/20 text-red-300",
    accent: "border-l-red-500",
  },
  warning: {
    border: "border-amber-500/30",
    header: "bg-amber-500/10 text-amber-300",
    badge: "bg-amber-500/20 text-amber-300",
    accent: "border-l-amber-500",
  },
  info: {
    border: "border-blue-500/30",
    header: "bg-blue-500/10 text-blue-300",
    badge: "bg-blue-500/20 text-blue-300",
    accent: "border-l-blue-500",
  },
  neutral: {
    border: "border-slate-500/30",
    header: "bg-slate-500/10 text-slate-300",
    badge: "bg-slate-500/20 text-slate-300",
    accent: "border-l-slate-500",
  },
};

interface CategorySectionProps {
  title: string;
  variant: SectionVariant;
  items: ReviewItem[];
  defaultOpen?: boolean;
}

function formatItemCopy(item: ReviewItem): string {
  const parts = [item.title, item.description, item.suggestion];
  if (item.line != null) parts.unshift(`Line ${item.line}`);
  return parts.filter(Boolean).join("\n\n");
}

export function CategorySection({
  title,
  variant,
  items,
  defaultOpen = true,
}: CategorySectionProps) {
  const [open, setOpen] = useState(defaultOpen && items.length > 0);
  const styles = VARIANT_STYLES[variant];

  return (
    <section
      className={`overflow-hidden rounded-lg border ${styles.border} bg-slate-900/50`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between px-4 py-3 text-left ${styles.header}`}
      >
        <span className="flex items-center gap-2 font-semibold">
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-bold ${styles.badge}`}
          >
            {items.length}
          </span>
          {title}
        </span>
        <span className="text-slate-500">{open ? "−" : "+"}</span>
      </button>

      {open && (
        <div className="divide-y divide-slate-800/80 border-t border-slate-800/80">
          {items.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-500">
              No issues found in this category.
            </p>
          ) : (
            items.map((item, i) => (
              <article
                key={`${item.title}-${i}`}
                className={`border-l-2 ${styles.accent} px-4 py-3`}
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <h4 className="font-medium text-slate-100">{item.title}</h4>
                  <CopyButton text={formatItemCopy(item)} />
                </div>
                {item.line != null && (
                  <span className="mb-2 mt-1 inline-block rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-400">
                    Line {item.line}
                  </span>
                )}
                <p className="mb-2 text-sm text-slate-400">{item.description}</p>
                <div className="rounded-md bg-slate-950/80 p-2">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                    Suggestion
                  </p>
                  <p className="whitespace-pre-wrap font-mono text-sm text-emerald-300/90">
                    {item.suggestion}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </section>
  );
}
